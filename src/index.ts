import { initI18next } from './i18next'
import { startCli } from './adapters/cli'
import { startHttp } from './adapters/http'
import { env } from './env'

async function main() {
  await initI18next(env.APP_LANG)

  const startAdapter = {
    http: startHttp,
    cli: startCli
  }[env.ADAPTER]

  await startAdapter()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
