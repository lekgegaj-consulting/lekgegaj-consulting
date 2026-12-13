import { Site, meta } from '@/components/Site'

export const metadata = meta('en', 'about')
export default function Page() {
  return <Site lang="en" page="about" />
}
