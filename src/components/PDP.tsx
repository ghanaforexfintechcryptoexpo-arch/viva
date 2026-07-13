import React, { useState, useRef } from "react";
import { Star, ShieldAlert, CheckCircle, Flame, Heart, ShoppingCart, Info, Award, MessageSquare, ArrowRight, Sparkles, Check, ZoomIn } from "lucide-react";
import { Product, ProductSize, CartItem, UserReview } from "../types";
import { PRODUCTS, MOCK_REVIEWS } from "../data";

interface PDPProps {
  product: Product;
  onAddToCart: (product: Product, size: ProductSize, qty: number) => void;
  onNavigate: (view: string, productId?: string) => void;
}

export default function PDP({ product, onAddToCart, onNavigate }: PDPProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"overview" | "ingredients" | "safety">("overview");
  
  // Hover zoom state
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: "none" });
  const [zoomRatio, setZoomRatio] = useState(1.5);
  const imageRef = useRef<HTMLDivElement>(null);

  // Simulated reviews state
  const [reviews, setReviews] = useState<UserReview[]>(MOCK_REVIEWS);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Zoom effect calculation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    
    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 100%)`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none" });
  };

  const currentPrice = product.basePrice * selectedSize.priceModifier;

  // Cross sell suggestions: Pick 2 other products
  const crossSellProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 2);

  // Handle adding user simulated review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor || !reviewComment) return;

    const newReview: UserReview = {
      id: "user-rev-" + Date.now(),
      author: reviewAuthor,
      verified: true,
      rating: reviewRating,
      date: "Today",
      title: reviewTitle || "Highly Satisfied",
      comment: reviewComment
    };

    setReviews([newReview, ...reviews]);
    setReviewSubmitted(true);
    // Reset fields
    setReviewAuthor("");
    setReviewTitle("");
    setReviewComment("");
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <main id={`pdp-layout-${product.id}`} className="bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* BREADCRUMBS */}
        <div className="mb-8 text-xs font-mono text-slate-400 flex items-center gap-2">
          <button onClick={() => onNavigate("homepage")} className="hover:text-emerald-600 transition-colors">HOME</button>
          <span>/</span>
          <span className="uppercase text-slate-800">{product.name}</span>
        </div>

        {/* CORE PRODUCT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-slate-100">
          
          {/* LEFT COLUMN: HIGH RESOLUTION PRODUCT IMAGERY WITH SHARP TEXT ZOOM */}
          <div className="lg:col-span-6 space-y-4">
            
            <div 
              ref={imageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-square w-full rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center p-10 cursor-zoom-in group select-none overflow-hidden"
              style={{ contentVisibility: "auto" }}
            >
              {/* Zoom Instruction Tag */}
              <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-xs border border-slate-200 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold text-slate-500 tracking-wider uppercase flex items-center gap-1">
                <ZoomIn className="w-3.5 h-3.5 text-emerald-600" />
                Hover to Zoom details
              </div>

              {/* High Contrast Supplement Bottle Model */}
              <div className="w-48 h-72 relative flex items-center justify-center transition-transform duration-300 group-hover:scale-102">
                
                {/* 3D Glass Jar Body */}
                <div className="w-36 h-56 bg-slate-950 rounded-3xl relative shadow-2xl flex flex-col justify-between overflow-hidden border border-slate-800">
                  {/* Gloss glare reflection reflection */}
                  <div className="absolute top-0 bottom-0 left-2 w-4 bg-white/5 z-20" />
                  <div className="absolute top-0 bottom-0 right-10 w-2 bg-white/5 z-20" />

                  {/* Top color indicator strip */}
                  <div className="h-4 w-full" style={{ backgroundColor: product.colorGradStart }} />

                  {/* Clean Product Label */}
                  <div className="bg-white mx-3 my-3 rounded-xl p-3 flex flex-col justify-between h-40 shadow-md relative z-10">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-xl font-sans font-black tracking-tighter text-slate-900 block leading-none uppercase">
                          {product.name}
                        </span>
                        <span 
                          className="text-[8px] font-mono font-extrabold text-white px-2 py-0.5 rounded-md leading-none uppercase"
                          style={{ backgroundColor: product.colorGradStart }}
                        >
                          {product.goal}
                        </span>
                      </div>
                      
                      <p className="text-[7px] text-slate-500 font-mono mt-1 leading-normal uppercase tracking-wider font-semibold">
                        {product.tagline}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex justify-between items-end">
                      <div>
                        <span className="text-[5px] text-slate-400 block font-mono leading-none">DOSAGE SPEC</span>
                        <span className="text-[7px] text-slate-800 font-bold font-sans block leading-tight">100% Certified pure</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[5px] text-slate-400 block font-mono leading-none">COUNT</span>
                        <span className="text-[7px] text-slate-900 font-bold font-mono block leading-none">{selectedSize.count}s</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom safety strip */}
                  <div className="h-2 w-full bg-slate-900" />
                </div>

                {/* Wooden / Metallic Clincal Jar Cap */}
                <div className="absolute top-10 w-20 h-5 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 rounded-t-lg border-b border-slate-950 shadow-md" />
                
                {/* Shadow Contact */}
                <div className="absolute -bottom-2 w-44 h-4 bg-slate-950/20 blur-md rounded-full" />
              </div>

              {/* Magnifying Lens Detail overlay */}
              <div 
                className="absolute inset-0 z-30 pointer-events-none border-2 border-emerald-500 rounded-3xl"
                style={{
                  ...zoomStyle,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "200% 200%",
                  backgroundImage: `radial-gradient(circle at center, transparent 30%, rgba(255,255,255,0.05) 100%)`
                }}
              />
            </div>

            {/* Subtext info under image */}
            <div className="flex justify-between items-center px-2 text-[10px] text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-500" /> Professional 3D Label Rendering
              </span>
              <span>Zoom Scale: 2.0x Bio-Inspection</span>
            </div>
          </div>

          {/* RIGHT COLUMN: CORE PRODUCT DETAILS & CONVERTING SYSTEM */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Header / Reviews Rating */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-900 font-mono">
                  {product.rating} Rating
                </span>
                <span className="text-slate-300">|</span>
                <a href="#reviews-section" className="text-xs text-slate-500 hover:text-emerald-600 underline font-mono">
                  {product.reviewsCount} verified patient reviews
                </a>
              </div>

              <h1 className="text-3xl sm:text-4xl font-sans font-extrabold text-slate-950 tracking-tight leading-tight">
                {product.name}
              </h1>
              
              <p className="text-base text-emerald-700 font-medium font-sans mt-1.5">
                {product.tagline}
              </p>
            </div>

            {/* High Converting Hook */}
            <div className="p-4 bg-slate-50 rounded-2xl border-l-4 border-emerald-600">
              <span className="text-[9px] font-mono font-bold text-emerald-600 uppercase tracking-widest block mb-0.5">
                Core Clinical Mandate
              </span>
              <p className="text-sm font-semibold text-slate-900 leading-snug">
                "{product.shortHook}"
              </p>
            </div>

            {/* SIZING SELECTION */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Select Formula Capacity:
                </span>
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> High Bioavailability Sizing
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {product.sizes.map((size) => {
                  const sizePrice = product.basePrice * size.priceModifier;
                  const isSelected = selectedSize.name === size.name;
                  
                  return (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size)}
                      className={`p-4 rounded-xl border text-left transition-all duration-200 relative ${
                        isSelected
                          ? "border-emerald-600 bg-emerald-50/20 ring-2 ring-emerald-100"
                          : "border-slate-200 hover:border-slate-300 bg-white"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-mono font-bold text-slate-900">
                          {size.name}
                        </span>
                        {isSelected && (
                          <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                            <Check className="w-2.5 h-2.5 font-bold" />
                          </div>
                        )}
                      </div>
                      <div className="flex justify-between items-baseline mt-2">
                        <span className="text-xs text-slate-500">
                          {size.count} vegetarian capsules
                        </span>
                        <span className="text-sm font-mono font-bold text-slate-950">
                          ${sizePrice.toFixed(2)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PRICE & QUANTITY AND ADD BUTTON */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-4">
              
              {/* Dynamic Price Display */}
              <div className="w-full sm:w-auto flex-shrink-0 text-center sm:text-left">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
                  Your Formulation Price
                </span>
                <span className="text-3xl font-mono font-bold text-slate-950 block mt-1">
                  ${(currentPrice * quantity).toFixed(2)}
                </span>
              </div>

              {/* Quantity selectors */}
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1 w-full sm:w-32 justify-between">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-white text-slate-500 rounded-lg transition-colors"
                >
                  -
                </button>
                <span className="text-sm font-mono font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-white text-slate-500 rounded-lg transition-colors"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={() => {
                  onAddToCart(product, selectedSize, quantity);
                  setQuantity(1); // Reset counter
                }}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-sm py-4 px-6 rounded-xl transition-all shadow-md shadow-emerald-100 flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Add Formula to Cart
              </button>

            </div>

            {/* TRUST CRITERIA LABELS */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-100 text-center text-[10px] text-slate-500 font-mono">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100/50">
                <CheckCircle className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                GMP Facility Certified
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100/50">
                <Award className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                100% Active Botanicals
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100/50">
                <Info className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                Lab Tested Potency
              </div>
            </div>

            {/* MULTI-TAB INFORMATION ACCORDION */}
            <div className="border border-slate-150 rounded-2xl overflow-hidden mt-6 bg-white shadow-xs">
              
              {/* Tab Header Selector */}
              <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50 text-xs font-semibold font-mono text-slate-500">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`py-3 px-1 text-center border-b-2 transition-all ${
                    activeTab === "overview"
                      ? "border-emerald-600 text-slate-900 bg-white"
                      : "border-transparent hover:text-slate-900"
                  }`}
                >
                  1. Overview & Benefits
                </button>
                <button
                  onClick={() => setActiveTab("ingredients")}
                  className={`py-3 px-1 text-center border-b-2 transition-all ${
                    activeTab === "ingredients"
                      ? "border-emerald-600 text-slate-900 bg-white"
                      : "border-transparent hover:text-slate-900"
                  }`}
                >
                  2. Active Ingredients
                </button>
                <button
                  onClick={() => setActiveTab("safety")}
                  className={`py-3 px-1 text-center border-b-2 transition-all ${
                    activeTab === "safety"
                      ? "border-emerald-600 text-slate-900 bg-white"
                      : "border-transparent hover:text-slate-900"
                  }`}
                >
                  3. Storage & Warnings
                </button>
              </div>

              {/* Tab Content Panels */}
              <div className="p-6 text-sm">
                
                {activeTab === "overview" && (
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed font-sans">
                      Our advanced scientific wellness formulations bypass heavy synthetics, selecting only bioavailable botanical complexes. Here are the primary structural pathways targeted:
                    </p>
                    <ul className="space-y-2">
                      {product.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-700 leading-relaxed font-sans">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "ingredients" && (
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                      Supplement Facts (Active Bio-Stamps)
                    </span>
                    
                    <div className="border border-slate-150 rounded-xl overflow-hidden divide-y divide-slate-100">
                      {product.activeIngredients.map((ing) => (
                        <div key={ing.name} className="p-3 bg-white hover:bg-slate-50 transition-colors flex justify-between items-start gap-4">
                          <div className="flex-1 min-w-0">
                            <span className="font-sans font-bold text-xs text-slate-900 block leading-snug">{ing.name}</span>
                            <span className="text-[10px] text-slate-500 font-sans block mt-0.5 leading-none">Function: {ing.function}</span>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <span className="text-xs font-mono font-bold text-slate-950 block">{ing.amount}</span>
                            <span className="text-[9px] font-mono text-slate-400 block mt-0.5">DV: {ing.percentageDV}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <span className="text-xs font-mono text-slate-500 font-semibold block uppercase">Dosing protocol:</span>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed font-sans">{product.directions}</p>
                    </div>
                  </div>
                )}

                {activeTab === "safety" && (
                  <div className="space-y-3">
                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-2.5 text-amber-950 text-xs">
                      <ShieldAlert className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Safety Guidelines:</strong> Always consult your primary care doctor if transitioning from prescription drugs.
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {product.storageWarnings.map((warn, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed font-sans">
                          <span className="text-amber-600 font-bold font-mono">•</span>
                          <span>{warn}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>

        {/* FREQUENTLY BOUGHT TOGETHER SYSTEM */}
        <section className="py-12 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 mb-8">
            <div>
              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-widest block">
                Synergistic Multi-Pack
              </span>
              <h2 className="text-xl sm:text-2xl font-sans font-extrabold text-slate-950 mt-1">
                Frequently Bought Together
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Combine clinical target spheres (e.g. Heart + Liver protection) for a comprehensive daily wellness safety-shield.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
            
            {/* Combo Products display */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Primary Product */}
              <div className="bg-white border border-slate-100 p-4 rounded-2xl flex gap-3 items-center">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs uppercase tracking-widest font-mono">
                  {product.name.slice(0, 2)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{product.name}</h4>
                  <p className="text-xs text-slate-500">Current Target Form</p>
                </div>
                <span className="ml-auto text-sm font-mono font-bold text-slate-900">${currentPrice.toFixed(2)}</span>
              </div>

              {/* Cross-Sell Choice */}
              {crossSellProducts.map((cross) => (
                <div key={cross.id} className="bg-white border border-slate-100 p-4 rounded-2xl flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-xs uppercase tracking-widest font-mono">
                    {cross.name.slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 truncate">{cross.name}</h4>
                    <p className="text-xs text-slate-500 font-mono text-emerald-600 font-medium">Goal: {cross.goal}</p>
                  </div>
                  <button 
                    onClick={() => onNavigate("pdp", cross.id)}
                    className="text-xs font-mono font-bold text-slate-500 hover:text-emerald-600 underline"
                  >
                    View
                  </button>
                  <span className="text-sm font-mono font-bold text-slate-900">${cross.basePrice}</span>
                </div>
              ))}

            </div>

            {/* Quick Bundle Add Action */}
            <div className="md:col-span-4 bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-xs">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Complete Treatment Pack</span>
              <div className="text-2xl font-mono font-bold text-slate-950 mt-1">
                ${(currentPrice + crossSellProducts.reduce((acc, c) => acc + c.basePrice, 0)).toFixed(2)}
              </div>
              <button
                onClick={() => {
                  onAddToCart(product, selectedSize, 1);
                  crossSellProducts.forEach((c) => onAddToCart(c, c.sizes[0], 1));
                }}
                className="w-full mt-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-xs py-3 rounded-xl transition-all shadow-sm"
              >
                Add 3-Formula Bundle to Cart
              </button>
              <span className="text-[9px] font-mono text-emerald-600 block mt-2 font-bold">✓ Automatically qualifies for Free Shipping</span>
            </div>

          </div>
        </section>

        {/* CUSTOMER REVIEWS MODULE */}
        <section id="reviews-section" className="py-12" style={{ contentVisibility: "auto" }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left side reviews breakdown */}
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-xl sm:text-2xl font-sans font-extrabold text-slate-950">Patient Testimonials</h2>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Read how clinical botanical treatment plans are improving daily wellness metrics, sleep patterns, and system resilience.
              </p>

              <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                <div className="text-center">
                  <span className="text-4xl font-mono font-bold text-slate-900">{product.rating}</span>
                  <div className="flex text-amber-400 justify-center my-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase">Average Bio-Score</span>
                </div>
              </div>

              {/* Submit Review Form */}
              <form onSubmit={handleAddReview} className="bg-white border border-slate-200 p-5 rounded-2xl space-y-4 shadow-sm">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block border-b border-slate-100 pb-2">
                  Share Your Scientific Experience
                </span>

                {reviewSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-emerald-800 text-xs font-bold text-center">
                    ✓ Feedback submitted securely for quality auditing. Thank you!
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={reviewAuthor}
                          onChange={(e) => setReviewAuthor(e.target.value)}
                          placeholder="Dr. Sterling"
                          className="w-full border border-slate-200 focus:border-emerald-500 rounded-lg p-2 text-xs outline-none bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">Formulation Score</label>
                        <select
                          value={reviewRating}
                          onChange={(e) => setReviewRating(Number(e.target.value))}
                          className="w-full border border-slate-200 focus:border-emerald-500 rounded-lg p-2 text-xs outline-none bg-slate-50"
                        >
                          <option value="5">5 Stars (Excellent)</option>
                          <option value="4">4 Stars (Good)</option>
                          <option value="3">3 Stars (Average)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">Review Title</label>
                      <input
                        type="text"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        placeholder="Amazing cellular results"
                        className="w-full border border-slate-200 focus:border-emerald-500 rounded-lg p-2 text-xs outline-none bg-slate-50"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">Your Clinical Comments</label>
                      <textarea
                        required
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Detail dosage metrics, gut reactions, or changes observed..."
                        className="w-full border border-slate-200 focus:border-emerald-500 rounded-lg p-2 text-xs outline-none bg-slate-50 font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-3 rounded-lg transition-colors"
                    >
                      Authorize Submission Check
                    </button>
                  </>
                )}
              </form>
            </div>

            {/* Right side list of reviews */}
            <div className="lg:col-span-8 space-y-6">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-slate-50/50 border border-slate-100 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex text-amber-400 gap-0.5">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-1">{rev.title}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-400 block">{rev.date}</span>
                      {rev.verified && (
                        <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md mt-0.5 inline-block">
                          ★ CLINIC APPROVED BATCH
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-xs sm:text-sm text-slate-600 font-sans italic leading-relaxed">
                    "{rev.comment}"
                  </p>

                  <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-500 border-t border-slate-100/50 pt-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Patient Sign-off: {rev.author}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}
