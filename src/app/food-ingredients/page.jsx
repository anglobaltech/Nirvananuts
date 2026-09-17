"use client";

import Image from "next/image";
import { CheckCircle2, Globe, Package, ShieldCheck, Beaker, Info, Calendar } from "lucide-react";
import Link from "next/link";

const products = [
  {
    category: "Protein Supplement",
    title: "Whey Protein Concentrate 80 Instant (ENTC)",
    subtitle: "High Purity. Consistent Performance.",
    make: "ENTC Dairy Solutions",
    desc: "Whey Protein Concentrate 80% is obtained by removing non-protein components from whey through advanced membrane filtration. The product is instantized for superior solubility and delivers consistent performance across food, nutrition, and industrial applications. Imported from Poland.",
    image: "/entc-protein.jpeg",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
    features: [
      "Protein ≥ 80.18% (Dry Matter)",
      "Fat content approx. 7.38%",
      "Excellent solubility (99.90%)",
      "Instantized powder for easy mixing",
      "Low microbial count & high safety standards"
    ],
    applications: [
      "Protein supplements, sports nutrition",
      "Bakery products, dairy blends",
      "Nutritional formulations"
    ],
    trade: { Packaging: "20 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Flavor: "Original", 
      Origin: "Poland", 
      Solubility: "99.90%", 
      "Scorched Particles": "Disc A",
      "Age Group": "Adults"
    },
    certs: ["Food Grade", "Imported", "High Protein"]
  },
  {
    category: "Protein Supplement",
    title: "Whey Protein Concentrate 80 Instant (Valley Queen)",
    subtitle: "Reliable Quality. Global Standard.",
    make: "Valley Queen",
    desc: "This WPC 80 Instantized protein is manufactured by Valley Queen, USA. It delivers consistent batch quality, excellent solubility, and meets global microbiological and compositional standards for industrial and nutritional applications.",
    image: "/valley-queen-protein.jpeg",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen",
    features: [
      "Protein ≥ 80%",
      "Instantized for superior solubility",
      "Low microbial count & safe for food use",
      "Moisture ≤ 6.5% and Fat ≤ 8.0%",
      "Imported from USA with consistent quality"
    ],
    applications: [
      "Food processing, protein blends",
      "Beverages, bakery",
      "Nutritional products"
    ],
    trade: { Packaging: "20 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Origin: "USA", 
      Protein: "≥ 80%", 
      Moisture: "≤ 6.5%", 
      Fat: "≤ 8.0%", 
      "Scorched Particles": "A / B" 
    },
    certs: ["Imported", "USA Origin", "Food Grade"]
  },
  {
    category: "Dairy Ingredient",
    title: "Lactose (K-LAC)",
    subtitle: "High Purity. Reliable Performance.",
    make: "Ba'emek Advanced Technologies Ltd.",
    desc: "K-LAC 2040 Lactose (200 Mesh) is a refined milk sugar produced from whey using advanced processing techniques. It offers high purity, uniform particle size, and excellent flowability, making it ideal for food, nutraceutical, and pharmaceutical applications. Imported from Israel.",
    image: "/lactose.jpeg",
    path: "/food-ingredients/lactose/lactose(k-lac)",
    features: [
      "Lactose ≥ 99.3% purity",
      "Fine particle size (200 mesh) for uniform blending",
      "Low moisture content for better stability",
      "Free-flowing powder with consistent bulk density",
      "Suitable for food and pharmaceutical applications"
    ],
    applications: [
      "Infant formula, pharmaceutical tablets",
      "Bakery products, confectionery",
      "Dairy formulations"
    ],
    trade: { Packaging: "25 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Origin: "Israel", 
      "Particle Size": "200 Mesh", 
      "Bulk Density": "0.74 g/ml", 
      "pH (5% Solution)": "5.85", 
      "Allergen Info": "Contains Milk" 
    },
    certs: ["Food Grade", "Pharma Grade", "Imported"]
  },
  {
    category: "Slow-Release Protein",
    title: "Micellar Casein 85",
    subtitle: "Sustained Release. Superior Nutrition.",
    make: "Inleit",
    desc: "InLeit MC85 Micellar Casein is produced in Spain using gentle filtration processes that preserve its native protein structure. It offers high protein content, excellent solubility, and low fat levels, making it ideal for sustained protein delivery in nutritional and functional food applications.",
    image: "/macellar-casein.jpeg",
    path: "/food-ingredients/micellar-casein-85",
    features: [
      "Protein ≥ 86% (Dry Matter)",
      "Slow digestion for sustained amino acid release",
      "Low fat content (≤ 2.5%)",
      "Excellent solubility and dispersibility",
      "High microbiological safety standards"
    ],
    applications: [
      "Protein supplements, meal replacements",
      "High-protein snacks",
      "Dairy formulations"
    ],
    trade: { Packaging: "20 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Origin: "Spain",
      "Protein (DM)": "86.34%", 
      "Protein (As Is)": "81.60%", 
      Lactose: "5.43%", 
      Fat: "0.77%", 
      Moisture: "5.46%" 
    },
    certs: ["Slow Release", "High Protein", "Premium"]
  },
  {
    category: "Natural Food Ingredient",
    title: "Makhana",
    subtitle: "Natural. Nutritious. Versatile.",
    make: "Sourced from India",
    desc: "Makhana (fox nuts) is a natural plant-based ingredient widely used in both traditional and modern food processing. Known for its light texture, high nutritional value, and clean-label appeal, it serves as a versatile base for snacks, roasted products, powdered blends, and health-focused formulations. It can be used in raw, roasted, or processed forms.",
    image: "/modern savory flavors makhana.avif",
    path: "/products",
    features: [
      "Rich in plant-based protein and minerals",
      "Low fat and low calorie content",
      "Naturally gluten-free and clean-label",
      "Easy to process into roasted or powdered forms",
      "Suitable for both retail and industrial applications"
    ],
    applications: [
      "Healthy Snacking & Roasted Products",
      "Breakfast Cereals & Powdered Blends",
      "Food Processing & Health Formulations"
    ],
    trade: { Packaging: "Bulk Bags", Market: "All India", MinOrder: "Contact Us" },
    specs: { 
      Form: "Whole / Processed (Roasted)", 
      Origin: "India", 
      Storage: "Cool & Dry Place" 
    },
    certs: ["100% Natural", "Premium Quality", "Clean Label"]
  },
  {
    category: "Protein Supplement",
    title: "Sunpro Instant Protein Concentrate Instant WPC 80",
    subtitle: "Premium Australian Whey. Rapid Dispersion.",
    make: "Saputo Dairy Australia Pty Ltd",
    desc: "Premium Australian Whey Protein Concentrate 80 Instantized, derived from grass-fed dairy farms via low-temperature ultrafiltration. It features rapid dispersion technology to prevent lumping, and provides a rich natural BCAA profile supporting muscle hypertrophy and recovery.",
    image: "/sunpro-whey-protein-concentrate-wpc-80 (1).webp",
    path: "/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80",
    features: [
      "Protein (Dry Basis) ≥ 80.0%",
      "Sourced from Australian pasture-fed cows",
      "Rapid dispersion technology",
      "Rich natural BCAA profile",
      "High biological value (BV) protein"
    ],
    applications: [
      "Commercial mass gainers, sports protein",
      "Food processing, beverages",
      "Bakery, nutritional blends"
    ],
    trade: { Packaging: "20 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Origin: "Australia", 
      "Protein (DB)": "≥ 80.0%", 
      Fat: "≤ 8.0%", 
      Moisture: "≤ 6.0%",
      Ash: "≤ 4.5%"
    },
    certs: ["Food Grade", "Imported", "Premium Quality"]
  },
  {
    category: "Dairy Ingredient",
    title: "Mullins Whey Lactose 200 Mesh",
    subtitle: "High Purity. Excellent Flowability.",
    make: "Mullins Whey",
    desc: "High-quality lactose powder manufactured by Mullins Whey. With a fine 200 mesh particle size, it is ideal for uniform dry-powder blending, providing excellent flowability and low moisture content. Suitable for various food and nutritional applications.",
    image: "/mullins-whey-lactose.webp",
    path: "/food-ingredients/lactose/mullins-whey-lactose-200-mesh",
    features: [
      "Fine 200 mesh particle size",
      "High purity and excellent flowability",
      "Consistent bulk density",
      "Low moisture content for better stability",
      "Enhances browning in bakery applications"
    ],
    applications: [
      "Bakery and confectionery",
      "Dairy formulations",
      "Dry powder blends"
    ],
    trade: { Packaging: "25 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Origin: "USA / Imported", 
      "Particle Size": "200 Mesh",
      Purity: "High",
      "Allergen Info": "Contains Milk"
    },
    certs: ["Food Grade", "Imported"]
  },
  {
    category: "Amino Acid",
    title: "L-Carnitine Base",
    subtitle: "Metabolic Support. Energy Production.",
    make: "Imported",
    desc: "L-Carnitine Base is a naturally occurring amino acid derivative that plays a crucial role in energy production by transporting fatty acids into the mitochondria. Widely used in sports nutrition and weight management formulations for its metabolic benefits.",
    image: "/l-carnitine-base.webp",
    path: "/food-ingredients/l-carnitine-base",
    features: [
      "High purity L-Carnitine Base",
      "Supports fat metabolism and energy",
      "Highly soluble in water",
      "Essential for sports nutrition products",
      "Strict quality control standards"
    ],
    applications: [
      "Sports nutrition supplements",
      "Weight management formulas",
      "Energy drinks and functional beverages"
    ],
    trade: { Packaging: "25 Kg Drum/Bag", Market: "All India", MinOrder: "25 Kg" },
    specs: { 
      Form: "Crystalline Powder", 
      Purity: "≥ 99%", 
      Solubility: "Highly Soluble",
      Grade: "Food/Nutraceutical"
    },
    certs: ["Food Grade", "High Purity"]
  },
  {
    category: "Amino Acid",
    title: "L-Glutamine",
    subtitle: "Muscle Recovery. Immune Support.",
    make: "Imported",
    desc: "L-Glutamine is the most abundant amino acid in the human body, vital for muscle recovery, immune system function, and gut health. Our high-purity L-Glutamine powder is ideal for sports nutrition and clinical dietary supplements.",
    image: "/l-glutamine.webp",
    path: "/food-ingredients/l-glutamine",
    features: [
      "100% pure L-Glutamine powder",
      "Promotes muscle recovery and repair",
      "Supports immune and digestive health",
      "Excellent solubility and neutral taste",
      "Vegan and allergen-free options available"
    ],
    applications: [
      "Post-workout recovery supplements",
      "Clinical nutrition formulations",
      "Functional foods and beverages"
    ],
    trade: { Packaging: "25 Kg Drum/Bag", Market: "All India", MinOrder: "25 Kg" },
    specs: { 
      Form: "Powder", 
      Purity: "≥ 99%", 
      Solubility: "Soluble in water",
      Taste: "Neutral"
    },
    certs: ["Food Grade", "High Purity"]
  },
  {
    category: "Preservative",
    title: "Potassium Sorbate",
    subtitle: "Effective Food Preservation.",
    make: "Imported",
    desc: "Potassium Sorbate is a widely used food preservative that effectively inhibits the growth of mold, yeast, and certain bacteria. It helps extend the shelf life of various food and beverage products without altering their taste or nutritional value.",
    image: "/potassium-sorbate.webp",
    path: "/food-ingredients/potassium-sorbate",
    features: [
      "Highly effective antimicrobial agent",
      "Extends product shelf life",
      "Highly soluble in water",
      "Does not affect food taste or smell",
      "Safe and globally approved for food use"
    ],
    applications: [
      "Baked goods and dairy products",
      "Beverages and syrups",
      "Processed fruits and vegetables"
    ],
    trade: { Packaging: "25 Kg Carton/Bag", Market: "All India", MinOrder: "25 Kg" },
    specs: { 
      Form: "Granules / Powder", 
      Purity: "≥ 99%", 
      Solubility: "Highly Soluble",
      Grade: "Food Grade"
    },
    certs: ["Food Grade", "Safe Preservative"]
  },
  {
    category: "Plant Protein",
    title: "Vital Wheat Gluten",
    subtitle: "Dough Improver. Plant Protein Source.",
    make: "Imported",
    desc: "Vital Wheat Gluten is a natural plant protein extracted from wheat flour. It is highly valued in the baking industry for its viscoelastic properties, which improve dough strength, texture, and volume. Also used as a high-protein binding agent in plant-based meats.",
    image: "/vital-wheat-gluten.webp",
    path: "/food-ingredients/vital-wheat-gluten",
    features: [
      "High protein content (≥ 75%)",
      "Excellent viscoelastic properties",
      "Improves dough strength and elasticity",
      "Enhances crumb structure in baked goods",
      "Ideal binder for vegetarian/vegan meat alternatives"
    ],
    applications: [
      "Bakery (breads, rolls, pastries)",
      "Plant-based meat alternatives",
      "Pasta and noodles"
    ],
    trade: { Packaging: "25 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Protein: "≥ 75%", 
      Moisture: "≤ 8%",
      "Allergen Info": "Contains Wheat/Gluten"
    },
    certs: ["Food Grade", "High Protein", "Plant-Based"]
  },
  {
    category: "Plant Protein",
    title: "Pea Protein (80%)",
    subtitle: "Clean Label. Allergen-Free Protein.",
    make: "Imported",
    desc: "Pea Protein 80% is a premium, plant-based protein extracted from yellow peas. It offers an excellent amino acid profile, high digestibility, and a neutral flavor, making it a perfect allergen-free alternative to dairy and soy proteins for various nutritional applications.",
    image: "/pea-protein-80.webp",
    path: "/food-ingredients/pea-protein-80",
    features: [
      "High protein content (≥ 80%)",
      "100% plant-based and vegan-friendly",
      "Allergen-free (no soy, dairy, or gluten)",
      "Good solubility and smooth texture",
      "Rich in iron and branched-chain amino acids (BCAAs)"
    ],
    applications: [
      "Vegan protein powders and bars",
      "Plant-based meat alternatives",
      "Dairy-free beverages and snacks"
    ],
    trade: { Packaging: "20 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Protein: "≥ 80%", 
      Origin: "Imported",
      "Allergen Info": "Allergen-Free"
    },
    certs: ["Vegan", "Food Grade", "Non-GMO"]
  },
  {
    category: "Plant Protein",
    title: "Isolated Soy Protein",
    subtitle: "Complete Amino Acid Profile.",
    make: "Imported",
    desc: "Isolated Soy Protein is a highly refined form of soy protein containing a minimum of 90% protein on a moisture-free basis. It provides a complete amino acid profile, excellent emulsification, and water-binding properties, making it highly versatile in food processing.",
    image: "/isolated-soy-protein.webp",
    path: "/food-ingredients/isolated-soy-protein",
    features: [
      "Very high protein content (≥ 90%)",
      "Complete amino acid profile (PDCAAS of 1.0)",
      "Excellent emulsifying and water-binding capabilities",
      "Improves texture and moisture retention in processed foods",
      "Highly digestible plant-based protein"
    ],
    applications: [
      "Processed meat and poultry products",
      "Nutritional bars and beverages",
      "Dairy alternatives and baked goods"
    ],
    trade: { Packaging: "20 Kg Bag", Market: "All India", MinOrder: "100 Kg" },
    specs: { 
      Form: "Powder", 
      Protein: "≥ 90%", 
      Moisture: "≤ 6%",
      "Allergen Info": "Contains Soy"
    },
    certs: ["Food Grade", "High Protein", "Plant-Based"]
  },
  {
    category: "Sports Nutrition",
    title: "Creatine Monohydrate",
    subtitle: "Strength. Power. Muscle Growth.",
    make: "Imported",
    desc: "Creatine Monohydrate is one of the most researched and effective sports nutrition supplements available. It helps increase ATP production, leading to improved strength, power output, and muscle mass during high-intensity training.",
    image: "/creatine-monohydrate.webp",
    path: "/food-ingredients/creatine-monohydrate",
    features: [
      "High purity Creatine Monohydrate (≥ 99%)",
      "Enhances muscle strength and power",
      "Supports rapid ATP regeneration",
      "Micronized for better solubility and absorption",
      "Safe and widely studied for athletic performance"
    ],
    applications: [
      "Pre- and post-workout supplements",
      "Mass gainers and protein blends",
      "Energy and performance formulas"
    ],
    trade: { Packaging: "25 Kg Carton/Drum", Market: "All India", MinOrder: "25 Kg" },
    specs: { 
      Form: "Micronized Powder", 
      Purity: "≥ 99%", 
      Solubility: "Good",
      Grade: "Food/Nutraceutical"
    },
    certs: ["Food Grade", "High Purity"]
  }
];

export default function CatalogPage() {
  return (
    <main className="min-h-screen bg-[#FDFCFB] text-stone-900 font-sans pb-16">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] flex items-center mt-16 mb-12 sm:mb-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-[#eef3f7]">
          <Image
            src="/food-ingrident-image.webp"
            alt="Bulk Food Ingredients and Nutritional Solutions"
            fill
            priority
            className="object-cover object-center lg:object-right"
          />
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-white/40 md:bg-white/35 lg:bg-gradient-to-r lg:from-white/50 lg:via-white/35 lg:to-transparent lg:via-40% lg:to-60%"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:py-12 lg:py-20 flex flex-col justify-center min-h-[500px] sm:min-h-[600px] lg:min-h-[700px]">
          
          {/* TEXT CONTENT (LEFT) */}
          <div className="w-full md:w-3/5 lg:w-1/2 xl:w-[40%] 2xl:w-[35%] max-w-[520px] space-y-4 sm:space-y-6 pr-2 sm:pr-4">
            <h1 className="text-3xl sm:text-4xl lg:text-3xl xl:text-[3rem] font-extrabold text-[#0b1a30] tracking-tight leading-tight">
              Bulk Food Ingredients &
              <br />
              <span className="text-[#0070c0] block mt-1">
                Nutritional Solutions
              </span>
            </h1>

            <div className="w-full mt-4 sm:mt-6">
              <p className="text-black text-sm sm:text-base md:text-base lg:text-lg leading-relaxed font-bold md:max-w-lg">
                Supplying high-quality dairy proteins, food ingredients, and natural products for <span className="text-[#0070c0] font-extrabold">manufacturers, food processors, and nutrition brands</span>. Our solutions ensure consistent quality, reliable sourcing, and performance for large-scale applications.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2">
              <Link href="/contact" className="px-6 py-3 bg-[#0b1a30] text-white font-bold rounded hover:bg-slate-800 transition-colors shadow-md text-center text-sm sm:text-base whitespace-nowrap">
                Contact Us
              </Link>
              <button className="px-6 py-3 bg-white text-[#0070c0] border-2 border-[#0070c0] font-bold rounded hover:bg-blue-50 transition-colors shadow-sm text-center text-sm sm:text-base whitespace-nowrap">
                Explore Products
              </button>
            </div>

            <div className="grid grid-cols-2 gap-y-3 gap-x-2 max-w-lg pt-4">
              <div className="flex items-center gap-2 text-sm md:text-base font-extrabold text-[#0b1a30]">
                <span className="text-[#0070c0] text-lg">✔</span> Food Grade Certified
              </div>
              <div className="flex items-center gap-2 text-sm md:text-base font-extrabold text-[#0b1a30]">
                <span className="text-[#0070c0] text-lg">✔</span> Export Quality
              </div>
              <div className="flex items-center gap-2 text-sm md:text-base font-extrabold text-[#0b1a30]">
                <span className="text-[#0070c0] text-lg">✔</span> Trusted Sourcing
              </div>
              <div className="flex items-center gap-2 text-sm md:text-base font-extrabold text-[#0b1a30]">
                <span className="text-[#0070c0] text-lg">✔</span> Bulk Supply
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar overlay */}
        <div className="absolute bottom-0 left-0 w-full flex items-end z-20">
          {/* FSSAI Box */}
          <div className="bg-[#bce6cc] text-[#003300] px-8 py-3.5 font-bold text-sm tracking-wide rounded-tr-md hidden lg:block">
            FSSAI License No • 12726999000019
          </div>
          
          {/* Dark Blue Bar */}
          <div className="flex-1 bg-[#0b1a30] h-16 md:h-20 rounded-t-[20px] md:rounded-tl-[40px] md:rounded-tr-none ml-0 lg:ml-8 flex items-center justify-between md:justify-around px-4 sm:px-6 lg:px-12 shadow-xl overflow-x-auto overflow-y-hidden gap-6 md:gap-0 no-scrollbar">
            <div className="flex items-center gap-2 sm:gap-3 text-white shrink-0">
              <Beaker size={22} className="text-gray-300 stroke-[1.5] md:w-[26px] md:h-[26px]" />
              <span className="text-xs sm:text-sm font-medium leading-tight text-gray-200">Dairy<br/>Proteins</span>
            </div>
            <div className="w-px h-8 md:h-10 bg-gray-600/50 shrink-0"></div>
            <div className="flex items-center gap-2 sm:gap-3 text-white shrink-0">
              <Package size={22} className="text-gray-300 stroke-[1.5] md:w-[26px] md:h-[26px]" />
              <span className="text-xs sm:text-sm font-medium leading-tight text-gray-200">Food<br/>Ingredients</span>
            </div>
            <div className="w-px h-8 md:h-10 bg-gray-600/50 shrink-0"></div>
            <div className="flex items-center gap-2 sm:gap-3 text-white shrink-0">
              <Info size={22} className="text-gray-300 stroke-[1.5] md:w-[26px] md:h-[26px]" />
              <span className="text-xs sm:text-sm font-medium leading-tight text-gray-200">Nutritional<br/>Solutions</span>
            </div>
            <div className="w-px h-8 md:h-10 bg-gray-600/50 shrink-0"></div>
            <div className="flex items-center gap-2 sm:gap-3 text-white shrink-0 pr-4 md:pr-0">
              <Globe size={22} className="text-gray-300 stroke-[1.5] md:w-[26px] md:h-[26px]" />
              <span className="text-xs sm:text-sm font-medium leading-tight text-gray-200">Bulk Supply<br/>Experts</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRODUCT CATALOG LIST --- */}
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 px-4 sm:px-6 md:px-12 lg:px-16 pt-8 sm:pt-12">
        {products.map((item, i) => {
          const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
          const productPath = item.path || `/food-ingredients/${slug}`;
          
          return (
          <div key={i} className="bg-white rounded-3xl border border-stone-100 shadow-xs flex flex-col md:flex-row items-stretch overflow-hidden hover:shadow-md transition-all duration-300">
            
            {/* IMAGE PANEL */}
            <div className="w-full md:w-72 lg:w-64 xl:w-80 bg-stone-50/60 shrink-0 flex flex-col items-center justify-between p-6 sm:p-8 border-b md:border-b-0 md:border-r border-stone-100">
              <div className="text-center w-full">
                <span className="text-[10px] font-extrabold tracking-widest text-amber-800 bg-amber-100/60 px-2.5 py-1 rounded-md uppercase">
                  {item.category}
                </span>
              </div>

              <div className="relative w-full max-w-[220px] h-60 my-6 group">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  sizes="(max-w-768px) 100vw, 320px"
                  className="object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

              <div className="flex flex-wrap gap-1.5 justify-center w-full">
                {item.certs.map(c => (
                  <span key={c} className="text-[10px] font-bold px-2.5 py-1 bg-white border border-stone-200/60 rounded-md text-stone-600 uppercase tracking-wide shadow-2xs">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* CONTENT MODULE */}
            <div className="flex-1 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="mb-4">
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Make: {item.make}</p>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">{item.title}</h2>
                  <p className="text-sm font-medium text-amber-700 mt-1">{item.subtitle}</p>
                </div>

                <div className="mb-8 border-l-2 border-amber-700 pl-5">
                  <p className="text-stone-600 text-sm md:text-sm lg:text-base leading-relaxed line-clamp-3">{item.desc}</p>
                </div>
              </div>

              {/* ACTION BUTTON */}
              <div className="mt-6 pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center gap-4">
                <Link href="/contact" className="w-full sm:w-auto">
                  <button className="w-full cursor-pointer px-8 py-3 bg-stone-900 text-white text-sm font-bold rounded-xl hover:bg-amber-800 transition-all shadow-sm">
                    Request Bulk Pricing
                  </button>
                </Link>
                <Link href={productPath} className="w-full sm:w-auto">
                  <button className="w-full cursor-pointer px-8 py-3 bg-white text-stone-900 border-2 border-stone-200 text-sm font-bold rounded-xl hover:border-stone-900 transition-all shadow-sm">
                    Read More
                  </button>
                </Link>
              </div>
            </div>

          </div>
          );
        })}
      </div>

    </main>
  );
}