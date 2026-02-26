'use client'

import { useEffect, useState } from 'react'

const stats = [
  { value: 27, label: 'OVERSEAS LOCATIONS', suffix: '' },
  { value: 60, label: 'YEARS IN OPERATIONS', suffix: '+' },
  { value: 2600, label: 'EMPLOYEES', suffix: '' },
  { value: 7000, label: 'ASSIGNMENTS', suffix: '+' }
]

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let current = 0
    const increment = target / 50
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 30)
    return () => clearInterval(timer)
  }, [target])

  return <>{count}</>
}

export default function Stats() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-r from-primary via-primary to-primary/90 text-white">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 300">
          <defs>
            <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="1440" height="300" fill="url(#dots)" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group animate-fade-in-up border-r border-white/20 last:border-r-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 inline-block">
                <svg className="w-16 h-16 text-white/80 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012-2v-1a2 2 0 012-2h1.946M16.863 12H19a2 2 0 012 2v1a2 2 0 002 2 2 2 0 002-2v-1a2 2 0 012-2h.138M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 1v6m0-6L9 5m3 0l3 1m3.6 1.1a.5.5 0 00-.1 1v1a.5.5 0 00.1 1h.01a.5.5 0 00.1-1v-1a.5.5 0 00-.1-1h-.01z" />}
                  {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />}
                  {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10h.01M11 10h.01M7 10h.01M4 20h16a2 2 0 002-2V8a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" />}
                  {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />}
                </svg>
              </div>

              <div className="mb-4">
                <span className="text-5xl sm:text-6xl font-bold text-white">
                  <Counter target={stat.value} />
                </span>
                <span className="text-2xl font-bold text-secondary">{stat.suffix}</span>
              </div>

              <p className="text-sm font-semibold text-white/90 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
