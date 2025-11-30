"use client"

import { Zap, Trophy, Smartphone, Users } from "lucide-react"

const highlights = [
  {
    icon: Zap,
    title: "Instant Payouts",
    description: "Withdraw your winnings instantly to your Pakistani bank account",
  },
  {
    icon: Trophy,
    title: "Big Bonuses",
    description: "₹50,000+ welcome bonus on top platforms",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Play on any device - iOS, Android, or web browser",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Join thousands of Pakistani players and share tips",
  },
]

export default function HighlightsSection() {
  return (
    <section className="w-full py-12 sm:py-16 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-xs sm:text-sm font-semibold text-primary uppercase">Advantages</span>
          </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance mb-4">
          Advantages of Chicken Road 2
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="flex flex-col gap-3 p-6 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-muted/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-foreground text-sm sm:text-base">{item.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
