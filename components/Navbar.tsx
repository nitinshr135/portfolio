'use client'

import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <nav className="nav container" aria-label="Main">
      <a className="wordmark" href="#home" aria-label="Nitin Sharma, back to the top">
        <span>Nitin</span>
        <span>Sharma</span>
      </a>

      <button
        type="button"
        className="nav__menu plain-button"
        aria-expanded={isOpen}
        aria-controls="nav-panel"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Close' : 'Menu'}
      </button>

      <div className="nav__panel" id="nav-panel" data-open={isOpen}>
        <ul className="nav__links">
          {navItems.map((item) => (
            <li key={item.name}>
              <a href={item.href} onClick={() => setIsOpen(false)}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  )
}

export default Navbar
