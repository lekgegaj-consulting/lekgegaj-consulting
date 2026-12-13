import { Site, meta } from '@/components/Site'
import { catalog } from '@/lib/content'
type Props = { params: { slug: string } }
export const dynamicParams = false
export const generateStaticParams = () =>
  catalog.insights.map(({ slug }) => ({ slug }))
export const generateMetadata = ({ params }: Props) =>
  meta('en', 'insights', params.slug)
export default function Page({ params }: Props) {
  return <Site lang="en" page="insights" slug={params.slug} />
}
