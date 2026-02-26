'use client'

import { MessageCircle, RefreshCw, Eye, Lightbulb } from 'lucide-react'
import { useState } from 'react'

const solutions = [
  {
    id: 1,
    title: 'Conversational AI',
    description: 'Deploy intelligent chatbots and virtual assistants that understand context and provide human-like interactions.',
    icon: MessageCircle,
    features: ['Multi-language Support', 'Sentiment Analysis', 'Custom Training']
  },
  {
    id: 2,
    title: 'Process Automation',
    description: 'Automate repetitive tasks and workflows with intelligent RPA powered by machine learning.',
    icon: RefreshCw,
    features: ['Workflow Optimization', 'Error Detection', 'Real-time Monitoring']
  },
  {
    id: 3,
    title: 'Computer Vision',
    description: 'Harness visual intelligence for object detection, quality control, and visual analytics.',
    icon: Eye,
    features: ['Real-time Detection', 'Pattern Recognition', 'Quality Assurance']
  },
  {
    id: 4,
    title: 'Predictive Analytics',
    description: 'Forecast trends and outcomes with advanced predictive models trained on historical data.',
    icon: Lightbulb,
    features: ['Trend Forecasting', 'Risk Assessment', 'Decision Support']
  }
]

export default function Solutions() {
  const [selectedId, setSelectedId] = useState(1)

  const selected = solutions.find(s => s.id === selectedId) || solutions[0]

  return (
    <section id="solutions" className="relative py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            AI <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-specific AI implementations tailored to your business needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Solutions list */}
          <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {solutions.map((solution) => {
              const Icon = solution.icon
              const isSelected = selectedId === solution.id

              return (
                <button
                  key={solution.id}
                  onClick={() => setSelectedId(solution.id)}
                  className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 group ${
                    isSelected
                      ? 'border-primary bg-gradient-to-r from-primary/10 to-accent/10 shadow-lg shadow-primary/20'
                      : 'border-border/50 bg-card/50 hover:border-border'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg transition-all ${
                      isSelected
                        ? 'bg-gradient-to-br from-primary to-accent'
                        : 'bg-muted'
                    }`}>
                      <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-bold text-lg transition-colors ${
                        isSelected ? 'text-primary' : 'text-foreground'
                      }`}>
                        {solution.title}
                      </h3>
                      <p className={`text-sm transition-colors ${
                        isSelected ? 'text-primary/80' : 'text-muted-foreground'
                      }`}>
                        {solution.description}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Selected solution details */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="p-8 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur">
              <div className="mb-6 inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20">
                {(() => {
                  const Icon = selected.icon
                  return <Icon className="w-8 h-8 text-primary" />
                })()}
              </div>

              <h3 className="text-3xl font-bold mb-4 text-foreground">
                {selected.title}
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {selected.description}
              </p>

              <div>
                <p className="text-sm font-semibold text-foreground mb-4">Key Features</p>
                <ul className="space-y-3">
                  {selected.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="mt-8 w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all">
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
