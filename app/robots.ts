import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://daffodilbakery.in/sitemap.xml',
    host: 'https://daffodilbakery.in',
  }
}