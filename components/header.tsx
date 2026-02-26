"use client"

import { useState, useEffect } from "react"

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 md:px-12 md:py-6">
          <a href="/" className="relative z-50" aria-label="Home">
            <span className="text-[#fafaf9] text-lg md:text-xl tracking-[0.3em] font-light uppercase">
              Blackbear
            </span>
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-50 flex flex-col gap-[6px] md:hidden"
            aria-label={menuOpen ? "Close Menu" : "Open Menu"}
          >
            <span
              className={`block h-[1.5px] w-6 bg-[#fafaf9] transition-all duration-300 ${
                menuOpen ? "translate-y-[7.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-[#fafaf9] transition-all duration-300 ${
                menuOpen ? "-translate-y-[0px] -rotate-45" : ""
              }`}
            />
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {["About", "Music", "Gallery", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#fafaf9]/70 text-xs tracking-[0.2em] uppercase hover:text-[#fafaf9] transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#0a0a0a] flex items-center justify-center transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {["About", "Music", "Gallery", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-[#fafaf9] text-2xl tracking-[0.3em] uppercase font-light hover:text-[#940000] transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}
