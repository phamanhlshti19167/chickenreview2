"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="hidden sm:inline font-bold text-base sm:text-lg text-foreground">Chicken Road 2 Review</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#author" className="text-sm text-foreground hover:text-primary transition">
              Author
            </a>
            <a href="#review" className="text-sm text-foreground hover:text-primary transition">
              Review
            </a>
            <a href="#platforms" className="text-sm text-foreground hover:text-primary transition">
              Platforms
            </a>
            <a href="#stats" className="text-sm text-foreground hover:text-primary transition">
              Stats
            </a>
            <a href="#faq" className="text-sm text-foreground hover:text-primary transition">
              FAQ
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-3 pb-3">
            <a href="#author" className="text-sm text-foreground hover:text-primary transition py-2">
              Author
            </a>
            <a href="#review" className="text-sm text-foreground hover:text-primary transition py-2">
              Review
            </a>
            <a href="#platforms" className="text-sm text-foreground hover:text-primary transition py-2">
              Platforms
            </a>
            <a href="#stats" className="text-sm text-foreground hover:text-primary transition py-2">
              Stats
            </a>
            <a href="#faq" className="text-sm text-foreground hover:text-primary transition py-2">
              FAQ
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
