import React, { useState, useDeferredValue } from "react";
import { Beaker, ShieldAlert, Sparkles, Star, ChevronRight, Activity, Award, Shield, CheckCircle, ArrowDown } from "lucide-react";
import { PRODUCTS } from "../data";
import { Product } from "../types";
import ProductCard from "./ProductCard";
import { motion } from "motion/react";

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

interface HomepageProps {
  onNavigate: (view: string, productId?: string) => void;
  onQuickAdd: (product: Product) => void;
}

export default function Homepage({ onNavigate, onQuickAdd }: HomepageProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const deferredFilter = useDeferredValue(activeFilter);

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
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase shadow-2xs">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                GMP Facility Registered & Clinically Verified
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold text-slate-950 tracking-tight leading-none">
                Scientifically Crafted.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                  Naturally Proven.
                </span><br />
                Premium Herbal Wellness for Daily Vitality.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed max-w-xl">
                Empowering your health journey with targeted, plant-based supplement formulations built for maximum bioavailability and purity. Formulated with zero cheap fillers.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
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
              </div>

              {/* Minimal Trust Seals Row */}
              <div className="pt-8 border-t border-slate-150 grid grid-cols-3 gap-4 max-w-lg">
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
              </div>

            </div>

            {/* RIGHT GRAPHICAL BOTTLE LINEUP DISPLAY */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              
              <div className="relative w-80 h-96 bg-gradient-to-tr from-emerald-100/30 to-teal-100/30 rounded-full flex items-center justify-center p-4">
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

              </div>

            </div>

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
                />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

    </div>
  );
}
