"use client"

import { Facebook, Twitter, Instagram, Heart } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-foreground text-primary-foreground py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="#review" className="opacity-75 hover:opacity-100 transition">
                  Review
                </Link>
              </li>
              <li>
                <Link href="#platforms" className="opacity-75 hover:opacity-100 transition">
                  Platforms
                </Link>
              </li>
              <li>
                <Link href="#stats" className="opacity-75 hover:opacity-100 transition">
                  Game Stats
                </Link>
              </li>
              <li>
                <Link href="#faq" className="opacity-75 hover:opacity-100 transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>


          {/* Social */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Follow To Me</h4>
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="#"
                className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/10 pt-6 sm:pt-8 md:pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs sm:text-sm opacity-75 text-center sm:text-left order-2 sm:order-1">
              © {currentYear} Chicken Road 2 Review. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-1 text-xs sm:text-sm opacity-75 order-1 sm:order-2">
              Made with <Heart size={14} className="fill-current" /> for Pakistan
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 sm:mt-8 p-3 sm:p-4 rounded-lg bg-primary-foreground/5 border border-primary-foreground/10">
          <p className="text-xs opacity-70 leading-relaxed text-center">
            ⚠️ Disclaimer: This is an educational review. Gambling involves risk of financial loss. Play responsibly.
            Only gamble with money you can afford to lose.
          </p>
        </div>
      </div>
    </footer>
  )
}
