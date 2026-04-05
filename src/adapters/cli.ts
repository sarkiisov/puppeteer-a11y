import path from 'node:path'
import { program } from 'commander'
import { runPageChecks, screenshotPage } from '../core'

export async function startCli() {
  program.name('puppeteer-a11y').option('-l, --lang <lang>', 'language: ru or en')

  program
    .command('run')
    .argument('<url>')
    .action(async (url: string) => {
      const results = await runPageChecks(url)
      console.log(JSON.stringify(results, null, 2))
    })

  program
    .command('screenshot')
    .argument('<url>')
    .option('-o, --output <file>', 'Output file', 'screenshot.png')
    .action(async (url: string, options: { output: string }) => {
      const outputPath = path.resolve(options.output)
      await screenshotPage(url, outputPath)
      console.log(`Screenshot saved to ${outputPath}`)
    })

  program.parse(process.argv)

  return program.opts()
}
