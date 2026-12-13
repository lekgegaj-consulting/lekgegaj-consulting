import { Site, meta } from '@/components/Site'
import { catalog } from '@/lib/content'
type Props = { params: { slug: string } }
export const dynamicParams = false
export const generateStaticParams = () =>
  catalog.services.map(({ slug }) => ({ slug }))
export const generateMetadata = ({ params }: Props) =>
  meta('sq', 'services', params.slug)
export default function Page({ params }: Props) {
  return <Site lang="sq" page="services" slug={params.slug} />
}
