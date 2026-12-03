import { MetadataRoute } from 'next';
import siteConfig from '@/src/site.config';
import { getPublishedScheduledArticles } from '@/src/lib/scheduled';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseRoutes: MetadataRoute.Sitemap = siteConfig.routes.map((route) => ({
        url: `${siteConfig.baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '/' ? 1.0 : 0.8,
    }));

    const scheduledRoutes: MetadataRoute.Sitemap = getPublishedScheduledArticles().map((item) => ({
        url: `${siteConfig.baseUrl}/${item.slug}/`,
        lastModified: new Date(`${item.publishDate}T08:00:00+08:00`),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    return [...baseRoutes, ...scheduledRoutes];
}
