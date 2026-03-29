/**
 * Contact Page - Modern Luxury Design
 * Contact form and business information
 */

import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { businessInfo } from '@/lib/data';

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 border-b border-border">
        <div className="container">
          <p className="luxury-text-accent mb-4">Contact Us</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Have questions? We'd love to hear from you. Reach out and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-16 md:py-24 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              {/* Email */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Email</h3>
                  <a
                    href={`mailto:${businessInfo.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {businessInfo.email}
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">We respond within 24 hours</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Phone</h3>
                  <a
                    href={`tel:${businessInfo.phone}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {businessInfo.phone}
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">Mon-Fri, 9am-6pm EST</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Address</h3>
                  <p className="text-muted-foreground">{businessInfo.address}</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-3">Business Hours</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex justify-between gap-4">
                      <span>Monday - Friday:</span>
                      <span>{businessInfo.businessHours.monday}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Saturday:</span>
                      <span>{businessInfo.businessHours.saturday}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Sunday:</span>
                      <span>{businessInfo.businessHours.sunday}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-border rounded bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                   <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-border rounded bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-3 border border-border rounded bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Subject
                </label>
                <select className="w-full px-4 py-3 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Select a subject</option>
                  <option>Product Question</option>
                  <option>Order Issue</option>
                  <option>Wholesale Inquiry</option>
                  <option>General Inquiry</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Message
                </label>
                <textarea
                  placeholder="Tell us how we can help..."
                  rows={6}
                  className="w-full px-4 py-3 border border-border rounded bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="luxury-button w-full"
              >
                Send Message
              </button>

              <p className="text-xs text-muted-foreground text-center">
                We'll get back to you within 24 business hours.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-16 md:py-20 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Common Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              {
                q: "How long does shipping take?",
                a: "Standard shipping takes 5-7 business days. Expedited shipping is 2-3 business days."
              },
              {
                q: "Do you offer international shipping?",
                a: "Yes, we ship to Canada and select international destinations. Customs duties may apply."
              },
              {
                q: "What's your return policy?",
                a: "We offer a 30-day money-back guarantee on all products, no questions asked."
              },
              {
                q: "Are your products vegan?",
                a: "Most of our products are vegan. Please check individual product pages for details."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-card text-card-foreground p-6 rounded shadow-sm">
                <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
