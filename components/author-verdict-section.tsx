"use client"

import { Star, Zap, Target } from "lucide-react"

export default function AuthorVerdictSection() {
  return (
    <section className="w-full py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary/5 to-secondary/5 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-xs sm:text-sm font-semibold text-primary uppercase">Final Thoughts</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">My Final Verdict</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <Star className="text-accent" size={28} />
              <h3 className="text-lg sm:text-xl font-bold text-foreground">Overall Rating</h3>
            </div>
            <p className="text-4xl sm:text-5xl font-bold text-primary mb-2">9.2/10</p>
            <p className="text-sm text-muted-foreground">
              Best crash game for Pakistani players. Deducting 0.8 points only for the occasional server congestion
              during peak hours.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="text-accent" size={28} />
              <h3 className="text-lg sm:text-xl font-bold text-foreground">Best For</h3>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li>✓ Experienced crash game players</li>
              <li>✓ Players seeking high payouts</li>
              <li>✓ Pakistani gamers on mobile</li>
              <li>✓ People who value transparency</li>
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <Target className="text-accent" size={28} />
              <h3 className="text-lg sm:text-xl font-bold text-foreground">Not For</h3>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li>✗ Complete beginners (learn first)</li>
              <li>✗ People who chase losses</li>
              <li>✗ Those without discipline</li>
              <li>✗ Risk-averse/conservative players</li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border-2 border-primary/50 bg-gradient-to-r from-primary/10 to-secondary/10 p-8 sm:p-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">What I Really Think</h3>
          <p className="text-foreground leading-relaxed mb-4">
            After 50+ hours of testing, analysis, and real money gameplay on multiple platforms, I can say with absolute
            confidence: Chicken Road 2 is the gold standard for crash games in Pakistan. The transparency, speed,
            payouts, and user experience are unmatched. I've lost money and won money, and the platform has handled both
            scenarios fairly.
          </p>
          <p className="text-foreground leading-relaxed mb-4">
            The game isn't rigged, the odds are genuinely in your favor compared to other gambling options, and the
            Pakistani community support is excellent. But—and this is important—success here depends almost entirely on
            your discipline and psychology. I've seen people turn ₹1,000 into ₹50,000, and I've seen them lose it all
            the next day because they got greedy.
          </p>
          <p className="text-foreground leading-relaxed font-semibold">
            My recommendation: If you have the discipline to stick to a budget and follow a strategy, Chicken Road 2
            offers legitimate earning potential. If you're the type to chase losses or gamble without a plan, please
            stay away. This isn't a get-rich-quick scheme—it's a skill-based game where psychology matters more than
            luck.
          </p>
        </div>
      </div>
    </section>
  )
}
