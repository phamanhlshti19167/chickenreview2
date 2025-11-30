"use client"

import { Star, Check } from "lucide-react"

const platforms = [
  {
    name: "Parimatch",
    bonus: "₹50,000 Bonus",
    features: ["24/7 Support", "Instant Withdrawal", "Mobile App"],
    rating: 4.8,
  },
  {
    name: "Roll Dorado",
    bonus: "₹1,00,000 Bonus",
    features: ["VIP Program", "Live Chat", "Multiple Payment"],
    rating: 4.9,
  },
  {
    name: "Mostbet",
    bonus: "₹75,000 Bonus",
    features: ["Fast Processing", "Urdu Support", "APK Available"],
    rating: 4.7,
  },
]

export default function PlatformCard() {
  return (
    <section id="platforms" className="w-full py-12 sm:py-16 md:py-20 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-4">
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-xs sm:text-sm font-semibold text-primary uppercase">Best Platforms</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            Where to Play Chicken Road 2
          </h2>
          <p className="text-muted-foreground mt-2 sm:mt-3 text-sm sm:text-base">
            I've tested all these platforms personally. Here are my top 3 recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {platforms.map((platform, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-border/50 bg-white p-5 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 flex flex-col gap-5 sm:gap-6"
            >
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-1 sm:mb-2">
                  {platform.name}
                </h3>
                <p className="text-base sm:text-lg md:text-xl font-semibold text-primary mb-2 sm:mb-3">
                  {platform.bonus}
                </p>
                <div className="flex items-center gap-1">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(platform.rating) ? "fill-accent text-accent" : "text-muted"}
                      />
                    ))}
                  <span className="text-xs sm:text-sm text-muted-foreground ml-2">{platform.rating}</span>
                </div>
              </div>

              <ul className="space-y-2 flex-1">
                {platform.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs sm:text-sm">
                    <Check size={16} className="text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
  className="w-full py-3 sm:py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm sm:text-base active:scale-95"
  onClick={() => window.location.href = "/play"}
>
  Play on {platform.name}
</button>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <p className="text-muted-foreground text-sm sm:text-base mb-4">
            Not sure which platform to choose? Start with Parimatch—it's my top pick for Pakistani players.
          </p>
          <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all duration-300 text-sm sm:text-base"
          onClick={() => window.location.href = "/play"}>
            View All Platforms
          </button>
        </div>
      </div>
    </section>
  )
}
