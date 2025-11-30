"use client"

import Image from "next/image"

export default function AuthorProfile() {
  return (
    <section id="author" className="w-full py-12 sm:py-16 md:py-20 bg-white border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Author Image */}
          <div className="flex-shrink-0 w-full md:w-auto flex justify-center md:justify-start">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20">
              <Image
                src="/malika.jpg"
                alt="Game Reviewer - Chicken Road 2 Author"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Author Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="mb-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">About The Author</h2>
              <p className="text-primary font-semibold text-lg">Gaming & Crypto Analyst</p>
            </div>

            <p className="text-foreground text-base sm:text-lg leading-relaxed mb-4">
              Hello everyone, my name is Malika Ismail. I'm a professional game reviewer specializing in crash games and gambling platforms across Pakistan and
              South Asia. With over 5 years of experience analyzing gaming mechanics, platform security, and user
              experience, I've tested hundreds of games and platforms.
            </p>

            <p className="text-foreground text-base sm:text-lg leading-relaxed mb-6">
              For this review, I invested 50+ hours testing Chicken Road 2 across 12+ platforms, tracking 47 real
              withdrawals, and analyzing every feature. My goal is to give you an honest, data-backed review so you can
              make an informed decision.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <button className="px-6 sm:px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
              onClick={() => window.location.href = "/play"}>
                Start Playing Now
              </button>
              <button className="px-6 sm:px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all duration-300 text-sm sm:text-base">
                Follow Updates
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
