/**
 * FAQ Page - Modern Luxury Design
 * Frequently asked questions with accordion layout
 */

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { faqItems } from '@/lib/data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 border-b border-border">
        <div className="container">
          <p className="luxury-text-accent mb-4">Help & Support</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Find answers to common questions about our products, shipping, returns, and more.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <div className="container py-16 md:py-24 flex-1">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <div
                key={idx}
                className="border border-border rounded overflow-hidden bg-card text-card-foreground hover:shadow-lg transition-shadow"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full px-6 py-4 md:py-5 flex items-center justify-between hover:bg-muted/30 transition-colors text-left"
                >
                  <h3 className="font-bold text-foreground text-lg">{item.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                      openIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openIndex === idx && (
                  <div className="px-6 py-4 md:py-5 border-t border-border bg-muted/10">
                    <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <section className="py-16 md:py-20 bg-muted/30 border-t border-border">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Didn't find your answer?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our customer support team is here to help. Reach out anytime.
          </p>
          <a
            href="/contact"
            className="luxury-button inline-flex items-center gap-2"
          >
            Contact Us
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
