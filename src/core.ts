import { launchBrowser } from './browser'
import checks from './checks'
import { runPageChecks as runChecksUtil } from './utils/check'
import { RunPageChecksResult } from './types'

export async function runPageChecks(url: string): Promise<RunPageChecksResult> {
  const browser = await launchBrowser()
  const page = await browser.newPage()
  await page.goto(url, { waitUntil: 'networkidle2' })
  const results = await runChecksUtil(page, checks)
  await browser.close()
  return results
}

export async function screenshotPage(url: string, outputPath: string): Promise<string> {
  const browser = await launchBrowser()
  const page = await browser.newPage()
  await page.goto(url, { waitUntil: 'networkidle2' })
  await page.screenshot({ path: outputPath })
  await browser.close()
  return outputPath
}
