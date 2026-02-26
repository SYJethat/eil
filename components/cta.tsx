'use client'

import { ArrowRight, CheckCircle } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background to-accent/10 backdrop-blur p-12 sm:p-16 lg:p-20">
          {/* Content */}
          <div className="text-center animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-foreground">
              Ready to Transform with <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">AI?</span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Join hundreds of forward-thinking enterprises already leveraging advanced AI to drive innovation, reduce costs, and unlock new revenue streams.
            </p>

            {/* Features list */}
            <div className="grid md:grid-cols-2 gap-4 mb-10 max-w-2xl mx-auto text-left">
              {[
                'Free AI readiness assessment',
                'Personalized implementation roadmap',
                'Dedicated AI expert support',
                'Custom solution architecture'
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <button className="px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition-all transform hover:scale-105">
                Start Free Trial
                <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 rounded-lg border-2 border-primary/50 text-primary font-semibold hover:border-primary hover:bg-primary/5 transition-all">
                Schedule Consultation
              </button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary/30" />
          <div className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-accent/30" />
        </div>
      </div>
    </section>
  )
}
