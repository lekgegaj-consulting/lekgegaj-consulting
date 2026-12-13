import { base, pages, path } from '@/lib/site'
export default function sitemap() {
  return pages.flatMap((page) =>
    (['en', 'sq'] as const).map((lang) => ({ url: base + path(lang, page) })),
  )
}
