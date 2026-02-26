'use client'

import { ArrowRight } from 'lucide-react'

const caseStudies = [
  {
    id: 1,
    title: 'Retail Optimization',
    company: 'Global Retail Corp',
    description: 'Increased operational efficiency by 45% using predictive inventory management AI.',
    metrics: { value: '45%', label: 'Efficiency Gain' },
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'Healthcare Analytics',
    company: 'MediCare Systems',
    description: 'Improved patient outcomes with AI-powered diagnostic assistance and prediction models.',
    metrics: { value: '38%', label: 'Risk Reduction' },
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'Financial Insights',
    company: 'FinTech Solutions',
    description: 'Detected fraud patterns with 99.8% accuracy, saving millions in potential losses.',
    metrics: { value: '99.8%', label: 'Detection Rate' },
    gradient: 'from-green-500 to-emerald-500'
  }
]

export default function CaseStudies() {
  return (
    <section id="cases" className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Success Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how leading organizations have transformed their operations with our AI solutions
          </p>
        </div>

        {/* Case studies grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`} />

              <div className="relative h-full p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
                {/* Company badge */}
                <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {study.company}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {study.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {study.description}
                </p>

                {/* Metrics */}
                <div className="mb-6 pb-6 border-b border-border/50">
                  <p className={`text-4xl font-bold bg-gradient-to-r ${study.gradient} bg-clip-text text-transparent mb-2`}>
                    {study.metrics.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{study.metrics.label}</p>
                </div>

                {/* Learn more link */}
                <div className="flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-4 transition-all">
                  Read Case Study <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
