import i18next from 'i18next'
import FsBackend from 'i18next-fs-backend'
import { parse } from 'yaml'
import path from 'node:path'

export async function initI18next(lng?: string) {
  await i18next.use(FsBackend).init({
    lng,
    fallbackLng: 'ru',
    backend: {
      loadPath: path.join(__dirname, '../locales/{{lng}}/{{ns}}.yaml'),
      parse: (data: string) => parse(data)
    }
  })

  return i18next.t.bind(i18next)
}
