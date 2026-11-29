import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag, Search, MessageCircle, MapPin, Clock, Phone, Star,
  Heart, Plus, Minus, Trash2, X, Check, ShieldCheck, Truck,
  Sparkles, Flame, Tag, ChevronRight, Globe, LayoutDashboard,
  Package, Users, Settings, TrendingUp, Store, ArrowRight,
  ExternalLink, Edit3, Eye, CheckCircle2, AlertCircle, Menu,
  CreditCard, Layers, Award, Gift, Zap
} from 'lucide-react';

// ============================================================================
// 1. CENTRALIZED STORE & SAAS CONFIGURATION
// ============================================================================
export const SHOP_WHATSAPP_NUMBER = "918839768586";

const INITIAL_TENANTS = {
  "novelty-store": {
    slug: "novelty-store",
    storeName: "NOVELTY STORE",
    tagline: "Trusted Local Shop • Digital Edition",
    whatsappNumber: SHOP_WHATSAPP_NUMBER,
    phone: "+91 88397 68586",
    email: "hello@noveltystore.in",
    address: "Shop No. 14, Main Market Road, Near City Clock Tower, India",
    mapQuery: "https://maps.google.com/?q=Main+Market+Road+India",
    openingHours: "Mon – Sun: 10:00 AM – 9:30 PM (Open All 7 Days)",
    deliveryInfo: "Same-day local delivery within 5 km (Free above ₹499) • Express 30-min Store Pickup available.",
    plan: "PRO",
    themeColor: "teal",
    promoBanner: "🔥 आज का Special Offer: Flat 10% OFF on orders above ₹499 — Use Code: NOVELTY10",
    socialLinks: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
    }
  },
  "sharma-general-mart": {
    slug: "sharma-general-mart",
    storeName: "SHARMA GIFT & MART",
    tagline: "Multi-Tenant SaaS Demo Store",
    whatsappNumber: SHOP_WHATSAPP_NUMBER,
    phone: "+91 88397 68586",
    email: "contact@sharmamart.in",
    address: "Station Road, Civil Lines, India",
    mapQuery: "https://maps.google.com/?q=Station+Road+India",
    openingHours: "Mon – Sat: 9:30 AM – 9:00 PM",
    deliveryInfo: "Free local delivery within 3 km • Store pickup in 20 mins.",
    plan: "ULTRA",
    themeColor: "indigo",
    promoBanner: "🎉 SaaS Multi-Store Demo: Create your own shop link like /store/your-shop-name!",
    socialLinks: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
    }
  }
};

// ============================================================================
// 2. MULTI-LANGUAGE TRANSLATIONS (English | हिंदी | Hinglish)
// ============================================================================
const TRANSLATIONS = {
  en: {
    langName: "English",
    shopNow: "Shop Now",
    orderOnWhatsapp: "Order on WhatsApp",
    whatsappOrderCta: "Order on WhatsApp",
    addToCart: "Add to Cart",
    viewCart: "View Cart",
    searchPlaceholder: "Search products, gifts, toys, stationery...",
    choosePlan: "Choose your plan",
    heroBadge: "Trusted Neighborhood Store • Now Live Online",
    heroHeadline: "Your Trusted Local Store, Now Online.",
    heroSubtext: "Shop your favourite gifts, toys, stationery & daily essentials and order directly on WhatsApp in seconds.",
    categoriesTitle: "Shop by Category",
    categoriesSub: "Handpicked everyday favorites from our physical store shelves",
    featuredTitle: "Featured Products",
    bestSellersTitle: "Best Sellers",
    newArrivalsTitle: "New Arrivals",
    offersTitle: "Special Store Offers",
    whyChooseTitle: "Why Shop at Novelty Store?",
    howItWorksTitle: "How WhatsApp Ordering Works",
    reviewsTitle: "What Our Local Customers Say",
    aboutTitle: "About Our Store",
    locationTitle: "Visit Our Physical Store",
    plansTitle: "Launch Your Own Online Store (SaaS)",
    plansSub: "Built for Novelty Store — now available for every Indian local shop owner.",
    allCategories: "All",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    limitedStock: "Limited Stock",
    continueShopping: "Continue Shopping",
    subtotal: "Subtotal",
    discount: "Coupon Discount",
    total: "Total Payable",
    customerDetails: "Delivery / Pickup Details",
    nameLabel: "Your Full Name *",
    mobileLabel: "Mobile Number (10 digits) *",
    addressLabel: "Full Delivery Address or 'Store Pickup' *",
    noteLabel: "Delivery Note (Optional)",
    noAccountNeeded: "No account or password needed — instant confirmation on WhatsApp.",
    relatedProducts: "Related Products",
    youMayAlsoLike: "You May Also Like",
    recentlyViewed: "Recently Viewed",
    wishlistTitle: "Saved Wishlist",
    adminPanel: "Owner Admin",
    backToStore: "Back to Store",
    freeDeliveryBadge: "Free Local Delivery ₹499+",
    getDirections: "Get Directions",
    chatWithUs: "Chat on WhatsApp",
  },
  hi: {
    langName: "हिंदी",
    shopNow: "अभी खरीदें",
    orderOnWhatsapp: "WhatsApp पर ऑर्डर करें",
    whatsappOrderCta: "WhatsApp पर ऑर्डर करें",
    addToCart: "कार्ट में जोड़ें",
    viewCart: "अपना कार्ट देखें",
    searchPlaceholder: "प्रोडक्ट, गिफ्ट्स, खिलौने या स्टेशनरी खोजें...",
    choosePlan: "अपना प्लान चुनें",
    heroBadge: "आपकी भरोसेमंद लोकल दुकान • अब ऑनलाइन",
    heroHeadline: "आपका भरोसेमंद लोकल स्टोर, अब ऑनलाइन।",
    heroSubtext: "अपने पसंदीदा गिफ्ट्स, खिलौने, स्टेशनरी और रोज़मर्रा के सामान चुनें और सीधे WhatsApp पर ऑर्डर करें।",
    categoriesTitle: "कैटेगरी के अनुसार खरीदें",
    categoriesSub: "हमारी दुकान के सबसे पसंदीदा और चुनिंदा प्रोडक्ट्स",
    featuredTitle: "खास प्रोडक्ट्स (Featured)",
    bestSellersTitle: "सबसे ज़्यादा बिकने वाले (Best Sellers)",
    newArrivalsTitle: "नया कलेक्शन (New Arrivals)",
    offersTitle: "आज के स्पेशल ऑफ़र",
    whyChooseTitle: "Novelty Store ही क्यों चुनें?",
    howItWorksTitle: "WhatsApp से ऑर्डर कैसे करें?",
    reviewsTitle: "हमारे ग्राहकों की राय",
    aboutTitle: "हमारी दुकान के बारे में",
    locationTitle: "हमारी दुकान का पता और समय",
    plansTitle: "अपनी दुकान को ऑनलाइन लाएं (SaaS प्लान्स)",
    plansSub: "भारत के हर लोकल दुकानदार के लिए WhatsApp-फर्स्ट ऑनलाइन स्टोर।",
    allCategories: "सभी",
    inStock: "उपलब्ध है",
    outOfStock: "स्टॉक खत्म",
    limitedStock: "सीमित स्टॉक",
    continueShopping: "खरीदारी जारी रखें",
    subtotal: "कुल राशि",
    discount: "कूपन छूट",
    total: "अंतिम राशि",
    customerDetails: "डिलीवरी / पिकअप की जानकारी",
    nameLabel: "आपका पूरा नाम *",
    mobileLabel: "मोबाइल नंबर (10 अंक) *",
    addressLabel: "पूरा पता या 'Store Pickup' लिखें *",
    noteLabel: "डिलीवरी नोट (वैकल्पिक)",
    noAccountNeeded: "बिना लॉगिन या पासवर्ड के सीधे WhatsApp पर तुरंत ऑर्डर कन्फर्म करें।",
    relatedProducts: "मिलते-जुलते प्रोडक्ट्स",
    youMayAlsoLike: "आपको ये भी पसंद आ सकते हैं",
    recentlyViewed: "हाल ही में देखे गए",
    wishlistTitle: "आपकी विशलिस्ट",
    adminPanel: "ओनर एडमिन",
    backToStore: "स्टोर पर वापस जाएं",
    freeDeliveryBadge: "₹499+ पर फ्री लोकल डिलीवरी",
    getDirections: "लोकेशन देखें",
    chatWithUs: "WhatsApp पर बात करें",
  },
  hinglish: {
    langName: "Hinglish",
    shopNow: "Abhi Shop Karein",
    orderOnWhatsapp: "WhatsApp par Order Karein",
    whatsappOrderCta: "WhatsApp par Order Karein",
    addToCart: "Cart Mein Add Karein",
    viewCart: "Apna Cart Dekhein",
    searchPlaceholder: "Product search karein (gifts, toys, stationery)...",
    choosePlan: "Apna Plan Choose Karein",
    heroBadge: "Aapka Bharosemand Local Store • Ab Online",
    heroHeadline: "Aapka Trusted Local Store, Ab Online.",
    heroSubtext: "Apne favourite products select karein aur bina kisi jhanjhat ke seedha WhatsApp par order karein.",
    categoriesTitle: "Categories Dekhein",
    categoriesSub: "Hamari shop ke best items ab aapke phone par",
    featuredTitle: "Featured Products",
    bestSellersTitle: "Best Sellers",
    newArrivalsTitle: "New Arrivals",
    offersTitle: "Aaj Ke Special Offers",
    whyChooseTitle: "Novelty Store Kyun Choose Karein?",
    howItWorksTitle: "WhatsApp Order Kaise Kaam Karta Hai?",
    reviewsTitle: "Hamare Customers Kya Kehte Hain",
    aboutTitle: "Hamare Store Ke Baare Mein",
    locationTitle: "Hamari Shop Par Aayein",
    plansTitle: "Apni Shop Online Banayein (SaaS Plans)",
    plansSub: "Har Indian local dukaan ke liye easy WhatsApp online store.",
    allCategories: "All",
    inStock: "Available Hai",
    outOfStock: "Out of Stock",
    limitedStock: "Limited Stock",
    continueShopping: "Shopping Jaari Rakhein",
    subtotal: "Subtotal",
    discount: "Coupon Discount",
    total: "Total Amount",
    customerDetails: "Apni Details Bharein",
    nameLabel: "Aapka Naam *",
    mobileLabel: "Mobile Number (10 digits) *",
    addressLabel: "Delivery Address ya 'Store Pickup' *",
    noteLabel: "Delivery Note (Optional)",
    noAccountNeeded: "Account banane ki zaroorat nahi — seedha WhatsApp par confirm karein.",
    relatedProducts: "Related Products",
    youMayAlsoLike: "Aapko Ye Bhi Pasand Aayenge",
    recentlyViewed: "Recently Viewed",
    wishlistTitle: "Saved Wishlist",
    adminPanel: "Owner Admin",
    backToStore: "Store Par Wapas",
    freeDeliveryBadge: "₹499+ par Free Delivery",
    getDirections: "Map Par Dekhein",
    chatWithUs: "WhatsApp Par Poochhein",
  }
};

// ============================================================================
// 3. INITIAL CATEGORIES & REALISTIC DEMO CATALOG
// ============================================================================
const INITIAL_CATEGORIES = [
  "Gifts",
  "Toys",
  "Stationery",
  "Accessories",
  "Home Items",
  "Fashion Accessories",
  "Beauty Items",
  "Daily Use",
  "Novelty Items"
];

const INITIAL_PRODUCTS = [
  {
    id: "prod-101",
    tenantSlug: "novelty-store",
    name: "Astronaut Galaxy Star Projector Night Lamp",
    shortDesc: "360° magnetic head nebula & starry sky projector with remote control.",
    fullDesc: "Transform any bedroom or living space into a magical galaxy. Features 8 nebula color modes, adjustable brightness, timer settings, and a 360-degree rotating magnetic astronaut helmet. Top birthday & return gift choice at Novelty Store.",
    price: 799,
    originalPrice: 1299,
    category: "Novelty Items",
    stock: 18,
    badge: "Best Seller",
    featured: true,
    bestSeller: true,
    newArrival: false,
    rating: 4.9,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-102",
    tenantSlug: "novelty-store",
    name: "Premium Pastel Stationery & Art Gift Hamper (14-in-1)",
    shortDesc: "Aesthetic unicorn/pastel journal, brush pens, pouch, sticky notes & stickers.",
    fullDesc: "Complete school & college stationery combo packed in a reusable gift box. Includes hardbound ruled diary, 6 dual-tip pastel highlighters, waterproof zipper pouch, mechanical pencil set, and cute planner stickers.",
    price: 449,
    originalPrice: 699,
    category: "Stationery",
    stock: 25,
    badge: "Trending",
    featured: true,
    bestSeller: true,
    newArrival: true,
    rating: 4.8,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-103",
    tenantSlug: "novelty-store",
    name: "Remote Control High-Speed Stunt Drift Car (4WD)",
    shortDesc: "Rechargeable 360° rotating RC off-road monster car with LED lights.",
    fullDesc: "All-terrain 4-wheel drive stunt car with double-sided driving, 360-degree spin stunts, bright LED headlights, and USB rechargeable battery. Durable ABS body built for kids aged 4+.",
    price: 899,
    originalPrice: 1499,
    category: "Toys",
    stock: 7,
    badge: "Limited Stock",
    featured: true,
    bestSeller: true,
    newArrival: false,
    rating: 4.7,
    reviewsCount: 28,
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-104",
    tenantSlug: "novelty-store",
    name: "LED Temperature Display Vacuum Insulated Flask (500ml)",
    shortDesc: "Smart touch cap shows live drink temperature • Keeps hot/cold 12 hrs.",
    fullDesc: "304 stainless steel double-wall vacuum bottle with smart waterproof LED temperature indicator on the lid and detachable tea infuser strainer. Ideal for office, school, gym, and gifting.",
    price: 349,
    originalPrice: 599,
    category: "Daily Use",
    stock: 34,
    badge: "Sale",
    featured: false,
    bestSeller: true,
    newArrival: false,
    rating: 4.6,
    reviewsCount: 54,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-105",
    tenantSlug: "novelty-store",
    name: "Rose Gold Crystal Pendant & Earrings Gift Box",
    shortDesc: "Anti-tarnish Korean-style daily & festive jewelry combo in velvet box.",
    fullDesc: "Elegant lightweight rose-gold plated pendant chain paired with matching stud earrings. Comes ready-to-gift in a luxury cushioned keepsake box for birthdays, anniversaries, and Rakhi.",
    price: 399,
    originalPrice: 799,
    category: "Fashion Accessories",
    stock: 15,
    badge: "New",
    featured: true,
    bestSeller: false,
    newArrival: true,
    rating: 4.9,
    reviewsCount: 19,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-106",
    tenantSlug: "novelty-store",
    name: "Nordic Ceramic Aroma Diffuser & Essential Oil Set",
    shortDesc: "Handcrafted ceramic burner with tealight candles & lemongrass oil.",
    fullDesc: "Refresh your home or workspace naturally. Includes matte-finish ceramic aroma diffuser, 15ml pure lemongrass essential oil, and 4 smokeless tealight candles.",
    price: 499,
    originalPrice: 849,
    category: "Home Items",
    stock: 12,
    badge: "New",
    featured: false,
    bestSeller: false,
    newArrival: true,
    rating: 4.8,
    reviewsCount: 14,
    image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-107",
    tenantSlug: "novelty-store",
    name: "3-in-1 Foldable Magnetic Desk Phone & Watch Stand",
    shortDesc: "Heavy metal anti-slip adjustable stand for smartphones & tablets.",
    fullDesc: "Ergonomic aluminum alloy desk stand with dual-hinge height and angle adjustment. Keeps your phone steady during video calls, online classes, or bedside charging.",
    price: 299,
    originalPrice: 499,
    category: "Accessories",
    stock: 40,
    badge: "Best Seller",
    featured: false,
    bestSeller: true,
    newArrival: false,
    rating: 4.7,
    reviewsCount: 37,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-108",
    tenantSlug: "novelty-store",
    name: "Travel Vanity Makeup Organizer & LED Mirror Pouch",
    shortDesc: "Water-resistant PU leather cosmetic case with detachable touch LED mirror.",
    fullDesc: "Compact yet spacious travel vanity bag with adjustable dividers for brushes, lipsticks, and skincare. Features a built-in USB rechargeable 3-tone LED vanity mirror.",
    price: 649,
    originalPrice: 1099,
    category: "Beauty Items",
    stock: 9,
    badge: "Trending",
    featured: true,
    bestSeller: false,
    newArrival: true,
    rating: 4.8,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prod-109",
    tenantSlug: "novelty-store",
    name: "Personalized Wooden Photo Frame & Warm Fairy Light Jar",
    shortDesc: "Rustic tabletop memory frame + cork LED bottle lamp combo.",
    fullDesc: "Thoughtful curated gift combo featuring a solid wood 5x7 inch photo frame and a warm-white copper wire LED glass bottle lamp with batteries included.",
    price: 549,
    originalPrice: 899,
    category: "Gifts",
    stock: 20,
    badge: "Sale",
    featured: false,
    bestSeller: true,
    newArrival: false,
    rating: 4.9,
    reviewsCount: 46,
    image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80"
  }
];

const INITIAL_ORDERS = [
  {
    id: "ORD-2041",
    tenantSlug: "novelty-store",
    customerName: "Rahul Sharma",
    mobile: "9825012345",
    address: "12 Shanti Nagar, Near Main Market",
    note: "Please deliver in the evening after 6 PM.",
    items: [
      { name: "Astronaut Galaxy Star Projector Night Lamp", qty: 1, price: 799 },
      { name: "LED Temperature Display Vacuum Insulated Flask (500ml)", qty: 1, price: 349 }
    ],
    total: 1148,
    status: "Delivered",
    createdAt: "Today, 11:20 AM"
  },
  {
    id: "ORD-2042",
    tenantSlug: "novelty-store",
    customerName: "Priya Patel",
    mobile: "9879054321",
    address: "Store Pickup",
    note: "Gift wrap both items please.",
    items: [
      { name: "Premium Pastel Stationery & Art Gift Hamper (14-in-1)", qty: 2, price: 449 }
    ],
    total: 898,
    status: "Confirmed",
    createdAt: "Today, 01:45 PM"
  }
];

const DEMO_REVIEWS = [
  {
    id: "rev-1",
    author: "Ankita Verma",
    tag: "Demo Customer Review",
    rating: 5,
    text: "Ordered two birthday gift hampers on WhatsApp and picked them up gift-wrapped in 25 minutes. Super convenient!",
  },
  {
    id: "rev-2",
    author: "Rohan Mehta",
    tag: "Demo Customer Review",
    rating: 5,
    text: "Same prices as the physical shop and no complicated login. Just add to cart and send on WhatsApp.",
  },
  {
    id: "rev-3",
    author: "Sneha Joshi",
    tag: "Demo Customer Review",
    rating: 5,
    text: "Great collection of novelty lamps, kids toys, and return gifts. Always reliable quality.",
  }
];

// ============================================================================
// 4. WHATSAPP URL & MESSAGE BUILDERS
// ============================================================================
function openWhatsApp(number, message) {
  const cleanNumber = (number || SHOP_WHATSAPP_NUMBER).replace(/[^0-9]/g, "");
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${cleanNumber}?text=${encoded}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function buildCartOrderMessage({ storeName, items, subtotal, discount, total, coupon, customer }) {
  const lines = items.map(
    (item, idx) => `${idx + 1}. ${item.name} × ${item.qty}
₹${item.price * item.qty}`
  ).join("

");

  const discountLine = discount > 0 ? `
Coupon (${coupon}): -₹${discount}` : "";
  const noteLine = customer.note?.trim() ? `

📝 Note:
${customer.note.trim()}` : "";

  return `Hello ${storeName} 👋

I want to place an order.

🛍️ Order Details:

${lines}
${discountLine}
Total: ₹${total}

👤 Customer Details:

Name: ${customer.name.trim()}
Mobile: ${customer.mobile.trim()}

📍 Address:
${customer.address.trim()}${noteLine}

Please confirm my order.`;
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Multi-tenant & Language State
  const [tenants, setTenants] = useState(INITIAL_TENANTS);
  const [activeTenantSlug, setActiveTenantSlug] = useState("novelty-store");
  const store = tenants[activeTenantSlug] || tenants["novelty-store"];

  const [lang, setLang] = useState("en");
  const t = TRANSLATIONS[lang];

  // Catalog, Categories, Orders & Coupons State (Persisted in localStorage)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("ns_products_v1");
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem("ns_categories_v1");
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("ns_orders_v1");
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("ns_cart_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("ns_wishlist_v1");
      return saved ? JSON.parse(saved) : ["prod-101"];
    } catch {
      return ["prod-101"];
    }
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() => {
    try {
      const saved = localStorage.getItem("ns_recent_v1");
      return saved ? JSON.parse(saved) : ["prod-101", "prod-102"];
    } catch {
      return ["prod-101", "prod-102"];
    }
  });

  useEffect(() => {
    try { localStorage.setItem("ns_products_v1", JSON.stringify(products)); } catch {}
  }, [products]);
  useEffect(() => {
    try { localStorage.setItem("ns_categories_v1", JSON.stringify(categories)); } catch {}
  }, [categories]);
  useEffect(() => {
    try { localStorage.setItem("ns_orders_v1", JSON.stringify(orders)); } catch {}
  }, [orders]);
  useEffect(() => {
    try { localStorage.setItem("ns_cart_v1", JSON.stringify(cart)); } catch {}
  }, [cart]);
  useEffect(() => {
    try { localStorage.setItem("ns_wishlist_v1", JSON.stringify(wishlist)); } catch {}
  }, [wishlist]);
  useEffect(() => {
    try { localStorage.setItem("ns_recent_v1", JSON.stringify(recentlyViewedIds)); } catch {}
  }, [recentlyViewedIds]);

  // Navigation & Modal States
  const [viewMode, setViewMode] = useState("store"); // "store" | "admin"
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedProductQty, setSelectedProductQty] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [legalModal, setLegalModal] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Search, Filter & Sort State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceFilter, setPriceFilter] = useState("all"); // all | under500 | 500to1000
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [sortBy, setSortBy] = useState("popular"); // popular | newest | price-asc | price-desc

  // Checkout Customer Details & Coupon State
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [customerForm, setCustomerForm] = useState({
    name: "",
    mobile: "",
    address: "",
    note: ""
  });
  const [formError, setFormError] = useState("");

  // Analytics State (Lightweight local metrics)
  const [analytics, setAnalytics] = useState({
    productViews: 148,
    whatsappClicks: 34,
    searches: 52
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
        if (onlyInStock && p.stock <= 0) return false;
        if (onlyDiscounted && (!p.originalPrice || p.originalPrice <= p.price)) return false;
        if (priceFilter === "under500" && p.price >= 500) return false;
        if (priceFilter === "500to1000" && (p.price < 500 || p.price > 1000)) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          const matchDesc = p.shortDesc.toLowerCase().includes(q);
          if (!matchName && !matchCat && !matchDesc) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "newest") return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
        return (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0);
      });
  }, [products, selectedCategory, onlyInStock, onlyDiscounted, priceFilter, searchQuery, sortBy]);

  // Cart Calculations
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const couponDiscount =
    appliedCoupon === "NOVELTY10" && cartSubtotal >= 499
      ? Math.round(cartSubtotal * 0.1)
      : appliedCoupon === "WELCOME50" && cartSubtotal >= 299
      ? 50
      : 0;
  const cartTotal = Math.max(0, cartSubtotal - couponDiscount);

  // Cart Actions
  const addToCart = (product, qty = 1) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: Math.min(product.stock, item.qty + qty) }
            : item
        );
      }
      return [...prev, { ...product, qty: Math.min(product.stock, qty) }];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist ❤️");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const openProductDetails = (product) => {
    setSelectedProduct(product);
    setSelectedProductQty(1);
    setAnalytics((prev) => ({ ...prev, productViews: prev.productViews + 1 }));
    setRecentlyViewedIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 4));
  };

  // Single Product Quick WhatsApp Order
  const handleQuickProductWhatsApp = (product, qty = 1) => {
    setAnalytics((prev) => ({ ...prev, whatsappClicks: prev.whatsappClicks + 1 }));
    const msg = `Hello ${store.storeName} 👋

I want to order / enquire about this product:

🛍️ Product: ${product.name}
Quantity: ${qty}
Price: ₹${product.price * qty}

Please share availability and delivery details.`;
    openWhatsApp(store.whatsappNumber, msg);
  };

  // Full Cart Checkout via WhatsApp
  const handlePlaceWhatsAppOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!customerForm.name.trim() || customerForm.name.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    const cleanPhone = customerForm.mobile.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!customerForm.address.trim() || customerForm.address.trim().length < 4) {
      setFormError("Please enter your delivery address or type 'Store Pickup'.");
      return;
    }

    setFormError("");
    setAnalytics((prev) => ({ ...prev, whatsappClicks: prev.whatsappClicks + 1 }));

    // Record order in Admin Dashboard
    const newOrder = {
      id: `ORD-${Math.floor(2043 + Math.random() * 900)}`,
      tenantSlug: store.slug,
      customerName: customerForm.name.trim(),
      mobile: cleanPhone,
      address: customerForm.address.trim(),
      note: customerForm.note.trim(),
      items: cart.map((c) => ({ name: c.name, qty: c.qty, price: c.price })),
      total: cartTotal,
      status: "Pending",
      createdAt: "Just now"
    };
    setOrders((prev) => [newOrder, ...prev]);

    const message = buildCartOrderMessage({
      storeName: store.storeName,
      items: cart,
      subtotal: cartSubtotal,
      discount: couponDiscount,
      total: cartTotal,
      coupon: appliedCoupon,
      customer: { ...customerForm, mobile: cleanPhone }
    });

    openWhatsApp(store.whatsappNumber, message);
    showToast("Order formatted & opening WhatsApp!");
  };

  // Subscription Plan WhatsApp Enquiry
  const handleSubscriptionClick = (planName, priceLabel) => {
    setAnalytics((prev) => ({ ...prev, whatsappClicks: prev.whatsappClicks + 1 }));
    if (planName === "FREE") {
      setViewMode("admin");
      showToast("Welcome! Exploring Store Owner Dashboard (FREE Tier)");
      return;
    }
    const msg = `Hello Novelty Store 👋

I am interested in the ${planName} subscription.

Plan: ${planName}
Price: ${priceLabel}

Please share the next steps for activation.`;
    openWhatsApp(SHOP_WHATSAPP_NUMBER, msg);
  };

  const applyCouponCode = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === "NOVELTY10") {
      if (cartSubtotal < 499) {
        showToast("Add items worth ₹499+ to use NOVELTY10");
        return;
      }
      setAppliedCoupon("NOVELTY10");
      showToast("Coupon NOVELTY10 applied (10% OFF)!");
    } else if (code === "WELCOME50") {
      if (cartSubtotal < 299) {
        showToast("Add items worth ₹299+ to use WELCOME50");
        return;
      }
      setAppliedCoupon("WELCOME50");
      showToast("Coupon WELCOME50 applied (₹50 OFF)!");
    } else {
      showToast("Invalid coupon. Try NOVELTY10 or WELCOME50");
    }
  };

  // ==========================================================================
  // RENDER: ADMIN DASHBOARD VIEW
  // ==========================================================================
  if (viewMode === "admin") {
    return (
      <AdminDashboard
        store={store}
        tenants={tenants}
        setTenants={setTenants}
        activeTenantSlug={activeTenantSlug}
        setActiveTenantSlug={setActiveTenantSlug}
        products={products}
        setProducts={setProducts}
        categories={categories}
        setCategories={setCategories}
        orders={orders}
        setOrders={setOrders}
        analytics={analytics}
        onBackToStore={() => setViewMode("store")}
        showToast={showToast}
      />
    );
  }

  // ==========================================================================
  // RENDER: STOREFRONT VIEW
  // ==========================================================================
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);
  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const wishlistProducts = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-stone-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Offer & Multi-Tenant Bar */}
      <div className="bg-teal-900 text-teal-50 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="font-medium truncate">{store.promoBanner}</p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-teal-200">SaaS Store Switcher:</span>
            <select
              aria-label="Switch Store Tenant"
              value={activeTenantSlug}
              onChange={(e) => setActiveTenantSlug(e.target.value)}
              className="bg-teal-800 text-white border border-teal-700 rounded-md px-2 py-0.5 text-xs focus:outline-none"
            >
              {Object.values(tenants).map((tn) => (
                <option key={tn.slug} value={tn.slug}>
                  /store/{tn.slug}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white flex items-center justify-center font-black text-lg shadow-sm group-hover:scale-105 transition">
              N
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-base sm:text-lg text-stone-900 block leading-none">
                {store.storeName}
              </span>
              <span className="text-[11px] font-medium text-teal-700 block mt-0.5">
                {store.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Quick Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600">
            <a href="#catalog" className="hover:text-teal-700 transition">Catalog</a>
            <a href="#offers" className="hover:text-teal-700 transition">Offers</a>
            <a href="#about" className="hover:text-teal-700 transition">About & Location</a>
            <a href="#pricing" className="hover:text-teal-700 transition">SaaS Plans</a>
          </nav>

          {/* Right Controls: Language Switcher, Wishlist, Cart, Admin */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* 3-Language Switcher */}
            <div className="flex items-center bg-stone-100 p-0.5 rounded-lg border border-stone-200 text-xs font-semibold">
              {[
                { code: "en", label: "English" },
                { code: "hi", label: "हिंदी" },
                { code: "hinglish", label: "Hinglish" }
              ].map((item) => (
                <button
                  key={item.code}
                  onClick={() => setLang(item.code)}
                  className={`px-2 py-1 rounded-md transition ${
                    lang === item.code
                      ? "bg-white text-teal-800 shadow-sm"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Open Wishlist"
              className="relative p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-3.5 py-2 rounded-xl text-sm font-semibold transition shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{t.viewCart}</span>
              <span className="bg-amber-400 text-stone-950 text-xs font-extrabold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>

            {/* Owner Admin Switch */}
            <button
              onClick={() => setViewMode("admin")}
              className="hidden md:flex items-center gap-1.5 border border-stone-300 hover:border-teal-600 text-stone-700 hover:text-teal-700 px-3 py-2 rounded-xl text-xs font-semibold transition"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              {t.adminPanel}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-100"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-3 space-y-2 text-sm font-medium">
            <a href="#catalog" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-stone-700">Browse Products</a>
            <a href="#offers" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-stone-700">Special Offers</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-stone-700">Store Location & Hours</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-stone-700">SaaS Plans (₹0 / ₹199 / ₹499)</a>
            <button
              onClick={() => { setMobileMenuOpen(false); setViewMode("admin"); }}
              className="w-full text-left py-2 px-3 rounded-lg bg-teal-50 text-teal-800 font-semibold flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              {t.adminPanel} (Manage Products & Orders)
            </button>
          </div>
        )}
      </header>

      {/* ==================================================================== */}
      {/* SECTION 1: HERO SECTION                                              */}
      {/* ==================================================================== */}
      <section id="top" className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/15 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-amber-300">
              <Sparkles className="w-4 h-4" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              {t.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-teal-100 max-w-2xl leading-relaxed">
              {t.heroSubtext}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold px-6 py-3.5 rounded-xl shadow-lg transition transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5" />
                {t.shopNow}
              </a>

              <button
                onClick={() =>
                  openWhatsApp(
                    store.whatsappNumber,
                    `Hello ${store.storeName} 👋 I want to browse and place an order on WhatsApp.`
                  )
                }
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                {t.whatsappOrderCta}
              </button>
            </div>

            {/* Trust Mini Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-lg text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-teal-100">
                <ShieldCheck className="w-5 h-5 text-amber-300 shrink-0" />
                <span>100% Real Local Shop</span>
              </div>
              <div className="flex items-center gap-2 text-teal-100">
                <Truck className="w-5 h-5 text-amber-300 shrink-0" />
                <span>{t.freeDeliveryBadge}</span>
              </div>
              <div className="flex items-center gap-2 text-teal-100">
                <Zap className="w-5 h-5 text-amber-300 shrink-0" />
                <span>No Login Needed</span>
              </div>
            </div>
          </div>

          {/* Right Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Live Store Preview • {store.storeName}
                </span>
                <span className="inline-flex items-center gap-1 text-xs bg-emerald-500/20 text-emerald-200 px-2.5 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Open Now
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {featuredProducts.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => openProductDetails(item)}
                    className="bg-white text-stone-900 rounded-2xl p-3 cursor-pointer hover:shadow-lg transition"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-28 object-cover rounded-xl mb-2.5"
                    />
                    <p className="font-bold text-xs line-clamp-1">{item.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="font-extrabold text-teal-800 text-sm">₹{item.price}</span>
                      <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-1.5 py-0.5 rounded">
                        {item.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-teal-950/70 rounded-2xl p-4 flex items-center justify-between gap-3 border border-white/10">
                <div>
                  <p className="text-xs text-teal-200">Direct Store WhatsApp</p>
                  <p className="font-bold text-sm text-white">+91 88397 68586</p>
                </div>
                <button
                  onClick={() =>
                    openWhatsApp(
                      store.whatsappNumber,
                      `Hello ${store.storeName} 👋 I have a question about your products.`
                    )
                  }
                  className="bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition"
                >
                  {t.chatWithUs}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 2: CATEGORIES BAR                                            */}
      {/* ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">{t.categoriesTitle}</h2>
            <p className="text-sm text-stone-500 mt-1">{t.categoriesSub}</p>
          </div>
          <a href="#catalog" className="text-sm font-bold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1">
            View All ({products.length}) <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => {
              setSelectedCategory("All");
              document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition ${
              selectedCategory === "All"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-stone-700 border border-stone-200 hover:border-teal-600"
            }`}
          >
            {t.allCategories} ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? "bg-teal-700 text-white shadow-sm"
                  : "bg-white text-stone-700 border border-stone-200 hover:border-teal-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 3: FULL SEARCHABLE & FILTERABLE PRODUCT CATALOG              */}
      {/* ==================================================================== */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Search & Filter Control Box */}
        <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-sm mb-8 space-y-4">
          <div className="grid md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setAnalytics((prev) => ({ ...prev, searches: prev.searches + 1 }));
                }}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            {/* Category Dropdown */}
            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="All">Category: All</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="md:col-span-2">
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="all">Price: Any</option>
                <option value="under500">Under ₹500</option>
                <option value="500to1000">₹500 – ₹1000</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="popular">Sort: Popular</option>
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Toggle Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setOnlyInStock(!onlyInStock)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  onlyInStock
                    ? "bg-teal-50 border-teal-600 text-teal-800"
                    : "bg-stone-50 border-stone-200 text-stone-600"
                }`}
              >
                ✓ In Stock Only
              </button>
              <button
                onClick={() => setOnlyDiscounted(!onlyDiscounted)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  onlyDiscounted
                    ? "bg-amber-50 border-amber-500 text-amber-900"
                    : "bg-stone-50 border-stone-200 text-stone-600"
                }`}
              >
                🏷️ On Discount
              </button>
            </div>
            <p className="text-xs text-stone-500 font-medium">
              Showing <span className="font-bold text-stone-900">{filteredProducts.length}</span> products
            </p>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
            <p className="text-lg font-bold text-stone-800">No matching products found</p>
            <p className="text-sm text-stone-500">Try clearing your search filter or ask us directly on WhatsApp!</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setPriceFilter("all");
                setOnlyInStock(false);
                setOnlyDiscounted(false);
              }}
              className="px-4 py-2 bg-teal-700 text-white rounded-xl text-sm font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                t={t}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={() => toggleWishlist(product.id)}
                onOpenDetails={() => openProductDetails(product)}
                onAddToCart={() => addToCart(product, 1)}
                onOrderWhatsApp={() => handleQuickProductWhatsApp(product, 1)}
              />
            ))}
          </div>
        )}
      </section>

      {/* ==================================================================== */}
      {/* SECTION 4: SPECIAL OFFERS & PROMOTIONAL BANNER                       */}
      {/* ==================================================================== */}
      <section id="offers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 sm:p-10 text-white shadow-lg flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-block bg-black/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              🔥 आज का Special Offer
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold">{t.offersTitle}</h2>
            <p className="text-amber-50 text-sm sm:text-base max-w-xl">
              Use code <span className="font-mono font-black bg-white text-stone-900 px-2 py-0.5 rounded">NOVELTY10</span> in your cart for 10% instant discount on orders above ₹499, or <span className="font-mono font-black bg-white text-stone-900 px-2 py-0.5 rounded">WELCOME50</span> for ₹50 OFF!
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <button
              onClick={() => {
                setCouponInput("NOVELTY10");
                setIsCartOpen(true);
              }}
              className="bg-stone-950 hover:bg-stone-800 text-white font-bold px-6 py-3.5 rounded-xl shadow transition"
            >
              Apply NOVELTY10 in Cart
            </button>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 5: BEST SELLERS & NEW ARRIVALS HIGHLIGHTS                    */}
      {/* ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-12">
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-stone-900 flex items-center gap-2">
              <Flame className="w-6 h-6 text-orange-500" /> {t.bestSellersTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellers.map((p) => (
              <MiniHighlightCard
                key={p.id}
                product={p}
                t={t}
                onOpen={() => openProductDetails(p)}
                onAdd={() => addToCart(p, 1)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-stone-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-teal-600" /> {t.newArrivalsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newArrivals.map((p) => (
              <MiniHighlightCard
                key={p.id}
                product={p}
                t={t}
                onOpen={() => openProductDetails(p)}
                onAdd={() => addToCart(p, 1)}
              />
            ))}
          </div>
        </div>

        {/* Recently Viewed Section */}
        {recentlyViewedProducts.length > 0 && (
          <div className="pt-4 border-t border-stone-200">
            <h3 className="text-lg font-bold text-stone-800 mb-4">{t.recentlyViewed}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recentlyViewedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => openProductDetails(p)}
                  className="bg-white border border-stone-200 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:border-teal-600 transition"
                >
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-stone-900 truncate">{p.name}</p>
                    <p className="text-xs font-extrabold text-teal-700 mt-0.5">₹{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ==================================================================== */}
      {/* SECTION 6: HOW WHATSAPP ORDERING WORKS & WHY CHOOSE US               */}
      {/* ==================================================================== */}
      <section className="bg-white border-y border-stone-200 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">{t.howItWorksTitle}</h2>
            <p className="text-sm text-stone-500 mt-2">Simple 3-step ordering designed for speed and trust.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Browse & Add to Cart",
                desc: "Pick your favourite gifts, toys, stationery or daily items from our live store catalog."
              },
              {
                step: "02",
                title: "Enter Name & Address",
                desc: "No complicated signup or password. Just type your name, phone, and address or 'Store Pickup'."
              },
              {
                step: "03",
                title: "Send on WhatsApp",
                desc: "Your itemized bill opens directly in WhatsApp (+91 88397 68586) for instant confirmation."
              }
            ].map((item) => (
              <div key={item.step} className="bg-stone-50 rounded-2xl p-6 border border-stone-200">
                <span className="inline-block text-xs font-black bg-teal-700 text-white px-2.5 py-1 rounded-lg mb-3">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-stone-900">{item.title}</h3>
                <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Customer Reviews (Clearly Labeled Demo Content) */}
          <div className="pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="text-xl font-extrabold text-stone-900">{t.reviewsTitle}</h3>
              <span className="text-xs bg-stone-100 text-stone-600 px-2.5 py-1 rounded-md border border-stone-200">
                Demo Placeholder Reviews (Manageable in Admin)
              </span>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {DEMO_REVIEWS.map((rev) => (
                <div key={rev.id} className="bg-stone-50 rounded-2xl p-5 border border-stone-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold text-stone-400">{rev.tag}</span>
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed">"{rev.text}"</p>
                  <p className="text-xs font-bold text-stone-900">— {rev.author}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 7: ABOUT STORE, LOCATION, OPENING HOURS & CONTACT            */}
      {/* ==================================================================== */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                {t.aboutTitle}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                {store.storeName} — Serving Our Neighborhood With Pride
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                We started as a friendly neighborhood variety & novelty shop bringing quality gifts, kids' toys, trendy stationery, home decor, and everyday essentials under one roof. Now you can browse our shelves from home and order directly on WhatsApp!
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-900">Store Address</p>
                  <p className="text-stone-600">{store.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-900">Opening Hours</p>
                  <p className="text-stone-600">{store.openingHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-900">Local Delivery & Pickup</p>
                  <p className="text-stone-600">{store.deliveryInfo}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={store.mapQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition"
              >
                <MapPin className="w-4 h-4" /> {t.getDirections}
              </a>
              <button
                onClick={() =>
                  openWhatsApp(
                    store.whatsappNumber,
                    `Hello ${store.storeName} 👋 Please share your exact Google Maps location pin.`
                  )
                }
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition"
              >
                <MessageCircle className="w-4 h-4" /> Ask Location on WhatsApp
              </button>
            </div>
          </div>

          {/* Interactive Store Map Card */}
          <div className="lg:col-span-6 bg-teal-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-2 relative z-10">
              <span className="inline-block bg-white/15 px-3 py-1 rounded-full text-xs font-bold">
                📍 Physical Store & Pickup Counter
              </span>
              <h3 className="text-2xl font-extrabold">{t.locationTitle}</h3>
              <p className="text-sm text-teal-100">{store.address}</p>
            </div>

            <div className="my-6 bg-teal-950/60 border border-white/15 rounded-2xl p-5 space-y-3 relative z-10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-teal-200">WhatsApp Order Desk:</span>
                <span className="font-bold">+91 88397 68586</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-teal-200">Store Pickup Time:</span>
                <span className="font-bold">Ready in 20–30 Mins</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-teal-200">Payment Modes at Store:</span>
                <span className="font-bold">UPI / Cash / Card</span>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-4 bg-white text-stone-900 rounded-2xl p-4">
              <div>
                <p className="text-xs font-bold text-stone-500">Need help finding an item?</p>
                <p className="text-sm font-extrabold">Message the shop owner directly</p>
              </div>
              <button
                onClick={() =>
                  openWhatsApp(
                    store.whatsappNumber,
                    `Hello ${store.storeName} 👋 I have a question about your products.`
                  )
                }
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shrink-0"
              >
                WhatsApp Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 8: SAAS SUBSCRIPTION PLANS & PRICING (₹0 / ₹199 / ₹499)      */}
      {/* ==================================================================== */}
      <section id="pricing" className="bg-stone-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 bg-amber-400/15 text-amber-300 border border-amber-400/30 px-3.5 py-1 rounded-full text-xs font-bold">
              <Store className="w-3.5 h-3.5" /> Multi-Store SaaS Platform for Local Indian Shops
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">{t.plansTitle}</h2>
            <p className="text-sm sm:text-base text-stone-300">{t.plansSub}</p>
            <p className="text-xs text-stone-400">
              Online Razorpay recurring billing: <span className="text-amber-300 font-semibold">READY FOR INTEGRATION</span> • Instant activation via WhatsApp active today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {/* FREE PLAN */}
            <div className="bg-stone-800/80 border border-stone-700 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold uppercase tracking-wider text-stone-300">FREE</span>
                  <span className="text-xs bg-stone-700 text-stone-300 px-2.5 py-0.5 rounded-full">Starter</span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-black">₹0</span>
                  <span className="text-stone-400 text-sm">/month</span>
                </div>
                <p className="text-xs text-stone-400 mt-2">Perfect for testing your digital shop link.</p>

                <ul className="mt-6 space-y-3 text-sm text-stone-200">
                  {[
                    "Basic online store",
                    "Limited products (up to 15)",
                    "WhatsApp ordering",
                    "Basic product listing",
                    "Basic store information"
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSubscriptionClick("FREE", "₹0/month")}
                className="mt-8 w-full py-3.5 px-4 rounded-xl bg-stone-700 hover:bg-stone-600 text-white font-bold text-sm transition"
              >
                Start Free
              </button>
            </div>

            {/* PRO PLAN (RECOMMENDED) */}
            <div className="bg-gradient-to-b from-teal-900 to-stone-800 border-2 border-amber-400 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative shadow-2xl">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-stone-950 text-xs font-black uppercase tracking-wider px-4 py-1 rounded-full shadow">
                ⭐ Most Popular • Recommended
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold uppercase tracking-wider text-amber-300">PRO</span>
                  <span className="text-xs bg-amber-400/20 text-amber-200 px-2.5 py-0.5 rounded-full">Growing Shops</span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">₹199</span>
                  <span className="text-teal-200 text-sm">/month</span>
                </div>
                <p className="text-xs text-teal-200 mt-2">Everything a local shop needs to grow daily orders.</p>

                <ul className="mt-6 space-y-3 text-sm text-white">
                  {[
                    "Full online store",
                    "More products (up to 250)",
                    "WhatsApp ordering",
                    "Product management",
                    "Offers & discounts",
                    "Customer enquiries",
                    "Basic analytics",
                    "Custom store branding",
                    "Better customization"
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-amber-300 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSubscriptionClick("PRO", "₹199/month")}
                className="mt-8 w-full py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Choose Pro
              </button>
            </div>

            {/* ULTRA PLAN */}
            <div className="bg-stone-800/90 border border-purple-500/50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold uppercase tracking-wider text-purple-300">ULTRA</span>
                  <span className="text-xs bg-purple-500/20 text-purple-200 px-2.5 py-0.5 rounded-full">Premium Brand</span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-black">₹499</span>
                  <span className="text-stone-400 text-sm">/month</span>
                </div>
                <p className="text-xs text-stone-400 mt-2">For high-volume stores & multi-branch businesses.</p>

                <ul className="mt-6 space-y-3 text-sm text-stone-200">
                  {[
                    "Everything in PRO",
                    "Unlimited products",
                    "Advanced analytics",
                    "Customer management",
                    "Coupons & offers",
                    "Featured products",
                    "Priority support",
                    "Custom domain support",
                    "Advanced store customization",
                    "Advanced business tools"
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSubscriptionClick("ULTRA", "₹499/month")}
                className="mt-8 w-full py-3.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Choose Ultra
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 9: FOOTER & LEGAL LINKS                                      */}
      {/* ==================================================================== */}
      <footer className="bg-stone-950 text-stone-400 py-12 px-4 sm:px-6 lg:px-8 mt-auto border-t border-stone-800">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-extrabold text-lg">
              <span className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center">N</span>
              {store.storeName}
            </div>
            <p className="text-xs leading-relaxed text-stone-400">
              Your trusted local physical store, now online with instant WhatsApp ordering. Powered by our multi-store local commerce engine.
            </p>
            <p className="text-xs text-emerald-400 font-semibold">
              WhatsApp Support: +91 88397 68586
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalog" className="hover:text-white">All Products</a></li>
              <li><a href="#offers" className="hover:text-white">Special Offers</a></li>
              <li><a href="#about" className="hover:text-white">Store Location & Hours</a></li>
              <li><a href="#pricing" className="hover:text-white">Create Your Own Store (SaaS)</a></li>
              <li>
                <button onClick={() => setViewMode("admin")} className="text-teal-400 hover:underline font-semibold">
                  Owner Admin Dashboard →
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Policies & Trust</h4>
            <ul className="space-y-2 text-xs">
              {[
                { key: "about", label: "About Us" },
                { key: "shipping", label: "Shipping & Delivery Policy" },
                { key: "returns", label: "Return & Refund Policy" },
                { key: "privacy", label: "Privacy Policy" },
                { key: "terms", label: "Terms & Conditions" }
              ].map((item) => (
                <li key={item.key}>
                  <button onClick={() => setLegalModal(item.key)} className="hover:text-white">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold">Direct Contact</h4>
            <p className="text-xs">{store.address}</p>
            <p className="text-xs">{store.openingHours}</p>
            <button
              onClick={() =>
                openWhatsApp(
                  store.whatsappNumber,
                  `Hello ${store.storeName} 👋 I have a question about your products.`
                )
              }
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} {store.storeName}. All rights reserved.</p>
          <p>WhatsApp-First Commerce Architecture • Ready for Custom Domains & Razorpay</p>
        </div>
      </footer>

      {/* ==================================================================== */}
      {/* FLOATING WHATSAPP BUTTON (ALWAYS ACCESSIBLE)                         */}
      {/* ==================================================================== */}
      <button
        onClick={() =>
          openWhatsApp(
            store.whatsappNumber,
            `Hello ${store.storeName} 👋 I have a question about your products.`
          )
        }
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-3.5 rounded-full shadow-2xl transition transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="hidden sm:inline text-sm">WhatsApp Help</span>
      </button>

      {/* ==================================================================== */}
      {/* MODAL 1: PRODUCT DETAILS MODAL                                       */}
      {/* ==================================================================== */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {selectedProduct.category}
              </span>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid md:grid-cols-2 gap-6">
              <div className="relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-72 object-cover rounded-2xl border border-stone-200"
                />
                {selectedProduct.badge && (
                  <span className="absolute top-3 left-3 bg-amber-400 text-stone-950 text-xs font-extrabold px-3 py-1 rounded-full shadow">
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900">
                    {selectedProduct.name}
                  </h2>

                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-teal-800">₹{selectedProduct.price}</span>
                    {selectedProduct.originalPrice > selectedProduct.price && (
                      <>
                        <span className="text-sm text-stone-400 line-through">
                          ₹{selectedProduct.originalPrice}
                        </span>
                        <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                          {Math.round(
                            ((selectedProduct.originalPrice - selectedProduct.price) /
                              selectedProduct.originalPrice) *
                              100
                          )}
                          % OFF
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-emerald-700">
                    {selectedProduct.stock > 0
                      ? `✓ ${t.inStock} (${selectedProduct.stock} units available)`
                      : `✕ ${t.outOfStock}`}
                  </p>

                  <p className="text-sm text-stone-600 leading-relaxed pt-1">
                    {selectedProduct.fullDesc || selectedProduct.shortDesc}
                  </p>
                </div>

                {/* Quantity + Action Buttons */}
                <div className="space-y-3 pt-3 border-t border-stone-200">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-stone-600">Quantity:</span>
                    <div className="flex items-center border border-stone-300 rounded-xl">
                      <button
                        onClick={() => setSelectedProductQty((q) => Math.max(1, q - 1))}
                        className="p-2 hover:bg-stone-100 rounded-l-xl"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-bold">{selectedProductQty}</span>
                      <button
                        onClick={() =>
                          setSelectedProductQty((q) => Math.min(selectedProduct.stock || 1, q + 1))
                        }
                        className="p-2 hover:bg-stone-100 rounded-r-xl"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      disabled={selectedProduct.stock <= 0}
                      onClick={() => {
                        addToCart(selectedProduct, selectedProductQty);
                        setSelectedProduct(null);
                        setIsCartOpen(true);
                      }}
                      className="py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:opacity-40 text-white font-bold text-sm transition flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" /> {t.addToCart}
                    </button>

                    <button
                      onClick={() => handleQuickProductWhatsApp(selectedProduct, selectedProductQty)}
                      className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" /> {t.orderOnWhatsapp}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Products */}
            <div className="bg-stone-50 px-6 py-4 border-t border-stone-200">
              <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500 mb-3">
                {t.relatedProducts} & {t.youMayAlsoLike}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {products
                  .filter((p) => p.id !== selectedProduct.id)
                  .slice(0, 3)
                  .map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => openProductDetails(rel)}
                      className="bg-white p-2.5 rounded-xl border border-stone-200 flex items-center gap-2.5 cursor-pointer hover:border-teal-600"
                    >
                      <img src={rel.image} alt={rel.name} className="w-11 h-11 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-stone-800 truncate">{rel.name}</p>
                        <p className="text-xs font-extrabold text-teal-700">₹{rel.price}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* DRAWER 2: SHOPPING CART & WHATSAPP CHECKOUT                          */}
      {/* ==================================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-teal-700" />
                <h2 className="text-lg font-extrabold text-stone-900">
                  {t.viewCart} ({cartCount})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
                  <p className="font-bold text-stone-800">Your cart is empty</p>
                  <p className="text-xs text-stone-500">Add gifts, toys, or daily items to order on WhatsApp.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2.5 bg-teal-700 text-white rounded-xl text-sm font-bold"
                  >
                    {t.continueShopping}
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items List */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3.5 bg-stone-50 p-3 rounded-2xl border border-stone-200"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-stone-900 truncate">{item.name}</p>
                          <p className="text-xs font-extrabold text-teal-800 mt-0.5">
                            ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateCartQty(item.id, -1)}
                              className="w-7 h-7 rounded-lg bg-white border border-stone-300 flex items-center justify-center hover:bg-stone-100"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                            <button
                              onClick={() => updateCartQty(item.id, 1)}
                              className="w-7 h-7 rounded-lg bg-white border border-stone-300 flex items-center justify-center hover:bg-stone-100"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="p-2 text-stone-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Code Box */}
                  <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 space-y-2">
                    <label className="text-xs font-bold text-amber-950 block">
                      Have a Promo Code? (Try: NOVELTY10 or WELCOME50)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter code..."
                        className="flex-1 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold uppercase focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={applyCouponCode}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs"
                      >
                        Apply
                      </button>
                    </div>
                  </div>

                  {/* Bill Summary */}
                  <div className="bg-stone-100 rounded-2xl p-4 space-y-2 text-sm">
                    <div className="flex justify-between text-stone-600">
                      <span>{t.subtotal}</span>
                      <span className="font-semibold">₹{cartSubtotal}</span>
                    </div>
                    {couponDiscount > 0 && (
                      <div className="flex justify-between text-emerald-700 font-semibold">
                        <span>{t.discount} ({appliedCoupon})</span>
                        <span>-₹{couponDiscount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-black text-stone-900 pt-2 border-t border-stone-200">
                      <span>{t.total}</span>
                      <span>₹{cartTotal}</span>
                    </div>
                  </div>

                  {/* Customer Details Form */}
                  <form id="whatsapp-checkout-form" onSubmit={handlePlaceWhatsAppOrder} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-extrabold text-stone-900">{t.customerDetails}</h3>
                      <span className="text-[11px] text-emerald-700 font-semibold">No Login Needed</span>
                    </div>

                    {formError && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3 py-2 rounded-xl flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">{t.nameLabel}</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={customerForm.name}
                        onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">{t.mobileLabel}</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9825012345"
                        value={customerForm.mobile}
                        onChange={(e) => setCustomerForm({ ...customerForm, mobile: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">{t.addressLabel}</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="House/Flat No, Area, City OR type 'Store Pickup'"
                        value={customerForm.address}
                        onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">{t.noteLabel}</label>
                      <input
                        type="text"
                        placeholder="e.g. Please deliver in the evening / Gift wrap"
                        value={customerForm.note}
                        onChange={(e) => setCustomerForm({ ...customerForm, note: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </form>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t border-stone-200 bg-stone-50 space-y-2">
                <button
                  type="submit"
                  form="whatsapp-checkout-form"
                  className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t.orderOnWhatsapp} (₹{cartTotal})
                </button>
                <p className="text-[11px] text-center text-stone-500">{t.noAccountNeeded}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* DRAWER 3: WISHLIST MODAL                                             */}
      {/* ==================================================================== */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-stone-900 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-current" /> {t.wishlistTitle} ({wishlistProducts.length})
              </h2>
              <button onClick={() => setIsWishlistOpen(false)} className="p-1.5 rounded-lg hover:bg-stone-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {wishlistProducts.length === 0 ? (
                <p className="text-sm text-stone-500 text-center py-12">No saved items yet. Tap the heart icon on any product!</p>
              ) : (
                wishlistProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-200">
                    <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-stone-900 truncate">{p.name}</p>
                      <p className="text-sm font-extrabold text-teal-800">₹{p.price}</p>
                      <button
                        onClick={() => {
                          addToCart(p, 1);
                          setIsWishlistOpen(false);
                          setIsCartOpen(true);
                        }}
                        className="mt-1 text-xs font-bold text-teal-700 hover:underline"
                      >
                        + Move to Cart
                      </button>
                    </div>
                    <button onClick={() => toggleWishlist(p.id)} className="p-1.5 text-rose-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: LEGAL & STORE POLICIES                                      */}
      {/* ==================================================================== */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-lg font-extrabold text-stone-900 capitalize">{legalModal} Policy</h3>
              <button onClick={() => setLegalModal(null)} className="p-1 rounded-lg hover:bg-stone-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-stone-600 space-y-2 leading-relaxed">
              <p className="font-bold text-stone-900">{store.storeName}</p>
              {legalModal === "shipping" && (
                <p>{store.deliveryInfo} Orders confirmed on WhatsApp before 7:00 PM are dispatched the same day.</p>
              )}
              {legalModal === "returns" && (
                <p>Damaged or defective items can be exchanged at our physical store within 3 days of purchase with your WhatsApp order confirmation.</p>
              )}
              {legalModal === "privacy" && (
                <p>We respect your privacy. Your name, phone number, and address are used solely to fulfill and deliver your WhatsApp order.</p>
              )}
              {legalModal === "terms" && (
                <p>Product prices and stock availability are confirmed by the store owner upon receiving your WhatsApp order message.</p>
              )}
              {legalModal === "about" && (
                <p>{store.storeName} is a local retail store located at {store.address}. Contact us on WhatsApp at +91 88397 68586.</p>
              )}
            </div>
            <button
              onClick={() => setLegalModal(null)}
              className="w-full py-2.5 bg-stone-900 text-white rounded-xl text-sm font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// REUSABLE STOREFRONT SUB-COMPONENTS
// ============================================================================
function ProductCard({ product, t, isWishlisted, onToggleWishlist, onOpenDetails, onAddToCart, onOrderWhatsApp }) {
  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <div className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative overflow-hidden bg-stone-100 aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={onOpenDetails}
          className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="bg-stone-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
              {product.badge}
            </span>
          )}
          {discountPct > 0 && (
            <span className="bg-emerald-600 text-white text-[11px] font-extrabold px-2 py-1 rounded-full">
              {discountPct}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={onToggleWishlist}
          aria-label="Save to wishlist"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow hover:scale-110 transition"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "text-rose-500 fill-current" : "text-stone-600"}`} />
        </button>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-teal-700">
            <span>{product.category}</span>
            <span className={product.stock > 0 ? "text-emerald-700" : "text-rose-600"}>
              {product.stock > 0 ? t.inStock : t.outOfStock}
            </span>
          </div>

          <h3
            onClick={onOpenDetails}
            className="font-extrabold text-stone-900 text-base leading-snug cursor-pointer hover:text-teal-700 line-clamp-2"
          >
            {product.name}
          </h3>

          <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">{product.shortDesc}</p>
        </div>

        <div className="space-y-3 pt-2 border-t border-stone-100">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-stone-900">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-stone-400 line-through">₹{product.originalPrice}</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              disabled={product.stock <= 0}
              onClick={onAddToCart}
              className="py-2.5 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:opacity-40 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> {t.addToCart}
            </button>

            <button
              onClick={onOrderWhatsApp}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniHighlightCard({ product, t, onOpen, onAdd }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-3.5 flex flex-col justify-between hover:shadow-md transition">
      <div onClick={onOpen} className="cursor-pointer space-y-2.5">
        <img src={product.image} alt={product.name} className="w-full h-36 object-cover rounded-xl" />
        <p className="text-xs font-extrabold text-stone-900 line-clamp-2">{product.name}</p>
      </div>
      <div className="flex items-center justify-between pt-3 mt-2 border-t border-stone-100">
        <div>
          <span className="text-sm font-black text-teal-800">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-[11px] text-stone-400 line-through ml-1.5">₹{product.originalPrice}</span>
          )}
        </div>
        <button
          onClick={onAdd}
          className="px-2.5 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold"
        >
          + Cart
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 6. OWNER ADMIN DASHBOARD & SAAS MULTI-STORE MANAGER
// ============================================================================
function AdminDashboard({
  store,
  tenants,
  setTenants,
  activeTenantSlug,
  setActiveTenantSlug,
  products,
  setProducts,
  categories,
  setCategories,
  orders,
  setOrders,
  analytics,
  onBackToStore,
  showToast
}) {
  const [tab, setTab] = useState("overview"); // overview | products | orders | customers | settings | saas
  const [newCat, setNewCat] = useState("");
  const [newStoreName, setNewStoreName] = useState("");

  // Add / Edit Product State
  const [editingId, setEditingId] = useState(null);
  const [prodForm, setProdForm] = useState({
    name: "",
    price: "",
    originalPrice: "",
    category: categories[0] || "Gifts",
    stock: "10",
    badge: "New",
    shortDesc: "",
    image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80",
    featured: true,
    bestSeller: false,
    newArrival: true
  });

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!prodForm.name.trim() || !prodForm.price) return;

    const payload = {
      id: editingId || `prod-${Date.now()}`,
      tenantSlug: store.slug,
      name: prodForm.name.trim(),
      price: Number(prodForm.price),
      originalPrice: Number(prodForm.originalPrice) || Number(prodForm.price),
      category: prodForm.category,
      stock: Number(prodForm.stock) || 0,
      badge: prodForm.badge,
      shortDesc: prodForm.shortDesc.trim() || "Quality item available at Novelty Store.",
      fullDesc: prodForm.shortDesc.trim() || "Quality item available at Novelty Store.",
      image: prodForm.image.trim(),
      featured: prodForm.featured,
      bestSeller: prodForm.bestSeller,
      newArrival: prodForm.newArrival,
      rating: 4.9,
      reviewsCount: 1
    };

    if (editingId) {
      setProducts((prev) => prev.map((p) => (p.id === editingId ? payload : p)));
      showToast("Product updated!");
      setEditingId(null);
    } else {
      setProducts((prev) => [payload, ...prev]);
      showToast("New product added to live store!");
    }

    setProdForm({
      name: "",
      price: "",
      originalPrice: "",
      category: categories[0] || "Gifts",
      stock: "10",
      badge: "New",
      shortDesc: "",
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80",
      featured: true,
      bestSeller: false,
      newArrival: true
    });
  };

  const startEditProduct = (p) => {
    setEditingId(p.id);
    setProdForm({
      name: p.name,
      price: String(p.price),
      originalPrice: String(p.originalPrice || ""),
      category: p.category,
      stock: String(p.stock),
      badge: p.badge || "",
      shortDesc: p.shortDesc,
      image: p.image,
      featured: Boolean(p.featured),
      bestSeller: Boolean(p.bestSeller),
      newArrival: Boolean(p.newArrival)
    });
    setTab("products");
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast("Product deleted");
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`Order ${orderId} marked as ${status}`);
  };

  const handleCreateTenantStore = (e) => {
    e.preventDefault();
    if (!newStoreName.trim()) return;
    const slug = newStoreName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    if (!slug || tenants[slug]) {
      showToast("Store slug already exists or invalid");
      return;
    }
    setTenants((prev) => ({
      ...prev,
      [slug]: {
        ...store,
        slug,
        storeName: newStoreName.trim().toUpperCase(),
        tagline: "New SaaS Merchant Store",
        plan: "FREE"
      }
    }));
    setActiveTenantSlug(slug);
    setNewStoreName("");
    showToast(`Created new store: /store/${slug}`);
  };

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const lowStockCount = products.filter((p) => p.stock <= 8).length;

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      {/* Admin Top Header */}
      <header className="bg-stone-950 text-white px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center font-black">
            A
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg leading-none">
              {store.storeName} — Owner Admin
            </h1>
            <p className="text-xs text-stone-400 mt-1">
              Frontend State: <span className="text-emerald-400 font-semibold">IMPLEMENTED</span> • Backend Auth & DB: <span className="text-amber-300 font-semibold">READY FOR INTEGRATION</span>
            </p>
          </div>
        </div>

        <button
          onClick={onBackToStore}
          className="bg-white text-stone-950 hover:bg-stone-200 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition"
        >
          ← Back to Live Storefront
        </button>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: "overview", label: "Dashboard & Analytics" },
            { id: "products", label: `Products & Categories (${products.length})` },
            { id: "orders", label: `Orders (${orders.length})` },
            { id: "settings", label: "Store & Banner Settings" },
            { id: "saas", label: "Multi-Store SaaS Engine" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                tab === item.id
                  ? "bg-teal-700 text-white shadow"
                  : "bg-white text-stone-700 border border-stone-200 hover:border-teal-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Products" value={products.length} sub={`${lowStockCount} Low Stock`} />
              <StatCard label="Total Orders" value={orders.length} sub="WhatsApp Logged" />
              <StatCard label="Estimated Revenue" value={`₹${totalRevenue}`} sub="Excl. Cancelled" />
              <StatCard label="WhatsApp Order Clicks" value={analytics.whatsappClicks} sub={`${analytics.productViews} Product Views`} />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-xs sm:text-sm text-amber-950 space-y-1.5">
              <p className="font-extrabold">🔐 Production Security & Backend Integration Architecture Note:</p>
              <p>
                This demo admin panel persists edits in your browser's <code className="font-mono bg-amber-100 px-1 rounded">localStorage</code> so you can test adding/editing products and orders live without exposing hardcoded passwords in frontend code. For production deployment, connect Supabase/Firebase Auth + PostgreSQL Row-Level Security using environment variables (<code className="font-mono bg-amber-100 px-1 rounded">VITE_SUPABASE_URL</code>).
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS & CATEGORIES MANAGEMENT */}
        {tab === "products" && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-6">
              <form onSubmit={handleSaveProduct} className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
                <h2 className="font-extrabold text-base text-stone-900">
                  {editingId ? "Edit Product" : "+ Add New Product"}
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Product Name *"
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    required
                    placeholder="Selling Price (₹) *"
                    value={prodForm.price}
                    onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="MRP / Original Price (₹)"
                    value={prodForm.originalPrice}
                    onChange={(e) => setProdForm({ ...prodForm, originalPrice: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={prodForm.category}
                    onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Stock Qty"
                    value={prodForm.stock}
                    onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Badge (e.g. Best Seller, New, Sale)"
                  value={prodForm.badge}
                  onChange={(e) => setProdForm({ ...prodForm, badge: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                />
                <input
                  type="url"
                  placeholder="Product Image URL"
                  value={prodForm.image}
                  onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Short Description"
                  value={prodForm.shortDesc}
                  onChange={(e) => setProdForm({ ...prodForm, shortDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                />
                <div className="flex flex-wrap gap-3 text-xs font-semibold">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={prodForm.featured}
                      onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })}
                    /> Featured
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={prodForm.bestSeller}
                      onChange={(e) => setProdForm({ ...prodForm, bestSeller: e.target.checked })}
                    /> Best Seller
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={prodForm.newArrival}
                      onChange={(e) => setProdForm({ ...prodForm, newArrival: e.target.checked })}
                    /> New Arrival
                  </label>
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold"
                  >
                    {editingId ? "Update Product" : "Save Product"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="px-4 py-2.5 bg-stone-200 rounded-xl text-sm font-bold"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Category Manager */}
              <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
                <h3 className="font-extrabold text-sm">Manage Store Categories</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="New category name..."
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newCat.trim() && !categories.includes(newCat.trim())) {
                        setCategories([...categories, newCat.trim()]);
                        setNewCat("");
                        showToast("Category added!");
                      }
                    }}
                    className="px-3.5 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 bg-stone-100 border border-stone-200 px-2.5 py-1 rounded-lg text-xs font-medium"
                    >
                      {c}
                      <button
                        onClick={() => setCategories(categories.filter((item) => item !== c))}
                        className="text-stone-400 hover:text-rose-600"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Table */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
              <h2 className="font-extrabold text-base">Live Store Catalog ({products.length})</h2>
              <div className="divide-y divide-stone-200">
                {products.map((p) => (
                  <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-stone-900 truncate">{p.name}</p>
                        <p className="text-xs text-stone-500">
                          {p.category} • ₹{p.price} • Stock: {p.stock}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => startEditProduct(p)}
                        className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-bold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS & CUSTOMERS */}
        {tab === "orders" && (
          <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4">
            <h2 className="font-extrabold text-base">WhatsApp Orders & Customer Directory</h2>
            <div className="space-y-3">
              {orders.map((ord) => (
                <div key={ord.id} className="border border-stone-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black bg-stone-900 text-white px-2 py-0.5 rounded">
                        {ord.id}
                      </span>
                      <span className="font-bold text-sm">{ord.customerName}</span>
                      <span className="text-xs text-stone-500">({ord.mobile})</span>
                    </div>
                    <p className="text-xs text-stone-600">📍 {ord.address}</p>
                    <p className="text-xs text-stone-700 font-medium">
                      Items: {ord.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}
                    </p>
                    <p className="text-sm font-black text-teal-800">Total: ₹{ord.total} • {ord.createdAt}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                      className="px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold bg-stone-50"
                    >
                      {["Pending", "Confirmed", "Processing", "Delivered", "Cancelled"].map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                    <button
                      onClick={() =>
                        openWhatsApp(
                          ord.mobile.length === 10 ? `91${ord.mobile}` : ord.mobile,
                          `Hello ${ord.customerName} 👋 Your order ${ord.id} from ${store.storeName} is currently: *${ord.status}*.`
                        )
                      }
                      className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                    >
                      Update Customer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: STORE SETTINGS */}
        {tab === "settings" && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-2xl space-y-4">
            <h2 className="font-extrabold text-base">Store Settings & Promotional Banner</h2>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Store Name</label>
              <input
                type="text"
                value={store.storeName}
                onChange={(e) =>
                  setTenants((prev) => ({
                    ...prev,
                    [store.slug]: { ...prev[store.slug], storeName: e.target.value }
                  }))
                }
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Top Offer Banner Text</label>
              <input
                type="text"
                value={store.promoBanner}
                onChange={(e) =>
                  setTenants((prev) => ({
                    ...prev,
                    [store.slug]: { ...prev[store.slug], promoBanner: e.target.value }
                  }))
                }
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Store Address</label>
              <input
                type="text"
                value={store.address}
                onChange={(e) =>
                  setTenants((prev) => ({
                    ...prev,
                    [store.slug]: { ...prev[store.slug], address: e.target.value }
                  }))
                }
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Opening Hours</label>
              <input
                type="text"
                value={store.openingHours}
                onChange={(e) =>
                  setTenants((prev) => ({
                    ...prev,
                    [store.slug]: { ...prev[store.slug], openingHours: e.target.value }
                  }))
                }
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <p className="text-xs text-stone-500">
              Changes reflect immediately on the storefront! Default WhatsApp config: <code className="font-mono">{SHOP_WHATSAPP_NUMBER}</code>
            </p>
          </div>
        )}

        {/* TAB 5: MULTI-STORE SAAS ENGINE */}
        {tab === "saas" && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-2xl space-y-5">
            <div>
              <h2 className="font-extrabold text-base">Multi-Tenant Local Shop SaaS Architecture</h2>
              <p className="text-xs text-stone-500 mt-1">
                Create isolated tenant storefronts under <code className="font-mono">/store/shop-name</code>. Each shop maintains its own store name, settings, plan tier, and WhatsApp order routing.
              </p>
            </div>

            <form onSubmit={handleCreateTenantStore} className="flex gap-2">
              <input
                type="text"
                required
                placeholder="Enter new shop name (e.g. Gupta Toy Palace)"
                value={newStoreName}
                onChange={(e) => setNewStoreName(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold"
              >
                + Launch Store
              </button>
            </form>

            <div className="space-y-2">
              <p className="text-xs font-bold text-stone-600">Active SaaS Tenant Stores:</p>
              {Object.values(tenants).map((tn) => (
                <div
                  key={tn.slug}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 bg-stone-50"
                >
                  <div>
                    <p className="font-bold text-sm">{tn.storeName}</p>
                    <p className="text-xs text-stone-500">URL Slug: /store/{tn.slug} • Plan: {tn.plan}</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTenantSlug(tn.slug);
                      onBackToStore();
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-bold"
                  >
                    Open Storefront →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, sub }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5">
      <p className="text-xs font-semibold text-stone-500">{label}</p>
      <p className="text-2xl sm:text-3xl font-black text-stone-900 mt-1">{value}</p>
      <p className="text-xs text-teal-700 font-semibold mt-1">{sub}</p>
    </div>
  );
}
