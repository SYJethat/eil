'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Search } from 'lucide-react'

interface HeaderProps {
  isScrolled?: boolean
}

export default function Header({ isScrolled = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-white">
      {/* Top Utilities Bar */}
      <div className="hidden lg:block bg-primary/80 text-xs py-2 px-4 border-b border-white/10">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-secondary transition-colors">PM's Flagship Programs</Link>
            <Link href="#" className="hover:text-secondary transition-colors">Investors</Link>
            <Link href="#" className="hover:text-secondary transition-colors">Suppliers & Contractors</Link>
            <Link href="#" className="hover:text-secondary transition-colors">Tenders</Link>
            <Link href="#" className="hover:text-secondary transition-colors">Media</Link>
            <Link href="#" className="hover:text-secondary transition-colors">Vigilance</Link>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:text-secondary transition-colors">A-</button>
            <button className="hover:text-secondary transition-colors">A</button>
            <button className="hover:text-secondary transition-colors">A+</button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo Section */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* EIL Logo */}
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md">
              <div className="text-center">
                <div className="text-primary font-bold text-sm leading-tight">EIL</div>
              </div>
            </div>

            {/* Brand Text */}
            <div className="hidden sm:block">
              <div className="font-bold text-lg leading-tight">Engineers India</div>
              <div className="text-xs text-white/80">Limited</div>
            </div>

            {/* Sustainable Growth Badge */}
            <div className="hidden md:flex items-center gap-1 pl-4 border-l border-white/30">
              <div className="flex flex-col text-xs font-bold">
                <span className="text-secondary">SUSTAINABLE</span>
                <span className="text-secondary">GROWTH</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            <Link href="#home" className="hover:text-secondary transition-colors text-sm font-medium">Home</Link>
            <Link href="#about" className="hover:text-secondary transition-colors text-sm font-medium">ABOUT EIL</Link>
            <Link href="#businesses" className="hover:text-secondary transition-colors text-sm font-medium">BUSINESSES</Link>
            <Link href="#services" className="hover:text-secondary transition-colors text-sm font-medium">SERVICES</Link>
            <Link href="#projects" className="hover:text-secondary transition-colors text-sm font-medium">PROJECTS</Link>
            <Link href="#sustainability" className="hover:text-secondary transition-colors text-sm font-medium">SUSTAINABILITY</Link>
            <Link href="#careers" className="hover:text-secondary transition-colors text-sm font-medium">CAREERS</Link>
          </div>

          {/* Search and Mobile Menu */}
          <div className="flex items-center gap-4 ml-auto">
            <button className="hidden md:flex items-center justify-center w-10 h-10 hover:bg-white/10 rounded transition-colors">
              <Search size={20} />
            </button>
            <button 
              className="lg:hidden flex items-center justify-center w-10 h-10"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary/95 border-t border-white/10 animate-slide-in">
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-2 divide-y divide-white/10">
            <Link href="#home" className="block py-3 text-sm hover:text-secondary">Home</Link>
            <Link href="#about" className="block py-3 text-sm hover:text-secondary">About EIL</Link>
            <Link href="#businesses" className="block py-3 text-sm hover:text-secondary">Businesses</Link>
            <Link href="#services" className="block py-3 text-sm hover:text-secondary">Services</Link>
            <Link href="#projects" className="block py-3 text-sm hover:text-secondary">Projects</Link>
            <Link href="#sustainability" className="block py-3 text-sm hover:text-secondary">Sustainability</Link>
            <Link href="#careers" className="block py-3 text-sm hover:text-secondary">Careers</Link>
          </div>
        </div>
      )}
    </header>
  )
}
