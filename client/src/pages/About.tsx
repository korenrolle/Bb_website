/**
 * About Page - Modern Luxury Design
 * Brand story and company information
 */

import { Link } from 'wouter';
import { ArrowRight, Award, Users, Leaf } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { brandStory } from '@/lib/data';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 md:py-16 border-b border-border">
        <div className="container">
          <p className="luxury-text-accent mb-4">About Us</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            The Beard Based Story
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Crafted with intention. Premium grooming for men who demand excellence.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <div className="prose prose-lg text-foreground">
            {brandStory.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-lg text-muted-foreground leading-relaxed mb-6">
                {paragraph.trim()}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <p className="luxury-text-accent mb-4">Our Values</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              What Drives Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Premium Quality",
                description: "Every product is formulated with the finest natural ingredients and tested rigorously to ensure excellence."
              },
              {
                icon: Users,
                title: "Customer First",
                description: "Your satisfaction is our priority. We stand behind our products with a 30-day money-back guarantee."
              },
              {
                icon: Leaf,
                title: "Sustainable",
                description: "We're committed to sustainable sourcing and environmentally responsible practices in everything we do."
              }
            ].map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="flex flex-col items-start">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* By The Numbers */}
      <section className="py-16 md:py-24 border-t border-border">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Growing Strong
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "5000+", label: "Happy Customers" },
              { number: "6", label: "Premium Products" },
              { number: "100%", label: "Natural Ingredients" },
              { number: "30", label: "Day Guarantee" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <p className="luxury-text-accent mb-4">Our Team</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dedicated to Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our team is passionate about beard care and committed to delivering products that exceed expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Marcus Chen",
                role: "Founder & CEO",
                bio: "Grooming enthusiast with 10+ years of experience in premium personal care products."
              },
              {
                name: "James Rodriguez",
                role: "Head of Product Development",
                bio: "Formulation expert dedicated to creating products that deliver real results."
              },
              {
                name: "David Thompson",
                role: "Customer Experience",
                bio: "Passionate about ensuring every customer has an exceptional experience with Beard Based."
              }
            ].map((member, idx) => (
              <div key={idx} className="bg-card text-card-foreground p-8 rounded shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4 mx-auto text-xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-lg font-bold text-foreground text-center mb-1">{member.name}</h3>
                <p className="text-sm text-primary text-center font-semibold mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground text-center">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 border-t border-border">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Experience Premium Beard Care?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of men who have transformed their grooming routine with Beard Based products.
          </p>
          <Link href="/shop">
            <a className="luxury-button inline-flex items-center gap-2">
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
