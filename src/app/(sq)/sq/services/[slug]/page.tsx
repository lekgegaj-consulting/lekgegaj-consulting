import { Practice, practiceMeta } from '@/components/Practice'
import { practices } from '@/lib/practices'
export function generateStaticParams(){return practices.map(p=>({slug:p[0]}))}
export function generateMetadata({params}:{params:{slug:string}}){return practiceMeta('sq',params.slug)}
export default function Page({params}:{params:{slug:string}}){return <Practice lang="sq" slug={params.slug}/>}
