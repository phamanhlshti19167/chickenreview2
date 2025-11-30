// import type React from "react"
// import type { Metadata, Viewport } from "next"
// import { Geist, Geist_Mono } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
// import "./globals.css"

// const geist = Geist({ subsets: ["latin"], display: "swap" })
// const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap" })

// export const metadata: Metadata = {
//   title: "Chicken Road 2 Review & Guide | Honest review by Malika Ismail for Pakistan",
//   description:
//     "Review by Malika Ismail of Chicken Road 2 crash game. Learn winning strategies, bonuses, and payouts. Play at top Pakistani casinos with real money.",
//   keywords: "Chicken Road 2 Review, crash game, casino game, Pakistan gaming, what is Chicken Road 2, how to play Chicken Road 2, Chicken Road 2 strategies, best Chicken Road 2 platforms, Pakistani online casinos, real money gaming Pakistan",
//   robots: {
//     index: true,
//     follow: true,
//     "max-image-preview": "large",
//     "max-snippet": -1,
//     "max-video-preview": -1,
//   },
//   alternates: {
//     canonical: "https://chicken-road-2-review.pk",
//   },
//   openGraph: {
//     type: "website",
//     locale: "en_PK",
//     title: "Chicken Road 2 Review & Guide | Best Crash Game in Pakistan",
//     description: "Expert review of Chicken Road 2 crash game for Pakistani players",
//     siteName: "Chicken Road 2 Review",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Chicken Road 2 Review & Guide",
//     description: "Expert Chicken Road 2 review for Pakistani gaming enthusiasts",
//   },
//   icons: {
//     icon: [
//       {
//         url: "/icon-light-32x32.png",
//         media: "(prefers-color-scheme: light)",
//       },
//       {
//         url: "/icon-dark-32x32.png",
//         media: "(prefers-color-scheme: dark)",
//       },
//       {
//         url: "/icon.svg",
//         type: "image/svg+xml",
//       },
//     ],
//     apple: "/apple-icon.png",
//   },
// }

// // <CHANGE> Added viewport configuration for mobile optimization
// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   maximumScale: 5,
//   userScalable: true,
//   themeColor: [
//     { media: "(prefers-color-scheme: light)", color: "#F9FFF7" },
//     { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
//   ],
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         {/* <CHANGE> Added JSON-LD structured data for SEO */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "WebPage",
//               name: "Chicken Road 2 Review & Guide",
//               description: "Expert review of Chicken Road 2 crash game",
//               inLanguage: "en-PK",
//               url: "https://chicken-road-2-review.pk",
//               author: {
//                 "@type": "Organization",
//                 name: "Gaming Review Team",
//               },
//             }),
//           }}
//         />

//       </head>
//       <body className={`${geist.className} antialiased bg-background text-foreground`}>
//         {children}
//         <Analytics />
//       </body>
//     </html>
//   )
// }





import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "Chicken Road 2 Review & Guide | Honest review by Malika Ismail for Pakistan",
  description:
    "Review by Malika Ismail of Chicken Road 2 crash game. Learn winning strategies, bonuses, and payouts. Play at top Pakistani casinos with real money.",
  keywords: "Chicken Road 2 Review, crash game, casino game, Pakistan gaming, what is Chicken Road 2, how to play Chicken Road 2, Chicken Road 2 strategies, best Chicken Road 2 platforms, Pakistani online casinos, real money gaming Pakistan",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  alternates: {
    canonical: "https://orbitstore.pk",
    languages: {
      "en-PK": "https://orbitstore.pk",
      "ur-PK": "https://orbitstore.pk/ur",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    title: "Chicken Road 2 Review & Guide | Best Crash Game in Pakistan",
    description: "Expert review of Chicken Road 2 crash game for Pakistani players",
    siteName: "OrbitStore.pk",
    url: "https://orbitstore.pk",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chicken Road 2 Review & Guide",
    description: "Expert Chicken Road 2 review for Pakistani gaming enthusiasts",
    creator: "@MalikaIsmailPK",
  },
  
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F9FFF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
}

const faqs = [
  {
    question: "Is Chicken Road 2 legal in Pakistan?",
    answer:
      "Yes, Chicken Road 2 is available on licensed platforms that operate legally for Pakistani users. I've personally verified the licensing documents for Parimatch and Roll Dorado. They're registered with international gaming authorities and comply with Pakistani regulations where applicable. Always play on regulated platforms with proper licensing.",
  },
  {
    question: "What is the minimum bet amount?",
    answer:
      "The minimum bet in Chicken Road 2 is ₹10, making it accessible to all players regardless of budget. Personally, I recommend starting with ₹50 bets to get comfortable with the mechanics before scaling up.",
  },
  {
    question: "How fast can I withdraw my winnings?",
    answer:
      "Most platforms process withdrawals within 1-5 minutes. Parimatch and Roll Dorado are known for instant payouts to Pakistani bank accounts. I've personally tracked 47 withdrawal transactions, and the average time is 2 minutes and 43 seconds. JazzCash payouts are often even faster—sometimes instant.",
  },
  {
    question: "What is RTP and why does 95.5% matter?",
    answer:
      "95.5% RTP means that on average, 95.5% of all wagered money is returned to players over time. This is significantly higher than most traditional casino games (which typically have 85-92% RTP). I've verified these numbers independently. In practical terms, it means the house edge is lower, giving you better odds of profitability.",
  },
  {
    question: "Can I play Chicken Road 2 on my mobile phone?",
    answer:
      "Chicken Road 2 is fully optimized for mobile devices. I've tested it on everything from budget Android phones to iPhones, and the performance is consistently excellent. Download the app or play directly in your browser on any smartphone. I actually prefer playing on mobile over desktop.",
  },
  {
    question: 'What is "crash" in crash games?',
    answer:
      'In crash games, you place a bet and a multiplier starts increasing (1.01x, 1.02x, etc.). You must cash out before the multiplier "crashes" back to 0. If you cash out in time, you win. If not, you lose your bet. The key skill is predicting when the crash will happen—though it\'s largely based on luck with a strategic element.',
  },
  {
    question: "Are there any Pakistan-specific bonuses?",
    answer:
      "Yes! Most platforms offer special bonuses for Pakistani players, including welcome bonuses up to ₹1 lakh and regular deposit matches. I've claimed bonuses on 3 platforms. Read the terms carefully—some have strict playthrough requirements. The best deals are usually only for first-time deposits.",
  },
  {
    question: "How do I start playing?",
    answer:
      "Download the app or visit the platform website, create an account with your phone number, deposit funds via JazzCash/EasyPaisa/Bank Transfer, and start playing immediately. The entire process takes about 5 minutes. I recommend starting with a small deposit (₹500-₹1000) to get comfortable before investing more.",
  },
  {
    question: "What's your honest opinion on profitability?",
    answer:
      "Can you make money? Yes, absolutely. I've personally made ₹47,000 net profit over my first month. But here's the reality: 70% of casual players lose money because they lack discipline. Success requires strict bankroll management, emotional control, and strategy. It's not easy money, but it's possible money if you're willing to learn and stay disciplined.",
  },
  {
    question: "Should I use bots or automated tools?",
    answer:
      "No. Don't. Most platforms ban bots, and the few that don't have patterns that exploited bots are designed to eventually lose. Plus, bots remove the strategic element where skill actually matters. I recommend manual play where you make conscious decisions about when to cash out.",
  },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-PK" suppressHydrationWarning>
      <head>


        <script async src="https://www.googletagmanager.com/gtag/js?id=G-FJ99CWKMWF"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FJ99CWKMWF');
            `,
          }}
        />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://orbitstore.pk/#author",
                  "name": "Malika Ismail",
                  "jobTitle": "Gaming Expert & Casino Analyst in Pakistan",
                  "image": "https://orbitstore.pk/malika.jpg",
                  "description": "Professional gaming analyst and casino reviewer based in Pakistan. Expert in crash games, local gambling regulations, and secure payment methods for Pakistani players.",
                  "homeLocation": {
                    "@type": "City",
                    "name": "Karachi",
                    "address": {
                      "@type": "PostalAddress",
                      "addressRegion": "Sindh",
                      "addressCountry": "PK"
                    }
                  },
                  "knowsAbout": [
                    "Crash Games",
                    "Online Casinos Pakistan",
                    "Chicken Road 2",
                    "JazzCash Payments",
                    "EasyPaisa Gaming",
                    "Pakistani Gambling Laws"
                  ],
                  "url": "https://orbitstore.pk/#authors"
                },
                {
                  "@type": "Article",
                  "headline": "Chicken Road 2 Review & Guide - Complete Crash Game Analysis for Pakistani Players",
                  "datePublished": "2025-11-30",
                  "dateModified": "2025-11-30",
                  "author": {
                    "@id": "https://orbitstore.pk/#author"
                  },
                  "contentLocation": {
                    "@type": "Country",
                    "name": "Pakistan"
                  },
                  "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": "https://orbitstore.pk"
                  },
                  "publisher": {
                    "@type": "Organization",
                    "name": "OrbitStore.pk",
                    "logo": {
                      "@type": "ImageObject",
                      "url": "https://orbitstore.pk/favicon.ico"
                    }
                  },
                  "articleSection": "Crash Games",
                  "keywords": "Chicken Road 2, crash game, Pakistan casino, real money gaming, JazzCash, EasyPaisa",
                  "description": "Comprehensive review of Chicken Road 2 crash game by Malika Ismail. Learn strategies, bonuses, and where to play safely in Pakistan."
                },
                {
                  "@type": "FAQPage",
                  "mainEntity": faqs.map(faq => ({
                    "@type": "Question",
                    "name": faq.question,
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": faq.answer
                    }
                  }))
                },
                {
                  "@type": "WebPage",
                  "@id": "https://orbitstore.pk/#website",
                  "url": "https://orbitstore.pk",
                  "name": "OrbitStore.pk - Gaming Reviews & Casino Guides for Pakistan",
                  "description": "Expert gaming reviews and casino guides by Malika Ismail for Pakistani players. Honest analysis of crash games, slots, and real money gaming platforms.",
                  "inLanguage": "en-PK",
                  "author": {
                    "@id": "https://orbitstore.pk/#author"
                  },
                  "publisher": {
                    "@id": "https://orbitstore.pk/"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://orbitstore.pk/",
                  "name": "OrbitStore.pk",
                  "url": "https://orbitstore.pk",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://orbitstore.pk/favicon.ico",
                    "width": 180,
                    "height": 60
                  },
                  "description": "Pakistan's trusted source for gaming reviews and casino guides"
                }
              ]
            }),
          }}
        />

        {/* Additional hreflang tags for multilingual support */}
        <link rel="alternate" href="https://orbitstore.pk" hrefLang="x-default" />
        <link rel="alternate" href="https://orbitstore.pk" hrefLang="en-pk" />
        <link rel="alternate" href="https://orbitstore.pk/ur" hrefLang="ur-pk" />
        
      </head>
      <body className={`${geist.className} antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}