'use client'

import { Brain, Zap, Shield, TrendingUp, Database, Cpu } from 'lucide-react'
import { useState } from 'react'

const services = [
  {
    id: 1,
    icon: Brain,
    title: 'Machine Learning',
    description: 'Custom ML models trained on your data for predictive analytics and intelligent automation.',
    color: 'from-primary/20 to-primary/5'
  },
  {
    id: 2,
    icon: Zap,
    title: 'AI Acceleration',
    description: 'Deploy AI at scale with optimized infrastructure and production-ready frameworks.',
    color: 'from-accent/20 to-accent/5'
  },
  {
    id: 3,
    icon: Shield,
    title: 'AI Security',
    description: 'Enterprise-grade security with adversarial defense and compliance management.',
    color: 'from-secondary/20 to-secondary/5'
  },
  {
    id: 4,
    icon: TrendingUp,
    title: 'Data Analytics',
    description: 'Transform raw data into actionable intelligence with advanced analytics platforms.',
    color: 'from-primary/20 to-accent/20'
  },
  {
    id: 5,
    icon: Database,
    title: 'Data Engineering',
    description: 'Build robust data pipelines that power your AI and analytics initiatives.',
    color: 'from-accent/20 to-secondary/20'
  },
  {
    id: 6,
    icon: Cpu,
    title: 'AI Optimization',
    description: 'Fine-tune models and infrastructure for maximum performance and efficiency.',
    color: 'from-secondary/20 to-primary/20'
  }
]

export default function Services() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AI solutions designed to meet your unique business challenges
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Animated gradient background */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-border/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />

                {/* Card content */}
                <div className="relative p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/20 h-full">
                  {/* Icon container */}
                  <div className="mb-6 inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/40 group-hover:to-accent/40 transition-all">
                    <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                  </div>

                  {/* Title and description */}
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {/* Animated arrow */}
                  <div className="mt-6 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-4 transition-all">
                    Learn more →
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
