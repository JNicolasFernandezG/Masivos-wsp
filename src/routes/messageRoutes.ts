import type { FastifyPluginAsync } from 'fastify';
import { z } from 'zod';
import type { AppConfig } from '../config.js';
import type { LidRepository } from '../repositories/lidRepository.js';
import type { MessageDirection, MessageRepository } from '../repositories/messageRepository.js';
import type { EventBus } from '../services/eventBus.js';
import { normalizeIncomingJid, normalizeOutboundRecipient } from '../services/jidNormalizer.js';
import { WahaApiError, type WahaClient } from '../services/wahaClient.js';
import type { WebhookService } from '../services/webhookService.js';

export interface MessageRouteDeps {
  messageRepo: MessageRepository;
  lidRepo: LidRepository;
  wahaClient: WahaClient;
  webhookService: WebhookService;
  eventBus: EventBus;
  config: AppConfig;
}

const replySchema = z.object({
  chatId: z.string().trim().min(1, 'El destinatario (chatId) es obligatorio.'),
  text: z.string().trim().min(1, 'El texto del mensaje no puede estar vacío.'),
});

function sanitizeDownloadFilename(name: string): string {
  const cleaned = name.replace(/["\\\r\n/]+/g, '_').trim();
  return cleaned || 'archivo';
}

function resolveReplyTarget(
  rawTarget: string,
  deps: MessageRouteDeps
): { ok: true; chatId: string; senderPhone: string | null } | { ok: false; error: string } {
  if (rawTarget.includes('@')) {
    const norm = normalizeIncomingJid(rawTarget);
    if (norm.kind === 'lid') {
      const cached = deps.lidRepo.findByLid(norm.chatId);
      if (cached) {
        return { ok: true, chatId: cached.phone_jid, senderPhone: cached.phone_number };
      }
      return { ok: true, chatId: norm.chatId, senderPhone: null };
    }
    if (norm.kind === 'user' || norm.kind === 'group') {
      return { ok: true, chatId: norm.chatId, senderPhone: norm.phoneNumber };
    }
    return { ok: false, error: `Identificador de chat inválido: ${rawTarget}` };
  }

  const out = normalizeOutboundRecipient(rawTarget, deps.config.defaultCountryCode);
  if (!out.ok) {
    return { ok: false, error: out.error };
  }
  return { ok: true, chatId: out.chatId, senderPhone: out.phoneNormalized };
}

function extractMediaFromPayloadJson(payloadJson: string): {
  url: string | null;
  mimetype: string | null;
  filename: string | null;
} {
  try {
    const parsed = JSON.parse(payloadJson) as Record<string, unknown>;
    const payload =
      parsed.payload && typeof parsed.payload === 'object'
        ? (parsed.payload as Record<string, unknown>)
        : parsed;
    const media =
      payload.media && typeof payload.media === 'object'
        ? (payload.media as Record<string, unknown>)
        : null;
    if (!media) {
      return { url: null, mimetype: null, filename: null };
    }
    return {
      url: typeof media.url === 'string' && media.url.trim() ? media.url.trim() : null,
      mimetype:
        typeof media.mimetype === 'string' && media.mimetype.trim()
          ? media.mimetype.trim()
          : null,
      filename:
        typeof media.filename === 'string' && media.filename.trim()
          ? media.filename.trim()
          : null,
    };
  } catch {
    return { url: null, mimetype: null, filename: null };
  }
}

export function createMessageRoutes(deps: MessageRouteDeps): FastifyPluginAsync {
  return async (fastify) => {
    fastify.get('/api/messages', async (req) => {
      const query = req.query as {
        chatId?: string;
        direction?: string;
        search?: string;
        limit?: string;
      };
      const direction: MessageDirection | undefined =
        query.direction === 'IN' || query.direction === 'OUT'
          ? query.direction
          : undefined;
      const limit = query.limit ? Number(query.limit) : 100;

      const messages = deps.messageRepo.listMessages({
        chatId: query.chatId || undefined,
        direction,
        search: query.search || undefined,
        limit: Number.isFinite(limit) ? limit : 100,
      });

      return {
        messages: messages.map((m) => {
          const media = m.has_media ? extractMediaFromPayloadJson(m.payload_json) : null;
          return {
            ...m,
            has_downloadable_media: Boolean(media?.url),
            media_filename: media?.filename ?? null,
            media_mimetype: media?.mimetype ?? null,
          };
        }),
      };
    });

    fastify.get('/api/conversations', async (req) => {
      const query = req.query as { limit?: string };
      const limit = query.limit ? Number(query.limit) : 50;
      return {
        conversations: deps.messageRepo.listConversations(
          Number.isFinite(limit) ? limit : 50
        ),
      };
    });

    fastify.post('/api/conversations/:chatId/dismiss', async (req, reply) => {
      const chatId = ((req.params as { chatId?: string }).chatId ?? '').trim();
      if (!chatId) {
        return reply.status(400).send({ ok: false, error: 'chatId inválido.' });
      }
      const result = deps.messageRepo.dismissConversation(chatId);
      return { ok: true, ...result };
    });

    fastify.post('/api/messages/reply', async (req, reply) => {
      const parsed = replySchema.safeParse(req.body);
      if (!parsed.success) {
        return reply.status(400).send({
          ok: false,
          error: parsed.error.issues[0]?.message ?? 'Datos inválidos.',
        });
      }

      const rawTarget = parsed.data.chatId;
      let targetChatId = rawTarget;
      let senderPhone: string | null = null;

      if (rawTarget.includes('@')) {
        const norm = normalizeIncomingJid(rawTarget);
        if (norm.kind === 'lid') {
          const cached = deps.lidRepo.findByLid(norm.chatId);
          if (cached) {
            targetChatId = cached.phone_jid;
            senderPhone = cached.phone_number;
          } else {
            targetChatId = norm.chatId;
          }
        } else if (norm.kind === 'user' || norm.kind === 'group') {
          targetChatId = norm.chatId;
          senderPhone = norm.phoneNumber;
        } else {
          return reply.status(400).send({
            ok: false,
            error: `Identificador de chat inválido: ${rawTarget}`,
          });
        }
      } else {
        const out = normalizeOutboundRecipient(rawTarget, deps.config.defaultCountryCode);
        if (!out.ok) {
          return reply.status(400).send({ ok: false, error: out.error });
        }
        targetChatId = out.chatId;
        senderPhone = out.phoneNormalized;
      }

      try {
        const sendResult = await deps.wahaClient.sendText(
          deps.config.wahaSession,
          targetChatId,
          parsed.data.text
        );

        const { record, inserted } = deps.messageRepo.saveMessage({
          wahaMessageId: sendResult.id,
          sessionName: deps.config.wahaSession,
          eventType: 'manual.reply',
          direction: 'OUT',
          fromMe: true,
          chatId: targetChatId,
          rawChatId: rawTarget,
          senderPhone,
          senderName: null,
          body: parsed.data.text,
          messageType: 'chat',
          hasMedia: false,
          ack: 1,
          timestampUnix: Math.floor(Date.now() / 1000),
          payloadJson: JSON.stringify(sendResult.raw ?? {}),
        });

        if (inserted) {
          deps.eventBus.emit('message.sent', record);
        }

        return { ok: true, message: record };
      } catch (err) {
        const status = err instanceof WahaApiError ? err.statusCode : 502;
        return reply.status(status >= 400 ? status : 502).send({
          ok: false,
          error:
            err instanceof Error ? err.message : 'No se pudo enviar la respuesta vía WAHA.',
        });
      }
    });

    fastify.post('/api/messages/reply-media', async (req, reply) => {
      if (!deps.wahaClient.sendMedia) {
        return reply.status(501).send({
          ok: false,
          error: 'El cliente WAHA actual no soporta envío de archivos.',
        });
      }

      let rawTarget = '';
      let caption = '';
      let uploadedFile: { buffer: Buffer; filename: string; mimetype: string } | null = null;

      try {
        for await (const part of req.parts()) {
          if (part.type === 'file') {
            const buffer = await part.toBuffer();
            if (buffer.length > 0) {
              uploadedFile = {
                buffer,
                filename: part.filename || 'archivo',
                mimetype: part.mimetype || 'application/octet-stream',
              };
            }
          } else if (part.fieldname === 'chatId') {
            rawTarget = String(part.value ?? '').trim();
          } else if (part.fieldname === 'text' || part.fieldname === 'caption') {
            caption = String(part.value ?? '').trim();
          }
        }
      } catch (err) {
        return reply.status(400).send({
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'No se pudo leer el archivo adjunto (máx. 20 MB).',
        });
      }

      if (!rawTarget) {
        return reply.status(400).send({
          ok: false,
          error: 'El destinatario (chatId) es obligatorio.',
        });
      }
      if (!uploadedFile) {
        return reply.status(400).send({
          ok: false,
          error: 'Debes adjuntar un archivo para enviar.',
        });
      }

      const resolved = resolveReplyTarget(rawTarget, deps);
      if (!resolved.ok) {
        return reply.status(400).send({ ok: false, error: resolved.error });
      }

      const isRasterImage =
        uploadedFile.mimetype.toLowerCase().startsWith('image/') &&
        !uploadedFile.mimetype.toLowerCase().includes('svg');

      try {
        const sendResult = await deps.wahaClient.sendMedia(deps.config.wahaSession, {
          chatId: resolved.chatId,
          mimetype: uploadedFile.mimetype,
          filename: uploadedFile.filename,
          dataBase64: uploadedFile.buffer.toString('base64'),
          caption,
        });

        const bodyLabel = caption
          ? `${caption}\n[Archivo enviado: ${uploadedFile.filename}]`
          : `[Archivo enviado: ${uploadedFile.filename}]`;

        const { record, inserted } = deps.messageRepo.saveMessage({
          wahaMessageId: sendResult.id,
          sessionName: deps.config.wahaSession,
          eventType: 'manual.reply_media',
          direction: 'OUT',
          fromMe: true,
          chatId: resolved.chatId,
          rawChatId: rawTarget,
          senderPhone: resolved.senderPhone,
          senderName: null,
          body: bodyLabel,
          messageType: isRasterImage ? 'image' : 'document',
          hasMedia: true,
          ack: 1,
          timestampUnix: Math.floor(Date.now() / 1000),
          // Solo metadatos livianos, nunca guardamos el archivo en SQLite
          payloadJson: JSON.stringify({
            filename: uploadedFile.filename,
            mimetype: uploadedFile.mimetype,
            sizeBytes: uploadedFile.buffer.length,
          }),
        });

        if (inserted) {
          deps.eventBus.emit('message.sent', record);
        }

        return { ok: true, message: record };
      } catch (err) {
        const status = err instanceof WahaApiError ? err.statusCode : 502;
        return reply.status(status >= 400 ? status : 502).send({
          ok: false,
          error:
            err instanceof Error ? err.message : 'No se pudo enviar el archivo vía WAHA.',
        });
      }
    });

    fastify.get('/api/messages/:id/media', async (req, reply) => {
      const id = Number((req.params as { id: string }).id);
      if (!Number.isInteger(id) || id <= 0) {
        return reply.status(400).send({ ok: false, error: 'ID de mensaje inválido.' });
      }
      if (!deps.wahaClient.downloadMedia) {
        return reply.status(501).send({
          ok: false,
          error: 'Descarga de archivos no soportada por el cliente WAHA actual.',
        });
      }

      const msg = deps.messageRepo.getMessageById(id);
      if (!msg) {
        return reply.status(404).send({ ok: false, error: 'Mensaje no encontrado.' });
      }

      const media = extractMediaFromPayloadJson(msg.payload_json);
      if (!media.url) {
        return reply.status(404).send({
          ok: false,
          error: 'Este mensaje no tiene un archivo descargable disponible.',
        });
      }

      try {
        const downloaded = await deps.wahaClient.downloadMedia(media.url);
        const contentType = media.mimetype || downloaded.contentType || 'application/octet-stream';
        const fallbackExt = contentType.split('/')[1]?.split(';')[0] || 'bin';
        const filename = sanitizeDownloadFilename(
          media.filename || `adjunto_${msg.id}.${fallbackExt}`
        );

        return reply
          .header('Content-Type', contentType)
          .header('X-Content-Type-Options', 'nosniff')
          .header('Content-Disposition', `attachment; filename="${filename}"`)
          .send(downloaded.buffer);
      } catch (err) {
        const status = err instanceof WahaApiError ? err.statusCode : 502;
        const msgErr =
          status === 404
            ? 'El archivo ya expiró en WAHA (podés verlo desde WhatsApp en el celular).'
            : err instanceof Error
              ? err.message
              : 'No se pudo descargar el archivo desde WAHA.';
        return reply.status(status >= 400 ? status : 502).send({ ok: false, error: msgErr });
      }
    });

    fastify.post('/api/messages/sync', async (req, reply) => {
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
        chatLimit?: unknown;
        messagesPerChat?: unknown;
      };
      const chatLimit =
        typeof body.chatLimit === 'number' && Number.isFinite(body.chatLimit)
          ? body.chatLimit
          : undefined;
      const messagesPerChat =
        typeof body.messagesPerChat === 'number' && Number.isFinite(body.messagesPerChat)
          ? body.messagesPerChat
          : undefined;

      try {
        const result = await deps.webhookService.syncMessagesFromWaha(
          deps.config.wahaSession,
          { chatLimit, messagesPerChat }
        );
        return { ok: true, ...result };
      } catch (err) {
        const status = err instanceof WahaApiError ? err.statusCode : 502;
        return reply.status(status >= 400 ? status : 502).send({
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'No se pudieron sincronizar los mensajes desde WAHA.',
        });
      }
    });

    fastify.delete('/api/messages/history', async () => {
      const result = deps.messageRepo.clearAllMessages();
      const compacted = result.deletedMessages > 0 ? deps.messageRepo.compact() : false;

      if (result.deletedMessages > 0) {
        deps.eventBus.emit('messages.cleared', result);
      }

      return {
        ok: true,
        ...result,
        compacted,
      };
    });
  };
}
