import { Site, meta } from '@/components/Site'

export const metadata = meta('en', 'home')
export default function Page() {
  return <Site lang="en" page="home" />
}
