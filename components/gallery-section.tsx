import Image from "next/image"

export function GallerySection() {
  return (
    <section id="gallery" className="relative bg-[#fafaf9] py-24 md:py-36">
      {/* Slanted divider at top */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block w-full h-[6vw]"
        >
          <polygon fill="#fafaf9" points="0,80 1440,0 1440,80" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {/* Left - portrait image */}
          <div className="md:col-span-5 relative aspect-[3/4] overflow-hidden">
            <Image
              src="/images/press-portrait.jpg"
              alt="Blackbear portrait"
              fill
              className="object-cover"
            />
            {/* Overlay caption */}
            <div className="absolute top-4 left-4 md:top-6 md:left-6">
              <span className="text-[#fafaf9] font-mono text-xs tracking-[0.15em] uppercase opacity-70">
                IDWK Sessions
              </span>
            </div>
          </div>

          {/* Right - text + smaller images */}
          <div className="md:col-span-7 flex flex-col gap-8">
            {/* Text content */}
            <div className="flex flex-col gap-6 py-4">
              <p className="text-[#1c1917]/70 text-sm font-light leading-relaxed">
                To live through {"love's"} unraveling is to discover how silence can
                weigh more than words. It is the moment when presence turns into
                absence, and the familiar becomes a {"stranger's"} shadow. In those
                spaces, the heart learns that longing is not just about missing
                someone, but about missing the version of yourself that existed
                when they were near.
              </p>
              <p className="text-[#1c1917]/70 text-sm font-light leading-relaxed">
                There is a quiet cruelty in honesty — the kind that strips away
                illusions and leaves you exposed to insecurities you tried to
                bury. Yet within that exposure lies a strange beauty: the
                realization that vulnerability is proof of having loved deeply,
                even if imperfectly.
              </p>
              <p className="text-[#1c1917]/70 text-sm font-light leading-relaxed">
                IDWK remind us that heartbreak is not a clean cut, but a
                lingering ache, a question that repeats itself in the mind long
                after the answer has been given. It is the soundtrack of nights
                spent searching for closure, only to find that the silence itself
                has become the loudest confession.
              </p>
            </div>

  {/* Image + Rotating Logo */}
  <div className="grid grid-cols-2 gap-4">
    {/* Imagen izquierda */}
    <div className="relative aspect-[4/5] overflow-hidden">
      <Image
        src="/images/press-side.jpg"
        alt="Side profile portrait"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#fafaf9]/10" />
    </div>

    {/* Logo girando */}
    <div className="relative aspect-[4/5] overflow-hidden flex items-center justify-center bg-[#1c1917]">
      <img
        src="/images/logo.png"
        alt="Logo"
        className="w-28 md:w-40 animate-spin-slow"
      />
    </div>
  </div>
  </div>
  </div>
  </div>

      {/* Slanted divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-full z-10">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block w-full h-[6vw]"
        >
          <polygon fill="#fafaf9" points="0,0 1440,80 0,80" />
        </svg>
      </div>
    </section>
  )
}
