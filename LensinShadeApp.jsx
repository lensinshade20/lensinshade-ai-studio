```react
import React, { useState, useRef } from 'react';
import {
  Camera,
  Sparkles,
  Heart,
  Crown,
  Calendar,
  ShoppingCart,
  Upload,
  Check,
  X,
  Menu,
  ArrowRight,
  Lock,
  Image as ImageIcon,
  Wand2,
  Sun,
  Snowflake,
  Palette,
  Briefcase,
  Mountain,
  Cat,
  Info,
  Rocket,
  DollarSign,
  ExternalLink,
  Trash2,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Star
} from 'lucide-react';

// --- DATA: 8 AI STUDIO THEMES ---
const AI_STYLES = [
  {
    id: 'fantasy',
    title: 'Fantasy & Magical Portraits',
    category: 'Fantasy',
    description: 'Step into enchanted forests, glowing castles, or celestial realms with ethereal lighting and magical particles.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    icon: Sparkles,
    badge: 'Most Popular',
    price: 15,
    promptHint: 'e.g., Golden fairy wings, glowing forest background, royal cloak...'
  },
  {
    id: 'professional',
    title: 'Professional Portraits',
    category: 'Portrait',
    description: 'Crisp studio lighting, refined wardrobe touch-ups, and clean executive or creative backdrops for your brand.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    icon: Briefcase,
    badge: 'Studio Quality',
    price: 12,
    promptHint: 'e.g., Warm charcoal backdrop, soft key light, business casual...'
  },
  {
    id: 'animal',
    title: 'Animal Transformations',
    category: 'Pets',
    description: 'Turn your dog, cat, or horse into a regal monarch, woodland adventurer, or mystical guardian.',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
    icon: Cat,
    badge: 'Fan Favorite',
    price: 14,
    promptHint: 'e.g., Royal velvet cape, golden crown, sitting on a rustic throne...'
  },
  {
    id: 'western',
    title: 'Country & Western Themes',
    category: 'Western',
    description: 'Dusty golden-hour pastures, vintage rustic barns, leather tones, and classic frontier storytelling.',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80',
    icon: Mountain,
    badge: 'Signature Look',
    price: 15,
    promptHint: 'e.g., Sunset ranch fence, warm sepia-amber glow, cowboy boots...'
  },
  {
    id: 'holiday',
    title: 'Christmas, Halloween & Holidays',
    category: 'Holiday',
    description: 'Cozy snowy cabins, glowing pumpkin patches, autumn harvest vibes, or festive greeting card scenes.',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80',
    icon: Snowflake,
    badge: 'Seasonal',
    price: 12,
    promptHint: 'e.g., Falling snow, twinkling warm cabin lights, cozy plaid scarf...'
  },
  {
    id: 'background',
    title: 'Background Changes',
    category: 'Edits',
    description: 'Replace distracting clutter with breathtaking mountains, dramatic studio textures, or sunset beaches.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    icon: ImageIcon,
    badge: 'Quick Turnaround',
    price: 10,
    promptHint: 'e.g., Misty mountain overlook at sunrise, natural bokeh blur...'
  },
  {
    id: 'cartoon',
    title: 'Cartoon & Animated Styles',
    category: 'Artistic',
    description: 'Vibrant Pixar-inspired 3D characters, watercolor storybook illustrations, or classic comic art.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
    icon: Palette,
    badge: 'Fun & Giftable',
    price: 14,
    promptHint: 'e.g., Soft 3D animated style, bright expressive eyes, warm glow...'
  },
  {
    id: 'memorial',
    title: 'Memorial Portraits for Pets',
    category: 'Memorial',
    description: 'Gentle, heavenly tributes honoring beloved companions who crossed the rainbow bridge, crafted with care.',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    icon: Heart,
    badge: 'Handcrafted Tribute',
    price: 18,
    promptHint: 'e.g., Pet name "Buddy", soft golden sunbeams, peaceful meadow...'
  }
];

// --- DATA: PORTFOLIO SHOWCASE (PAY-PER-PIC) ---
const PORTFOLIO_ITEMS = [
  {
    id: 'p1',
    title: 'Golden Hour Stallion',
    category: 'Western & Equine',
    price: 19,
    image: 'https://images.unsplash.com/photo-1598974357801-cbca100e65d3?auto=format&fit=crop&w=800&q=80',
    tall: true
  },
  {
    id: 'p2',
    title: 'Misty Forest Companion',
    category: 'Pets & Nature',
    price: 15,
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80',
    tall: false
  },
  {
    id: 'p3',
    title: 'Amber Barn Shadows',
    category: 'Country & Rustic',
    price: 22,
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    tall: false
  },
  {
    id: 'p4',
    title: 'Highland Autumn Portrait',
    category: 'Fantasy & Mood',
    price: 24,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    tall: true
  },
  {
    id: 'p5',
    title: 'Winter Fireside Paws',
    category: 'Holiday Collection',
    price: 18,
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80',
    tall: false
  },
  {
    id: 'p6',
    title: 'Dust & Leather Dusk',
    category: 'Western & Equine',
    price: 25,
    image: 'https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?auto=format&fit=crop&w=800&q=80',
    tall: false
  }
];

// --- DATA: SUBSCRIPTION TIERS ---
const SUBSCRIPTION_TIERS = [
  {
    id: 'starter',
    name: 'Starter Fan',
    monthlyPrice: 9.99,
    annualPrice: 7.99,
    description: 'Perfect for supporters who want exclusive gallery access and a couple of monthly AI magic credits.',
    features: [
      'Full access to exclusive portfolio gallery',
      '2 AI style credits per month',
      'Seasonal holiday pack previews',
      'Watermark-free mobile wallpapers',
      'Member-only Discord / community updates'
    ],
    cta: 'Join Starter Fan',
    popular: false
  },
  {
    id: 'insider',
    name: 'Studio Insider',
    monthlyPrice: 24.99,
    annualPrice: 19.99,
    description: 'Our best value for pet owners, families, and country/western art lovers who love fresh portraits.',
    features: [
      'Unlimited gallery high-res downloads',
      '10 AI portrait transformations/month',
      'All 8 themes (pets, western, fantasy, holiday)',
      'Priority 24-hour turnaround',
      '15% off physical photo prints & sessions'
    ],
    cta: 'Become Studio Insider',
    popular: true
  },
  {
    id: 'vip',
    name: 'VIP Collector',
    monthlyPrice: 49.99,
    annualPrice: 39.99,
    description: 'For collectors and breeders who want unlimited digital artistry plus real-life custom sessions.',
    features: [
      'Unlimited AI portrait edits & variations',
      '1 custom memorial or family portrait session/mo',
      'High-res commercial & print licensing',
      'Direct 1-on-1 artist consultation',
      'Free express shipping on print orders'
    ],
    cta: 'Go VIP Collector',
    popular: false
  }
];

export default function App() {
  // Navigation & UI State
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAnnual, setIsAnnual] = useState(false);
  const [styleFilter, setStyleFilter] = useState('All');

  // Cart & Notifications
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Interactive AI Studio Demo Modal State
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [uploadedPreview, setUploadedPreview] = useState(null);
  const [customNotes, setCustomNotes] = useState('');
  const [outputFormat, setOutputFormat] = useState('digital');
  const [isGenerating, setIsGenerating] = useState(false);
  const [demoComplete, setDemoComplete] = useState(false);
  const fileInputRef = useRef(null);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    sessionType: 'Pet & Animal Portrait',
    date: '',
    location: '',
    notes: ''
  });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Owner Launch Guide Modal
  const [launchGuideOpen, setLaunchGuideOpen] = useState(false);

  // Show temporary notification toast
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  // Add item to cart
  const addToCart = (item) => {
    setCart((prev) => [...prev, { ...item, cartId: Date.now() + Math.random() }]);
    showToast(`Added "${item.title}" to your studio bag!`);
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Handle opening the AI Studio Transformation modal
  const openStyleStudio = (style) => {
    setSelectedStyle(style);
    setUploadedPreview(null);
    setCustomNotes('');
    setOutputFormat('digital');
    setIsGenerating(false);
    setDemoComplete(false);
  };

  // Handle client-side photo upload preview
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Simulate AI request submission
  const handleSimulateAI = (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setDemoComplete(true);
      const formatPrice = outputFormat === 'print' ? 20 : 0;
      addToCart({
        title: `${selectedStyle.title} (${outputFormat === 'print' ? 'High-Res Print' : 'Digital Download'})`,
        price: selectedStyle.price + formatPrice,
        category: 'AI Transformation',
        image: uploadedPreview || selectedStyle.image
      });
    }, 1200);
  };

  // Handle booking form submit
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingSubmitted(true);
    showToast('Session request received! We will confirm via email soon.');
  };

  // Filter AI styles
  const categories = ['All', 'Fantasy', 'Portrait', 'Pets', 'Western', 'Holiday', 'Edits', 'Artistic', 'Memorial'];
  const filteredStyles = styleFilter === 'All'
    ? AI_STYLES
    : AI_STYLES.filter((s) => s.category === styleFilter);

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-amber-500/40 bg-slate-900/95 px-5 py-3.5 text-sm text-amber-100 shadow-2xl shadow-amber-950/50 backdrop-blur-md transition-all">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 text-slate-950 shadow-lg shadow-amber-500/20 transition-transform group-hover:scale-105">
              <Camera className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-serif text-lg font-bold tracking-wide text-amber-50">
                LensinShade
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-amber-400/90">
                AI Studio
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {[
              { id: 'home', label: 'Showcase' },
              { id: 'ai-studio', label: 'AI Studio Features' },
              { id: 'subscriptions', label: 'Subscriptions' },
              { id: 'booking', label: 'Book & Prints' },
              { id: 'contact', label: 'About & Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-amber-200 border border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-amber-500/50 hover:text-amber-300"
              aria-label="Open Cart"
            >
              <ShoppingCart className="h-4 w-4 text-amber-400" />
              <span className="hidden sm:inline">Bag</span>
              {cart.length > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-amber-500 px-1.5 text-[11px] font-bold text-slate-950">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg border border-slate-800 p-2 text-slate-300 md:hidden hover:bg-slate-900"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-slate-950 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {[
                { id: 'home', label: 'Showcase' },
                { id: 'ai-studio', label: 'AI Studio Features' },
                { id: 'subscriptions', label: 'Monthly Subscriptions' },
                { id: 'booking', label: 'Book a Session / Prints' },
                { id: 'contact', label: 'About & Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                    activeTab === item.id
                      ? 'bg-amber-500/15 text-amber-400'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT AREA */}
      <main>
        {/* ==================== HOME / SHOWCASE ==================== */}
        {activeTab === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-slate-800/70">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-950 to-slate-950" />
              <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                  <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Original Photography & Custom AI Portrait Art
                    </div>
                    <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                      Where Authentic Moments Meet{' '}
                      <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                        Golden-Hour Magic
                      </span>
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                      Welcome to <strong className="text-amber-200">LensinShade AI Studio</strong>. Explore exclusive country & western photography, book real-life sessions for you or your animals, or transform everyday photos into fantasy, holiday, and heartfelt pet memorial portraits.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                      <button
                        onClick={() => navigateTo('ai-studio')}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-400 hover:to-amber-500"
                      >
                        <Wand2 className="h-4 w-4" />
                        Explore AI Studio (8 Styles)
                      </button>
                      <button
                        onClick={() => navigateTo('subscriptions')}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-amber-500/50 hover:text-amber-300"
                      >
                        <Crown className="h-4 w-4 text-amber-400" />
                        View Monthly Plans
                      </button>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-amber-400" /> Pay-Per-Pic or Subscribe
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-amber-400" /> Pets, Horses & Families
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-amber-400" /> High-Res Digital & Prints
                      </span>
                    </div>
                  </div>

                  {/* Hero Visual Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="overflow-hidden rounded-2xl border border-amber-500/20 bg-slate-900 shadow-2xl">
                        <img
                          src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=600&q=80"
                          alt="Country and Western Equine Portrait"
                          className="h-56 w-full object-cover transition duration-500 hover:scale-105"
                        />
                        <div className="p-3">
                          <p className="text-xs font-medium text-amber-300">Country & Western</p>
                          <p className="text-[11px] text-slate-400">Warm golden-hour ranch art</p>
                        </div>
                      </div>
                      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                        <img
                          src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
                          alt="Pet Memorial Tribute"
                          className="h-40 w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                    </div>
                    <div className="mt-8 space-y-4">
                      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                        <img
                          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
                          alt="Fantasy Portrait"
                          className="h-40 w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                      <div className="overflow-hidden rounded-2xl border border-amber-500/20 bg-slate-900 shadow-2xl">
                        <img
                          src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80"
                          alt="Animal Transformation"
                          className="h-56 w-full object-cover transition duration-500 hover:scale-105"
                        />
                        <div className="p-3">
                          <p className="text-xs font-medium text-amber-300">Pet Transformations</p>
                          <p className="text-[11px] text-slate-400">Regal, cartoon & memorial</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Feature Strip */}
            <section className="border-b border-slate-800/70 bg-slate-900/40">
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                      8 Signature AI Studio Transformations
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                      Click any theme to upload a photo and try our interactive request preview.
                    </p>
                  </div>
                  <button
                    onClick={() => navigateTo('ai-studio')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 hover:text-amber-300"
                  >
                    View all styles <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {AI_STYLES.map((style) => {
                    const Icon = style.icon;
                    return (
                      <button
                        key={style.id}
                        onClick={() => openStyleStudio(style)}
                        className="group rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-left transition hover:border-amber-500/40 hover:bg-slate-900"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-slate-950">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-100 group-hover:text-amber-300">
                          {style.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">From ${style.price}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Portfolio Showcase (Masonry-style with Watermarks) */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="mb-10 text-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                  Original Photography
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                  Pay-Per-Pic & Subscriber Gallery
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
                  All preview photos are watermarked. Purchase an individual high-resolution print/download, or unlock the entire collection with a monthly subscription.
                </p>
              </div>

              <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
                {PORTFOLIO_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                          item.tall ? 'h-96' : 'h-64'
                        }`}
                      />
                      {/* Subtle Watermark Overlay */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/20">
                        <span className="-rotate-12 select-none font-serif text-lg font-bold tracking-[0.25em] text-white/25 uppercase">
                          LensinShade Proof
                        </span>
                      </div>
                      {/* Lock Badge */}
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur-sm">
                        <Lock className="h-3 w-3" /> Watermarked Preview
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-amber-400/90">
                            {item.category}
                          </p>
                          <h3 className="mt-0.5 font-serif text-lg font-semibold text-white">
                            {item.title}
                          </h3>
                        </div>
                        <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-sm font-bold text-amber-300">
                          ${item.price}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                        <button
                          onClick={() =>
                            addToCart({
                              title: `${item.title} (High-Res Print & Digital)`,
                              price: item.price,
                              category: 'Portfolio Photo',
                              image: item.image
                            })
                          }
                          className="flex-1 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
                        >
                          Buy High-Res Print
                        </button>
                        <button
                          onClick={() => navigateTo('subscriptions')}
                          className="flex-1 rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-amber-500/50 hover:text-amber-300"
                        >
                          Unlock w/ Plan
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ==================== AI STUDIO FEATURES ==================== */}
        {activeTab === 'ai-studio' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-xs font-medium text-amber-300">
                <Wand2 className="h-3.5 w-3.5" /> Interactive AI Portrait Studio
              </div>
              <h1 className="font-serif text-3xl font-bold text-white sm:text-5xl">
                Choose Your Signature Style
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
                Browse all 8 custom themes available at LensinShade AI Studio. Click <strong className="text-amber-200">Try This Style</strong> to upload a photo, add custom notes, and preview your request.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="mb-10 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setStyleFilter(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    styleFilter === cat
                      ? 'bg-amber-500 text-slate-950 font-semibold shadow-lg shadow-amber-500/20'
                      : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-amber-500/40 hover:text-amber-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid of 8 AI Styles */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredStyles.map((style) => {
                const Icon = style.icon;
                return (
                  <div
                    key={style.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 transition hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-950/30"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={style.image}
                        alt={style.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                      <span className="absolute left-3 top-3 rounded-full border border-amber-400/30 bg-slate-950/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                        {style.badge}
                      </span>
                      <div className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-slate-950 shadow-md">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-serif text-lg font-bold text-white">
                        {style.title}
                      </h3>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400">
                        {style.description}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                        <span className="text-sm font-bold text-amber-300">
                          ${style.price}{' '}
                          <span className="text-[11px] font-normal text-slate-400">/ edit</span>
                        </span>
                        <button
                          onClick={() => openStyleStudio(style)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
                        >
                          Try This Style <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================== SUBSCRIPTIONS ==================== */}
        {activeTab === 'subscriptions' && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Recurring Support & Exclusive Perks
              </span>
              <h1 className="mt-2 font-serif text-3xl font-bold text-white sm:text-5xl">
                Monthly Membership Tiers
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
                Join our community for ongoing AI portrait credits, watermark-free downloads, and early access to seasonal holiday collections.
              </p>

              {/* Billing Toggle */}
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-1.5">
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    !isAnnual ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Monthly Billing
                </button>
                <button
                  onClick={() => setIsAnnual(true)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    isAnnual ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Annual Billing
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      isAnnual ? 'bg-slate-950 text-amber-300' : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    Save 20%
                  </span>
                </button>
              </div>
            </div>

            {/* Tier Cards */}
            <div className="grid gap-8 lg:grid-cols-3">
              {SUBSCRIPTION_TIERS.map((tier) => {
                const displayPrice = isAnnual ? tier.annualPrice : tier.monthlyPrice;
                return (
                  <div
                    key={tier.id}
                    className={`relative flex flex-col rounded-3xl border p-8 transition ${
                      tier.popular
                        ? 'border-amber-500/60 bg-gradient-to-b from-amber-950/25 via-slate-900 to-slate-900 shadow-2xl shadow-amber-950/30'
                        : 'border-slate-800 bg-slate-900/80'
                    }`}
                  >
                    {tier.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-950 shadow-md">
                        Most Popular
                      </div>
                    )}

                    <h3 className="font-serif text-2xl font-bold text-white">{tier.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {tier.description}
                    </p>

                    <div className="my-6 flex items-baseline gap-1">
                      <span className="font-serif text-4xl font-bold text-amber-300">
                        ${displayPrice.toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-400">/ month</span>
                    </div>
                    {isAnnual && (
                      <p className="-mt-4 mb-6 text-[11px] text-amber-400/90">
                        Billed annually (${(displayPrice * 12).toFixed(2)}/year)
                      </p>
                    )}

                    <ul className="mb-8 flex-1 space-y-3 text-sm text-slate-300">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() =>
                        addToCart({
                          title: `${tier.name} (${isAnnual ? 'Annual' : 'Monthly'} Plan)`,
                          price: displayPrice,
                          category: 'Subscription'
                        })
                      }
                      className={`w-full rounded-xl py-3.5 text-sm font-semibold transition ${
                        tier.popular
                          ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                          : 'border border-slate-700 bg-slate-800 text-white hover:border-amber-500/50 hover:text-amber-300'
                      }`}
                    >
                      {tier.cta}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================== BOOKING / PRINTS ==================== */}
        {activeTab === 'booking' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Real-Life Photography & Keepsakes
              </span>
              <h1 className="mt-2 font-serif text-3xl font-bold text-white sm:text-5xl">
                Book a Custom Session
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
                Want real-life photos taken of you, your family, or your beloved animals (horses, dogs, cats, livestock)? Request your session below—no upfront payment required to inquire.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-10 shadow-2xl">
              {bookingSubmitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                    <Check className="h-8 w-8" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Session Request Sent!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                    Thank you, <strong className="text-amber-200">{bookingForm.name}</strong>! We received your request for a <strong className="text-amber-200">{bookingForm.sessionType}</strong> and will reach out to <strong className="text-amber-200">{bookingForm.email}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setBookingSubmitted(false);
                      setBookingForm({
                        name: '',
                        email: '',
                        sessionType: 'Pet & Animal Portrait',
                        date: '',
                        location: '',
                        notes: ''
                      });
                    }}
                    className="mt-6 rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
                  >
                    Book Another Session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-300">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-300">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-300">
                        Session Type
                      </label>
                      <select
                        value={bookingForm.sessionType}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, sessionType: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:border-amber-500 focus:outline-none"
                      >
                        <option>Pet & Animal Portrait</option>
                        <option>Horse / Ranch / Western Session</option>
                        <option>Family & Country Portrait</option>
                        <option>Holiday / Seasonal Mini-Session</option>
                        <option>Custom AI Edit Consultation</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-300">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                      Preferred Location / Ranch / Park
                    </label>
                    <input
                      type="text"
                      value={bookingForm.location}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, location: e.target.value })
                      }
                      placeholder="e.g., My barn, local pasture, or golden-hour park..."
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                      Tell us about you or your animals
                    </label>
                    <textarea
                      rows={4}
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                      placeholder="Pet names, breeds, favorite themes (western, fantasy, holiday)..."
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
                  >
                    <Calendar className="h-4 w-4" /> Request Custom Session
                  </button>
                </form>
              )}
            </div>
          </section>
        )}

        {/* ==================== ABOUT / CONTACT ==================== */}
        {activeTab === 'contact' && (
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                  Our Story
                </span>
                <h1 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                  About LensinShade AI Studio
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  LensinShade AI Studio blends rustic-modern photography with thoughtful digital artistry. Whether it’s capturing the spirit of a ranch horse at dusk, creating a joyful holiday card, or crafting a gentle memorial portrait for a beloved pet, every image is finished with warmth, heart, and care.
                </p>
                <div className="mt-8 space-y-4 text-sm text-slate-300">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-amber-400" />
                    <span>hello@lensinshadestudio.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-amber-400" />
                    <span>Available for local shoots & worldwide AI edits</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-4 w-4 text-amber-400" />
                    <span>100% Satisfaction & Personal Touch Guarantee</span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
                <h2 className="font-serif text-xl font-bold text-white">Send a Quick Message</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Questions about a print size, custom theme, or pet memorial?
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    showToast('Message sent! Thank you for reaching out.');
                    e.target.reset();
                  }}
                  className="mt-6 space-y-4"
                >
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your Email"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                  />
                  <textarea
                    required
                    rows={4}
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-amber-500 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-20 border-t border-slate-800/80 bg-slate-950 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
              <Camera className="h-4 w-4" />
            </div>
            <span className="font-serif text-sm font-semibold text-amber-50">
              LensinShade AI Studio
            </span>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} LensinShade AI Studio. All previews watermarked.
          </p>

          <button
            onClick={() => setLaunchGuideOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-300 transition hover:bg-amber-500/20"
          >
            <Rocket className="h-3.5 w-3.5" />
            Owner Dashboard / Zero-Cost Launch Guide
          </button>
        </div>
      </footer>

      {/* ==================== MODAL: INTERACTIVE AI TRANSFORMATION DEMO ==================== */}
      {selectedStyle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
            <button
              onClick={() => setSelectedStyle(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/80 p-2 text-slate-400 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-44 overflow-hidden">
              <img
                src={selectedStyle.image}
                alt={selectedStyle.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              <div className="absolute bottom-4 left-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  Interactive Studio Request
                </span>
                <h2 className="font-serif text-2xl font-bold text-white">
                  {selectedStyle.title}
                </h2>
              </div>
            </div>

            <div className="p-6">
              {demoComplete ? (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white">
                    Added to Your Studio Bag!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-xs text-slate-400">
                    Your simulated <strong className="text-amber-200">{selectedStyle.title}</strong> request is ready in your bag with your custom notes.
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <button
                      onClick={() => {
                        setSelectedStyle(null);
                        setCartOpen(true);
                      }}
                      className="rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                    >
                      Open Bag & Checkout
                    </button>
                    <button
                      onClick={() => setSelectedStyle(null)}
                      className="rounded-xl border border-slate-700 px-5 py-2.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
                    >
                      Keep Browsing
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSimulateAI} className="space-y-5">
                  {/* Photo Upload Preview */}
                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                      1. Upload a Sample Photo (Stays private in your browser)
                    </label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-700 bg-slate-950/60 p-6 text-center transition hover:border-amber-500/50"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      {uploadedPreview ? (
                        <div className="relative">
                          <img
                            src={uploadedPreview}
                            alt="Uploaded preview"
                            className="mx-auto h-36 rounded-xl object-cover shadow-lg"
                          />
                          <span className="mt-2 block text-xs text-amber-400">
                            Click to choose a different photo
                          </span>
                        </div>
                      ) : (
                        <>
                          <Upload className="mb-2 h-8 w-8 text-amber-400" />
                          <p className="text-xs font-medium text-slate-200">
                            Tap or click to upload your photo
                          </p>
                          <p className="mt-1 text-[11px] text-slate-500">
                            JPG, PNG, or WEBP (Instant client-side preview)
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Custom Notes */}
                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                      2. Custom Artist Notes
                    </label>
                    <textarea
                      rows={3}
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder={selectedStyle.promptHint}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  {/* Output Format */}
                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                      3. Choose Output Format
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setOutputFormat('digital')}
                        className={`rounded-xl border p-3 text-left transition ${
                          outputFormat === 'digital'
                            ? 'border-amber-500 bg-amber-500/10'
                            : 'border-slate-700 bg-slate-950'
                        }`}
                      >
                        <p className="text-xs font-semibold text-white">Digital Download</p>
                        <p className="mt-0.5 text-[11px] text-amber-400">
                          ${selectedStyle.price} total
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setOutputFormat('print')}
                        className={`rounded-xl border p-3 text-left transition ${
                          outputFormat === 'print'
                            ? 'border-amber-500 bg-amber-500/10'
                            : 'border-slate-700 bg-slate-950'
                        }`}
                      >
                        <p className="text-xs font-semibold text-white">High-Res Print (+$20)</p>
                        <p className="mt-0.5 text-[11px] text-amber-400">
                          ${selectedStyle.price + 20} total
                        </p>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-60"
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="h-4 w-4 animate-spin" /> Preparing Your Request...
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4 w-4" /> Add Custom Transformation to Bag
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: SHOPPING BAG DRAWER ==================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 p-5">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-amber-400" />
                <h2 className="font-serif text-lg font-bold text-white">Your Studio Bag</h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="py-16 text-center text-slate-400">
                  <ShoppingCart className="mx-auto mb-3 h-10 w-10 text-slate-700" />
                  <p className="text-sm">Your bag is currently empty.</p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      navigateTo('ai-studio');
                    }}
                    className="mt-4 text-xs font-medium text-amber-400 hover:underline"
                  >
                    Browse AI Studio Styles →
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.cartId}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950 p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                          {item.category}
                        </p>
                        <p className="truncate text-sm font-medium text-white">{item.title}</p>
                        <p className="mt-0.5 text-xs font-bold text-amber-300">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-900 hover:text-red-400"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-800 bg-slate-950 p-5">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-slate-400">Estimated Total</span>
                  <span className="font-serif text-xl font-bold text-amber-300">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => {
                    showToast('Demo Checkout complete! Connect Stripe/Ko-fi to accept real payments.');
                    setCart([]);
                    setCartOpen(false);
                  }}
                  className="w-full rounded-xl bg-amber-500 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
                >
                  Proceed to Checkout (Demo)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== MODAL: ZERO-COST LAUNCH GUIDE ==================== */}
      {launchGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-amber-500/30 bg-slate-900 p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setLaunchGuideOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-slate-800 p-2 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <Rocket className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">
                  Zero-Cost Launch Guide
                </h2>
                <p className="text-xs text-amber-300">
                  Run LensinShade AI Studio with $0 upfront out of pocket
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm text-slate-300">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <h3 className="font-semibold text-amber-300">
                  1. Host This Website for Free ($0/mo)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Upload this project to <strong>GitHub</strong> and connect it to <strong>Vercel</strong>, <strong>Netlify</strong>, or <strong>GitHub Pages</strong>. All three offer generous free tiers with HTTPS and mobile support.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <h3 className="font-semibold text-amber-300">
                  2. Accept Monthly Subscriptions Without Upfront Costs
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Replace the demo checkout buttons with free-to-start payment links from <strong>Stripe Payment Links</strong>, <strong>Ko-fi Memberships</strong>, or <strong>Gumroad</strong>. You only pay a small percentage when a customer pays you!
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <h3 className="font-semibold text-amber-300">
                  3. Fulfill AI Portrait Orders with Free-Tier Tools
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  When a client pays and sends a photo via email or Google Form, process their Fantasy, Western, Holiday, or Pet Memorial edit using free-tier tools like <strong>Leonardo AI</strong>, <strong>Bing Image Creator</strong>, or <strong>Canva Magic Studio</strong>, then send the high-res result back via Google Drive.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <h3 className="font-semibold text-amber-300">
                  4. Sell Physical Prints with Print-on-Demand
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Link orders to <strong>Printful</strong> or <strong>Printify</strong> so customers pay first, and the printer ships directly to them—zero inventory cost to you.
                </p>
              </div>
            </div>

            <button
              onClick={() => setLaunchGuideOpen(false)}
              className="mt-6 w-full rounded-xl bg-amber-500 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              Got It — Back to Studio
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
```
