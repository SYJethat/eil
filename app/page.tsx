'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/header'
import Hero from '@/components/hero'
import Services from '@/components/services'
import Solutions from '@/components/solutions'
import GlobalPresence from '@/components/global-presence'
import CaseStudies from '@/components/case-studies'
import News from '@/components/news'
import CTA from '@/components/cta'
import Footer from '@/components/footer'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header isScrolled={isScrolled} />
      <Hero />
      <Services />
      <Solutions />
      <GlobalPresence />
      <CaseStudies />
      <News />
      <CTA />
      <Footer />
    </main>
  )
}
