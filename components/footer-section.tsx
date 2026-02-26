export function FooterSection() {
  return (
    <section id="contact" className="relative bg-[#fafaf9] py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <h1
              className="text-[#940000] text-4xl md:text-6xl font-light tracking-tight text-center md:text-left"
            >
              Loving Blackbear since 2016
            </h1>

            {/* Spacer */}
            <div className="h-4" />

            {/* Social links */}
            <div className="flex gap-6 justify-center md:justify-start">
              <a
                href="https://www.instagram.com/bear?igsh=MXMya3dxejkwd2RiNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1c1917]/50 hover:text-[#940000] transition-colors duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://twitter.com/iamblackbear"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1c1917]/50 hover:text-[#940000] transition-colors duration-300"
                aria-label="Twitter / X"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://open.spotify.com/artist/2cFrymmkijnjDg9SS92EPM"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1c1917]/50 hover:text-[#940000] transition-colors duration-300"
                aria-label="Spotify"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
              </a>
            </div>

            {/* SQ Logo */}
            <div className="mt-8 flex justify-center md:justify-start">
              <div className="w-12 h-12 flex items-center justify-center border border-[#1c1917]/10">
                <span className="text-[#1c1917]/30 text-xs font-mono tracking-widest">
                  SQ
                </span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6">
            {/* Copyright */}
            <p className="text-[#1c1917]/40 text-xs font-mono tracking-[0.1em]">
              IDWK — Love, Ego & Confessions
            </p>
            <p className="text-[#1c1917]/30 text-xs font-mono tracking-[0.1em]">
              Zzzzzz.
            </p>
            <p className="text-[#1c1917]/30 text-xs font-mono tracking-[0.1em]">
              Built with care and overthinking at 2AM.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
