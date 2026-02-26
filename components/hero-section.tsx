import Image from "next/image"
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          Tu navegador no soporta videos.
        </video>

        {/* Overlays */}
        <div className="absolute inset-0 bg-[#0a0a0a]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>

    {/* Content */}
    <div className="relative z-10 w-full px-6 md:px-12 pb-12 md:pb-20">
      <h1
        className={`${playfair.className} text-[#940000] text-4xl md:text-7xl lg:text-8xl font-light italic leading-[1.05] tracking-tight`}
      >
        Who’s loving you?
        <br />
        <span className="text-[#940000] not-italic">
          IDWK.
        </span>
      </h1>

      <p className="mt-4 md:mt-6 text-[#fafaf9]/70 text-sm md:text-base font-light tracking-wide max-w-xl">
        The mind behind the emotion — Matthew Tyler Musto
      </p>
    </div>
    </section>
  )
}
