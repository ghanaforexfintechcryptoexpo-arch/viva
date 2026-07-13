import React from "react";
import { Star, Plus, ShieldAlert, Activity } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string | number | React.Key;
  product: Product;
  onNavigate: (view: string, productId?: string) => void;
  onQuickAdd: (product: Product) => void;
}

export default function ProductCard({ product, onNavigate, onQuickAdd }: ProductCardProps) {
  return (
    <div 
      id={`product-card-${product.id}`}
      className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col h-full group"
    >
      
      {/* CARD TOP / VISUAL IDENTIFIER */}
      <div 
        onClick={() => onNavigate("pdp", product.id)}
        className="relative pt-12 pb-10 px-6 rounded-t-3xl overflow-hidden cursor-pointer flex flex-col items-center bg-slate-50 border-b border-slate-50 transition-colors duration-300"
      >
        {/* Color accents gradient backdrop */}
        <div 
          className="absolute -top-16 -right-16 w-36 h-36 rounded-full opacity-10 blur-xl transition-all duration-500 group-hover:scale-125"
          style={{ backgroundColor: product.colorGradStart }}
        />
        
        {/* Dynamic Supplement Bottle Illustration */}
        <div className="w-24 h-36 relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
          {/* Jar Body */}
          <div className="w-18 h-28 bg-slate-900 rounded-2xl relative shadow-md flex flex-col justify-between overflow-hidden border border-slate-800">
            {/* Gloss reflection line */}
            <div className="absolute top-0 bottom-0 left-1 w-1.5 bg-white/10" />
            
            {/* Dynamic Color stripe representing the product formula theme */}
            <div className="h-2 w-full" style={{ backgroundColor: product.colorGradStart }} />

            {/* Label block */}
            <div className="bg-white mx-1.5 my-1.5 rounded-lg py-1 px-1 text-center flex flex-col justify-between h-20 shadow-sm relative z-10">
              <span className="text-[10px] font-sans font-black tracking-tight text-slate-900 block leading-none uppercase">
                {product.name}
              </span>
              
              <div className="my-1 text-[5px] text-slate-500 font-mono leading-none scale-90">
                CLINICAL GRADE
              </div>
              
              <div 
                className="text-[6px] font-mono py-0.5 px-1 rounded text-white font-bold inline-block mx-auto uppercase tracking-wide leading-none"
                style={{ backgroundColor: product.colorGradStart }}
              >
                {product.goal}
              </div>

              <div className="text-[6px] text-slate-400 font-mono mt-1">
                {product.sizes[0].count} Capsules
              </div>
            </div>

            <div className="h-1 w-full bg-slate-800" />
          </div>

          {/* Jar Cap - clinical wood/metal cap styling */}
          <div className="absolute top-4 w-12 h-3.5 bg-amber-800 rounded-t-md shadow-xs border-b border-slate-950" />
          {/* Shadow */}
          <div className="absolute bottom-2 w-14 h-2 bg-slate-950/20 blur-xs rounded-full" />
        </div>

        {/* Goal Indicator Label */}
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs border border-slate-100 text-slate-600 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase flex items-center gap-1 shadow-2xs">
          <Activity className="w-3 h-3 text-emerald-500" />
          Goal: {product.goal}
        </span>
      </div>

      {/* CARD BODY */}
      <div className="p-6 flex-1 flex flex-col">
        
        {/* Star rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="text-xs text-slate-500 font-mono font-semibold">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Product Title */}
        <h3 
          onClick={() => onNavigate("pdp", product.id)}
          className="text-lg font-sans font-extrabold text-slate-950 hover:text-emerald-600 transition-colors cursor-pointer leading-snug"
        >
          {product.name}
        </h3>

        {/* Tagline */}
        <p className="text-xs text-slate-500 mt-1.5 font-sans line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>

        {/* Features / Short Hook Bullet */}
        <div className="mt-4 pt-4 border-t border-slate-50 flex-1">
          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
            Clinical Target
          </span>
          <p className="text-xs font-semibold text-slate-700 font-sans line-clamp-1">
            {product.shortHook}
          </p>
        </div>

        {/* Bottom Panel with Price and CTA */}
        <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center gap-2">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block leading-none">
              Starts At
            </span>
            <span className="text-lg font-mono font-bold text-slate-950 block mt-0.5 leading-none">
              ${product.basePrice}
            </span>
          </div>

          <button
            onClick={() => onQuickAdd(product)}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold tracking-wider transition-all duration-200 flex items-center gap-1.5 shadow-sm group-hover:bg-emerald-600 group-hover:shadow-emerald-100"
          >
            <Plus className="w-3.5 h-3.5" />
            Add To Cart
          </button>
        </div>

      </div>

    </div>
  );
}
