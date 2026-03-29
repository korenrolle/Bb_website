/**
 * Product Detail Page - Modern Luxury Design
 * Full product information with images, ingredients, and add to cart
 */

import { useRoute, useLocation } from 'wouter';
import { ArrowLeft, ShoppingCart, Check } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products } from '@/lib/data';

export default function ProductDetail() {
  const [match, params] = useRoute('/product/:id');
  const [, navigate] = useLocation();

  const product = products.find(p => p.id === params?.id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="container flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <a
              href="/shop"
              className="luxury-button inline-flex items-center gap-2 text-center"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Shop
            </a>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="container py-4 border-b border-border">
        <a
          href="/shop"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </a>
      </div>

      {/* Product Content */}
      <div className="container py-12 md:py-16 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="flex flex-col">
            <div className="relative h-96 md:h-full min-h-96 rounded overflow-hidden shadow-lg bg-muted mb-6">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.inStock && (
              <div className="flex items-center gap-2 text-primary font-medium">
                <Check className="w-5 h-5" />
                In Stock - Ready to Ship
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <p className="luxury-text-accent mb-4">{product.category}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-primary mb-6">${product.price}</p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {product.longDescription}
            </p>

            {/* Size & Scent */}
            <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-border">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Size</p>
                <p className="text-lg font-semibold text-foreground">{product.size}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Scent Profile</p>
                <p className="text-lg font-semibold text-foreground">{product.scent}</p>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="luxury-button flex-1 flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="luxury-button-outline flex-1">
                Wishlist
              </button>
            </div>

            {/* Ingredients */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-foreground mb-4">Key Ingredients</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.ingredients.map((ingredient, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                    <span className="text-sm text-foreground">{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Usage Instructions */}
            <div className="bg-muted/30 p-6 rounded">
              <h3 className="text-lg font-bold text-foreground mb-3">How to Use</h3>
              <p className="text-muted-foreground">{product.usage}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="py-16 md:py-20 bg-muted/30 border-t border-border">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 3)
              .map((relatedProduct) => (
                <a
                  key={relatedProduct.id}
                  href={`/product/${relatedProduct.id}`}
                  className="product-card group text-left block"
                >
                  <div className="relative h-64 overflow-hidden bg-muted">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <p className="luxury-text-accent mb-2">{relatedProduct.category}</p>
                    <h3 className="text-lg font-bold text-foreground mb-2">{relatedProduct.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{relatedProduct.description}</p>
                    <span className="text-xl font-bold text-foreground">${relatedProduct.price}</span>
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
