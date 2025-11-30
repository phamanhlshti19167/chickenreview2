"use client"

export default function HeroSection() {
  return (
    <section className="relative w-full py-12 sm:py-16 md:py-24 bg-gradient-to-b from-background to-card overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-4 sm:gap-6 order-2 md:order-1">
            <div className="flex items-center gap-2">
              <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
              <span className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider">
                #1 Crash Game in Pakistan
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Chicken Road 2
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> Review</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
              I spent 50+ hours testing, analyzing, and playing Chicken Road 2 so you don't have to. Here's my honest,
              in-depth review with real strategies, verified platforms, and my personal verdict on whether it's worth
              your time and money.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:mt-6">
<button
  className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm sm:text-base active:scale-95"
  onClick={() => window.location.href = "/play"}
>
  Play Now
</button>
              <button
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all duration-300 text-sm sm:text-base active:scale-95"
                onClick={() => document.getElementById("review")?.scrollIntoView({ behavior: "smooth" })}
              >
                Read Full Review
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8 pt-6 border-t border-border">
              <div>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary">₹3.6M</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Max Win</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary">95.5%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">RTP</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-accent">9.2/10</p>
                <p className="text-xs sm:text-sm text-muted-foreground">My Rating</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative w-full h-64 sm:h-80 md:h-96 flex items-center justify-center order-1 md:order-2">
            <div className="relative w-full max-w-xs sm:max-w-sm h-64 sm:h-80 md:h-96">
              <img
                src="/baner2.webp"
                alt="Chicken Road 2 Game Interface"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
