import Image from "next/image"

export function QuoteSection() {
  return (
    <section className="relative bg-[#111110] py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left - image */}
          <div className="md:col-span-4">
            <p className="text-[#fafaf9]/50 text-sm font-light mb-6">
              {"Who's texting you?"}
            </p>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/press-side.jpg"
                alt="Portrait"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right - quote */}
          <div className="md:col-span-8 flex items-center">
            <blockquote className="text-[#fafaf9] text-2xl md:text-4xl lg:text-5xl font-light leading-[1.2] tracking-tight">
              <strong className="font-normal">
                {"\"Heartbreak teaches us that absence is not emptiness, but a space filled with questions too heavy to answer.\""}
              </strong>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
