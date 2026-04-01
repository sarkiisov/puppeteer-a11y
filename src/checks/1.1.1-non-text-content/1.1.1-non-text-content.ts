import { ElementHandle } from 'puppeteer-core'
import { PageCheck } from '../../types'
import { getElementSelector } from '../../utils/puppeteer'
import { t } from 'i18next'

declare global {
  interface Window {
    getElementSelector: Asynchronous<typeof getElementSelector>
  }
}

export default {
  id: '1.1.1',
  name: 'Non-text Content',
  level: 'A',
  run: async (page) => {
    await page.exposeFunction('getElementSelector', getElementSelector)

    const imagesWithoutAlt = await page.evaluate(
      /* c8 ignore start */ async () => {
        const images = Array.from(document.querySelectorAll('img'))
        const filtered = images.filter((img) => !img.alt || img.alt.trim() === '')

        return Promise.all(
          filtered.map(async (element) => ({
            src: element.src,
            selector: await window.getElementSelector(element as unknown as ElementHandle)
          }))
        )
      } /* c8 ignore end */
    )

    await page.removeExposedFunction('getElementSelector')

    if (imagesWithoutAlt.length) {
      return {
        status: 'FAILED',
        details: imagesWithoutAlt,
        recommendations: t('checks.c1_1_1.has_images_without_alt.recommendations', {
          count: imagesWithoutAlt.length
        })
      }
    }

    return {
      status: 'REVIEW_NEEDED',
      details: t('checks.c1_1_1.no_images_without_alt.details'),
      recommendations: t('checks.c1_1_1.no_images_without_alt.recommendations')
    }
  }
} satisfies PageCheck
