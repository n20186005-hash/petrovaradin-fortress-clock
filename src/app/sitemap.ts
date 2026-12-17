import type { MetadataRoute } from 'next';
import { places } from '@/data/nearby';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = 'https://www.petrovaradinfortressclock.com';
  const paths = ['', '/nearby', ...places.map(({ slug }) => `/nearby/${slug}`)];
  return paths.flatMap((path) => {
    const zh = origin + (path || '/');
    const en = origin + '/en' + path;
    return [zh, en].map((url) => ({
      url,
      alternates: { languages: { zh, en, 'x-default': zh } },
    }));
  });
}
