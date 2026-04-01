import { t } from 'i18next'
import { PageCheck } from '../../types'
import { detectDominantLanguage, getPrimaryLanguage, isSameLanguage } from '../../utils/language'

export default {
  id: '3.1.1',
  name: 'Language of Page',
  level: 'A',
  run: async (page) => {
    const htmlLanguage = await page.$eval(
      'html',
      /* c8 ignore start */ (element) => element.lang /* c8 ignore end */
    )

    if (!htmlLanguage) {
      return {
        status: 'FAILED',
        details: t('checks.c3_1_1.no_lang_attribute.details'),
        recommendations: t('checks.c3_1_1.no_lang_attribute.recommendations')
      }
    }

    const texts = await page.$$eval(
      'p, h1, h2, h3, h4, h5, h6, li, span, div',
      /* c8 ignore start */ (elements) =>
        elements.map((element) => element.innerText).filter((t) => t.trim().length > 0)
      /* c8 ignore end */
    )

    const primaryHtmlLanguage = getPrimaryLanguage(htmlLanguage)
    const dominantLanguage = detectDominantLanguage(texts)

    if (!dominantLanguage) {
      return {
        status: 'REVIEW_NEEDED',
        details: t('checks.c3_1_1.undetectable_language.details'),
        recommendations: t('checks.c3_1_1.undetectable_language.recommendations')
      }
    }

    if (!isSameLanguage(primaryHtmlLanguage, dominantLanguage)) {
      return {
        status: 'REVIEW_NEEDED',
        details: { htmlLanguage, dominantLanguage },
        recommendations: t('checks.c3_1_1.language_mismatch.recommendations', { dominantLanguage })
      }
    }

    return {
      status: 'PASSED',
      details: { htmlLanguage, dominantLanguage }
    }
  }
} satisfies PageCheck
