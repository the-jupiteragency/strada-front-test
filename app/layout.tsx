import { Montserrat } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { FavoritesProvider } from "@/contexts/favorites-context";
import { TrackingProvider } from "@/contexts/tracking-context";
import { UtmTracker } from "@/components/shared/utm-tracker";
import { FloatingWhatsApp } from "@/components/shared/floating-whatsapp";
import { baseMetadata } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { Toaster } from "@/components/ui/sonner";
import { SpeedInsights } from "@vercel/speed-insights/next";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
});

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PFR9527H";

export const metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Initialize dataLayer before GTM snippet */}
        <Script id="gtm-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];`}
        </Script>
        {/* Google Tag Manager snippet */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <link
          rel="preconnect"
          href="https://strada-cms-bucket-eu.s3.eu-central-1.amazonaws.com"
          crossOrigin="anonymous"
        />
        <link
          rel="dns-prefetch"
          href="https://strada-cms-bucket-eu.s3.eu-central-1.amazonaws.com"
        />
      </head>
      <body className={`${montserrat.variable} antialiased`}>
        {/* Google Tag Manager (noscript) immediately after opening <body> */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <TrackingProvider>
          <FavoritesProvider>
            <NuqsAdapter>
              <Suspense fallback={null}>
                <UtmTracker />
              </Suspense>
              <Header />
              <main className="flex-1 min-h-screen">{children}</main>
              <SpeedInsights />
              <Footer />
              <FloatingWhatsApp />
              <Toaster />
            </NuqsAdapter>
          </FavoritesProvider>
        </TrackingProvider>
      </body>
    </html>
  );
}

