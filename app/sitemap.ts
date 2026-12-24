import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  // Yahan se 'www.' hata diya gaya hai
  const baseUrl = 'https://smartmoneytools.xyz'

  const pages = [
    ['', 'weekly', 1.0],
    ['/money-tools/', 'weekly', 0.9],
    ['/tools/', 'weekly', 0.9],
    ['/calculator/', 'weekly', 0.9],
    ['/guide/', 'weekly', 0.9],

    ['/about/', 'monthly', 0.6],
    ['/contact/', 'monthly', 0.5],
    ['/terms/', 'yearly', 0.3],
    ['/disclaimer/', 'yearly', 0.4],
    ['/privacy-policy/', 'yearly', 0.4],

    ['/financial-regret/', 'monthly', 0.8],
    ['/money-leak-detector/', 'monthly', 0.8],
    ['/money-time-machine/', 'monthly', 0.8],
    ['/moneyfuture/', 'monthly', 0.8],
    ['/one-rupee-challenge/', 'monthly', 0.8],

    ['/fd-calculator/', 'monthly', 0.8],
    ['/rd-calculator/', 'monthly', 0.8],
    ['/simple-interest/', 'monthly', 0.8],
    ['/compound-interest/', 'monthly', 0.8],
    ['/sip-calculator/', 'monthly', 0.9],
    ['/lumpsum-calculator/', 'monthly', 0.8],
    ['/cagr-calculator/', 'monthly', 0.8],
    ['/ppf-calculator/', 'monthly', 0.8],

    ['/emi-calculator/', 'monthly', 0.9],
    ['/home-loan/', 'monthly', 0.8],
    ['/personal-loan/', 'monthly', 0.8],
    ['/car-loan/', 'monthly', 0.8],

    ['/gst-calculator/', 'monthly', 0.8],
    ['/percentage-calculator/', 'monthly', 0.8],
    ['/age-calculator/', 'monthly', 0.7],

    ['/compare/', 'monthly', 0.8],
    ['/compare/fd-vs-sip/', 'monthly', 0.7],
    ['/compare/sip-vs-lumpsum/', 'monthly', 0.7],
    ['/compare/ppf-vs-sip/', 'monthly', 0.7],
  ] as const

  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }))
}
