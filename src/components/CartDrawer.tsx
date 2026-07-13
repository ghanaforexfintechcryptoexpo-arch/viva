import React, { useState } from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, CheckCircle, Truck, PackageCheck, Star, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, sizeName: string, delta: number) => void;
  onRemoveItem: (productId: string, sizeName: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "shipping" | "payment" | "receipt">("cart");
  
  // Checkout Form States
  const [shipName, setShipName] = useState("");
  const [shipAddress, setShipAddress] = useState("");
  const [shipCity, setShipCity] = useState("");
  const [shipZip, setShipZip] = useState("");
  const [shipEmail, setShipEmail] = useState("");
  
  // Receipt details
  const [generatedOrderNum, setGeneratedOrderNum] = useState("");

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const price = item.product.basePrice * item.selectedSize.priceModifier;
      return acc + price * item.quantity;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const freeShippingLimit = 50.0;
  const isFreeShipping = subtotal >= freeShippingLimit;
  const remainingForFreeShipping = Math.max(0, freeShippingLimit - subtotal);
  const shippingCharge = subtotal > 0 && !isFreeShipping ? 4.95 : 0.00;
  const total = subtotal + shippingCharge;

  const handleNextStep = () => {
    if (checkoutStep === "cart") {
      setCheckoutStep("shipping");
    } else if (checkoutStep === "shipping") {
      if (!shipName || !shipAddress || !shipCity || !shipZip || !shipEmail) {
        alert("Please complete all shipping coordinates to proceed.");
        return;
      }
      setCheckoutStep("payment");
    } else if (checkoutStep === "payment") {
      // Generate secure unique order number
      const randomId = "PV-" + Math.floor(100000 + Math.random() * 900000);
      setGeneratedOrderNum(randomId);
      setCheckoutStep("receipt");
    }
  };

  const handleResetCheckout = () => {
    setCheckoutStep("cart");
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />

          {/* DRAWER LAYER */}
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-slate-100"
            >
              
              {/* HEADER */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700">
                    <Truck className="w-5 h-5" />
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">
                    {checkoutStep === "cart" && "Your Wellness Cart"}
                    {checkoutStep === "shipping" && "Shipping Coordinates"}
                    {checkoutStep === "payment" && "Payment Validation"}
                    {checkoutStep === "receipt" && "Order Authorized"}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* STEPS CONTAINER */}
              {cartItems.length === 0 && checkoutStep !== "receipt" ? (
                /* EMPTY STATE */
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100">
                    <Truck className="w-8 h-8 text-slate-300" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800">Your shopping cart is empty</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-xs leading-relaxed">
                    Explore our specialized herbal supplements to find the perfect formulation for your cardiovascular, immune, or digestive goals.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-all"
                  >
                    Start Exploring Collection
                  </button>
                </div>
              ) : (
                /* ACTIVE CONTENT BY STEP */
                <>
                  {/* STEP 1: CART OVERVIEW & FREE SHIPPING METER */}
                  {checkoutStep === "cart" && (
                    <div className="flex-1 flex flex-col min-h-0">
                      
                      {/* FREE SHIPPING PROGRESS METER */}
                      <div className="px-6 py-4 bg-emerald-50/50 border-b border-emerald-100/30">
                        {isFreeShipping ? (
                          <div className="flex items-center gap-2 text-emerald-800 text-xs">
                            <span className="p-1 bg-emerald-100 text-emerald-800 rounded-full font-bold">✓</span>
                            <span className="font-semibold">Congratulations! You qualify for Free Expedited Shipping.</span>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs text-slate-700">
                              <span>Add <strong className="text-emerald-700 font-bold">${remainingForFreeShipping.toFixed(2)}</strong> more for <strong>Free Shipping</strong></span>
                              <span className="font-mono text-slate-400">Limit: $50.00</span>
                            </div>
                            {/* Visual Progress Bar */}
                            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                              <div
                                className="bg-emerald-500 h-full transition-all duration-500"
                                style={{ width: `${Math.min(100, (subtotal / freeShippingLimit) * 100)}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* CART ITEMS SCROLL */}
                      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 divide-y divide-slate-100">
                        {cartItems.map((item, index) => {
                          const itemPrice = item.product.basePrice * item.selectedSize.priceModifier;
                          const formattedPrice = (itemPrice * item.quantity).toFixed(2);
                          
                          return (
                            <div key={`${item.product.id}-${item.selectedSize.name}`} className={`flex items-start gap-4 ${index > 0 ? "pt-4" : ""}`}>
                              {/* Small Dynamic Label Indicator instead of static img */}
                              <div className="w-14 h-18 rounded-lg bg-slate-50 border border-slate-100 flex-shrink-0 flex flex-col justify-between p-1.5 text-center relative overflow-hidden">
                                <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: item.product.colorGradStart }} />
                                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mt-1">
                                  {item.product.name}
                                </span>
                                <span className="text-[7px] font-sans font-semibold text-slate-500 block leading-tight">
                                  {item.selectedSize.count}s
                                </span>
                              </div>

                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
                                  {item.product.name}
                                </h4>
                                <p className="text-[11px] text-slate-500 font-sans mt-0.5">
                                  Size: {item.selectedSize.name}
                                </p>
                                <p className="text-[11px] font-mono font-medium text-emerald-600 mt-0.5">
                                  ${itemPrice.toFixed(2)} each
                                </p>

                                {/* Quantity Toggles */}
                                <div className="flex items-center gap-3 mt-2">
                                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                                    <button
                                      onClick={() => onUpdateQuantity(item.product.id, item.selectedSize.name, -1)}
                                      className="p-1 hover:bg-slate-50 text-slate-500"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="px-2 text-xs font-mono font-bold text-slate-900">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() => onUpdateQuantity(item.product.id, item.selectedSize.name, 1)}
                                      className="p-1 hover:bg-slate-50 text-slate-500"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  </div>

                                  <button
                                    onClick={() => onRemoveItem(item.product.id, item.selectedSize.name)}
                                    className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                    title="Remove Item"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <span className="text-sm font-mono font-bold text-slate-900 self-start">
                                ${formattedPrice}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* SUMMARY PANEL FOOTER */}
                      <div className="border-t border-slate-100 bg-slate-50 px-6 py-6 space-y-4">
                        <div className="space-y-1.5 text-xs">
                          <div className="flex justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span className="font-mono font-medium text-slate-900">${subtotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-slate-500">
                            <span>Clinical Ground Shipping</span>
                            <span className="font-mono font-medium text-slate-900">
                              {shippingCharge === 0 ? "FREE" : `$${shippingCharge.toFixed(2)}`}
                            </span>
                          </div>
                          <div className="flex justify-between text-slate-950 font-bold text-sm pt-2 border-t border-slate-200/80">
                            <span>Estimated Total</span>
                            <span className="font-mono text-emerald-600">${total.toFixed(2)}</span>
                          </div>
                        </div>

                        <button
                          onClick={handleNextStep}
                          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-3 px-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-100"
                        >
                          Proceed to Shipping <ArrowRight className="w-4 h-4" />
                        </button>
                        <span className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-sans">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                          Encrypted 256-bit Secure Gateway Connection
                        </span>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: SHIPPING DETAILS FORM */}
                  {checkoutStep === "shipping" && (
                    <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50">
                      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                        <div className="p-4 bg-white border border-slate-100 rounded-2xl mb-2">
                          <h3 className="text-sm font-bold text-slate-800 mb-1">Clinic Delivery System</h3>
                          <p className="text-xs text-slate-500">All products are packed in safety-certified temperature-stable cartons.</p>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">Full Legal Name</label>
                            <input
                              type="text"
                              required
                              value={shipName}
                              onChange={(e) => setShipName(e.target.value)}
                              placeholder="Dr. Abigail Sterling"
                              className="w-full border border-slate-200 bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100 outline-none rounded-xl px-4 py-2.5 text-sm transition-all"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">Recipient Email (Receipt & Tracking)</label>
                            <input
                              type="email"
                              required
                              value={shipEmail}
                              onChange={(e) => setShipEmail(e.target.value)}
                              placeholder="sterling@clinicalwellness.com"
                              className="w-full border border-slate-200 bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100 outline-none rounded-xl px-4 py-2.5 text-sm transition-all"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">Street Address</label>
                            <input
                              type="text"
                              required
                              value={shipAddress}
                              onChange={(e) => setShipAddress(e.target.value)}
                              placeholder="742 Medical Center Parkway, Suite 10"
                              className="w-full border border-slate-200 bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100 outline-none rounded-xl px-4 py-2.5 text-sm transition-all"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">City / State</label>
                              <input
                                type="text"
                                required
                                value={shipCity}
                                onChange={(e) => setShipCity(e.target.value)}
                                placeholder="Austin, TX"
                                className="w-full border border-slate-200 bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100 outline-none rounded-xl px-4 py-2.5 text-sm transition-all"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">ZIP / Postal Code</label>
                              <input
                                type="text"
                                required
                                value={shipZip}
                                onChange={(e) => setShipZip(e.target.value)}
                                placeholder="78701"
                                className="w-full border border-slate-200 bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-100 outline-none rounded-xl px-4 py-2.5 text-sm transition-all"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* SUMMARY / FOOTER BUTTONS */}
                      <div className="border-t border-slate-100 bg-slate-50 px-6 py-6 space-y-3">
                        <div className="flex justify-between text-xs font-sans text-slate-600 mb-2">
                          <span>Shipment Method:</span>
                          <span className="font-bold text-slate-900">Clinical Ground Priority</span>
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => setCheckoutStep("cart")}
                            className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 py-3 rounded-xl font-bold text-xs text-slate-700 transition-all text-center"
                          >
                            Back to Cart
                          </button>
                          <button
                            onClick={handleNextStep}
                            className="flex-[2] bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-3 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-1 shadow-md"
                          >
                            Proceed to Payment <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: SECURE PAYMENT GATEWAY CARD PORTAL */}
                  {checkoutStep === "payment" && (
                    <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50">
                      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                          <span className="text-[9px] font-mono font-bold text-emerald-800 uppercase block tracking-wider mb-0.5">Secure Sandbox Gate</span>
                          <h4 className="text-xs font-bold text-emerald-950">Encrypted Trial Authorization</h4>
                          <p className="text-[11px] text-emerald-900/80 mt-1 leading-relaxed">
                            This is a secure checkout simulation. Clicking authorization will confirm your test clinical order and issue a valid packing slip. No actual financial transactions take place.
                          </p>
                        </div>

                        {/* Order Recap Mini Card */}
                        <div className="bg-white border border-slate-100 p-4 rounded-2xl space-y-2">
                          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Recap of Shipment</span>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Recipient:</span>
                            <span className="text-slate-900 font-semibold">{shipName}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Destination:</span>
                            <span className="text-slate-900 font-semibold truncate max-w-[200px]">{shipAddress}, {shipCity}</span>
                          </div>
                          <div className="flex justify-between text-xs font-bold text-slate-900 pt-2 border-t border-slate-100">
                            <span>Amount Due:</span>
                            <span className="text-emerald-600 font-mono">${total.toFixed(2)}</span>
                          </div>
                        </div>

                        {/* Simulated Card Fields */}
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">Simulated Card Provider</label>
                            <div className="grid grid-cols-3 gap-2">
                              <button type="button" className="p-2 border-2 border-emerald-500 bg-emerald-50/30 rounded-xl text-center text-xs font-bold text-slate-800">
                                Visa Card
                              </button>
                              <button type="button" className="p-2 border border-slate-200 hover:border-slate-300 bg-white rounded-xl text-center text-xs text-slate-500">
                                MasterCard
                              </button>
                              <button type="button" className="p-2 border border-slate-200 hover:border-slate-300 bg-white rounded-xl text-center text-xs text-slate-500">
                                Apple Pay
                              </button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">Test Card Number</label>
                            <input
                              type="text"
                              disabled
                              value="••••  ••••  ••••  4242"
                              className="w-full border border-slate-200 bg-slate-100 text-slate-500 rounded-xl px-4 py-2.5 text-sm font-mono cursor-not-allowed"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">Expiry Date</label>
                              <input
                                type="text"
                                disabled
                                value="12/30"
                                className="w-full border border-slate-200 bg-slate-100 text-slate-500 rounded-xl px-4 py-2.5 text-sm font-mono cursor-not-allowed"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1">Security Code</label>
                              <input
                                type="text"
                                disabled
                                value="999"
                                className="w-full border border-slate-200 bg-slate-100 text-slate-500 rounded-xl px-4 py-2.5 text-sm font-mono cursor-not-allowed"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* SUMMARY / FOOTER BUTTONS */}
                      <div className="border-t border-slate-100 bg-slate-50 px-6 py-6 space-y-3">
                        <button
                          onClick={handleNextStep}
                          className="w-full bg-slate-950 hover:bg-slate-900 text-white py-3.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 shadow-md"
                        >
                          Authorize Secure Payment (${total.toFixed(2)})
                        </button>
                        <button
                          onClick={() => setCheckoutStep("shipping")}
                          className="w-full bg-white hover:bg-slate-50 border border-slate-200 py-2 rounded-xl font-semibold text-xs text-slate-600 transition-all"
                        >
                          Change Shipping Address
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: AUTHORIZED CLINICAL RECEIPT */}
                  {checkoutStep === "receipt" && (
                    <div className="flex-1 flex flex-col min-h-0 bg-white">
                      <div className="flex-1 overflow-y-auto px-6 py-8 text-center space-y-6">
                        
                        <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-md shadow-emerald-100">
                          <CheckCircle className="w-8 h-8" />
                        </div>

                        <div>
                          <span className="text-[10px] font-mono font-extrabold tracking-widest text-emerald-600 uppercase">Authorization Approved</span>
                          <h3 className="text-xl font-sans font-extrabold text-slate-950 mt-1">Thank you for your order!</h3>
                          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed max-w-xs mx-auto">
                            Your scientific wellness package is now being curated. A priority packing slip has been prepared for dispatch.
                          </p>
                        </div>

                        {/* Order Slip details */}
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-left space-y-4">
                          <div className="flex justify-between items-center pb-2 border-b border-slate-200/80">
                            <div>
                              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Authorized Invoice ID</span>
                              <span className="text-sm font-mono font-bold text-slate-950">{generatedOrderNum}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Estimated Delivery</span>
                              <span className="text-xs font-bold text-slate-950 flex items-center gap-1 justify-end">
                                <Truck className="w-3.5 h-3.5 text-emerald-600" /> 3-5 Business Days
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Package Destination</span>
                            <p className="text-xs text-slate-900 font-bold leading-tight">{shipName}</p>
                            <p className="text-[11px] text-slate-600 font-sans leading-none mt-1">{shipAddress}</p>
                            <p className="text-[11px] text-slate-600 font-sans leading-none">{shipCity}, {shipZip}</p>
                            <p className="text-[11px] text-slate-500 font-mono mt-1">{shipEmail}</p>
                          </div>

                          <div className="pt-2 border-t border-slate-200/80 space-y-1.5">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Wellness Items Authorized</span>
                            {cartItems.map((item) => (
                              <div key={`${item.product.id}-${item.selectedSize.name}`} className="flex justify-between text-xs text-slate-800">
                                <span className="font-medium">
                                  {item.product.name} ({item.selectedSize.count}s) <span className="text-slate-400 font-mono">x{item.quantity}</span>
                                </span>
                                <span className="font-mono text-slate-900 font-semibold">
                                  ${(item.product.basePrice * item.selectedSize.priceModifier * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2.5 border-t border-slate-200/80 flex justify-between text-xs font-bold text-slate-950">
                            <span>Authorized Total Charges:</span>
                            <span className="font-mono text-emerald-600 text-sm">${total.toFixed(2)}</span>
                          </div>
                        </div>

                        <div className="p-3.5 bg-emerald-50/40 rounded-xl text-[10px] text-slate-500 font-sans flex items-center gap-2.5 border border-emerald-100/40 max-w-xs mx-auto">
                          <PackageCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          <span className="text-left leading-tight">
                            A climate-neutral packaging seal has been applied to secure active phytochemical stability.
                          </span>
                        </div>
                      </div>

                      {/* FINISH BUTTON */}
                      <div className="border-t border-slate-100 bg-slate-50 px-6 py-6 text-center">
                        <button
                          onClick={handleResetCheckout}
                          className="w-full bg-slate-950 hover:bg-slate-900 text-white py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                        >
                          Complete & Close Session
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
