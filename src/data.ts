import { Product, FaqItem, UserReview } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "proviva",
    name: "ProViva",
    tagline: "Advanced Immune Resilience & Cellular Energy Optimizer",
    goal: "Immune",
    shortHook: "Clinical-Strength Immunological Barrier & Bio-Cellular Support",
    basePrice: 34.99,
    rating: 4.9,
    reviewsCount: 142,
    colorTheme: "emerald",
    colorGradStart: "#10B981", // Emerald
    colorGradEnd: "#047857",
    sizes: [
      { name: "60 Capsules (Standard)", count: 60, priceModifier: 1.0 },
      { name: "120 Capsules (Value Pack)", count: 120, priceModifier: 1.7 }
    ],
    benefits: [
      "Fortifies deep-level innate and adaptive immune cell signaling cascades.",
      "Optimizes mitochondrial respiratory chain efficiency for clean, stimulant-free energetic recovery.",
      "Maintains cellular integrity against daily systemic environmental oxidative stress.",
      "Involved in the activation of natural killer (NK) cells and macrophages."
    ],
    activeIngredients: [
      { name: "Astragalus membranaceus Root Extract", amount: "500 mg", percentageDV: "†", function: "Immune system modulator & cell shield" },
      { name: "Panax Ginseng Root Extract (10% Ginsenosides)", amount: "250 mg", percentageDV: "†", function: "ATP synthesis booster & adaptogenic recovery" },
      { name: "Elderberry (Sambucus nigra) Fruit Extract", amount: "150 mg", percentageDV: "†", function: "Rich anthocyanin profile for antioxidant defence" },
      { name: "Zinc (as Zinc Bisglycinate Chelate)", amount: "15 mg", percentageDV: "136%", function: "Crucial micro-nutrition for T-cell maturation" }
    ],
    directions: "Take 1 capsule twice daily with 8 oz of purified water, preferably with a fat-containing meal to facilitate optimal fat-soluble botanical uptake, or as directed by your clinical healthcare practitioner.",
    storageWarnings: [
      "Store below 30°C (86°F) in a cool, dry place away from direct heat and moisture.",
      "Keep bottle tightly closed with original desiccant packet intact.",
      "Do not exceed recommended daily allowance. Consult physician if pregnant, nursing, or on medication."
    ]
  },
  {
    id: "vivalax",
    name: "VivaLax",
    tagline: "Dual-Action Gentle Digestive Motility & Bowel Balancer",
    goal: "Digestion",
    shortHook: "Overnight Botanical Relief and Intestinal Hydration Synergy",
    basePrice: 29.99,
    rating: 4.8,
    reviewsCount: 98,
    colorTheme: "teal",
    colorGradStart: "#14B8A6", // Teal
    colorGradEnd: "#0F766E",
    sizes: [
      { name: "60 Capsules (Standard)", count: 60, priceModifier: 1.0 },
      { name: "120 Capsules (Value Pack)", count: 120, priceModifier: 1.7 }
    ],
    benefits: [
      "Promotes smooth muscular contractions (peristalsis) in the colon without intense cramping.",
      "Soothes and hydrates mucosal lining of the gastrointestinal tract using premium mucilage compounds.",
      "Relieves occasional bloating, flatulence, and uncomfortable digestive pressure.",
      "Supports healthy gut microflora by preparing a well-balanced intestinal transit environment."
    ],
    activeIngredients: [
      { name: "Aloe Vera (Aloe barbadensis) Inner Leaf Powder", amount: "200 mg", percentageDV: "†", function: "Intestinal lubrication & digestive mucosal protection" },
      { name: "Senna Leaf Extract (standardized to 20% Sennosides)", amount: "150 mg", percentageDV: "†", function: "Stimulates bowel motility gently & effectively" },
      { name: "Psyllium Husk (Plantago ovata) Seed Powder", amount: "300 mg", percentageDV: "†", function: "Bulk-forming soluble fiber for moisture absorption" },
      { name: "Slippery Elm (Ulmus rubra) Bark Extract", amount: "100 mg", percentageDV: "†", function: "Demulcent action to soothe irritated tissues" }
    ],
    directions: "Take 1 to 2 capsules at bedtime with at least 8 to 10 oz of warm water. Expect natural, comfortable bowel activity within 8 to 12 hours. Do not use for more than 7 consecutive days unless under professional guidance.",
    storageWarnings: [
      "Store below 30°C (86°F) in a dark, dry environment.",
      "Contraindicated for individuals experiencing acute intestinal inflammation, severe abdominal pain, or bowel obstruction.",
      "Keep out of reach of children. Discontinue if loose stools or abdominal cramps persist."
    ]
  },
  {
    id: "vivadio",
    name: "VivaDio",
    tagline: "Myocardial Micro-Nutrition & Arterial Elasticity Shield",
    goal: "Heart",
    shortHook: "Premium Mitochondrial CoQ10 & Endothelial Function Support",
    basePrice: 39.99,
    rating: 4.9,
    reviewsCount: 115,
    colorTheme: "sky",
    colorGradStart: "#0EA5E9", // Sky Blue
    colorGradEnd: "#0369A1",
    sizes: [
      { name: "60 Capsules (Standard)", count: 60, priceModifier: 1.0 },
      { name: "120 Capsules (Value Pack)", count: 120, priceModifier: 1.7 }
    ],
    benefits: [
      "Enhances oxygen and nutrient transport capacity inside cardiac muscle cells (cardiomyocytes).",
      "Assists in maintaining optimal blood pressure already within a healthy normal range.",
      "Provides premium, highly bioavailable Coenzyme Q10 for active myocardial energy requirements.",
      "Reinforces the structural integrity and flexible tone of blood vessel walls (endothelium)."
    ],
    activeIngredients: [
      { name: "Coenzyme Q10 (as Ubiquinone)", amount: "100 mg", percentageDV: "†", function: "Critical co-factor in mitochondrial ATP generation in heart tissue" },
      { name: "Hawthorn (Crataegus oxyacantha) Berry Extract", amount: "300 mg", percentageDV: "†", function: "Improves coronary micro-circulation and cardiac tone" },
      { name: "Garlic (Allium sativum) Bulb Extract (Odor-Controlled)", amount: "150 mg", percentageDV: "†", function: "Encourages smooth vasodilation & cardiovascular defense" },
      { name: "Olive Leaf Extract (standardized to 20% Oleuropein)", amount: "100 mg", percentageDV: "†", function: "Potent free radical scavenger targeting LDL cholesterol" }
    ],
    directions: "Take 1 capsule in the morning with breakfast and 1 capsule in the evening with dinner. Consuming with dietary fats significantly enhances Coenzyme Q10 absorption.",
    storageWarnings: [
      "Store below 30°C (86°F) in a cool, dry place. Keep container tightly sealed.",
      "Do not use if safety seal under cap is broken or missing.",
      "If you are taking blood thinning medications or anticipating surgery, consult your cardiologist prior to use."
    ]
  },
  {
    id: "vivaplus",
    name: "VIVA Plus",
    tagline: "Clinical-Strength Bioavailable Systemic Inflammatory Mediator",
    goal: "Pain Relief",
    shortHook: "95% Standardized Curcuminoids and Synergistic Joint Relief",
    basePrice: 36.99,
    rating: 4.7,
    reviewsCount: 210,
    colorTheme: "amber",
    colorGradStart: "#F59E0B", // Amber
    colorGradEnd: "#B45309",
    sizes: [
      { name: "90 Capsules (Standard)", count: 90, priceModifier: 1.0 },
      { name: "180 Capsules (Value Pack)", count: 180, priceModifier: 1.7 }
    ],
    benefits: [
      "Modulates inflammatory enzymes (COX-2 and 5-LOX) to protect joint connective tissues.",
      "Significantly reduces morning joint stiffness, muscle soreness, and post-exercise inflammation.",
      "Provides powerful natural antioxidant activity to shield cartilage from enzymatic degradation.",
      "Formulated with piperine for 20-fold increase (2,000%) in systemic bio-absorption."
    ],
    activeIngredients: [
      { name: "Turmeric (Curcuma longa) Extract (95% Curcuminoids)", amount: "650 mg", percentageDV: "†", function: "Primary natural bio-active inflammation mediator" },
      { name: "Boswellia Serrata Extract (65% Boswellic Acids)", amount: "200 mg", percentageDV: "†", function: "Inhibits leukotriene synthesis to protect joint cartilage" },
      { name: "Ginger (Zingiber officinale) Root Extract", amount: "100 mg", percentageDV: "†", function: "Synergistic warmth & botanical joint comfort booster" },
      { name: "Black Pepper (Piper nigrum) Extract (BioPerine®)", amount: "5 mg", percentageDV: "†", function: "Enhances systemic absorption of active compounds by 2000%" }
    ],
    directions: "Take 1 capsule twice daily with food or as directed by your primary physician. For acute muscular soreness or heavy joint strain, increase dosage to 2 capsules twice daily with meals.",
    storageWarnings: [
      "Store in a dry location below 30°C. Protect from intense sunlight.",
      "Keep bottle cap securely fastened.",
      "Consult a doctor before use if you have gallbladder problems, bile duct obstructions, or stomach ulcers."
    ]
  },
  {
    id: "vivanego",
    name: "Viva Nego",
    tagline: "Prostate Glycoprotein Defense & Bladder Dynamics Regulator",
    goal: "Prostate",
    shortHook: "Highly Concentrated Saw Palmetto & Pygeum Urinary Support",
    basePrice: 38.99,
    rating: 4.8,
    reviewsCount: 84,
    colorTheme: "indigo",
    colorGradStart: "#6366F1", // Indigo
    colorGradEnd: "#4338CA",
    sizes: [
      { name: "60 Softgels (Standard)", count: 60, priceModifier: 1.0 },
      { name: "120 Softgels (Value Pack)", count: 120, priceModifier: 1.7 }
    ],
    benefits: [
      "Assists in regulating healthy 5-alpha reductase enzyme levels (prostate size modulator).",
      "Reduces nocturnal bathroom frequency, letting you rest deeper and wake up fully refreshed.",
      "Improves active urinary stream velocity, volume, and complete bladder emptying performance.",
      "Provides phyto-sterols to support general male urological cellular membrane integrity."
    ],
    activeIngredients: [
      { name: "Saw Palmetto (Serenoa repens) Extract (85% Fatty Acids)", amount: "320 mg", percentageDV: "†", function: "Inhibits DHT binding in prostate cells & bladder tissue" },
      { name: "Pygeum Africanum Bark Extract (13% Phytosterols)", amount: "100 mg", percentageDV: "†", function: "Reduces nocturnal urinary urgency and supports tract health" },
      { name: "Pumpkin Seed (Cucurbita pepo) Cold-Pressed Oil", amount: "150 mg", percentageDV: "†", function: "Supplies crucial urological essential fatty acids and zinc" },
      { name: "Lycopene (Natural Extract)", amount: "10 mg", percentageDV: "†", function: "Crucial carotenoid accumulator protecting prostate cells" }
    ],
    directions: "Take 1 softgel daily, preferably in the evening with a meal and 8 oz of water, or as specified by your urologist.",
    storageWarnings: [
      "Store below 30°C. Do not freeze softgels. Protect from high humidity.",
      "For adult male use only. Keep out of reach of children and pets.",
      "Consult with your urologist regularly to monitor healthy prostate development."
    ]
  },
  {
    id: "hepaviva",
    name: "HepaViva",
    tagline: "Primary Hepatocellular Renewal & Enzymatic Cleansing Booster",
    goal: "Liver",
    shortHook: "80% Standardized Milk Thistle Silymarin & NAC Heavy Detox Support",
    basePrice: 32.99,
    rating: 4.9,
    reviewsCount: 167,
    colorTheme: "violet",
    colorGradStart: "#8B5CF6", // Violet/Purple
    colorGradEnd: "#6D28D9",
    sizes: [
      { name: "60 Capsules (Standard)", count: 60, priceModifier: 1.0 },
      { name: "120 Capsules (Value Pack)", count: 120, priceModifier: 1.7 }
    ],
    benefits: [
      "Protects hepatocytes from toxin bind-sites while accelerating natural protein synthesis.",
      "Promotes intracellular glutathione levels, the body's premier endogenous antioxidant.",
      "Enhances natural bile secretion rate to ease liver lipid filtration and cholesterol processing.",
      "Aids liver recovery from dietary toxins, alcohol consumption, and pharmaceutical stress."
    ],
    activeIngredients: [
      { name: "Milk Thistle (Silybum marianum) (80% Silymarin)", amount: "350 mg", percentageDV: "†", function: "Strengthens liver cell outer membranes against incoming toxins" },
      { name: "N-Acetyl L-Cysteine (NAC)", amount: "200 mg", percentageDV: "†", function: "Direct intracellular precursor for glutathione manufacturing" },
      { name: "Artichoke (Cynara scolymus) Leaf Extract", amount: "100 mg", percentageDV: "†", function: "Spurs healthy bile flow and lipid emulsification processes" },
      { name: "Dandelion (Taraxacum officinale) Root Extract", amount: "100 mg", percentageDV: "†", function: "Natural diuretic assistance & hepatic congestion reliever" }
    ],
    directions: "Take 1 capsule in the morning with breakfast and 1 capsule in the evening with a full glass of water, or as directed by a healthcare professional.",
    storageWarnings: [
      "Store below 30°C (86°F) in a dry, ventilated cabinet. Avoid refrigeration.",
      "Contraindicated for individuals with gallbladder inflammation or complete biliary obstruction.",
      "Keep bottle tightly closed to maintain structural stability of active extracts."
    ]
  }
];

export const FAQS: FaqItem[] = [
  {
    category: "Shipping & Orders",
    question: "How long does shipping take and what are the delivery charges?",
    answer: "We offer expedited premium ground shipping across the nation. Orders over $50 qualify for 100% Free Shipping. For orders under $50, a standard flat fee of $4.95 is applied. Standard delivery takes 3 to 5 business days, and orders are processed within 24 hours of checkout. You will receive a secure tracking link via email as soon as your parcel leaves our state-of-the-art climate-controlled warehouse."
  },
  {
    category: "Refunds & Guarantees",
    question: "What is your return policy?",
    answer: "We believe in the therapeutic purity of our supplements, which is why we offer an industry-leading 30-Day Unopened Bottle Money-Back Guarantee. If you change your mind for any reason, simply contact our Customer Care squad at support@provivawellness.com to initiate a quick return. Once we receive your unopened bottle, we will issue a full refund to your original payment method, no questions asked."
  },
  {
    category: "Clinical Integration",
    question: "Can I take these supplements alongside my prescription medication?",
    answer: "While our formulations are composed of 100% certified pure natural ingredients, active botanicals possess physiological activity that may interact with certain pharmaceutical drugs (e.g., blood thinners, immunosuppressants). We strongly advise consulting with your primary medical practitioner or cardiologist before starting any new supplement regimen to ensure safety and clinical harmony."
  },
  {
    category: "Quality Assurance",
    question: "Are these supplements third-party laboratory tested?",
    answer: "Absolutely. Every single batch of ProViva, VivaLax, VivaDio, VIVA Plus, Viva Nego, and HepaViva undergoes strict testing in ISO-certified laboratories. We test for heavy metals, mold, microbiological contaminants, and active ingredient potency. Only batches that match our stringent clinical standards are released for bottling, ensuring you receive pure, potent, and safe supplementation."
  },
  {
    category: "Manufacturing Integrity",
    question: "Where are your supplements manufactured?",
    answer: "All of our products are designed, sourced, and manufactured in advanced pharmaceutical-grade laboratories adhering strictly to Good Manufacturing Practices (GMP). Our facilities are fully registered, temperature-regulated to protect delicate botanicals, and routinely audited by third-party sanitization organizations to ensure absolute clinical safety."
  }
];

export const MOCK_REVIEWS: UserReview[] = [
  {
    id: "rev-1",
    author: "Dr. Eleanor Vance, MD",
    verified: true,
    rating: 5,
    date: "June 24, 2026",
    title: "Remarkable Bioavailability & Formulation",
    comment: "As an integrative medicine physician, I am highly selective about the supplements I recommend to my patients. The ProViva and HepaViva formulations offer exceptional active ingredient dosages without the typical cheap synthetic binders or talc. The inclusion of standardized 80% Silymarin in HepaViva is exactly what clinical literature supports."
  },
  {
    id: "rev-2",
    author: "Julian K.",
    verified: true,
    rating: 5,
    date: "July 02, 2026",
    title: "VivaDio changed my daily energy levels",
    comment: "I was looking for a high-purity CoQ10 supplement that wouldn't irritate my stomach. VivaDio is incredibly gentle, and after 3 weeks of taking it daily with my breakfast, I feel a tangible, steady improvement in my morning stamina. No artificial colors or weird fillers—absolutely excellent product."
  },
  {
    id: "rev-3",
    author: "Sarah M.",
    verified: true,
    rating: 4,
    date: "June 18, 2026",
    title: "VivaLax is highly reliable",
    comment: "I travel frequently and suffer from occasional bowel irregularity. VivaLax worked overnight exactly as described. It's gentle, didn't cause stomach cramping, and has become a staple in my travel bag. Highly recommend the 120-capsule value pack as it lasts much longer."
  },
  {
    id: "rev-4",
    author: "Marcus T.",
    verified: true,
    rating: 5,
    date: "May 29, 2026",
    title: "VIVA Plus is my joint saver",
    comment: "I run 15 miles a week and my knees feel the impact. VIVA Plus has reduced my recovery time significantly. The addition of black pepper extract is a genius formulation touch because it actually makes a massive difference in turmeric's effectiveness. Will be buying a subscription."
  }
];
