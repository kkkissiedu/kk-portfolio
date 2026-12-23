import { MetadataRoute } from 'next';

// Only routes this site actually serves. The structural-engineering and
// 3d-design cards in Projects.tsx link out to theanthracite.com
// (/work/architectural-structural and /work/sculptor), so those two paths
// were deliberately removed from this app and return 404. Listing them here
// handed search engines two dead URLs. Do not add them back.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://kwabenakissiedu.com';
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/work/ml-research`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/gallery`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
