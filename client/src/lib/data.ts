/**
 * Beard Based - Product & Business Data
 * Modern Luxury Design: All content reflects premium, authentic brand positioning
 */

// ============================================================================
// HEADLINE & SUBHEADLINE OPTIONS
// ============================================================================

export const headlineOptions = [
  "Built for the beard you actually wear",
  "Premium grooming for men who mean business",
  "Beard care without the nonsense",
  "Elevate your grooming ritual",
  "The beard oil that works as hard as you do"
];

export const subheadlineOptions = [
  "Crafted with premium ingredients for beards that demand excellence",
  "Professional-grade beard care designed for real men, real beards",
  "From our workshop to your face—pure, intentional grooming",
  "Because your beard deserves better than generic solutions",
  "Serious grooming for serious beards"
];

// ============================================================================
// PRODUCT CATALOG
// ============================================================================

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  longDescription: string;
  ingredients: string[];
  scent: string;
  usage: string;
  size: string;
  image: string;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "beard-oil-classic",
    name: "Beard Oil - Classic",
    category: "oils",
    price: 34.99,
    description: "Premium beard oil for softness, shine, and beard health",
    longDescription: "Our signature beard oil is formulated with a blend of natural carrier oils and essential oils to nourish, soften, and condition your beard. Promotes healthy growth and reduces itching while providing a subtle, sophisticated scent.",
    ingredients: ["Jojoba Oil", "Argan Oil", "Cedarwood Essential Oil", "Lavender Essential Oil", "Vitamin E"],
    scent: "Cedarwood & Lavender",
    usage: "Apply 3-5 drops daily to clean, damp beard. Work through with fingers or beard comb.",
    size: "30ml / 1 fl oz",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663455838780/3adAaUPGncmgeMruk7hbW3/hero-main-ShXS4szzrr9LsoxZitERfC.webp",
    inStock: true
  },
  {
    id: "beard-balm-hold",
    name: "Beard Balm - Strong Hold",
    category: "balms",
    price: 28.99,
    description: "Sculpting balm for shape and control with natural ingredients",
    longDescription: "Achieve the perfect beard shape with our premium beard balm. Formulated with beeswax and natural butters, it provides strong hold without flaking or crunchiness. Perfect for styling and maintaining your beard throughout the day.",
    ingredients: ["Beeswax", "Shea Butter", "Coconut Oil", "Cedarwood Oil", "Bergamot Oil"],
    scent: "Cedarwood & Bergamot",
    usage: "Warm a small amount between fingers and work through beard. Style as desired.",
    size: "60g / 2 oz",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663455838780/3adAaUPGncmgeMruk7hbW3/product-showcase-Y9UT7kjBoJigng4btQwxjs.webp",
    inStock: true
  },
  {
    id: "beard-butter-soft",
    name: "Beard Butter - Soft Touch",
    category: "butters",
    price: 31.99,
    description: "Lightweight conditioning butter for softness and manageability",
    longDescription: "Our beard butter provides deep conditioning without the heaviness of traditional balms. Made with natural butters and oils, it leaves your beard soft, manageable, and lightly scented. Ideal for daily conditioning.",
    ingredients: ["Shea Butter", "Cocoa Butter", "Jojoba Oil", "Sandalwood Oil", "Vitamin E"],
    scent: "Sandalwood & Vanilla",
    usage: "Apply small amount to damp beard after washing. Work through evenly.",
    size: "60g / 2 oz",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663455838780/3adAaUPGncmgeMruk7hbW3/product-showcase-Y9UT7kjBoJigng4btQwxjs.webp",
    inStock: true
  },
  {
    id: "beard-wash-gentle",
    name: "Beard Wash - Gentle Cleanse",
    category: "wash",
    price: 22.99,
    description: "Sulfate-free beard wash that cleanses without stripping",
    longDescription: "Specially formulated for facial hair, our beard wash cleanses thoroughly without harsh sulfates that can dry out your beard. Maintains natural oils while removing dirt and product buildup.",
    ingredients: ["Coconut Derived Cleanser", "Aloe Vera", "Chamomile Extract", "Tea Tree Oil", "Glycerin"],
    scent: "Fresh Mint & Eucalyptus",
    usage: "Wet beard, apply quarter-sized amount, lather gently, rinse thoroughly.",
    size: "250ml / 8.5 fl oz",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663455838780/3adAaUPGncmgeMruk7hbW3/product-showcase-Y9UT7kjBoJigng4btQwxjs.webp",
    inStock: true
  },
  {
    id: "beard-growth-kit",
    name: "Beard Growth Kit - Deluxe",
    category: "kits",
    price: 89.99,
    description: "Complete grooming system for growth and maintenance",
    longDescription: "Our comprehensive beard growth kit includes everything needed for optimal beard health. Contains beard oil, beard balm, beard butter, and beard wash—a complete routine designed to promote growth and maintain a healthy, impressive beard.",
    ingredients: ["See individual products"],
    scent: "Mixed - Cedarwood, Sandalwood, Mint",
    usage: "Follow individual product instructions for best results",
    size: "Complete Kit",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663455838780/3adAaUPGncmgeMruk7hbW3/product-showcase-Y9UT7kjBoJigng4btQwxjs.webp",
    inStock: true
  },
  {
    id: "beard-comb-wood",
    name: "Beard Comb - Wooden",
    category: "accessories",
    price: 24.99,
    description: "Premium wooden comb for gentle beard grooming",
    longDescription: "Handcrafted from sustainable wood, our beard comb features wide teeth that detangle without pulling or breaking hair. Perfect for distributing beard oil and maintaining shape throughout the day.",
    ingredients: ["Sustainable Wood", "Natural Finish"],
    scent: "Natural Wood",
    usage: "Use daily to comb through beard, especially after applying beard oil or balm",
    size: "Standard (7 inches)",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663455838780/3adAaUPGncmgeMruk7hbW3/product-showcase-Y9UT7kjBoJigng4btQwxjs.webp",
    inStock: true
  }
];

// ============================================================================
// TESTIMONIALS
// ============================================================================

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Marcus T.",
    role: "Entrepreneur",
    content: "Beard Based products are the real deal. After trying dozens of brands, these are the only ones that actually deliver results. My beard has never looked better, and the quality is undeniable.",
    rating: 5
  },
  {
    name: "James R.",
    role: "Barber & Stylist",
    content: "I recommend Beard Based to all my clients. The ingredients are clean, the hold is perfect, and the scents are sophisticated without being overwhelming. This is professional-grade grooming.",
    rating: 5
  },
  {
    name: "David M.",
    role: "Business Professional",
    content: "As someone who takes grooming seriously, I appreciate that Beard Based doesn't compromise on quality. The beard oil keeps my beard conditioned all day, and the balm holds perfectly through meetings and events.",
    rating: 5
  }
];

// ============================================================================
// BRAND STORY
// ============================================================================

export const brandStory = `
Beard Based was founded on a simple principle: men's grooming shouldn't require compromise.

We started in a small workshop, frustrated with the lack of genuinely premium beard care products. Most brands either cut corners on ingredients or overcharge for mediocre formulations. We decided to do it differently.

Every Beard Based product is crafted with intention. We source premium natural ingredients, test rigorously, and refuse to settle for anything less than excellence. Our beard oils are blended to nourish and condition. Our balms provide hold without the crunch. Our butters deliver softness without the grease.

We believe that a well-groomed beard is more than appearance—it's a statement of self-respect and confidence. Whether you're growing your first beard or maintaining a distinguished one, Beard Based products are designed to help you achieve your best.

We're not a marketplace reseller. We're not a dropshipper. We're a dedicated beard care company committed to building products that work as hard as you do.

Welcome to Beard Based.
`;

// ============================================================================
// FAQ CONTENT
// ============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "How often should I use beard oil?",
    answer: "We recommend applying beard oil daily, preferably to a clean, slightly damp beard. Start with 3-5 drops and adjust based on your beard's thickness and length. Daily use promotes softness, reduces itching, and supports healthy growth."
  },
  {
    question: "What's the difference between beard balm and beard butter?",
    answer: "Beard balm provides stronger hold and styling control, making it ideal for shaping and maintaining your beard throughout the day. Beard butter is lighter and focuses on conditioning and softness, making it better for daily conditioning without heavy hold."
  },
  {
    question: "What are your shipping times?",
    answer: "We ship all orders within 1-2 business days. Standard shipping takes 5-7 business days, while expedited shipping takes 2-3 business days. All orders include tracking information."
  },
  {
    question: "What's your return policy?",
    answer: "We offer a 30-day money-back guarantee on all products. If you're not completely satisfied, simply return the item in original condition for a full refund. No questions asked."
  },
  {
    question: "Are your products made with natural ingredients?",
    answer: "Yes, all Beard Based products are formulated with natural and premium ingredients. We avoid harsh chemicals, sulfates, and artificial fragrances. Every ingredient is chosen for its quality and effectiveness."
  },
  {
    question: "Who are Beard Based products for?",
    answer: "Beard Based products are designed for men of all beard types and lengths—from those just starting their beard journey to experienced beard enthusiasts. Whether you have a light stubble or a full, thick beard, we have products to support your grooming routine."
  }
];

// ============================================================================
// BUSINESS INFORMATION
// ============================================================================

export const businessInfo = {
  name: "Beard Based",
  email: "support@beardbasedco.com",
  phone: "+1 (555) 123-4567",
  address: "123 Grooming Lane, Portland, OR 97201",
  businessHours: {
    monday: "9:00 AM - 6:00 PM",
    tuesday: "9:00 AM - 6:00 PM",
    wednesday: "9:00 AM - 6:00 PM",
    thursday: "9:00 AM - 6:00 PM",
    friday: "9:00 AM - 6:00 PM",
    saturday: "10:00 AM - 4:00 PM",
    sunday: "Closed"
  },
  socialLinks: {
    instagram: "https://instagram.com/beardbasedco",
    facebook: "https://facebook.com/beardbasedco",
    twitter: "https://twitter.com/beardbasedco"
  }
};

// ============================================================================
// POLICY CONTENT
// ============================================================================

export const policies = {
  shipping: {
    title: "Shipping Policy",
    content: `
      <h3>Shipping Information</h3>
      <p>We ship all orders within 1-2 business days from receipt. Orders are processed Monday through Friday, excluding holidays.</p>
      
      <h3>Shipping Methods</h3>
      <ul>
        <li><strong>Standard Shipping:</strong> 5-7 business days (Free on orders over $50)</li>
        <li><strong>Expedited Shipping:</strong> 2-3 business days ($9.99)</li>
        <li><strong>Overnight Shipping:</strong> Next business day ($24.99)</li>
      </ul>
      
      <h3>International Shipping</h3>
      <p>We currently ship to Canada and select international destinations. International orders may take 10-15 business days and are subject to customs duties.</p>
      
      <h3>Tracking</h3>
      <p>All orders include tracking information sent to your email upon shipment. You can track your package in real-time.</p>
      
      <h3>Damaged or Lost Packages</h3>
      <p>If your package arrives damaged or is lost in transit, please contact us immediately at support@beardbasedco.com with photos and tracking information. We'll replace your order at no cost.</p>
    `
  },
  returns: {
    title: "Return & Refund Policy",
    content: `
      <h3>30-Day Money-Back Guarantee</h3>
      <p>We stand behind our products. If you're not completely satisfied with your purchase, we offer a full refund within 30 days of purchase.</p>
      
      <h3>How to Return</h3>
      <ol>
        <li>Contact us at support@beardbasedco.com with your order number</li>
        <li>We'll provide you with a prepaid return shipping label</li>
        <li>Ship the item back to us in original condition</li>
        <li>Receive your refund within 5-7 business days of receiving your return</li>
      </ol>
      
      <h3>Return Conditions</h3>
      <p>Items must be in original, unused condition with original packaging. Opened products may be refused unless defective.</p>
      
      <h3>Refund Processing</h3>
      <p>Refunds are processed to your original payment method within 5-7 business days of us receiving your return.</p>
    `
  },
  privacy: {
    title: "Privacy Policy",
    content: `
      <h3>Information We Collect</h3>
      <p>We collect information you provide directly, such as name, email, phone number, and shipping address when you place an order. We also collect information about your browsing and purchase history.</p>
      
      <h3>How We Use Your Information</h3>
      <p>Your information is used to process orders, send shipping updates, provide customer support, and improve our products and services. We never sell your personal information to third parties.</p>
      
      <h3>Data Security</h3>
      <p>We use industry-standard encryption and security measures to protect your personal information. All payment information is processed securely through PCI-compliant payment processors.</p>
      
      <h3>Cookies</h3>
      <p>Our website uses cookies to enhance your browsing experience. You can disable cookies in your browser settings if preferred.</p>
      
      <h3>Contact Us</h3>
      <p>If you have questions about our privacy practices, please contact us at support@beardbasedco.com</p>
    `
  },
  terms: {
    title: "Terms of Service",
    content: `
      <h3>Agreement to Terms</h3>
      <p>By accessing and using the Beard Based website, you accept and agree to be bound by the terms and provision of this agreement.</p>
      
      <h3>Use License</h3>
      <p>Permission is granted to temporarily download one copy of the materials (information or software) on Beard Based's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
      
      <h3>Disclaimer</h3>
      <p>The materials on Beard Based's website are provided on an 'as is' basis. Beard Based makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
      
      <h3>Limitations</h3>
      <p>In no event shall Beard Based or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Beard Based's website.</p>
      
      <h3>Product Information</h3>
      <p>We strive to provide accurate product descriptions and pricing. However, we do not warrant that product descriptions, pricing, or other content is accurate, complete, reliable, current, or error-free.</p>
    `
  }
};
