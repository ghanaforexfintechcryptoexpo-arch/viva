/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, startTransition } from "react";
import { PRODUCTS } from "./data";
import { Product, ProductSize, CartItem } from "./types";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Homepage from "./components/Homepage";
import PDP from "./components/PDP";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import FAQ from "./components/FAQ";
import CartDrawer from "./components/CartDrawer";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("homepage");
  const [selectedProductId, setSelectedProductId] = useState<string>("proviva");
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("proviva_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  // Sync cart to client storage
  useEffect(() => {
    localStorage.setItem("proviva_cart", JSON.stringify(cart));
  }, [cart]);

  // Handle SPA Navigation with auto scroll-to-top
  const handleNavigate = (view: string, productId?: string) => {
    startTransition(() => {
      setCurrentView(view);
      if (productId) {
        setSelectedProductId(productId);
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add Item to Cart
  const handleAddToCart = (product: Product, size: ProductSize, qty: number) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedSize.name === size.name
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty
        };
        return updated;
      } else {
        return [...prevCart, { product, selectedSize: size, quantity: qty }];
      }
    });
    
    // Auto-open drawer for feedback
    setCartOpen(true);
  };

  // Quick add of standard size from home catalog cards
  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, product.sizes[0], 1);
  };

  // Update quantity in cart drawer
  const handleUpdateQuantity = (productId: string, sizeName: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId && item.selectedSize.name === sizeName) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: Math.max(1, nextQty) };
          }
          return item;
        });
    });
  };

  // Remove individual item
  const handleRemoveItem = (productId: string, sizeName: string) => {
    setCart((prevCart) => {
      return prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedSize.name === sizeName)
      );
    });
  };

  // Clear entire cart after simulated checkout
  const handleClearCart = () => {
    setCart([]);
  };

  // Total items inside cart for header counter
  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Find the selected product for the PDP layout
  const activeProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800 antialiased">
      
      {/* Global Navigation and Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Main Page Content viewport with smooth slide-fade transitions */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView + (currentView === "pdp" ? `-${selectedProductId}` : "")}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
          >
            {currentView === "homepage" && (
              <Homepage 
                onNavigate={handleNavigate} 
                onQuickAdd={handleQuickAdd} 
              />
            )}

            {currentView === "pdp" && (
              <PDP
                product={activeProduct}
                onAddToCart={handleAddToCart}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === "about" && <AboutUs />}

            {currentView === "contact" && <ContactUs />}

            {currentView === "faq" && <FAQ />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Interactive Cart Drawer & Checkout Wizard */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Consistent Footer for all pages */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
