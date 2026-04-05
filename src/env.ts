import { z } from 'zod'

const ADAPTERS = ['cli', 'http'] as const

const APP_LANGS = ['en', 'ru'] as const

const envSchema = z.object({
  ADAPTER: z.enum(ADAPTERS).default('cli'),
  PUPPETEER_EXECUTABLE_PATH: z.string().min(1),
  PUPPETEER_HEADLESS: z
    .enum(['true', 'false'])
    .default('true')
    .transform((value) => value === 'true'),
  PUPPETEER_TIMEOUT_MS: z.string().regex(/^\d+$/).default('30000').transform(Number),
  PUPPETEER_WIDTH: z.string().regex(/^\d+$/).default('800').transform(Number),
  PUPPETEER_HEIGHT: z.string().regex(/^\d+$/).default('600').transform(Number),
  PORT: z.string().regex(/^\d+$/).default('3000').transform(Number),
  APP_LANG: z.enum(APP_LANGS).default('en')
})

export const env = envSchema.parse(process.env)
