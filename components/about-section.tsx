export function AboutSection() {
  return (
    <section id="about" className="relative bg-[#111110] py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-6 md:px-12 flex flex-col items-center gap-12 text-center">
        {/* Icon */}
        <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="w-full h-full text-[#fafaf9]/30"
          >
            <circle cx="24" cy="24" r="23" stroke="currentColor" strokeWidth="1" />
            <path
              d="M24 12v24M12 24h24"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>

        <h2 className="text-[#fafaf9] text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-balance">
          WHO IS BLACKBEAR?
        </h2>

        <p className="text-[#fafaf9]/60 text-base md:text-lg font-light leading-relaxed max-w-2xl">
          Blackbear is the stage name of Matthew Tyler Musto, an American
          singer, songwriter, and record producer born in 1990. Known for his
          blend of R&B, pop, and hip-hop, he gained fame for writing Justin
          {"Bieber's"} {"\"Boyfriend\""} and his 2019 hit {"\"hot girl bummer\""}. He is
          also part of the duo Mansionz.
        </p>
      </div>
    </section>
  )
}
