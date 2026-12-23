import { getSitemapEntries } from '@/lib/sitemap-entries';

export const dynamic = 'force-static';

export default function sitemap() {
  return getSitemapEntries();
}
