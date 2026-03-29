/**
 * Policies Pages - Modern Luxury Design
 * Shipping, Returns, Privacy, and Terms of Service
 */

import { useRoute } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { policies } from '@/lib/data';

export default function Policies() {
  const [match, params] = useRoute('/policies/:type');
  const policyType = params?.type as keyof typeof policies;
  const policy = policies[policyType];

  if (!policy) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="container flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Policy Not Found</h1>
            <p className="text-muted-foreground mb-8">The policy you're looking for doesn't exist.</p>
            <a href="/" className="luxury-button inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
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
        <a href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>
      </div>

      {/* Policy Content */}
      <div className="container py-12 md:py-16 flex-1">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
            {policy.title}
          </h1>

          <div className="prose prose-lg max-w-none text-foreground">
            <div
              className="space-y-6"
              dangerouslySetInnerHTML={{
                __html: policy.content
                  .replace(/<h3>/g, '<h3 className="text-2xl font-bold text-foreground mt-8 mb-4">')
                  .replace(/<h3/g, '<h3')
                  .replace(/<p>/g, '<p className="text-muted-foreground leading-relaxed mb-4">')
                  .replace(/<ul>/g, '<ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">')
                  .replace(/<li>/g, '<li className="text-muted-foreground">')
                  .replace(/<ol>/g, '<ol className="list-decimal list-inside space-y-2 text-muted-foreground mb-4">')
              }}
            />
          </div>

          {/* Last Updated */}
          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Related Policies */}
      <section className="py-16 md:py-20 bg-muted/30 border-t border-border">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Other Policies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(policies).map(([key, value]) => (
              <a
                key={key}
                href={`/policies/${key}`}
                className={`p-6 rounded border transition-all ${
                  key === policyType
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-card-foreground border-border hover:border-primary'
                }`}
              >
                <h3 className="font-bold mb-2">{value.title}</h3>
                <p className={`text-sm ${key === policyType ? 'opacity-90' : 'text-muted-foreground'}`}>
                  View our {value.title.toLowerCase()}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
