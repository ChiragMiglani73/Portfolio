'use client'
import { assets } from '@/assets/assets'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const sections = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'work', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  const navRef = useRef(null)
  const [active, setActive] = useState('top')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id))
    const updateActive = () => {
      const marker = navRef.current.offsetHeight + window.innerHeight * 0.15
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const current = targets.findLast(section => section && section.getBoundingClientRect().top <= marker)
      setActive(atBottom ? 'contact' : current?.id ?? 'top')
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const linkProps = id => ({
    href: `#${id}`,
    'aria-current': active === id ? 'location' : undefined,
    className: `block rounded-full px-4 py-1.5 transition-colors ${
      active === id ? 'bg-violet-200 text-violet-950' : 'hover:bg-white/10'
    }`,
  })

  return (
    <nav ref={navRef} aria-label="Main" className="fixed top-0 z-50 flex w-full items-center justify-between bg-dark-theme px-5 py-5 font-ovo text-base lg:px-8 xl:text-lg 2xl:px-[8%]">
      <a href="#top" className="text-3xl xl:text-4xl" onClick={() => setMenuOpen(false)}>Chirag</a>
      <ul className="hidden items-center gap-1 whitespace-nowrap rounded-full border border-white/50 p-1.5 md:flex lg:gap-2">
        {sections.map(({ id, label }) => (
          <li key={id} className={id === 'contact' ? 'xl:hidden' : undefined}>
            <a {...linkProps(id)}>{label}</a>
          </li>
        ))}
      </ul>
      <a {...linkProps('contact')} className={`${linkProps('contact').className} hidden items-center gap-3 border border-white/50 xl:flex xl:px-8 xl:py-2.5`}>
        Contact <Image src={assets.arrow_icon_dark} className={`w-3 ${active === 'contact' ? 'invert' : ''}`} alt="" />
      </a>

      <div className="flex items-center gap-4 md:hidden">
        <span className="text-violet-200">{sections.find(section => section.id === active).label}</span>
        <button aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <Image src={menuOpen ? assets.close_white : assets.menu_white} className="w-6" alt="" />
        </button>
      </div>
      <ul id="mobile-menu" className={`absolute inset-x-0 top-full space-y-2 border-t border-white/20 bg-dark-theme p-5 shadow-lg md:hidden ${menuOpen ? 'block' : 'hidden'}`}>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a {...linkProps(id)} onClick={() => setMenuOpen(false)}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
