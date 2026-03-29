/**
 * Footer Component - Modern Luxury Design
 * Complete footer with links, policies, and business information
 */

import { Link } from 'wouter';
import { Mail, Phone, MapPin } from 'lucide-react';
import { businessInfo } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-20">
      <div className="container py-16 md:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold text-sm">
                BB
              </div>
              <span className="font-bold text-lg">Beard Based</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Premium beard care for men who demand excellence.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href={businessInfo.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
              >
                Instagram
              </a>
              <a
                href={businessInfo.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
              >
                Facebook
              </a>
              <a
                href={businessInfo.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
              >
                Twitter
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Shop</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/shop">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    All Products
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=oils">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Beard Oils
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=balms">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Beard Balms
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=butters">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Beard Butters
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    About Us
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Contact
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/faq">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    FAQ
                  </a>
                </Link>
              </li>
              <li>
                <a href="#wholesale" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Wholesale
                </a>
              </li>
            </ul>
          </div>

          {/* Policies & Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/policies/shipping">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Shipping Policy
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/policies/returns">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Returns & Refunds
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/policies/terms">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-border pt-12 mb-12">
          <h3 className="font-semibold text-foreground mb-6 text-sm uppercase tracking-wider">Get in Touch</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-3">
              <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="text-sm text-foreground hover:text-primary transition-colors"
                >
                  {businessInfo.email}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="text-sm text-foreground hover:text-primary transition-colors"
                >
                  {businessInfo.phone}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Address</p>
                <p className="text-sm text-foreground">{businessInfo.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-border pt-12 mb-12">
          <h3 className="font-semibold text-foreground mb-4">Subscribe to Our Newsletter</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Get exclusive offers, grooming tips, and new product launches delivered to your inbox.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-border rounded bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-primary text-primary-foreground font-medium rounded hover:shadow-lg transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Beard Based. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Crafted with intention. Premium grooming for serious beards.
          </p>
        </div>
      </div>
    </footer>
  );
}
