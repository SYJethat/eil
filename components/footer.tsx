'use client'

import Link from 'next/link'
import { Linkedin, Twitter, Github, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-gradient-to-b from-card/50 to-background backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                NeuralTech
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Advanced AI solutions for enterprise transformation.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={18} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={18} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={18} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail size={18} />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {['Machine Learning', 'AI Acceleration', 'Data Analytics', 'Automation', 'Computer Vision'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm">
              {['Conversational AI', 'Predictive Analytics', 'Process Automation', 'Intelligent Documents', 'Real-time Analytics'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              {['About Us', 'Careers', 'News & Events', 'Contact', 'Sustainability'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              {['Privacy Policy', 'Terms & Conditions', 'Security', 'Blog', 'Contact Support'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="border-t border-border pt-8">
          {/* Secondary Links */}
          <div className="mb-8 pb-8 border-b border-border">
            <div className="flex flex-wrap gap-6 text-xs text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">
                Accessibility Statement
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Compliance
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Investor Relations
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Code of Conduct
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Responsible AI
              </Link>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
            <p>
              © 2010-2026 NeuralTech. All rights reserved. | Designed and developed with advanced AI technologies.
            </p>
            <p className="mt-4 md:mt-0">
              Last updated on {new Date().toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
