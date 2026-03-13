import "@/styles/globals.css";
import "@/styles/lines.css";
import "@/styles/ham.css";
import { cn } from "@/lib/utils";
import { type Metadata } from "next";
import Script from "next/script";
import {
  Open_Sans,
  Lora,
  Birthstone,
  Inter,
  Sofia_Sans_Extra_Condensed,
  Nunito_Sans,
  Playfair_Display,
} from "next/font/google";
import Providers from "@/app/Providers";
import ChatbotWidget from "@/components/ChatbotWidget";
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'

export const metadata: Metadata = {
  title:
    "SDK Bar • Restaurant Manchester | Mediterranean-Inspired Dining & Cocktails",
  description:
    "SDK Bar • Restaurant is where dining flows seamlessly into nightlife. Enjoy Mediterranean-inspired halal sharing plates, wagyu steak, and creative cocktails in a vibrant Manchester setting with live music and a southwest-facing terrace.",
  keywords:
    "SDK Manchester, SDK Bar, Mediterranean restaurant Manchester, halal dining Manchester, meze sharing plates, wagyu steak Manchester, cocktail bar Manchester, live music restaurant, terrace dining Manchester, Q-Park validated parking",
  authors: [{ name: "SDK Bar & Restaurant" }],
  creator: "SDK Bar & Restaurant",
  publisher: "SDK Bar & Restaurant",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: [
    { rel: "icon", url: "/images/home/hero/logo.png", sizes: "16x16" },
    { rel: "icon", url: "/images/home/hero/logo.png", sizes: "32x32" },
    {
      rel: "apple-touch-icon",
      url: "/images/home/hero/logo.png",
      sizes: "180x180",
    },
  ],
  manifest: "/manifest.json",
  openGraph: {
    title: "SDK Bar • Restaurant Manchester | Mediterranean Dining & Nightlife",
    description:
      "SDK Bar • Restaurant is where dining flows seamlessly into nightlife. Indulge in halal Mediterranean-inspired sharing plates, premium cocktails, and live music till late in Manchester.",
    url: "https://sdk-bar.restaurant",
    siteName: "SDK Bar & Restaurant",
    images: [
      {
        url: "https://sdk-bar.restaurant/images/home/story/1.jpg",
        width: 1200,
        height: 630,
        alt: "SDK Bar & Restaurant Manchester - Mediterranean Dining & Cocktails",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SDK Bar • Restaurant Manchester | Dining Meets Nightlife",
    description:
      "Where dining flows into nightlife. Mediterranean-inspired halal sharing plates, wagyu steak & cocktails with live DJ and terrace vibes in Manchester.",
    images: ["https://sdk-bar.restaurant/images/home/story/1.jpg"],
  },
  alternates: {
    canonical: "https://sdk-bar.restaurant",
  },
  category: "restaurant",
  other: {
    "geo.placename": "Manchester",
    "geo.region": "GB-MAN",
    "og:type": "restaurant",
  },
};

const birthstone = Birthstone({
  subsets: ["latin"],
  variable: "--font-birthstone",
  weight: ["400"],
});
const sofia_sans = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-sofia_sans",
  weight: ["400"],
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400"],
});
const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600", "700"],
});
const open_sans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open_sans",
  weight: ["400", "500", "600", "700", "800"],
});
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-nunito-sans",
});
const playfair_display = Playfair_Display({
  subsets: ["latin"],
  weight: [ "400", "600", "700", "800"],
  variable: "--font-playfair_display",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "SDK Bar & Restaurant",
    image: "https://sdk-bar.restaurant/images/home/hero/logo.png",
    url: "https://sdk-bar.restaurant",
    priceRange: "£££",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Manchester",
      addressCountry: "GB",
    },
    servesCuisine: ["Mediterranean", "Contemporary", "Cocktails"],
    acceptsReservations: "True",
    menu: "https://sdk-bar.restaurant/menu",
    description:
      "Mediterranean-style meze from grilled octopus to wagyu steak and truffle chips, everything is made to share. Top-tier mixologists serve timeless classics to unique house creations.",
    hasMenu: {
      "@type": "Menu",
      name: "SDK Menu",
      description:
        "Mediterranean-inspired sharing plates and premium cocktails",
      hasMenuSection: [
        {
          "@type": "MenuSection",
          name: "Featured Dishes",
          hasMenuItem: [
            {
              "@type": "MenuItem",
              name: "Yellowtail tiradito",
              description: "truffle yuzu kosho",
            },
            {
              "@type": "MenuItem",
              name: "Seared Wagyu",
              description: "italian red onion ponzu, micro salad",
            },
            {
              "@type": "MenuItem",
              name: "Grilled Octopus",
              description: "red peppers emulsion, lime oil",
            },
          ],
        },
      ],
    },
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Live Entertainment",
        value: "Live DJ, Sax & Percussion",
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Terrace",
        value: "Southwest-facing terrace",
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Parking",
        value: "Validated Q-Park parking 20 yards from venue",
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Hire",
        value: "Available for birthdays, private dinners, corporate events",
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      {/* <head>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-5M35GXZ6');
            `,
          }}
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XVTR0FDKVV"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-1" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XVTR0FDKVV');
          `}
        </Script>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MSZ0B0QT2F"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-2" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MSZ0B0QT2F');
          `}
        </Script>

        <Script
          id="zoho-salesiq"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var $zoho = $zoho || {};
              $zoho.salesiq = $zoho.salesiq || {
                widgetcode: "siqb44ace7a908927cd8b4324f3bfab161f1f8163fbfaaa7717f12e38fd4c69f8dd",
                values: {},
                ready: function() {}
              };
              var d = document;
              var s = d.createElement("script");
              s.type = "text/javascript";
              s.id = "zsiqscript";
              s.defer = true;
              s.src = "https://salesiq.zoho.eu/widget";
              var t = d.getElementsByTagName("script")[0];
              t.parentNode.insertBefore(s, t);
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="canonical" href="https://sdk-bar.restaurant" />
        <meta name="format-detection" content="telephone=no" />
        <meta property="business:contact_data:locality" content="Manchester" />
        <meta
          property="business:contact_data:country_name"
          content="United Kingdom"
        />
        <meta
          property="og:video"
          content="https://sdk-bar.restaurant/videos/atmosphere.mp4"
        />
      </head> */}

      <head>
        <Script
          id="facebook-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1329847262040869'); 
            fbq('track', 'PageView');
          `,
          }}
        />
      </head>
      
      <body
        className={cn(
          "theme-custom flex min-h-screen font-inter antialiased",
          open_sans.variable,
          inter.variable,
          lora.variable,
          birthstone.variable,
          sofia_sans.variable,
          nunitoSans.variable,
          playfair_display.variable
        )}
      >
        <Providers>{children}</Providers>
        <ChatbotWidget />
        {/* Facebook Pixel Noscript Fallback */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1329847262040869&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
      <GoogleAnalytics gaId="AW-17600293268" />
      <GoogleTagManager gtmId="GTM-5M35GXZ6" />
    </html>
  );
}
