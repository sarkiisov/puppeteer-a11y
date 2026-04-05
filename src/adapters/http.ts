import express from 'express'
import { runPageChecks, screenshotPage } from '../core'
import { env } from '../env'

export async function startHttp() {
  const app = express()
  app.use(express.json())

  app.get('/run', async (req, res) => {
    const { url } = req.query
    if (!url || typeof url !== 'string')
      return res.status(400).json({ error: 'url query param required' })

    try {
      res.json(await runPageChecks(url))
    } catch (err) {
      res.status(500).json({ error: String(err) })
    }
  })

  app.get('/screenshot', async (req, res) => {
    const { url, output = 'screenshot.png' } = req.query as Record<string, string>

    if (!url) return res.status(400).json({ error: 'url query param required' })

    try {
      res.json({ path: await screenshotPage(url, output) })
    } catch (err) {
      res.status(500).json({ error: String(err) })
    }
  })

  app.listen(env.PORT, () => console.log(`HTTP server listening on port ${env.PORT}`))
}
