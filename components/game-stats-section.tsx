"use client"

export default function GameStatsSection() {
  return (
    <section id="stats" className="w-full py-12 sm:py-16 md:py-20 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-xs sm:text-sm font-semibold text-primary uppercase">Game Details</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            Chicken Road 2 Statistics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left - Image */}
          <div className="flex items-center justify-center">
            <img
              src="/st.webp"
              alt="Chicken Road 2 Gameplay"
              className="w-full max-w-md rounded-xl shadow-lg"
            />
          </div>

          {/* Right - Stats Table */}
          <div className="flex flex-col gap-6">
            <div className="space-y-4">
              {[
                { label: "Provider", value: "InOut Games" },
                { label: "Min Bet", value: "₹10" },
                { label: "Max Bet", value: "₹18,500" },
                { label: "Maximum Win", value: "₹3,608,855" },
                { label: "RTP (Return to Player)", value: "95.5%" },
                { label: "Volatility", value: "High" },
                { label: "Game Type", value: "Crash Game" },
                { label: "Platform Support", value: "All Devices" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition"
                >
                  <span className="font-medium text-foreground text-sm sm:text-base">{stat.label}</span>
                  <span className="text-primary font-semibold text-sm sm:text-base">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
