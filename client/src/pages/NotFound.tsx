/**
 * Not Found Page - 404 Error
 * Modern Luxury Design
 */

import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="container flex-1 flex items-center justify-center py-20">
        <div className="text-center">
          <p className="luxury-text-accent mb-4">Error 404</p>
          <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            Sorry, the page you're looking for doesn't exist. Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <a className="luxury-button inline-flex items-center justify-center gap-2">
                Back to Home
                <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
            <Link href="/shop">
              <a className="luxury-button-outline inline-flex items-center justify-center gap-2">
                Continue Shopping
                <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
