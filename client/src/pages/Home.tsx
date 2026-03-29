/**
 * Homepage - Modern Luxury Design
 * Hero, featured products, benefits, testimonials, FAQ preview, newsletter
 */

import { Link } from 'wouter';
import { ArrowRight, Check, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products, testimonials, faqItems, headlineOptions, subheadlineOptions } from '@/lib/data';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* ===== HERO SECTION ===== */}
      <section className="hero-section relative overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Hero Text */}
            <div className="flex flex-col justify-center py-8 md:py-12">
              <p className="luxury-text-accent mb-4">Premium Beard Care</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                {headlineOptions[0]}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                {subheadlineOptions[0]}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop">
                  <a className="luxury-button inline-flex items-center justify-center gap-2 text-center">
                    Shop Now
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
                <Link href="#about">
                  <a className="luxury-button-outline inline-flex items-center justify-center">
                    Learn More
                  </a>
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-96 md:h-full min-h-96 rounded overflow-hidden shadow-lg">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663455838780/3adAaUPGncmgeMruk7hbW3/hero-main-ShXS4szzrr9LsoxZitERfC.webp"
                alt="Premium Beard Care Products"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-16 md:py-24 border-t border-border">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <p className="luxury-text-accent mb-4">Our Collection</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular beard care essentials, crafted with premium ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <a className="product-card group">
                  <div className="relative h-64 md:h-72 overflow-hidden bg-muted">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <p className="luxury-text-accent mb-2">{product.category}</p>
                    <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-foreground">${product.price}</span>
                      <button className="p-2 bg-primary text-primary-foreground rounded hover:shadow-lg transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </a>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/shop">
              <a className="luxury-button inline-flex items-center gap-2">
                View All Products
                <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== BENEFITS SECTION ===== */}
      <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <p className="luxury-text-accent mb-4">Why Beard Based</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Premium Grooming, Simplified
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Natural Ingredients",
                description: "Formulated with premium natural oils and butters, no harsh chemicals"
              },
              {
                title: "Proven Results",
                description: "Designed to promote growth, reduce itching, and improve beard health"
              },
              {
                title: "Professional Quality",
                description: "Barber-approved products used by grooming professionals worldwide"
              },
              {
                title: "Satisfaction Guaranteed",
                description: "30-day money-back guarantee on all products, no questions asked"
              }
            ].map((benefit, idx) => (
              <div key={idx} className="flex flex-col items-start">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded flex items-center justify-center mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-16 md:py-24 border-t border-border">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <p className="luxury-text-accent mb-4">Customer Trust</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-card text-card-foreground p-8 rounded shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ PREVIEW ===== */}
      <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <p className="luxury-text-accent mb-4">Questions?</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqItems.slice(0, 3).map((item, idx) => (
              <div key={idx} className="bg-card text-card-foreground p-6 rounded shadow-sm">
                <h3 className="text-lg font-bold text-foreground mb-3">{item.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/faq">
              <a className="luxury-button-outline inline-flex items-center gap-2">
                View All FAQs
                <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHOLESALE SECTION ===== */}
      <section id="wholesale" className="py-16 md:py-24 border-t border-border">
        <div className="container">
          <div className="bg-primary text-primary-foreground rounded p-8 md:p-12 text-center">
            <p className="luxury-text-accent mb-4 opacity-90">Business Opportunities</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Wholesale & Retail Partnerships
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-95">
              Beard Based is actively seeking retail partnerships, barbershop collaborations, and boutique stockist opportunities. Join us in bringing premium beard care to more men.
            </p>
            <a
              href="mailto:wholesale@beardbasedco.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary-foreground text-primary font-bold rounded hover:shadow-lg transition-all duration-300"
            >
              Inquire About Wholesale
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER SECTION ===== */}
      <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
        <div className="container max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground">
              Subscribe for exclusive offers, grooming tips, and new product launches
            </p>
          </div>

          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 border border-border rounded bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="luxury-button whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-muted-foreground text-center mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
