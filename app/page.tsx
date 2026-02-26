import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ImageDividerSection } from "@/components/image-divider-section"
import { MusicSection } from "@/components/music-section"
import { GallerySection } from "@/components/gallery-section"
import { QuoteSection } from "@/components/quote-section"
import { BgImageSection } from "@/components/bg-image-section"
import { FooterSection } from "@/components/footer-section"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ImageDividerSection />
        <MusicSection />
        <GallerySection />
        <QuoteSection />
        <BgImageSection />
        <FooterSection />
      </main>
    </>
  )
}
