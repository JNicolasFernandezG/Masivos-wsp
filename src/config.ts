import 'dotenv/config';
import { z } from 'zod';

export const DEFAULT_MESSAGE_VARIANTS = [
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), nos comunicamos de Asistodo para informarte que registrás un saldo pendiente. Podés regularizar tu situación escribiéndonos por WhatsApp al 1176560109.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), te contactamos desde Asistodo porque figura una deuda pendiente en tu cuenta. Para regularizarla, envianos un mensaje de WhatsApp al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), desde Asistodo te recordamos que contás con un saldo pendiente de pago. Comunicate por WhatsApp al 1176560109 para coordinar la regularización.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te escribimos del área de cobranzas de Asistodo. En nuestros registros figura una deuda pendiente; para regularizarla podés contactarte al WhatsApp 1176560109.',
  '{{nombre}} {{apellido}} (Doc. {{documento}}), te informamos desde Asistodo que actualmente registrás un pago pendiente. Para resolverlo, por favor escribinos por WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), somos de Asistodo. Queremos avisarte que tenés un saldo pendiente en tu cuenta y que podés regularizarlo enviando un WhatsApp al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), registramos una deuda pendiente con Asistodo. Para ver opciones de regularización, te pedimos que nos escribas por WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te recordamos desde Asistodo que figura un importe pendiente en tu cuenta. Podés regularizar tu situación comunicándote al 1176560109 por WhatsApp.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), nos ponemos en contacto desde Asistodo por un saldo pendiente registrado a tu nombre. Escribinos por WhatsApp al 1176560109 para regularizarlo.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), desde Asistodo te avisamos que tu cuenta presenta deuda pendiente. Para regularizarla, enviá un mensaje de WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te saludamos desde Asistodo. Detectamos un saldo impago en tu cuenta; podés consultar alternativas de regularización por WhatsApp al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), nos comunicamos del sector administrativo de Asistodo debido a un pago pendiente. Para regularizarlo, escribinos al WhatsApp 1176560109.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), en Asistodo figura un saldo pendiente asociado a tu cuenta. Por favor comunicate por WhatsApp al 1176560109 para regularizar tu situación.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te enviamos este recordatorio desde Asistodo por una deuda pendiente. Podés resolverla escribiendo un WhatsApp al 1176560109.',
  '{{nombre}} {{apellido}} (Doc. {{documento}}), desde Asistodo queremos informarte que tenés cuotas o saldos pendientes. Comunicate por WhatsApp al 1176560109 para recibir asesoramiento y regularizar.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te contactamos de Asistodo para notificarte sobre un importe vencido en tu cuenta. Escribinos al WhatsApp 1176560109 para ponerte al día.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), te escribimos de Asistodo ya que figura un saldo pendiente en nuestros registros. Podés regularizarlo enviando un mensaje de WhatsApp al 1176560109.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), somos del equipo de gestión de cuentas de Asistodo. Registrás una deuda pendiente y podés coordinar su regularización por WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te avisamos desde Asistodo que observamos un saldo pendiente a tu nombre. Para regularizar tu cuenta, envianos un WhatsApp al 1176560109.',
  '{{nombre}} {{apellido}} (Doc. {{documento}}), te contactamos por parte de Asistodo porque tu cuenta presenta un importe impago. Te pedimos comunicarte al WhatsApp 1176560109 para regularizarlo.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), desde el área de administración de Asistodo te recordamos que hay una deuda pendiente en tu cuenta. Escribinos por WhatsApp al 1176560109 para ver cómo regularizar.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), te informamos que en Asistodo figura un saldo pendiente de regularización. Podés contactarte vía WhatsApp al 1176560109 para resolverlo.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), nos comunicamos de Asistodo para recordarte que contás con un importe pendiente. Regularizá tu situación enviando un WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te escribimos desde Asistodo para ponerte al tanto de un saldo pendiente en tu cuenta. Podés escribirnos al WhatsApp 1176560109 para coordinar el pago.',
  '{{nombre}} {{apellido}} (Doc. {{documento}}), en nuestros registros de Asistodo figura una deuda pendiente. Para recibir los datos de pago y regularizar, envianos un WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), te saludamos de Asistodo. Tu cuenta registra un pago pendiente; te invitamos a regularizarlo comunicándote por WhatsApp al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), le informamos desde Asistodo que registra un saldo pendiente. Para regularizar su situación, por favor envíe un mensaje de WhatsApp al 1176560109.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), te escribimos de Asistodo por un saldo pendiente en tu estado de cuenta. Comunicate al WhatsApp 1176560109 y te ayudamos a regularizarlo.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), desde Asistodo te notificamos que tenés un pago pendiente registrado. Podés regularizar tu deuda escribiéndonos por WhatsApp al 1176560109.',
  '{{nombre}} {{apellido}} (Doc. {{documento}}), nos comunicamos desde Asistodo para recordarte un saldo impago en tu cuenta. Por favor enviá un WhatsApp al 1176560109 para regularizarlo.',
  'Le solicitamos {{nombre}} {{apellido}} (Doc. {{documento}}) se contacte con Asistodo al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), le solicitamos por favor comunicarse con Asistodo por teléfono o WhatsApp al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), desde Asistodo le pedimos que se ponga en contacto al 1176560109.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), necesitamos que se comunique con el equipo de Asistodo al 1176560109.',
  '{{nombre}} {{apellido}} (Doc. {{documento}}), le solicitamos a la brevedad contactarse con Asistodo vía WhatsApp o teléfono al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), desde Asistodo requerimos que se comunique con nosotros al 1176560109.',
  'Sr./Sra. {{nombre}} {{apellido}} (Doc. {{documento}}), le solicitamos comunicarse con Asistodo enviando un WhatsApp o llamando al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), por favor contáctese con Asistodo al 1176560109 para revisar su cuenta.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), le pedimos que se comunique con Asistodo al 1176560109 por una gestión pendiente en su cuenta.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), le solicitamos ponerse en contacto con Asistodo por WhatsApp o teléfono al 1176560109.',
  'Sr./Sra. {{nombre}} {{apellido}} (Doc. {{documento}}), no se quede sin acceder a sus servicios contratados en Asistodo. Comuníquese por tel. o WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), para no perder el acceso a sus servicios contratados con Asistodo, comuníquese por teléfono o WhatsApp al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), evite inconvenientes con sus servicios contratados de Asistodo comunicándose por tel. o WhatsApp al 1176560109.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), mantenga activos sus servicios contratados con Asistodo. Escríbanos por WhatsApp o llame al 1176560109.',
  '{{nombre}} {{apellido}} (Doc. {{documento}}), no se quede sin sus servicios contratados de Asistodo. Por favor comuníquese por teléfono o WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), le recordamos desde Asistodo que para continuar accediendo a sus servicios contratados debe comunicarse al 1176560109 (tel. o WhatsApp).',
  'Sr./Sra. {{nombre}} {{apellido}} (Doc. {{documento}}), asegure la continuidad de sus servicios contratados con Asistodo comunicándose por WhatsApp o teléfono al 1176560109.',
  'Estimado/a {{nombre}} {{apellido}} (Doc. {{documento}}), desde Asistodo le avisamos para que no se quede sin sus servicios contratados. Comuníquese por tel. o WhatsApp al 1176560109.',
  'Buen día {{nombre}} {{apellido}} (Doc. {{documento}}), para seguir disfrutando de sus servicios contratados en Asistodo sin interrupciones, contáctese por teléfono o WhatsApp al 1176560109.',
  'Hola {{nombre}} {{apellido}} (Doc. {{documento}}), no pierda acceso a sus servicios contratados de Asistodo; comuníquese con nosotros por tel. o WhatsApp al 1176560109.',
];

export const FALLBACK_DEFAULT_MESSAGE_TEMPLATE = DEFAULT_MESSAGE_VARIANTS.join('\n---\n');

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  HOST: z.string().default('0.0.0.0'),
  DATABASE_PATH: z.string().default('./data/app/masivos.db'),
  TZ: z.string().default('America/Argentina/Buenos_Aires'),

  WAHA_BASE_URL: z.string().url().default('http://localhost:3000'),
  WAHA_API_KEY: z.string().default(''),
  WAHA_SESSION: z.string().min(1).default('default'),
  WAHA_WEBHOOK_HMAC_KEY: z.string().default(''),
  WAHA_TIMEOUT_MS: z.coerce.number().int().min(5000).default(60000),

  DEFAULT_COUNTRY_CODE: z.string().default('549'),
  DEFAULT_MESSAGE_TEMPLATE: z.string().default(FALLBACK_DEFAULT_MESSAGE_TEMPLATE),

  WORKER_MIN_DELAY_MS: z.coerce.number().int().min(0).default(20000),
  WORKER_MAX_DELAY_MS: z.coerce.number().int().min(0).default(60000),
  WORKER_SESSION_WARMUP_MS: z.coerce.number().int().min(0).default(300000),
  WORKER_POLL_INTERVAL_MS: z.coerce.number().int().min(200).default(3000),
  WORKER_CHUNK_SIZE: z.coerce.number().int().min(1).default(25),
  WORKER_CHUNK_PAUSE_MIN_MS: z.coerce.number().int().min(0).default(2700000),
  WORKER_CHUNK_PAUSE_MAX_MS: z.coerce.number().int().min(0).default(3600000),
  WORKER_DAILY_LIMIT: z.coerce.number().int().min(1).default(125),
  WORKER_SUGGESTED_BATCH_SIZE: z.coerce.number().int().min(1).default(25),
  WORKER_MAX_BATCH_SIZE: z.coerce.number().int().min(1).default(4000),
  WORKER_ENABLED: z
    .string()
    .default('true')
    .transform((v) => v.toLowerCase() !== 'false' && v !== '0'),

  BUSINESS_HOURS_ENABLED: z
    .string()
    .default('true')
    .transform((v) => v.toLowerCase() !== 'false' && v !== '0'),
  BUSINESS_HOURS_START: z
    .string()
    .regex(/^\d{2}:\d{2}$/)
    .default('09:00'),
  BUSINESS_HOURS_END: z
    .string()
    .regex(/^\d{2}:\d{2}$/)
    .default('19:00'),
  BUSINESS_ALLOWED_DAYS: z.string().default('1,2,3,4,5,6'),

  AUTH_REQUIRED: z
    .string()
    .default('false')
    .transform((v) => v.toLowerCase() === 'true' || v === '1'),
  ADMIN_API_TOKEN: z.string().default(''),
  SSO_SECRET: z.string().default(''),
  SSO_MAX_TTL_SECONDS: z.coerce.number().int().min(10).max(600).default(300),
  SSO_ALLOWED_ISSUER: z.string().default(''),
});

export interface AppConfig {
  nodeEnv: 'development' | 'test' | 'production';
  port: number;
  host: string;
  databasePath: string;
  timezone: string;
  wahaBaseUrl: string;
  wahaApiKey: string;
  wahaSession: string;
  wahaWebhookHmacKey: string;
  wahaTimeoutMs: number;
  defaultCountryCode: string;
  defaultMessageTemplate: string;
  workerMinDelayMs: number;
  workerMaxDelayMs: number;
  workerSessionWarmupMs: number;
  workerPollIntervalMs: number;
  workerChunkSize: number;
  workerChunkPauseMinMs: number;
  workerChunkPauseMaxMs: number;
  workerDailyLimit: number;
  workerSuggestedBatchSize: number;
  workerMaxBatchSize: number;
  workerEnabled: boolean;
  businessHoursEnabled: boolean;
  businessHoursStart: string;
  businessHoursEnd: string;
  businessAllowedDays: number[];
  authRequired: boolean;
  adminApiToken: string;
  ssoSecret: string;
  ssoMaxTtlSeconds: number;
  ssoAllowedIssuer: string;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.parse(env);
  if (
    parsed.AUTH_REQUIRED &&
    (!parsed.ADMIN_API_TOKEN.trim() ||
      parsed.ADMIN_API_TOKEN.trim() === 'cambia_esta_clave_de_acceso')
  ) {
    throw new Error(
      'AUTH_REQUIRED=true exige configurar un ADMIN_API_TOKEN seguro y distinto del placeholder en .env.'
    );
  }
  const minDelay = parsed.WORKER_MIN_DELAY_MS;
  const maxDelay = Math.max(minDelay, parsed.WORKER_MAX_DELAY_MS);
  const chunkPauseMin = parsed.WORKER_CHUNK_PAUSE_MIN_MS;
  const chunkPauseMax = Math.max(chunkPauseMin, parsed.WORKER_CHUNK_PAUSE_MAX_MS);
  const maxBatchSize = Math.max(
    parsed.WORKER_SUGGESTED_BATCH_SIZE,
    parsed.WORKER_MAX_BATCH_SIZE
  );

  const allowedDays = parsed.BUSINESS_ALLOWED_DAYS.split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isInteger(n) && n >= 0 && n <= 6);

  return {
    nodeEnv: parsed.NODE_ENV,
    port: parsed.PORT,
    host: parsed.HOST,
    databasePath: parsed.DATABASE_PATH,
    timezone: parsed.TZ,
    wahaBaseUrl: parsed.WAHA_BASE_URL.replace(/\/+$/, ''),
    wahaApiKey: parsed.WAHA_API_KEY,
    wahaSession: parsed.WAHA_SESSION,
    wahaWebhookHmacKey: parsed.WAHA_WEBHOOK_HMAC_KEY,
    wahaTimeoutMs: parsed.WAHA_TIMEOUT_MS,
    defaultCountryCode: parsed.DEFAULT_COUNTRY_CODE.replace(/\D/g, ''),
    defaultMessageTemplate:
      parsed.DEFAULT_MESSAGE_TEMPLATE.trim() || FALLBACK_DEFAULT_MESSAGE_TEMPLATE,
    workerMinDelayMs: minDelay,
    workerMaxDelayMs: maxDelay,
    workerSessionWarmupMs: parsed.WORKER_SESSION_WARMUP_MS,
    workerPollIntervalMs: parsed.WORKER_POLL_INTERVAL_MS,
    workerChunkSize: parsed.WORKER_CHUNK_SIZE,
    workerChunkPauseMinMs: chunkPauseMin,
    workerChunkPauseMaxMs: chunkPauseMax,
    workerDailyLimit: parsed.WORKER_DAILY_LIMIT,
    workerSuggestedBatchSize: parsed.WORKER_SUGGESTED_BATCH_SIZE,
    workerMaxBatchSize: maxBatchSize,
    workerEnabled: parsed.WORKER_ENABLED,
    businessHoursEnabled: parsed.BUSINESS_HOURS_ENABLED,
    businessHoursStart: parsed.BUSINESS_HOURS_START,
    businessHoursEnd: parsed.BUSINESS_HOURS_END,
    businessAllowedDays: allowedDays.length > 0 ? allowedDays : [1, 2, 3, 4, 5, 6],
    authRequired: parsed.AUTH_REQUIRED,
    adminApiToken: parsed.ADMIN_API_TOKEN,
    ssoSecret: parsed.SSO_SECRET.trim(),
    ssoMaxTtlSeconds: parsed.SSO_MAX_TTL_SECONDS,
    ssoAllowedIssuer: parsed.SSO_ALLOWED_ISSUER.trim(),
  };
}
