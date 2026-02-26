import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { Providers } from '@/components/Providers'
import siteConfig from '@/config/site.config.json'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  metadataBase: new URL(siteConfig.website),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.website,
    siteName: siteConfig.company,
    images: [{ url: siteConfig.seo.openGraphImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.seo.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.className} antialiased bg-brand-black text-white overflow-x-hidden`}>
        <Providers>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </Providers>

        {/* OneSignal Push Notifications */}
        {siteConfig.oneSignalAppId && siteConfig.oneSignalAppId !== 'YOUR_ONESIGNAL_APP_ID' && (
          <Script id="onesignal-init" strategy="afterInteractive">
            {`
              window.OneSignalDeferred = window.OneSignalDeferred || [];
              OneSignalDeferred.push(async function(OneSignal) {
                await OneSignal.init({
                  appId: "${siteConfig.oneSignalAppId}",
                  notifyButton: { enable: true },
                });
              });
            `}
          </Script>
        )}
        <Script
          src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
          strategy="afterInteractive"
        />

        {/* JSON-LD Organization Schema */}
        <Script id="org-schema" type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: siteConfig.company,
            url: siteConfig.website,
            logo: `${siteConfig.website}${siteConfig.logo}`,
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: siteConfig.phone,
              contactType: 'customer service',
              email: siteConfig.email,
            },
            sameAs: Object.values(siteConfig.social),
          })}
        </Script>
      </body>
    </html>
  )
}
