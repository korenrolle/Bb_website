/**
 * Shop Page - Modern Luxury Design
 * Product catalog with filtering and grid layout
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Filter } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products } from '@/lib/data';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'oils', label: 'Beard Oils' },
    { id: 'balms', label: 'Beard Balms' },
    { id: 'butters', label: 'Beard Butters' },
    { id: 'wash', label: 'Beard Wash' },
    { id: 'kits', label: 'Kits' },
    { id: 'accessories', label: 'Accessories' }
  ];

  const filteredProducts = selectedCategory && selectedCategory !== 'all'
    ? products.filter(p => p.category === selectedCategory)
    : products;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* ===== PAGE HEADER ===== */}
      <section className="py-12 md:py-16 border-b border-border">
        <div className="container">
          <p className="luxury-text-accent mb-4">Shop</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Premium Beard Care Collection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Explore our complete range of beard care products, all formulated with premium natural ingredients
          </p>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <div className="container py-12 md:py-16 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-muted/30 p-6 rounded sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5 text-primary" />
                <h2 className="font-bold text-foreground">Filter</h2>
              </div>

              <div className="space-y-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id === 'all' ? null : category.id)}
                    className={`w-full text-left px-4 py-2 rounded transition-all text-sm font-medium ${
                      (selectedCategory === category.id || (category.id === 'all' && !selectedCategory))
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              {/* Price Range */}
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="font-bold text-foreground mb-4 text-sm">Price Range</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>$20 - $40</p>
                  <p>$40 - $60</p>
                  <p>$60 - $100+</p>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Results Count */}
            <div className="mb-8">
              <p className="text-sm text-muted-foreground">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <a className="product-card group h-full flex flex-col">
                    {/* Product Image */}
                    <div className="relative h-64 overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.inStock && (
                        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded text-xs font-bold">
                          In Stock
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-6 flex flex-col flex-1">
                      <p className="luxury-text-accent mb-2">{product.category}</p>
                      <h3 className="text-lg font-bold text-foreground mb-2">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4 flex-1">{product.description}</p>

                      {/* Size & Price */}
                      <div className="border-t border-border pt-4 mt-4">
                        <p className="text-xs text-muted-foreground mb-3">{product.size}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-foreground">${product.price}</span>
                          <button className="p-2 bg-primary text-primary-foreground rounded hover:shadow-lg transition-all">
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4">No products found in this category</p>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="luxury-button-outline"
                >
                  View All Products
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===== CTA SECTION ===== */}
      <section className="py-16 md:py-20 bg-muted/30 border-t border-border">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-muted-foreground mb-8">
            Contact us for custom orders or product recommendations
          </p>
          <Link href="/contact">
            <a className="luxury-button inline-flex items-center gap-2">
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
