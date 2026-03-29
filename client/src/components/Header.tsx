/**
 * Header Component - Modern Luxury Design
 * Sticky navigation with logo, menu, and cart icon
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Shop', href: '/shop' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="container flex items-center justify-between py-4 md:py-5">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 font-bold text-xl md:text-2xl text-foreground hover:text-primary transition-colors">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold">
              BB
            </div>
            <span className="hidden sm:inline">Beard Based</span>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                {link.label}
              </a>
            </Link>
          ))}
        </div>

        {/* Right Side - Cart & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded transition-colors">
            <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors block py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
