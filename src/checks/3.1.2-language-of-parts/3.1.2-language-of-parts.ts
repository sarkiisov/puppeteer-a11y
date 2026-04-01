import { ElementHandle } from 'puppeteer-core'
import { PageCheck } from '../../types'
import { detectDominantLanguage, getPrimaryLanguage, isSameLanguage } from '../../utils/language'
import { getElementSelector } from '../../utils/puppeteer'
import { t } from 'i18next'

export default {
  id: '3.1.2',
  name: 'Language of Parts',
  level: 'AA',
  run: async (page) => {
    await page.exposeFunction('getElementSelector', getElementSelector)

    const elementsWithLang = await page.$$eval(
      '[lang]:not(html)',
      /* c8 ignore start */ async (elements) => {
        const results = await Promise.all(
          elements.map(async (element) => {
            return {
              lang: element.getAttribute('lang'),
              text: String(element.textContent),
              selector: await window.getElementSelector(element as unknown as ElementHandle)
            }
          })
        )

        return results.filter((item) => item.lang && item.text.length > 0)
      } /* c8 ignore end */
    )

    await page.removeExposedFunction('getElementSelector')

    if (elementsWithLang.length === 0) {
      return {
        status: 'PASSED',
        details: t('checks.c3_1_2.no_lang_elements.details')
      }
    }

    const issues: Array<{
      declaredLanguage: string
      detectedLanguage: string | null
      text: string
      selector: string
    }> = []

    for (const element of elementsWithLang) {
      const declaredLanguage = getPrimaryLanguage(element.lang!)
      const detectedLanguage = detectDominantLanguage([element.text])

      if (!detectedLanguage) {
        issues.push({
          ...element,
          declaredLanguage,
          detectedLanguage: null
        })
        continue
      }

      if (!isSameLanguage(declaredLanguage, detectedLanguage)) {
        issues.push({
          ...element,
          declaredLanguage,
          detectedLanguage
        })
      }
    }

    if (issues.length > 0) {
      return {
        status: 'REVIEW_NEEDED',
        details: issues,
        recommendations: t('checks.c3_1_2.has_language_mismatches.recommendations')
      }
    }

    return {
      status: 'PASSED',
      details: t('checks.c3_1_2.no_language_mismatches.details')
    }
  }
} satisfies PageCheck
