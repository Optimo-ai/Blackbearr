import Image from "next/image"

export function MusicSection() {
  return (
    <section id="music" className="relative bg-[#111110] py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <h2 className="text-[#fafaf9] text-3xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6">
          LOVE, EGO & LATE NIGHT CONFESSIONS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mt-12 md:mt-20">
          {/* Left column - text */}
          <div className="flex flex-col gap-8">
            <p className="text-[#fafaf9]/60 text-sm md:text-base font-light leading-relaxed">
              His lyrics often explore love, jealousy, ego, insecurity, and the
              emotional chaos of modern relationships. Through late-night
              confessions and brutally honest storytelling, he turns
              vulnerability into melody.
            </p>

            <p className="text-[#fafaf9]/60 text-sm md:text-base font-light leading-relaxed">
              Behind the polished production lies a constant push and pull
              between pride and heartbreak — a soundtrack for overthinking at
              2AM. His sound balances confidence with quiet doubt, blending
              smooth melodies and sharp honesty into something both intimate and
              anthemic.
            </p>

            {/* Small icon */}
            <div className="mt-4 w-8 h-8 flex items-center justify-center">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                className="w-full h-full text-[#fafaf9]/20"
              >
                <circle cx="24" cy="24" r="23" stroke="currentColor" strokeWidth="1" />
                <path
                  d="M24 12v24M12 24h24"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>

          {/* Right column - image */}
          <div className="relative aspect-[5/3] md:aspect-[16/10] overflow-hidden">
            <Image
              src="/images/press-group.jpg"
              alt="Blackbear press photo"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
