export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  features?: string[];
}

export const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Home & Kitchen",
  "Books",
  "Sports",
  "Beauty",
];

export const products: Product[] = [
  {
    id: "1",
    title: "Wireless Bluetooth Headphones Pro",
    description: "Premium wireless headphones with active noise cancellation, 40-hour battery life, and crystal-clear sound quality. Features comfortable over-ear design with memory foam cushions.",
    price: 149.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Electronics",
    rating: 4.5,
    reviewCount: 2847,
    inStock: true,
    features: [
      "Active Noise Cancellation",
      "40-hour battery life",
      "Bluetooth 5.0",
      "Foldable design",
      "Built-in microphone"
    ]
  },
  {
    id: "2",
    title: "Smart Fitness Watch Series X",
    description: "Advanced fitness tracker with heart rate monitoring, GPS, sleep tracking, and 100+ workout modes. Water-resistant up to 50 meters.",
    price: 299.99,
    originalPrice: 349.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    rating: 4.7,
    reviewCount: 5632,
    inStock: true,
    features: [
      "Heart rate monitoring",
      "Built-in GPS",
      "Sleep tracking",
      "Water-resistant 50m",
      "7-day battery life"
    ]
  },
  {
    id: "3",
    title: "Premium Cotton T-Shirt",
    description: "Ultra-soft 100% organic cotton t-shirt with a relaxed fit. Perfect for everyday wear with excellent breathability.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    category: "Clothing",
    rating: 4.3,
    reviewCount: 1204,
    inStock: true,
    features: [
      "100% organic cotton",
      "Relaxed fit",
      "Pre-shrunk fabric",
      "Machine washable"
    ]
  },
  {
    id: "4",
    title: "Stainless Steel Water Bottle",
    description: "Double-walled vacuum insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof.",
    price: 34.99,
    originalPrice: 44.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    category: "Sports",
    rating: 4.8,
    reviewCount: 8921,
    inStock: true,
    features: [
      "Double-wall insulation",
      "BPA-free",
      "Leak-proof lid",
      "32oz capacity"
    ]
  },
  {
    id: "5",
    title: "Bestselling Novel Collection",
    description: "Award-winning collection of five bestselling novels from top authors. Hardcover edition with beautiful cover art.",
    price: 49.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
    category: "Books",
    rating: 4.6,
    reviewCount: 3456,
    inStock: true,
    features: [
      "5 bestselling novels",
      "Hardcover edition",
      "Gift-ready packaging"
    ]
  },
  {
    id: "6",
    title: "Professional Chef Knife Set",
    description: "8-piece professional knife set with high-carbon stainless steel blades. Includes chef knife, bread knife, utility knife, and more.",
    price: 129.99,
    originalPrice: 179.99,
    image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500",
    category: "Home & Kitchen",
    rating: 4.4,
    reviewCount: 2103,
    inStock: true,
    features: [
      "High-carbon steel",
      "Ergonomic handles",
      "8-piece set",
      "Wooden block included"
    ]
  },
  {
    id: "7",
    title: "Luxury Skincare Set",
    description: "Complete skincare routine with cleanser, toner, serum, and moisturizer. Formulated with natural ingredients for all skin types.",
    price: 89.99,
    originalPrice: 120.99,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
    category: "Beauty",
    rating: 4.5,
    reviewCount: 4521,
    inStock: true,
    features: [
      "4-step routine",
      "Natural ingredients",
      "For all skin types",
      "Dermatologist tested"
    ]
  },
  {
    id: "8",
    title: "Wireless Charging Pad",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator and non-slip surface.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=500",
    category: "Electronics",
    rating: 4.2,
    reviewCount: 1876,
    inStock: true,
    features: [
      "15W fast charging",
      "Qi compatible",
      "LED indicator",
      "Non-slip surface"
    ]
  },
  {
    id: "9",
    title: "Yoga Mat Premium",
    description: "Extra thick eco-friendly yoga mat with alignment lines. Non-slip surface and carrying strap included.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    category: "Sports",
    rating: 4.6,
    reviewCount: 3287,
    inStock: true,
    features: [
      "6mm thick",
      "Eco-friendly TPE",
      "Alignment lines",
      "Carrying strap"
    ]
  },
  {
    id: "10",
    title: "Designer Sunglasses",
    description: "Classic aviator sunglasses with polarized lenses. UV400 protection with lightweight titanium frame.",
    price: 159.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
    category: "Clothing",
    rating: 4.4,
    reviewCount: 982,
    inStock: true,
    features: [
      "Polarized lenses",
      "UV400 protection",
      "Titanium frame",
      "Case included"
    ]
  },
  {
    id: "11",
    title: "Smart Home Speaker",
    description: "Voice-controlled smart speaker with premium sound quality. Control your smart home devices with simple voice commands.",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500",
    category: "Electronics",
    rating: 4.3,
    reviewCount: 6543,
    inStock: true,
    features: [
      "Voice control",
      "Premium audio",
      "Smart home compatible",
      "Multi-room audio"
    ]
  },
  {
    id: "12",
    title: "Organic Coffee Beans",
    description: "Single-origin arabica coffee beans from Colombian highlands. Medium roast with notes of chocolate and caramel.",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500",
    category: "Home & Kitchen",
    rating: 4.7,
    reviewCount: 4123,
    inStock: true,
    features: [
      "Single-origin",
      "100% Arabica",
      "Medium roast",
      "12oz bag"
    ]
  }
];
