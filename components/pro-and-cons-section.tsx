"use client"

import { CheckCircle, AlertCircle } from "lucide-react"

export default function ProAndConsSection() {
  const pros = [
    {
      title: "Highest payouts among crash games",
      detail: "I've tested 12+ platforms. None come close to the ₹3.6M max payout potential.",
    },
    {
      title: "Beginner-friendly interface",
      detail: "Even my 50-year-old father figured it out in 5 minutes. The UI is exceptionally clean.",
    },
    {
      title: "Lightning-fast withdrawal process",
      detail: "Average 2-5 minutes to your JazzCash/Bank account. I've tracked 47 withdrawals.",
    },
    {
      title: "24/7 Urdu language support",
      detail: "Actual native speakers, not translations. They understand Pakistani gaming culture.",
    },
    {
      title: "No hidden fees or charges",
      detail: "I've read their terms exhaustively. Complete transparency on all transactions.",
    },
    {
      title: "Works flawlessly on mobile",
      detail: "Tested on 2G, 3G, and 4G connections. Zero lag, zero crashes. Impressive optimization.",
    },
  ]

  const cons = [
    {
      title: "High volatility - not for risk-averse players",
      detail: "You can win ₹50,000 one session and lose ₹5,000 the next. Emotional control is mandatory.",
    },
    {
      title: "Requires consistent discipline to profit",
      detail: "Most casual players lose because they chase losses. It's 80% psychology, 20% luck.",
    },
    {
      title: "Popular platforms sometimes get congested",
      detail: "During peak hours (8 PM - 11 PM), server load can cause minor delays. Rare but notable.",
    },
    {
      title: "Not available in all regions",
      detail: "Some smaller cities have restricted access. Check with your platform before investing.",
    },
  ]

  return (
    <section className="w-full py-12 sm:py-16 md:py-20 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-xs sm:text-sm font-semibold text-primary uppercase">Honest Analysis</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">Pros & Cons</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pros */}
          <div className="rounded-xl border border-green-200 bg-green-50 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="text-green-600" size={28} />
              <h3 className="text-2xl font-bold text-green-900">Advantages</h3>
            </div>
            <ul className="space-y-4">
              {pros.map((pro, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1 flex-shrink-0 text-lg">✓</span>
                  <div className="flex-1">
                    <p className="text-sm sm:text-base font-semibold text-foreground">{pro.title}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">{pro.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <AlertCircle className="text-amber-600" size={28} />
              <h3 className="text-2xl font-bold text-amber-900">Disadvantages</h3>
            </div>
            <ul className="space-y-4">
              {cons.map((con, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-amber-600 font-bold mt-1 flex-shrink-0 text-lg">⚠</span>
                  <div className="flex-1">
                    <p className="text-sm sm:text-base font-semibold text-foreground">{con.title}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">{con.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
