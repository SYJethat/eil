'use client'

import { Globe, Users, Award, Zap } from 'lucide-react'

interface StatItem {
  icon: React.ReactNode
  value: string
  label: string
  description: string
  delay: number
}

const stats: StatItem[] = [
  {
    icon: <Globe className="w-8 h-8" />,
    value: '45+',
    label: 'Global Locations',
    description: 'Operational presence across APAC, EMEA, and Americas',
    delay: 0,
  },
  {
    icon: <Users className="w-8 h-8" />,
    value: '3,500+',
    label: 'AI Specialists',
    description: 'World-class team of researchers and engineers',
    delay: 100,
  },
  {
    icon: <Award className="w-8 h-8" />,
    value: '15+',
    label: 'Years Excellence',
    description: 'Pioneering AI innovation since 2010',
    delay: 200,
  },
  {
    icon: <Zap className="w-8 h-8" />,
    value: '2,000+',
    label: 'Projects Delivered',
    description: 'Transforming enterprises across all sectors',
    delay: 300,
  },
]

export default function GlobalPresence() {
  return (
    <section id="presence" className="py-20 bg-gradient-to-b from-background via-secondary/5 to-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
            Expanding <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Global Presence</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Enterprise AI solutions delivered from strategic locations worldwide
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-border bg-gradient-to-br from-card to-secondary/10 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in-up"
              style={{ animationDelay: `${stat.delay}ms` }}
            >
              <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                {stat.icon}
              </div>

              <h3 className="text-3xl font-bold text-primary mb-2">{stat.value}</h3>

              <p className="text-lg font-semibold text-foreground mb-2">{stat.label}</p>

              <p className="text-sm text-foreground/60">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Key Markets Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 rounded-xl border border-border bg-gradient-to-br from-primary/10 to-transparent hover:border-primary/50 transition-all group">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Asia Pacific
            </h3>
            <p className="text-foreground/70 text-sm mb-4">
              Rapid expansion across key markets with advanced AI centers in Singapore, Tokyo, and Mumbai.
            </p>
            <p className="text-primary font-semibold text-sm">12 Active Locations</p>
          </div>

          <div className="p-8 rounded-xl border border-border bg-gradient-to-br from-accent/10 to-transparent hover:border-accent/50 transition-all group">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Europe, Middle East & Africa
            </h3>
            <p className="text-foreground/70 text-sm mb-4">
              Strategic hubs in London, Dubai, and Frankfurt serving enterprise clients across regions.
            </p>
            <p className="text-accent font-semibold text-sm">18 Active Locations</p>
          </div>

          <div className="p-8 rounded-xl border border-border bg-gradient-to-br from-secondary/10 to-transparent hover:border-secondary/50 transition-all group">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Americas
            </h3>
            <p className="text-foreground/70 text-sm mb-4">
              Growing footprint with innovation centers in San Francisco, New York, and Toronto.
            </p>
            <p className="text-secondary font-semibold text-sm">15 Active Locations</p>
          </div>
        </div>
      </div>
    </section>
  )
}
