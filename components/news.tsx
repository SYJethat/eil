'use client'

import { Calendar, ArrowRight } from 'lucide-react'

interface NewsItem {
  date: string
  title: string
  description: string
  category: string
}

const newsItems: NewsItem[] = [
  {
    date: '26 Feb 2026',
    title: 'NeuralTech Launches Advanced Generative AI Platform for Enterprise',
    description: 'Revolutionary AI platform delivers 40% faster inference with enhanced security protocols and compliance frameworks.',
    category: 'Product Launch',
  },
  {
    date: '15 Feb 2026',
    title: 'Global AI Summit 2026 - NeuralTech Showcases Predictive Analytics Solutions',
    description: 'Presented cutting-edge machine learning models achieving 97% accuracy in demand forecasting across multiple industries.',
    category: 'Event',
  },
  {
    date: '08 Feb 2026',
    title: 'NeuralTech Expands to 15 New Markets with Strategic AI Partnerships',
    description: 'Established partnerships with Fortune 500 companies to deploy intelligent automation solutions globally.',
    category: 'Expansion',
  },
  {
    date: '31 Jan 2026',
    title: 'AI Innovation Award: NeuralTech Recognized for Excellence in Machine Learning',
    description: 'Received prestigious industry recognition for breakthrough work in autonomous decision-making systems.',
    category: 'Recognition',
  },
  {
    date: '22 Jan 2026',
    title: 'Record Growth: NeuralTech Reports 156% Revenue Increase in Q4 2025',
    description: 'Strong financial performance driven by enterprise AI adoption and expanded service offerings across sectors.',
    category: 'Financial',
  },
  {
    date: '12 Jan 2026',
    title: 'Open Positions: NeuralTech Hiring AI Researchers and ML Engineers Globally',
    description: 'Join our world-class team and work on next-generation AI technologies. Apply now for exciting opportunities.',
    category: 'Careers',
  },
]

export default function News() {
  return (
    <section id="news" className="py-20 bg-gradient-to-b from-background to-secondary/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
            In The <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">News</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Latest updates, achievements, and announcements from NeuralTech
          </p>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {newsItems.map((item, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar size={16} className="text-primary" />
                  <span className="text-foreground/60">{item.date}</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {item.category}
                </span>
              </div>

              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              <p className="text-foreground/70 text-sm mb-4 line-clamp-2">
                {item.description}
              </p>

              <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                Read More
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* View All News Button */}
        <div className="text-center">
          <button className="px-8 py-3 rounded-lg border border-primary text-primary hover:bg-primary/5 transition-all font-semibold inline-flex items-center gap-2 group">
            View All News & Updates
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}
