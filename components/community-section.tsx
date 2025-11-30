"use client"

import { MessageCircle } from "lucide-react"

const testimonials = [
  {
    author: "Ahmed Khan",
    location: "Karachi",
    quote: "Won ₹2 lakhs on my first week! The platform is super reliable.",
    rating: 5,
  },
  {
    author: "Fatima Ali",
    location: "Lahore",
    quote: "Finally found a crash game where I actually understand the odds. Highly recommend!",
    rating: 5,
  },
  {
    author: "Hassan Malik",
    location: "Islamabad",
    quote: "The Urdu support is amazing. Customer service helped me withdraw instantly.",
    rating: 4.5,
  },
]

export default function CommunitySection() {
  return (
    <section className="w-full py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-xs sm:text-sm font-semibold text-primary uppercase">Community</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            What Pakistani Players Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-border bg-white p-6 sm:p-8 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${i < Math.floor(testimonial.rating) ? "text-accent" : "text-muted"}`}
                    >
                      ★
                    </span>
                  ))}
              </div>
              <p className="text-foreground mb-4 leading-relaxed text-sm sm:text-base">"{testimonial.quote}"</p>
              <div className="flex items-center gap-2">
                <MessageCircle size={16} className="text-primary" />
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
