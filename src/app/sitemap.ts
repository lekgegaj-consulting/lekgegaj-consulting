import { base, pages, path, Page } from '@/lib/site'
import { catalog } from '@/lib/content'
export default function sitemap() {
  function urls(page: Page, slug?: string) {
    return (['sq', 'en'] as const).map((lang) => ({
      url: base + path(lang, page, slug),
    }))
  }
  return [
    ...pages.flatMap((p) => urls(p)),
    ...(['services', 'insights'] as const).flatMap((p) =>
      catalog[p].flatMap((item) => urls(p, item.slug)),
    ),
  ]
}
