import React, { useState, useDeferredValue } from "react";
import { Beaker, ShieldAlert, Sparkles, Star, ChevronRight, ChevronLeft, Activity, Award, Shield, CheckCircle, ArrowDown, X, Plus, Minus, Eye, Zap, Share2, Copy, Check, Loader2 } from "lucide-react";
import { PRODUCTS } from "../data";
import { Product, ProductSize } from "../types";
import ProductCard from "./ProductCard";
import StarRating from "./StarRating";
import LazyImage from "./LazyImage";
import { motion, AnimatePresence } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 16,
    },
  },
};

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 15,
    },
  },
};

const heroImageVariants = {
  hidden: { opacity: 0, scale: 0.96, rotate: -2 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 18,
      delay: 0.35,
    },
  },
};

interface HomepageProps {
  onNavigate: (view: string, productId?: string) => void;
  onQuickAdd: (product: Product) => void;
  productRatings?: Record<string, { rating: number; reviewsCount: number }>;
  onAddToCart: (product: Product, size: ProductSize, qty: number, initialStep?: "cart" | "shipping" | "payment" | "receipt") => void;
}

export default function Homepage({ onNavigate, onQuickAdd, productRatings, onAddToCart }: HomepageProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const deferredFilter = useDeferredValue(activeFilter);
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [shareOpen, setShareOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isAddingToCart, setIsAddingToCart] = useState<boolean>(false);

  const ingredientsWithPercent = React.useMemo(() => {
    if (!selectedQuickViewProduct) return [];
    
    const parsed = selectedQuickViewProduct.activeIngredients.map(ing => {
      const match = ing.amount.match(/([\d.]+)/);
      const value = match ? parseFloat(match[1]) : 0;
      return {
        ...ing,
        numericAmount: value,
      };
    });
    
    const total = parsed.reduce((sum, item) => sum + item.numericAmount, 0) || 1;
    
    return parsed.map(item => ({
      ...item,
      percentage: Math.round((item.numericAmount / total) * 100),
    }));
  }, [selectedQuickViewProduct]);

  // Find the highest average rating among all products dynamically
  const maxRating = React.useMemo(() => {
    let max = 0;
    PRODUCTS.forEach((p) => {
      const r = productRatings?.[p.id]?.rating ?? p.rating;
      if (r > max) {
        max = r;
      }
    });
    return max;
  }, [productRatings]);

  // Determine if the currently selected product is a highest rated product (Top Rated)
  const isSelectedProductTopRated = React.useMemo(() => {
    if (!selectedQuickViewProduct) return false;
    const rating = productRatings?.[selectedQuickViewProduct.id]?.rating ?? selectedQuickViewProduct.rating;
    return rating >= maxRating;
  }, [selectedQuickViewProduct, productRatings, maxRating]);

  React.useEffect(() => {
    if (!isAutoPlaying || !selectedQuickViewProduct) return;
    const slidesCount = selectedQuickViewProduct.imageUrls && selectedQuickViewProduct.imageUrls.length > 0
      ? selectedQuickViewProduct.imageUrls.length
      : 3; // fallback has 3 slides: front, formula, instructions
    
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slidesCount);
    }, 3500);

    return () => clearInterval(interval);
  }, [isAutoPlaying, selectedQuickViewProduct]);

  const handleOpenQuickView = (product: Product) => {
    setSelectedQuickViewProduct(product);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    setCurrentSlideIndex(0);
    setIsAutoPlaying(true);
  };

  const handleCloseQuickView = () => {
    setSelectedQuickViewProduct(null);
    setSelectedSize(null);
    setQuantity(1);
    setCurrentSlideIndex(0);
    setIsAutoPlaying(true);
    setShareOpen(false);
    setCopied(false);
    setIsAddingToCart(false);
  };

  const handleModalAddToCart = (initialStep: "cart" | "shipping" | "payment" | "receipt" = "cart") => {
    if (selectedQuickViewProduct && selectedSize && !isAddingToCart) {
      setIsAddingToCart(true);
      setTimeout(() => {
        onAddToCart(selectedQuickViewProduct, selectedSize, quantity, initialStep);
        handleCloseQuickView();
      }, 600);
    }
  };

  const filterCategories = ["All", "Heart", "Liver", "Digestion", "Prostate", "Pain Relief", "Immune"];

  const filteredProducts = PRODUCTS.filter((prod) => {
    if (deferredFilter === "All") return true;
    return prod.goal === deferredFilter;
  });

  return (
    <div id="homepage-root" className="bg-white min-h-screen">
      
      {/* HERO SECTION */}
      <section 
        id="hero-banner" 
        className="relative bg-gradient-to-b from-slate-50 via-white to-white py-16 sm:py-24 lg:py-28 overflow-hidden border-b border-slate-100"
        style={{ contentVisibility: "auto" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT HERO TEXT HERO COLUMN */}
            <motion.div 
              className="lg:col-span-7 space-y-6 text-left"
              variants={heroContainerVariants}
              initial="hidden"
              animate="visible"
            >
              
              <motion.div 
                className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase shadow-2xs"
                variants={heroItemVariants}
              >
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                GMP Facility Registered & Clinically Verified
              </motion.div>

              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold text-slate-950 tracking-tight leading-none"
                variants={heroItemVariants}
              >
                Scientifically Crafted.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                  Naturally Proven.
                </span><br />
                Premium Herbal Wellness for Daily Vitality.
              </motion.h1>

              <motion.p 
                className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed max-w-xl"
                variants={heroItemVariants}
              >
                Empowering your health journey with targeted, plant-based supplement formulations built for maximum bioavailability and purity. Formulated with zero cheap fillers.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row items-center gap-4 pt-2"
                variants={heroItemVariants}
              >
                <a 
                  href="#collection-catalog"
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-sans text-sm font-semibold py-4 px-8 rounded-xl shadow-md shadow-emerald-100 flex items-center justify-center gap-2 transition-all hover:translate-y-[-1px]"
                >
                  Explore the Collection
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a 
                  href="#science-about"
                  className="w-full sm:w-auto text-slate-600 hover:text-slate-900 font-sans text-sm font-semibold py-4 px-6 flex items-center justify-center gap-2 transition-colors border border-slate-200 bg-white hover:bg-slate-50 rounded-xl"
                >
                  Our Quality Blueprint
                </a>
              </motion.div>

              {/* Minimal Trust Seals Row */}
              <motion.div 
                className="pt-8 border-t border-slate-150 grid grid-cols-3 gap-4 max-w-lg"
                variants={heroItemVariants}
              >
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">Batch tested</span>
                  <span className="text-sm font-extrabold text-slate-950 mt-0.5 block">100% Guaranteed</span>
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">Origin</span>
                  <span className="text-sm font-extrabold text-slate-950 mt-0.5 block">Strict GMP Lab</span>
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">Satisfaction</span>
                  <span className="text-sm font-extrabold text-slate-950 mt-0.5 block">30-Day Guarantee</span>
                </div>
              </motion.div>

            </motion.div>

            {/* RIGHT GRAPHICAL BOTTLE LINEUP DISPLAY */}
            <motion.div 
              className="lg:col-span-5 relative flex justify-center items-center"
              variants={heroImageVariants}
              initial="hidden"
              animate="visible"
            >
              
              <motion.div 
                className="relative w-80 h-96 bg-gradient-to-tr from-emerald-100/30 to-teal-100/30 rounded-full flex items-center justify-center p-4 shadow-[0_0_40px_rgba(16,185,129,0.1)]"
                animate={{
                  scale: [1, 1.04, 1],
                  opacity: [0.9, 1, 0.9],
                  boxShadow: [
                    "0 0 40px rgba(16, 185, 129, 0.1)",
                    "0 0 60px rgba(20, 184, 166, 0.25)",
                    "0 0 40px rgba(16, 185, 129, 0.1)"
                  ]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Background ambient light */}
                <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl rounded-full" />

                {/* Overlapping supplement bottles representing the lineup */}
                <div className="relative flex items-center gap-1">
                  
                  {/* Left bottle (HepaViva) */}
                  <div className="w-20 h-32 bg-slate-950 border border-slate-800 rounded-xl shadow-lg -rotate-12 translate-x-4 opacity-80 flex flex-col justify-between p-1">
                    <div className="h-1 bg-violet-500 w-full rounded" />
                    <div className="bg-white rounded p-1 text-center h-16 flex flex-col justify-between">
                      <span className="text-[8px] font-black leading-none uppercase">HEPA</span>
                      <span className="text-[5px] text-slate-500 font-mono leading-none uppercase block mt-1">LIVER</span>
                    </div>
                    <div className="h-1 bg-slate-900 w-full" />
                  </div>

                  {/* Center main bottle (ProViva) */}
                  <div className="w-24 h-40 bg-slate-900 border-2 border-slate-800 rounded-2xl shadow-2xl relative z-10 flex flex-col justify-between p-1.5">
                    <div className="h-1.5 bg-emerald-500 w-full rounded" />
                    <div className="bg-white rounded-lg p-1.5 text-center h-22 flex flex-col justify-between shadow-xs">
                      <span className="text-xs font-black leading-none text-slate-900 uppercase">PROVIVA</span>
                      <span className="text-[5px] text-slate-500 font-mono leading-none uppercase block mt-1">IMMUNE DEFENCE</span>
                      <span className="text-[6px] text-emerald-600 font-bold block">100% PURE</span>
                    </div>
                    <div className="h-1 w-full bg-slate-800" />
                  </div>

                  {/* Right bottle (VivaDio) */}
                  <div className="w-20 h-32 bg-slate-950 border border-slate-800 rounded-xl shadow-lg rotate-12 -translate-x-4 opacity-80 flex flex-col justify-between p-1">
                    <div className="h-1 bg-sky-500 w-full rounded" />
                    <div className="bg-white rounded p-1 text-center h-16 flex flex-col justify-between">
                      <span className="text-[8px] font-black leading-none uppercase">VIVADIO</span>
                      <span className="text-[5px] text-slate-500 font-mono leading-none uppercase block mt-1">HEART</span>
                    </div>
                    <div className="h-1 bg-slate-900 w-full" />
                  </div>

                </div>

                {/* Circular glow badge */}
                <div className="absolute -bottom-4 right-4 bg-emerald-600 text-white font-mono text-[9px] font-bold p-3 rounded-full flex flex-col items-center justify-center shadow-lg border-2 border-white leading-none">
                  <span>BIO</span>
                  <span>99%</span>
                </div>

              </motion.div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION GRID (3-Columns with clean icons) */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            
            {/* Col 1 */}
            <div className="text-left space-y-3 p-6 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center shadow-sm">
                <Beaker className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-950">100% Active Botanicals</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-sans">
                Zero synthetic fillers, artificial colors, or harsh excipients. Only standardized clinical extracts (e.g., standardized Silymarin, 95% Curcuminoids) for complete cellular target alignment.
              </p>
            </div>

            {/* Col 2 */}
            <div className="text-left space-y-3 p-6 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center shadow-sm">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-950">Rigorous Quality Standards</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-sans">
                Manufactured inside registered clinical GMP laboratories utilizing advanced humidity controls to protect active phytochemicals, audited by independent laboratory experts.
              </p>
            </div>

            {/* Col 3 */}
            <div className="text-left space-y-3 p-6 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center shadow-sm">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-950">Stomach-Friendly Delivery</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-sans">
                Encapsulated in acid-resistant plant-derived cellulose. Protects active herbal extracts from gastric degradation while avoiding stomach nausea or bloating discomfort.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* MID-PAGE TRUST & AUTHORITY BANNER */}
      <section 
        id="science-about" 
        className="py-12 bg-slate-950 text-white"
        style={{ contentVisibility: "auto" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="max-w-2xl text-left">
              <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
                ★ SCIENTIFIC INTEGRITY & TRUST
              </span>
              <p className="text-base sm:text-lg text-slate-200 font-sans italic leading-relaxed mt-2">
                "Our lab bypasses cheap extraction tricks. By standardizing active phytochemical counts (such as Serenoa repens fatty acids in Viva Nego), we guarantee patients receive identical botanical integrity from batch to batch."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-xs text-emerald-400 font-bold font-mono">
                  QA
                </span>
                <div>
                  <span className="text-sm font-bold text-white block">Dr. Sarah Sterling, PhD</span>
                  <span className="text-xs text-slate-400 block">Lead Phytochemical Quality Analyst</span>
                </div>
              </div>
            </div>

            {/* Badge Grid right */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
                <span className="text-lg font-mono font-bold text-emerald-400 block">100%</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-mono">Certified Vegan</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
                <span className="text-lg font-mono font-bold text-emerald-400 block">GMP</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-mono">Facility Inspected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS CATALOG GRID */}
      <section id="collection-catalog" className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header & Filter Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-widest block">
                Targeted Botanical Support
              </span>
              <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-slate-950 mt-1">
                The Premium Supplement Collection
              </h2>
              <p className="text-sm text-slate-500 font-sans mt-2 max-w-xl">
                Explore our pure, highly-bioavailable dietary formulations tailored for distinct vital wellness vectors.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all ${
                    activeFilter === cat
                      ? "bg-slate-950 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {cat === "All" ? "Shop All" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* ACTIVE PRODUCT CARD GRID */}
          <motion.div 
            key={deferredFilter}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProducts.map((prod) => (
              <motion.div 
                key={prod.id} 
                variants={itemVariants}
                className="h-full"
              >
                <ProductCard
                  product={prod}
                  onNavigate={onNavigate}
                  onQuickAdd={onQuickAdd}
                  ratingInfo={productRatings?.[prod.id]}
                  onQuickView={handleOpenQuickView}
                />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {selectedQuickViewProduct && selectedSize && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseQuickView}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
              className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseQuickView}
                className="absolute top-4 right-4 p-2 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-900 rounded-full border border-slate-100 transition-colors z-25"
                title="Close Quick View"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT COLUMN: Visual Media Carousel */}
              <div 
                className="w-full md:w-1/2 bg-slate-50 border-r border-slate-100 flex flex-col items-center justify-center p-6 relative min-h-[350px] md:min-h-[500px] select-none overflow-hidden group/carousel"
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              >
                {/* Background decorative gradient circle matching the hero banner style exactly */}
                <div className="absolute w-80 h-96 bg-gradient-to-tr from-emerald-100/40 to-teal-100/40 rounded-full flex items-center justify-center p-4">
                  {/* Background ambient light */}
                  <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl rounded-full" />
                </div>

                {(() => {
                  const slides = selectedQuickViewProduct.imageUrls && selectedQuickViewProduct.imageUrls.length > 0
                    ? selectedQuickViewProduct.imageUrls.map((url, i) => ({
                        type: "image" as const,
                        url,
                        label: i === 0 ? "Front View" : i === 1 ? "Side Perspective" : "Label Details"
                      }))
                    : [
                        {
                          type: "image" as const,
                          url: selectedQuickViewProduct.imageUrl || "",
                          label: "Front View"
                        },
                        {
                          type: "clinical-focus" as const,
                          label: "Clinical Formula"
                        },
                        {
                          type: "formulation-facts" as const,
                          label: "Formula Details"
                        }
                      ].filter(s => s.type !== "image" || s.url);

                  const currentSlide = slides[currentSlideIndex] || slides[0];

                  return (
                    <>
                      {/* Carousel Stage */}
                      <div className="w-full max-w-xs h-80 relative flex items-center justify-center z-10 overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentSlideIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full flex flex-col items-center justify-center p-4"
                          >
                            {currentSlide.type === "image" ? (
                              <div className="relative group/zoom flex flex-col items-center justify-center">
                                <LazyImage
                                  src={currentSlide.url}
                                  alt={`${selectedQuickViewProduct.name} - ${currentSlide.label}`}
                                  referrerPolicy="no-referrer"
                                  className="max-h-64 object-contain rounded-2xl drop-shadow-xl transition-transform duration-500 ease-out group-hover/carousel:scale-105"
                                  placeholderHeight="h-64"
                                />
                                {/* Label overlay */}
                                <span className="absolute bottom-[-16px] bg-slate-900/85 backdrop-blur-xs text-white px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase leading-none border border-slate-700/50">
                                  {currentSlide.label}
                                </span>
                              </div>
                            ) : currentSlide.type === "clinical-focus" ? (
                              <div className="w-full h-full bg-white/90 backdrop-blur-md rounded-2xl border border-slate-150 p-5 shadow-lg flex flex-col justify-between text-left">
                                <div>
                                  <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2 mb-3">
                                    <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
                                    <span className="text-[10px] font-mono font-black text-slate-800 uppercase tracking-widest">
                                      CLINICAL DOSAGE SPECS
                                    </span>
                                  </div>
                                  <p className="text-[11px] font-sans text-slate-500 font-medium mb-3 leading-relaxed">
                                    Key standardized herbal compounds formulated for synergistic cellular pathway activation.
                                  </p>
                                  <div className="space-y-2">
                                    {selectedQuickViewProduct.activeIngredients.slice(0, 3).map((ing, i) => (
                                      <div key={i} className="flex justify-between items-center bg-slate-50 border border-slate-100 p-1.5 rounded-lg">
                                        <div>
                                          <span className="text-[10px] font-sans font-bold text-slate-800 block truncate max-w-[140px]">
                                            {ing.name}
                                          </span>
                                          <span className="text-[8px] text-slate-400 font-mono block leading-none mt-0.5">
                                            {ing.function}
                                          </span>
                                        </div>
                                        <span className="text-[10px] font-mono font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-md leading-none shrink-0">
                                          {ing.amount}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <div className="text-center">
                                  <span className="bg-slate-900/85 text-white px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase leading-none border border-slate-700/50 inline-block">
                                    {currentSlide.label}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-full bg-white/90 backdrop-blur-md rounded-2xl border border-slate-150 p-5 shadow-lg flex flex-col justify-between text-left">
                                <div>
                                  <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2 mb-3">
                                    <ShieldAlert className="w-4 h-4 text-emerald-500" />
                                    <span className="text-[10px] font-mono font-black text-slate-800 uppercase tracking-widest">
                                      CLINICAL INSTRUCTIONS
                                    </span>
                                  </div>
                                  
                                  <div className="bg-slate-50 border border-slate-100 p-2 rounded-xl mb-3">
                                    <span className="text-[8px] font-mono font-extrabold text-slate-400 uppercase tracking-wider block mb-0.5">
                                      Directions for Use
                                    </span>
                                    <p className="text-[10px] font-sans text-slate-700 leading-normal font-medium">
                                      {selectedQuickViewProduct.directions}
                                    </p>
                                  </div>

                                  <div className="bg-amber-50/50 border border-amber-100 p-2 rounded-xl">
                                    <span className="text-[8px] font-mono font-extrabold text-amber-600 uppercase tracking-wider block mb-0.5">
                                      Storage & Handling
                                    </span>
                                    <p className="text-[9px] font-sans text-amber-800 leading-normal font-semibold">
                                      {selectedQuickViewProduct.storageWarnings[0]} Keep container tightly closed in a cool, dry place.
                                    </p>
                                  </div>
                                </div>
                                
                                <div className="text-center">
                                  <span className="bg-slate-900/85 text-white px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase leading-none border border-slate-700/50 inline-block">
                                    {currentSlide.label}
                                  </span>
                                </div>
                              </div>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Slider Manual Controls Overlay */}
                      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
                            setIsAutoPlaying(false);
                          }}
                          className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 flex items-center justify-center border border-slate-200 shadow-sm pointer-events-auto transition-all active:scale-95"
                          title="Previous Slide"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
                            setIsAutoPlaying(false);
                          }}
                          className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 flex items-center justify-center border border-slate-200 shadow-sm pointer-events-auto transition-all active:scale-95"
                          title="Next Slide"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Slide Dot Indicators & Auto-play status */}
                      <div className="absolute bottom-4 inset-x-0 flex flex-col items-center gap-2 z-20">
                        <div className="flex gap-1.5 bg-white/85 backdrop-blur-xs border border-slate-100 p-1.5 rounded-full shadow-2xs">
                          {slides.map((_, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentSlideIndex(i);
                                setIsAutoPlaying(false);
                              }}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                currentSlideIndex === i 
                                  ? "bg-emerald-500 w-5" 
                                  : "bg-slate-300 hover:bg-slate-400"
                              }`}
                              title={`Go to slide ${i + 1}`}
                            />
                          ))}
                        </div>

                        {/* Tiny status indicator */}
                        <span className="text-[8px] font-mono text-slate-400 tracking-wider uppercase">
                          {isAutoPlaying ? "Auto-playing (Hover to pause)" : "Paused"}
                        </span>
                      </div>
                    </>
                  );
                })()}

                <div className="absolute bottom-4 left-4 z-20">
                  <span className="bg-white border border-slate-100 text-slate-500 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase flex items-center gap-1 shadow-2xs">
                    <Activity className="w-3 h-3 text-emerald-500" />
                    Goal: {selectedQuickViewProduct.goal}
                  </span>
                </div>
              </div>

              {/* RIGHT COLUMN: Interactive Details */}
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[90vh]">
                <div>
                  {/* Category Tag & Rating */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-[10px] font-mono font-extrabold text-white px-2.5 py-1 rounded-md leading-none uppercase tracking-wider shadow-sm"
                        style={{ backgroundColor: selectedQuickViewProduct.colorGradStart }}
                      >
                        {selectedQuickViewProduct.goal}
                      </span>
                      <StarRating
                        rating={productRatings?.[selectedQuickViewProduct.id]?.rating ?? selectedQuickViewProduct.rating}
                        reviewsCount={productRatings?.[selectedQuickViewProduct.id]?.reviewsCount ?? selectedQuickViewProduct.reviewsCount}
                      />
                      {isSelectedProductTopRated && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-black text-amber-800 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-250/60 px-2.5 py-1 rounded-md shadow-2xs uppercase tracking-wider">
                          <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          Top Rated
                        </span>
                      )}
                    </div>

                    {/* Share Product Action */}
                    <div className="relative">
                      <button
                        type="button"
                        id="share-product-button"
                        onClick={() => {
                          setShareOpen(!shareOpen);
                          setCopied(false);
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-slate-500 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 px-2 py-1 rounded-md shadow-3xs transition-all active:scale-95 cursor-pointer"
                      >
                        <Share2 className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>Share</span>
                      </button>

                      <AnimatePresence>
                        {shareOpen && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 5 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 5 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 mt-2 z-50 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-4"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-xs font-bold text-slate-900 font-sans tracking-wide uppercase">Share Product</h4>
                              <button
                                type="button"
                                onClick={() => setShareOpen(false)}
                                className="text-slate-400 hover:text-slate-600 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-[11px] text-slate-500 leading-normal mb-3 font-medium">
                              Copy the link below to share this product with friends and family.
                            </p>
                            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg p-1.5">
                              <input
                                type="text"
                                readOnly
                                value={`${window.location.origin}/?product=${selectedQuickViewProduct.id}`}
                                className="flex-grow text-[11px] text-slate-600 bg-transparent border-none outline-none select-all font-mono px-1"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const url = `${window.location.origin}/?product=${selectedQuickViewProduct.id}`;
                                  navigator.clipboard.writeText(url);
                                  setCopied(true);
                                  setTimeout(() => setCopied(false), 2000);
                                }}
                                className="inline-flex items-center justify-center p-1.5 bg-slate-200 hover:bg-slate-300 rounded-md transition-colors cursor-pointer text-slate-700"
                              >
                                {copied ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                            {copied && (
                              <p className="text-[10px] text-emerald-600 font-semibold mt-1.5 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3 shrink-0" /> Link copied to clipboard!
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h2 className="text-2xl md:text-3xl font-sans font-black text-slate-950 tracking-tight leading-none mb-2">
                    {selectedQuickViewProduct.name}
                  </h2>
                  <p className="text-sm text-slate-500 font-sans font-medium mb-4 leading-relaxed">
                    {selectedQuickViewProduct.tagline}
                  </p>

                  <div className="border-t border-b border-slate-100 py-4 my-4">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
                      Clinical Overview
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium mb-3">
                      {selectedQuickViewProduct.shortHook}
                    </p>

                    {/* SVG Active Nutrient Percentage Breakdown */}
                    <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4 mt-2">
                      <div className="flex items-center gap-1.5 mb-3">
                        <Activity className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-[10px] font-mono font-bold text-slate-800 uppercase tracking-wider">
                          Bio-Active Synergistic Profile
                        </span>
                      </div>
                      
                      <motion.div 
                        key={selectedSize.name}
                        initial={{ opacity: 0.4, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row items-center gap-5"
                      >
                        {/* SVG Donut Chart */}
                        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            {/* Background track */}
                            <circle
                              cx="50"
                              cy="50"
                              r="40"
                              fill="transparent"
                              stroke="#f1f5f9"
                              strokeWidth="9"
                            />
                            {/* Stacked segments */}
                            {(() => {
                              let accumulatedPercent = 0;
                              return ingredientsWithPercent.map((ing, idx) => {
                                const strokeDasharray = `${ing.percentage} ${100 - ing.percentage}`;
                                const strokeDashoffset = 100 - accumulatedPercent;
                                accumulatedPercent += ing.percentage;
                                
                                // High-end color scheme leading with product's theme color
                                const colors = [
                                  selectedQuickViewProduct.colorGradStart,
                                  "#0EA5E9", // Sky blue
                                  "#10B981", // Emerald green
                                  "#F59E0B", // Amber yellow
                                  "#8B5CF6", // Violet purple
                                ];
                                const color = colors[idx % colors.length];

                                return (
                                  <circle
                                    key={idx}
                                    cx="50"
                                    cy="50"
                                    r="40"
                                    fill="transparent"
                                    stroke={color}
                                    strokeWidth="9"
                                    strokeDasharray={strokeDasharray}
                                    strokeDashoffset={strokeDashoffset}
                                    pathLength="100"
                                    className="transition-all duration-300 ease-out hover:stroke-[11] cursor-pointer"
                                    style={{ transformOrigin: "center" }}
                                  >
                                    <title>{ing.name}: {ing.percentage}% ({ing.amount})</title>
                                  </circle>
                                );
                              });
                            })()}
                          </svg>
                          
                          {/* Inner Label */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-[10px] font-mono font-black text-slate-800 leading-none">
                              100%
                            </span>
                            <span className="text-[6.5px] font-mono text-slate-400 uppercase tracking-widest mt-0.5 leading-none">
                              ACTIVE
                            </span>
                          </div>
                        </div>

                        {/* Ingredients Legend */}
                        <div className="flex-1 space-y-2 w-full">
                          {ingredientsWithPercent.map((ing, idx) => {
                            const colors = [
                              selectedQuickViewProduct.colorGradStart,
                              "#0EA5E9",
                              "#10B981",
                              "#F59E0B",
                              "#8B5CF6",
                            ];
                            const color = colors[idx % colors.length];

                            return (
                              <div key={idx} className="flex justify-between items-center text-[10px] gap-2">
                                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                                  <span 
                                    className="w-2 h-2 rounded-full shrink-0" 
                                    style={{ backgroundColor: color }}
                                  />
                                  <span className="font-sans font-semibold text-slate-700 truncate leading-tight">
                                    {ing.name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 font-mono shrink-0">
                                  <span className="text-slate-400 text-[8.5px]">{ing.amount}</span>
                                  <span className="font-extrabold text-slate-800 bg-white border border-slate-100 px-1 py-0.5 rounded-sm min-w-[28px] text-right text-[8.5px]">
                                    {ing.percentage}%
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mb-6">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-2.5">
                      Key Clinical Actions
                    </span>
                    <ul className="space-y-1.5">
                      {selectedQuickViewProduct.benefits.slice(0, 3).map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Size Selector */}
                  <div className="mb-6">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-2">
                      Select Package Size
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedQuickViewProduct.sizes.map((size) => (
                        <button
                          key={size.name}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-sans font-bold transition-all border ${
                            selectedSize.name === size.name
                              ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                              : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          {size.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer (Price, Qty, Add, View Details) */}
                <div className="border-t border-slate-100 pt-6 mt-4">
                  <div className="flex items-end justify-between gap-4 mb-4">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block leading-none">
                        Unit Price
                      </span>
                      <motion.span 
                        key={selectedSize.name}
                        initial={{ opacity: 0.3, y: -4, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="text-2xl font-mono font-extrabold text-slate-950 block mt-1 leading-none"
                      >
                        ${(selectedQuickViewProduct.basePrice * selectedSize.priceModifier).toFixed(2)}
                      </motion.span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest leading-none">
                        Qty
                      </span>
                      <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                        <button
                          type="button"
                          onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                          className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 border-r border-slate-200 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-bold text-slate-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(prev => prev + 1)}
                          className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 border-l border-slate-200 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="button"
                        id="quickview-add-to-cart"
                        onClick={() => handleModalAddToCart("cart")}
                        disabled={isAddingToCart}
                        className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-950 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isAddingToCart ? (
                          <Loader2 className="w-4 h-4 text-slate-500 animate-spin" />
                        ) : (
                          <Plus className="w-4 h-4 text-slate-500" />
                        )}
                        {isAddingToCart ? "Adding..." : "Add to Cart"}
                      </button>
                      <button
                        type="button"
                        id="quickview-buy-now"
                        onClick={() => handleModalAddToCart("shipping")}
                        disabled={isAddingToCart}
                        className="flex-1 px-4 py-3 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                          backgroundColor: selectedQuickViewProduct.colorGradStart,
                          backgroundImage: `linear-gradient(135deg, ${selectedQuickViewProduct.colorGradStart}, ${selectedQuickViewProduct.colorGradEnd})`
                        }}
                      >
                        <Zap className="w-4 h-4" />
                        Buy Now — ${(selectedQuickViewProduct.basePrice * selectedSize.priceModifier * quantity).toFixed(2)}
                      </button>
                    </div>
                    <button
                      type="button"
                      id="quickview-full-details"
                      onClick={() => {
                        handleCloseQuickView();
                        onNavigate("pdp", selectedQuickViewProduct.id);
                      }}
                      className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-lg text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-1 border border-slate-200/50"
                    >
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      View Full Clinical Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
