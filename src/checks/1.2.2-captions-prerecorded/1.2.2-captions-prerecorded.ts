import { ElementHandle } from 'puppeteer-core'
import { PageCheck } from '../../types'
import { getElementSelector } from '../../utils/puppeteer'
import { t } from 'i18next'

export default {
  id: '1.2.2',
  name: 'Captions (Prerecorded)',
  level: 'A',
  run: async (page) => {
    await page.exposeFunction('getElementSelector', getElementSelector)

    const videosWithoutCaptions = await page.evaluate(
      /* c8 ignore start */ async () => {
        const videos = Array.from(document.querySelectorAll('video'))
        const filtered = videos.filter(
          (video) =>
            !Array.from(video.querySelectorAll('track')).some((track) => track.kind === 'captions')
        )

        return Promise.all(
          filtered.map(async (element) => ({
            src: element.src,
            selector: await window.getElementSelector(element as unknown as ElementHandle)
          }))
        )
      } /* c8 ignore end */
    )

    await page.removeExposedFunction('getElementSelector')

    if (videosWithoutCaptions.length > 0) {
      return {
        status: 'REVIEW_NEEDED',
        details: videosWithoutCaptions,
        recommendations: t('checks.c1_2_2.has_videos_without_captions.recommendations')
      }
    }

    return {
      status: 'REVIEW_NEEDED',
      details: t('checks.c1_2_2.no_videos_without_captions.details'),
      recommendations: t('checks.c1_2_2.no_videos_without_captions.recommendations')
    }
  }
} satisfies PageCheck
