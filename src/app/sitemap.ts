import { base, pages, path } from '@/lib/site'
import { practices, practicePath } from '@/lib/practices'
export default function sitemap(){return (['en','sq'] as const).flatMap(lang=>[...pages.map(p=>({url:base+path(lang,p)})),...practices.map(p=>({url:base+practicePath(lang,p[0])}))])}
