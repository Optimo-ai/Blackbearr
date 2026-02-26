import Image from "next/image"

export function ImageDividerSection() {
  return (
    <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      <Image
        src="/images/press-landscape.jpg"
        alt="Press photo"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#0a0a0a]/15" />
      {/* Slanted divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block w-full h-[6vw]"
        >
          <polygon fill="#111110" points="0,80 1440,0 1440,80" />
        </svg>
      </div>
    </section>
  )
}
