import dynamic from "next/dynamic"
import { Suspense } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import HighlightsSection from "@/components/highlights-section"
import PlatformCard from "@/components/platform-card"
import GameStatsSection from "@/components/game-stats-section"
import ReviewSection from "@/components/review-section"
import AuthorVerdictSection from "@/components/author-verdict-section"
import AuthorProfile from "@/components/author-profile"
import ProAndConsSection from "@/components/pro-and-cons-section"
import FAQSection from "@/components/faq-section"
import Footer from "@/components/footer"

// Lazy load non-critical components
const CommunitySection = dynamic(() => import("@/components/community-section"), {
  loading: () => <div className="min-h-96 bg-muted animate-pulse" />,
})

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Header />
      <HeroSection />
      <HighlightsSection />
      <PlatformCard />
      <GameStatsSection />
      <ReviewSection />
      <AuthorVerdictSection />
      <AuthorProfile />
      <ProAndConsSection />
      <Suspense fallback={<div className="min-h-96 bg-muted animate-pulse" />}>
      <CommunitySection />
      </Suspense>
      <FAQSection />
      <Footer />
    </main>
  )
}
