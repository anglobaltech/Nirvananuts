"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, useRef } from 'react'
import { ArrowRight, Leaf, ShieldCheck, Heart, Dumbbell, Star, Truck, Award, Lock, ChevronLeft, ChevronRight, CheckCircle2, Zap, Phone, Package, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import ProductCard from "@/dynamicProductCard/ProductCard"
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { toast } from "react-toastify";


/* const slides = [
  {
    heading: "Plain Classic Makhana",
    title: "Healthy Roasted Fox Nuts",
    description: "Premium quality roasted fox nuts for daily healthy snacking.",
    image: "/plain-classic-makhana-home.webp",
    alt: "Plain Classic Makhana healthy roasted fox nuts snack India Nirvana Nuts"
  },
  {
    heading: "Modern Savory Makhana",
    title: "Bold Taste, Healthy Choice",
    description: "Light, crunchy and perfectly roasted for daily healthy snacking.",
    image: "/modern-savory-makhana-home.webp",
    alt: "Modern Savory Makhana roasted fox nuts healthy snack option India"
  },
  {
    heading: "Fusion Makhana",
    title: "Bold Flavors, Perfect Crunch",
    description: "Modern flavors designed for a premium experience.",
    image: "/fusion-makhana-home.webp",
    alt: "Fusion Makhana healthy roasted fox nuts fiery snack India Nirvana Nuts"
  },
  {
    heading: "Sweet Makhana",
    title: "Luxury Snacking Redefined",
    description: "A subtle sweetness crafted for guilt-free indulgence.",
    image: "/sweet-makhana-home.webp",
    alt: "Sweet Makhana healthy premium fox nuts dessert variant"
  }
];

const dryfruits = [
  {
    name: "Plain Classic Makhana",
    image: "/salted makhana.avif",
    alt: "Plain Classic Makhana healthy roasted fox nuts snack India",
    link: "/plain-makhana",
    color: "text-amber-700",
    badge: "Bestseller",
  },
  {
    name: "Modern Savory Makhana",
    image: "/modern savory flavors makhana.avif",
    alt: "Modern Savory Makhana flavored fox nuts healthy snack India",
    link: "/modern-makhana",
    color: "text-amber-800",
    badge: "Popular",
  },
  {
    name: "Sweet Makhana",
    image: "/sweet flavors makhana.avif",
    alt: "Sweet Makhana healthy fox nuts dessert snack India",
    link: "/sweet-makhana",
    color: "text-amber-600",
    badge: "New",
  },
  {
    name: "Fusion Makhana",
    image: "/Fusion.avif",
    alt: "Fusion Makhana masala fox nuts healthy snack India",
    link: "/fusion-makhana",
    color: "text-red-700",
    badge: "Hot",
  },
]; */

const faqs = [
  {
    question: "What is Nirvana Nuts Bulk Whey Protein?",
    answer: "Nirvana Nuts Bulk Whey Protein is a premium quality instantized Whey Protein Concentrate 80% (WPC 80) imported from certified manufacturers in Poland (ENTC) and the USA (Valley Queen). It contains ≥ 80% protein on dry matter, optimal amino acids, and delivers 99.9% cold-water solubility.",
  },
  {
    question: "Do you offer Bulk Whey Protein in 20kg bags?",
    answer: "Yes, we specialize in high-grade Bulk Whey Protein packaged in commercial multi-wall 20kg bags, ideal for gym chains, sports nutrition brands, private labelers, and institutional buyers across India.",
  },
  {
    question: "What food ingredients do you supply?",
    answer: "Beyond WPC 80 Whey Protein, we supply Micellar Casein 85, Pea Protein (80%), Isolated Soy Protein, Creatine Monohydrate, L-Carnitine Base, L-Glutamine, Lactose (200 Mesh), and Vital Wheat Gluten.",
  },
  {
    question: "Where do you ship across India?",
    answer: "We offer pan-India shipping and direct warehouse freight dispatch to all major industrial hubs, gyms, supplement facilities, and corporate locations.",
  },
  {
    question: "Are your ingredients lab-tested and food-grade certified?",
    answer: "Yes. Every shipment comes with manufacturer Certificates of Analysis (COA), meeting stringent international food safety, microbiological, and nutritional compliance standards.",
  },
  {
    question: "How long does bulk freight delivery take?",
    answer: "Standard orders typically dispatch within 24–48 hours, with delivery across India in 3–7 business days depending on order volume and destination location.",
  },
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer: "Our standard bulk packaging is in 20kg commercial bags, with flexible wholesale tiers for trial batches up to multi-metric ton shipments.",
  },
];

const initialReviews = [
  { id: 1, name: "Shivam Sharma", location: "Delhi, India", rating: 5, text: "Top-tier bulk whey protein supplier. The ENTC WPC 80 dissolved instantly with zero clumping and pristine quality." },
  { id: 2, name: "Soniya Verma", location: "Meerut, India", rating: 5, text: "We formulate supplements for local gym chains. Nirvana Nuts supplies reliable 20kg bags with complete COA documentation." },
  { id: 3, name: "Sandeep Singh", location: "Ghaziabad, India", rating: 5, text: "Excellent customer service and prompt freight delivery. The Valley Queen WPC 80 is very high quality and consistent." },
  { id: 4, name: "Priya Mehta", location: "Noida, India", rating: 5, text: "Nirvana Nuts is our go-to partner for sports nutrition ingredients. Great pricing and genuine imported batches every time." },
  { id: 5, name: "Arjun Malhotra", location: "Bengaluru, India", rating: 5, text: "The instant mixability and clean taste of their whey protein concentrate exceeded our manufacturing expectations." },
  { id: 6, name: "Neha Kapoor", location: "Pune, India", rating: 5, text: "Reliable B2B protein supply with quick dispatched 20kg bags. Highly recommended for commercial blenders." },
  { id: 7, name: "Rohit Agarwal", location: "Jaipur, India", rating: 5, text: "High purity, lab-tested quality, and responsive team. Nirvana Nuts is one of the most reliable wholesale protein partners in India." },
  { id: 8, name: "Meera Joshi", location: "Chennai, India", rating: 5, text: "Consistent batch quality and authentic certificates. Delivery arrived right on schedule." },
  { id: 9, name: "Karan Singh", location: "Hyderabad, India", rating: 5, text: "Outstanding protein content and cold water dispersibility. Nirvana Nuts is dependable for bulk orders." },
  { id: 10, name: "Ananya Desai", location: "Ahmedabad, India", rating: 5, text: "Ordered 20kg commercial WPC 80 bags. Exceptional packaging and purity. Will definitely be placing recurring orders!" },
];

const trustBadges = [
  { icon: Truck, title: "Free Shipping", subtitle: "On orders above ₹499" },
  { icon: Leaf, title: "100% Natural", subtitle: "No artificial additives" },
  { icon: Award, title: "Premium Quality", subtitle: "Lab tested & certified" },
  { icon: Lock, title: "Secure Checkout", subtitle: "Safe & encrypted" },
];

const proteinImages = [
  "/entc-protein.jpeg",
  "/valley-queen-protein.jpeg",
  "/sunpro-whey-protein-concentrate-wpc-80 (1).webp"
];

const proteinHeroData = [
  {
    id: "entc",
    name: "Whey Protein Concentrate 80 Instant",
    origin: "Poland (ENTC Dairy Solutions)",
    protein: "≥ 80.18%",
    solubility: "99.90%",
    packaging: "20 Kg Bag",
    image: "/entc-protein.jpeg",
    badge: "Top Choice for Blenders",
    tagline: "Ultra-filtered instantized whey protein for superior dissolution & clean profile.",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc"
  },
  {
    id: "valley-queen",
    name: "Valley Queen WPC 80 Instant",
    origin: "USA (Valley Queen)",
    protein: "≥ 80.00%",
    solubility: "Instantized",
    packaging: "20 Kg Bag",
    image: "/valley-queen-protein.jpeg",
    badge: "USA Import",
    tagline: "Consistent American batch quality meeting global microbiological standards.",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen"
  },
  {
    id: "sunpro",
    name: "Sunpro Instant WPC 80 Concentrate",
    origin: "Global Certified Supply",
    protein: "High Bioavailability",
    solubility: "Rapid Dispersion",
    packaging: "20 Kg Pack",
    image: "/sunpro-whey-protein-concentrate-wpc-80 (1).webp",
    badge: "Fast Absorption",
    tagline: "Formulated for sports nutrition, high BCAAs, and quick digestive absorption.",
    path: "/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80"
  }
];


const Hero = () => {
  const [proteinSliderIndex, setProteinSliderIndex] = useState(0);
  const [activeProteinTab, setActiveProteinTab] = useState(0);
  const [slider, setSlider] = useState(0);
  const sliderDirection = useRef(1);
  const [activeIndices, setActiveIndices] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [current, setCurrent] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);


  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setProteinSliderIndex((prev) => (prev + 1) % proteinImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveProteinTab((prev) => (prev + 1) % proteinHeroData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map((doc) => ({
          ...doc.data(),
          docId: doc.id,
        }));
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  /* useEffect(() => {
    const timer = setInterval(() => {
      setSlider((prev) => {
        if (prev === slides.length - 1) {
          sliderDirection.current = -1;
        } else if (prev === 0) {
          sliderDirection.current = 1;
        }
        return prev + sliderDirection.current;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []); */

  const toggleFAQ = (index) => {
    setActiveIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  useEffect(() => {
    setReviews(initialReviews);

    const updateCards = () => {
      if (window.innerWidth >= 1024) setCardsPerView(3);
      else if (window.innerWidth >= 768) setCardsPerView(2);
      else setCardsPerView(1);
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  const maxIndex = reviews.length - cardsPerView;
  const totalDots = Math.ceil(reviews.length / cardsPerView);

  useEffect(() => {
    if (reviews.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews, cardsPerView, maxIndex]);

  return (
    <div className='min-h-screen w-full bg-[#FFFCF7] text-neutral-800 antialiased mt-16 xs:mt-20 overflow-hidden'>
      <h1 className="sr-only">Nirvana Nuts - Bulk Whey Protein & Performance Food Ingredients Supplier India</h1>

      {/* ═══════════════════════════════════════════════
          ORIGINAL FIRST SECTION (COMMENTED OUT)
          ═══════════════════════════════════════════════ */}
      {/*
      <section className="relative w-full lg:h-[calc(100vh-5rem)] xl:h-[calc(120vh-5rem)] overflow-hidden bg-[#FFFCF7]">
        {slides.map((slide, index) => (
          <div
            key={`slide-${index}`}
            className={`${index === 0 ? "relative" : "absolute inset-0"} lg:absolute lg:inset-0 transition-all duration-1000 ease-in-out flex flex-col lg:block ${index === slider ? "opacity-100 z-20 visible translate-x-0" : "opacity-0 z-0 invisible pointer-events-none lg:translate-x-8 delay-300"}`}
          >
            <div className="relative w-full aspect-[4/3] xs:aspect-[16/10] sm:aspect-video lg:absolute lg:h-auto lg:inset-0">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                className="object-contain object-center lg:object-top"
              />
              <div className="hidden lg:block absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />
            </div>

            <div className="relative flex-1 w-full lg:absolute z-20 lg:inset-0 lg:w-[55%] xl:w-[45%] flex flex-col justify-start pt-4 pb-20 xs:pt-6 lg:pt-0 lg:pb-0 lg:justify-center px-4 xs:px-5 sm:px-6 md:px-8 lg:px-8 xl:px-12 2xl:px-4">
              <div data-aos="fade-right" className="w-full max-w-sm mx-auto sm:max-w-lg lg:max-w-none lg:mx-0">
                <span className="inline-flex items-center gap-1.5 text-amber-800 lg:text-amber-900 tracking-wider uppercase text-[9px] xs:text-[10px] sm:text-xs px-3 py-1 sm:py-1.5 mb-3 sm:mb-4 rounded-full bg-amber-100/90 lg:bg-amber-100 font-bold backdrop-blur-xs w-fit border border-amber-200/60 lg:border-amber-300 shadow-sm">
                  <Leaf size={12} className="text-amber-600 lg:text-amber-700" />
                  Premium Since 2020
                </span>

                <div className="hidden lg:block space-y-2 mb-5">
                  <h2 className="text-[3.5vw] xl:text-[2.5vw] 2xl:text-4xl tracking-tight leading-tight font-extrabold text-white drop-shadow-md whitespace-nowrap">
                    {slide.heading}
                  </h2>
                  <p className="text-base xl:text-xl 2xl:text-2xl font-bold tracking-wide text-amber-200 drop-shadow-md">
                    {slide.title}
                  </p>
                </div>

                <div className="lg:hidden block w-full mb-3 md:mb-3">
                  <h2 className="text-[5.5vw] xs:text-[5vw] sm:text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 leading-tight whitespace-nowrap">
                    {slide.heading}
                    <span className="text-xs xs:text-sm sm:text-base tracking-wide font-bold text-amber-800 block mt-1 whitespace-normal">
                      {slide.title}
                    </span>
                  </h2>
                </div>

                <p className="text-xs xs:text-sm sm:text-base xl:text-lg text-neutral-900 lg:text-neutral-100 font-semibold mb-4 sm:mb-6 2xl:mb-8 lg:max-w-xl leading-relaxed lg:drop-shadow-sm">
                  {slide.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                  <span className="inline-flex items-center gap-1 text-[9px] xs:text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/70 backdrop-blur-sm border border-amber-200/60 text-amber-800 px-2.5 py-1 rounded-full">
                    🌿 100% Natural
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9px] xs:text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/70 backdrop-blur-sm border border-amber-200/60 text-amber-800 px-2.5 py-1 rounded-full">
                    💪 High Protein
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9px] xs:text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/70 backdrop-blur-sm border border-amber-200/60 text-amber-800 px-2.5 py-1 rounded-full">
                    ✨ Guilt-Free Snacking
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9px] xs:text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/70 backdrop-blur-sm border border-amber-200/60 text-amber-800 px-2.5 py-1 rounded-full">
                    🔥 Roasted, Not Fried
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-4 sm:mb-5">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-[10px] xs:text-xs font-bold text-neutral-800">4.9 / 5.0</span>
                  <span className="text-[10px] xs:text-xs text-neutral-700 font-semibold">• 70,000+ Happy Customers</span>
                </div>

                <div className="flex flex-col xs:flex-row flex-wrap items-center gap-2.5 xs:gap-3 mb-2 lg:mb-4">
                  <Link href="/food-ingredients" className="w-full xs:w-auto flex-1 justify-center group bg-amber-800 hover:bg-amber-900 text-xs xs:text-sm font-bold tracking-wider uppercase text-white px-5 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl inline-flex items-center gap-2">
                    Shop Now
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link href="/contact" className="w-full xs:w-auto flex-1 text-center bg-white border-2 border-neutral-300 text-xs xs:text-sm font-bold tracking-wider uppercase text-neutral-800 px-5 py-2.5 rounded-xl transition-all duration-300 hover:bg-neutral-900 hover:text-white hover:border-neutral-900">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className='absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 z-30'>
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlider(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 transition-all duration-500 rounded-full ${idx === slider ? "bg-amber-700 w-10 shadow-md" : "bg-neutral-300 w-2.5 hover:bg-neutral-400"}`}
            />
          ))}
        </div>
      </section>
      */}

      {/* ═══════════════════════════════════════════════
          NEW PROTEIN HERO SECTION
          ═══════════════════════════════════════════════ */}
      <section className="relative w-full bg-gradient-to-br from-[#061711] via-[#0b2119] to-[#04100c] text-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 xl:pt-20 xl:pb-24 px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
        {/* Ambient lighting glows */}
        <div className="absolute -top-24 right-10 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            
            {/* Left Column: Heading, Value Props, CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center" data-aos="fade-right">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide w-fit mb-5 backdrop-blur-sm">
                <Dumbbell size={15} className="text-emerald-400" />
                <span>Commercial Bulk Supply & Food Ingredients</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Title */}
              <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl xl:text-5xl font-black tracking-tight leading-[1.12] text-white mb-4">
                India&apos;s Trusted Source for <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                  Bulk Whey Protein 20kg
                </span>
              </h1>

              {/* Description */}
              <p className="text-stone-300 text-sm xs:text-base sm:text-lg leading-relaxed max-w-2xl mb-6">
                Direct wholesale importer of certified <strong className="text-white">Whey Protein Concentrate 80% (WPC 80)</strong> in sealed 20kg commercial packaging, Micellar Casein, and raw functional ingredients for gym chains, sports nutrition brands, and health food manufacturers across India.
              </p>

              {/* Key Highlights Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-7 max-w-xl">
                <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Zap size={15} className="text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-bold text-white leading-tight">≥ 80% Pure Protein</p>
                    <p className="text-[10px] sm:text-xs text-stone-400">High Biological Value</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Sparkles size={15} className="text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-bold text-white leading-tight">99.9% Instant Solubility</p>
                    <p className="text-[10px] sm:text-xs text-stone-400">Cold-water soluble</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Package size={15} className="text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-bold text-white leading-tight">20 Kg Commercial Bags</p>
                    <p className="text-[10px] sm:text-xs text-stone-400">Factory sealed bags</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <ShieldCheck size={15} className="text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-bold text-white leading-tight">Poland & USA Origins</p>
                    <p className="text-[10px] sm:text-xs text-stone-400">Lab certified & compliant</p>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                <a
                  href="https://wa.me/917782069184"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-neutral-950 font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 text-xs sm:text-sm uppercase tracking-wider"
                >
                  <Phone size={16} />
                  Request 20kg Bulk Quote
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>

                <Link
                  href="/food-ingredients"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/40 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-300 text-xs sm:text-sm uppercase tracking-wider backdrop-blur-sm"
                >
                  Explore All Ingredients
                </Link>
              </div>

              {/* Fast logistics note */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-400">
                <span className="text-emerald-400 font-bold">✔</span>
                <span>Direct Warehouse Dispatch Across All India • Ready Stock Available</span>
              </div>
            </div>

            {/* Right Column: Interactive Protein Card Showcase */}
            <div className="lg:col-span-5" data-aos="fade-left" data-aos-delay="200">
              <div className="relative bg-gradient-to-b from-stone-900/90 to-stone-950/90 border border-emerald-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl backdrop-blur-md">
                
                {/* Selector Tabs */}
                <div className="flex gap-1.5 p-1 bg-stone-950/80 rounded-2xl border border-white/10 mb-5">
                  {proteinHeroData.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveProteinTab(idx)}
                      className={`flex-1 py-2 px-1 text-[11px] sm:text-xs font-bold rounded-xl transition-all duration-300 text-center cursor-pointer ${
                        activeProteinTab === idx
                          ? "bg-emerald-500 text-neutral-950 shadow-md font-extrabold"
                          : "text-stone-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {idx === 0 ? "ENTC (Poland)" : idx === 1 ? "Valley Queen" : "Sunpro Instant"}
                    </button>
                  ))}
                </div>

                {/* Active Product Details */}
                {(() => {
                  const currentProduct = proteinHeroData[activeProteinTab];
                  return (
                    <div>
                      {/* Badge & Origin */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30">
                          {currentProduct.badge}
                        </span>
                        <span className="text-[11px] sm:text-xs text-stone-400 font-medium">
                          {currentProduct.origin}
                        </span>
                      </div>

                      {/* Product Image */}
                      <div className="relative w-full h-52 sm:h-64 my-3 flex items-center justify-center">
                        <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl blur-xl" />
                        <Image
                          src={currentProduct.image}
                          alt={currentProduct.name}
                          fill
                          sizes="(max-width: 1024px) 80vw, 35vw"
                          className="object-contain object-center drop-shadow-2xl transition-all duration-500"
                        />
                      </div>

                      {/* Product Name */}
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                        {currentProduct.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-4">
                        {currentProduct.tagline}
                      </p>

                      {/* Specs Mini Table */}
                      <div className="grid grid-cols-3 gap-2 bg-white/5 rounded-xl p-2.5 border border-white/10 text-center mb-4">
                        <div>
                          <p className="text-[10px] text-stone-400 font-medium uppercase tracking-wider">Protein</p>
                          <p className="text-xs sm:text-sm font-bold text-emerald-400">{currentProduct.protein}</p>
                        </div>
                        <div className="border-x border-white/10">
                          <p className="text-[10px] text-stone-400 font-medium uppercase tracking-wider">Solubility</p>
                          <p className="text-xs sm:text-sm font-bold text-white">{currentProduct.solubility}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-stone-400 font-medium uppercase tracking-wider">Pack</p>
                          <p className="text-xs sm:text-sm font-bold text-amber-300">{currentProduct.packaging}</p>
                        </div>
                      </div>

                      {/* Specification Link */}
                      <Link
                        href={currentProduct.path}
                        className="group w-full py-2.5 px-4 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 hover:border-emerald-500/50 rounded-xl text-emerald-300 font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all duration-300"
                      >
                        <span>View Technical Specs & Analysis</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  );
                })()}

              </div>
            </div>

          </div>

          {/* Bottom KPI strip */}
          <div className="mt-12 pt-8 border-t border-emerald-950/80 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div>
              <p className="text-xl sm:text-2xl lg:text-3xl font-black text-emerald-400">≥ 80.18%</p>
              <p className="text-xs sm:text-sm text-stone-400 mt-0.5">Dry Matter Protein</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl lg:text-3xl font-black text-amber-300">20 Kg</p>
              <p className="text-xs sm:text-sm text-stone-400 mt-0.5">Commercial Bag Size</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl lg:text-3xl font-black text-emerald-400">99.90%</p>
              <p className="text-xs sm:text-sm text-stone-400 mt-0.5">Instant Solubility</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl lg:text-3xl font-black text-white">100%</p>
              <p className="text-xs sm:text-sm text-stone-400 mt-0.5">Imported & Lab Certified</p>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TRUST BADGES BAR
          ═══════════════════════════════════════════════ */}
      <section className="bg-white border-y border-neutral-100 py-4 xs:py-5 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 xs:px-5 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-6" data-aos="fade-up">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-2.5 xs:gap-3 justify-center lg:justify-start">
                <div className="w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 rounded-xl bg-amber-50 border border-amber-100/60 flex items-center justify-center shrink-0">
                  <badge.icon size={18} className="text-amber-700" />
                </div>
                <div>
                  <p className="text-[11px] xs:text-xs sm:text-sm font-bold text-neutral-900 leading-tight">{badge.title}</p>
                  <p className="text-[9px] xs:text-[10px] sm:text-xs text-neutral-400 font-medium">{badge.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 2: SHOP BY CATEGORY (COMMENTED OUT)
          ═══════════════════════════════════════════════ */}
      {/* <section data-aos="fade-up" className="bg-[#FFFCF7] py-10 xs:py-12 sm:py-14 lg:py-16 xl:py-20 2xl:py-24">
        <div className="max-w-7xl mx-auto px-4 xs:px-5 sm:px-6">
          <div className="text-center mb-8 xs:mb-10 sm:mb-12">
            <span className="inline-block text-amber-700 font-bold uppercase tracking-[0.2em] text-[10px] xs:text-[11px] sm:text-xs mb-2 xs:mb-3">Our Collection</span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-neutral-900 mb-3">
              Shop by Makhana Variety
            </h2>
            <p className="text-neutral-500 max-w-2xl mx-auto text-xs xs:text-sm sm:text-base leading-relaxed">
              Explore a wide range of flavored makhana including salted, spicy, and sweet fox nuts. Healthy, crunchy, and perfect for guilt-free snacking.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 xs:gap-5 sm:gap-6 lg:gap-8 text-center">
            {dryfruits.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                data-aos="fade-up"
                data-aos-delay={index * 120}
                className="group relative card-hover-lift flex flex-col items-center bg-white p-3 xs:p-4 sm:p-5 lg:p-5 rounded-2xl border border-neutral-100 hover:border-amber-200/60 shadow-sm hover:shadow-lg"
              >
                <span className="absolute top-3 right-3 text-[8px] xs:text-[9px] font-black uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200/50 z-10">
                  {item.badge}
                </span>

                <div className="relative w-full h-32 xs:h-36 sm:h-44 lg:h-48 xl:h-52 mb-3 transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 425px) 45vw, (max-width: 1024px) 22vw, 25vw"
                    className="object-cover sm:object-contain object-center rounded-xl"
                  />
                </div>
                <h3 className={`text-xs xs:text-sm sm:text-base font-bold tracking-wide ${item.color} transition-all text-center`}>
                  {item.name}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] xs:text-[11px] sm:text-xs text-neutral-400 font-medium group-hover:text-amber-700 transition-colors">
                  Explore <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section> */}

      {/* ═══════════════════════════════════════════════
          SECTION 3: FEATURED PRODUCTS (COMMENTED OUT)
          ═══════════════════════════════════════════════ */}
      {/* <section data-aos="fade-up" className="py-10 xs:py-12 sm:py-14 lg:py-16 xl:py-20 2xl:py-24 px-4 xs:px-5 sm:px-6 bg-gradient-to-b from-[#FFFCF7] via-white to-[#FFFCF7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 xs:mb-10 sm:mb-12">
            <span className="inline-block text-amber-700 font-bold uppercase tracking-[0.2em] text-[10px] xs:text-[11px] sm:text-xs mb-2 xs:mb-3">Handpicked For You</span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-neutral-900 mb-3">
              Premium Makhana at Best Price
            </h2>
            <p className="text-neutral-500 max-w-2xl mx-auto text-xs xs:text-sm sm:text-base leading-relaxed">
              Nirvana Nuts offers high-quality fox nuts snacks rich in protein and fiber. Crafted for premium lifestyles.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 xs:gap-6 lg:gap-6 xl:gap-10">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl h-[550px] animate-pulse border border-neutral-100">
                  <div className="h-56 bg-neutral-100 rounded-t-2xl"></div>
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-neutral-100 rounded-lg w-3/4"></div>
                    <div className="h-3 bg-neutral-50 rounded-lg w-full"></div>
                    <div className="h-3 bg-neutral-50 rounded-lg w-2/3"></div>
                    <div className="h-10 bg-neutral-100 rounded-xl w-full mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 xs:gap-6 lg:gap-6 xl:gap-10">
              {Array.isArray(products) && products.filter(Boolean).map((product, index) => (
                <div
                  key={product.docId}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="transition-all duration-400 hover:-translate-y-2"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10 xs:mt-12 sm:mt-14" data-aos="fade-up">
            <Link href="/food-ingredients" className="group inline-flex items-center gap-2 bg-neutral-900 hover:bg-amber-800 text-white text-xs xs:text-sm font-bold tracking-wider uppercase px-7 py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl">
              View All Products
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section> */}

      {/* ═══════════════════════════════════════════════
          SECTION 4: WHEY PROTEIN PROMO
          ═══════════════════════════════════════════════ */}
      <section data-aos="fade-up" className="relative bg-gradient-to-br from-[#0B1F17] via-[#11261f] to-[#0D2318] text-stone-100 py-10 xs:py-12 sm:py-14 lg:py-16 xl:py-20 2xl:py-24 px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-20 overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 xs:gap-10 lg:gap-14 xl:gap-20 items-center relative z-10">
          <div data-aos="fade-right">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-[0.2em] text-[9px] xs:text-[10px] sm:text-xs mb-3 xs:mb-4 border border-emerald-500/30 px-3 py-1 rounded-full bg-emerald-500/10">
              <Dumbbell size={12} />
              Commercial Tier
            </span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight mb-4 xs:mb-5">
              Bulk Whey Protein <span className="text-emerald-400">20kg</span>
            </h2>
            <p className="text-sm xs:text-base sm:text-lg text-stone-300 mb-5 xs:mb-7 leading-relaxed max-w-xl">
              Buy bulk whey protein in India with high protein content. Ideal for gyms, supplement brands, and fitness businesses looking for reliable whey protein suppliers.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-3.5 sm:gap-4 text-stone-300 mb-6 xs:mb-8 sm:mb-10 text-xs xs:text-sm sm:text-base">
              <li className="flex items-center gap-2 xs:gap-2.5 bg-emerald-500/10 px-3 py-2 rounded-lg border border-emerald-500/20">
                <span className="text-emerald-400 font-bold text-lg">✔</span> High Protein Content
              </li>
              <li className="flex items-center gap-2 xs:gap-2.5 bg-emerald-500/10 px-3 py-2 rounded-lg border border-emerald-500/20">
                <span className="text-emerald-400 font-bold text-lg">✔</span> Fast Absorption Formula
              </li>
              <li className="flex items-center gap-2 xs:gap-2.5 bg-emerald-500/10 px-3 py-2 rounded-lg border border-emerald-500/20">
                <span className="text-emerald-400 font-bold text-lg">✔</span> Ideal for Bulk & Private Label
              </li>
              <li className="flex items-center gap-2 xs:gap-2.5 bg-emerald-500/10 px-3 py-2 rounded-lg border border-emerald-500/20">
                <span className="text-emerald-400 font-bold text-lg">✔</span> 20kg Commercial Packaging
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 xs:gap-4">
              <Link href="/contact" className="group bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold px-5 py-3 xs:px-6 xs:py-3.5 sm:px-7 sm:py-4 rounded-xl transition-all duration-300 text-xs xs:text-sm tracking-wider uppercase inline-flex items-center gap-2 shadow-lg shadow-emerald-500/20">
                Request Bulk Quote
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/food-ingredients" className="border-2 border-stone-500 hover:border-stone-100 text-stone-200 hover:text-white font-bold px-5 py-3 xs:px-6 xs:py-3.5 sm:px-7 sm:py-4 rounded-xl transition-all duration-300 text-xs xs:text-sm tracking-wider uppercase">
                View All Products
              </Link>
            </div>
          </div>
          <div className="relative h-[220px] xs:h-[260px] sm:h-[300px] lg:h-[380px] xl:h-[440px] w-full flex justify-center animate-float-delay" data-aos="fade-left" data-aos-delay="200">
            <Image
              src={proteinImages[proteinSliderIndex]}
              alt="Bulk whey protein 20kg India high protein powder muscle growth gym supplement Nirvana Nuts"
              fill
              sizes="(max-width: 425px) 90vw, (max-width: 768px) 45vw, 50vw"
              className="object-contain object-center drop-shadow-2xl transition-all duration-500 ease-in-out"
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 5: ABOUT / STORY
          ═══════════════════════════════════════════════ */}
      <section data-aos="fade-up" className="bg-white py-10 xs:py-12 sm:py-14 lg:py-16 xl:py-20 2xl:py-24 px-4 xs:px-5 sm:px-6 lg:px-10 xl:px-12 2xl:px-20 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 xs:gap-10 lg:gap-14 xl:gap-20 items-center">
          <div className="relative h-[240px] xs:h-[280px] sm:h-[320px] lg:h-[440px] xl:h-[500px] 2xl:h-[540px] w-full" data-aos="fade-right">
            <div className="rounded-3xl overflow-hidden shadow-lg h-full w-full relative border border-neutral-100">
              <Image
                src="/product-welcome.avif"
                alt="Nirvana Nuts quality nutrition products"
                fill
                sizes="(max-width: 1024px) 95vw, 50vw"
                className="object-fill object-center"
              />
            </div>
            <div className="absolute -right-2 xs:-right-3 top-8 xs:top-10 sm:top-12 lg:top-14 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl px-3 py-2.5 xs:px-4 xs:py-3 sm:px-5 sm:py-4 text-center z-20 border border-amber-100/60" data-aos="zoom-in" data-aos-delay="400">
              <p className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-black text-amber-800">6+</p>
              <p className="text-[7px] xs:text-[8px] sm:text-[9px] tracking-widest text-neutral-500 mt-0.5 font-bold uppercase">
                Years of Purity
              </p>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="200">
            <span className="inline-block text-amber-700 font-bold uppercase tracking-[0.2em] text-[10px] xs:text-[11px] sm:text-xs mb-2 xs:mb-3">Our Story</span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
              Bridging <span className="italic font-normal text-gradient-amber">Traditional Nutrition</span> & Modern Performance
            </h2>
            <div className="w-16 xs:w-20 h-1 bg-gradient-to-r from-amber-400 to-amber-600 my-4 xs:my-5 sm:my-6 rounded-full"></div>
            <p className="text-neutral-600 leading-relaxed text-xs xs:text-sm sm:text-base mb-5 sm:mb-7">
              Nirvana Nuts was built on a simple belief — performance nutrition and functional food ingredients should never compromise on quality. Sourcing directly from certified global processors, we supply pure, lab-tested whey protein and raw ingredients for modern fitness brands.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xs:gap-5 text-xs xs:text-sm sm:text-base mb-6">
              <div className="bg-amber-50/60 rounded-xl p-3 xs:p-4 border border-amber-100/50" data-aos="fade-up" data-aos-delay="100">
                <h3 className="font-bold text-neutral-900 mb-1">Direct Global Imports</h3>
                <p className="text-neutral-500 text-[10px] xs:text-[11px] sm:text-xs leading-relaxed">Direct imports from certified dairy manufacturers in Poland and USA to ensure absolute purity and consistency.</p>
              </div>
              <div className="bg-amber-50/60 rounded-xl p-3 xs:p-4 border border-amber-100/50" data-aos="fade-up" data-aos-delay="200">
                <h3 className="font-bold text-neutral-900 mb-1">20kg Bulk Protein Supply</h3>
                <p className="text-neutral-500 text-[10px] xs:text-[11px] sm:text-xs leading-relaxed">We provide lab-tested whey protein in 20kg bulk quantities, suitable for fitness brands and distributors.</p>
              </div>
              <div className="bg-amber-50/60 rounded-xl p-3 xs:p-4 border border-amber-100/50" data-aos="fade-up" data-aos-delay="300">
                <h3 className="font-bold text-neutral-900 mb-1">Purity Promise</h3>
                <p className="text-neutral-500 text-[10px] xs:text-[11px] sm:text-xs leading-relaxed">Zero artificial preservatives, fillers, or harmful additives — only clean, nutrition.</p>
              </div>
              <div className="bg-amber-50/60 rounded-xl p-3 xs:p-4 border border-amber-100/50" data-aos="fade-up" data-aos-delay="400">
                <h3 className="font-bold text-neutral-900 mb-1">Quality Assurance</h3>
                <p className="text-neutral-500 text-[10px] xs:text-[11px] sm:text-xs leading-relaxed">Every batch undergoes strict quality testing to ensure safety, consistency, and nutritional accuracy.</p>
              </div>
            </div>

            <Link href="/about" className="group inline-flex items-center gap-2 text-amber-800 font-bold hover:opacity-80 transition text-xs xs:text-sm sm:text-base">
              Discover Our Journey <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 6: WHY CHOOSE US
          ═══════════════════════════════════════════════ */}
      <section data-aos="fade-up" className="bg-neutral-950 text-neutral-100 py-10 xs:py-12 sm:py-14 lg:py-16 xl:py-20 2xl:py-24 px-4 xs:px-5 sm:px-6 lg:px-10 xl:px-12 2xl:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 xs:gap-10 lg:gap-14 xl:gap-20 items-center">
          <div data-aos="fade-right">
            <span className="inline-block text-amber-400 font-bold uppercase tracking-[0.2em] text-[9px] xs:text-[10px] sm:text-xs mb-2 xs:mb-3">Our Commitment</span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight mb-4 xs:mb-5">
              The Highest Quality <span className="italic font-normal text-amber-400">Clean Nutrition</span>
            </h2>
            <p className="text-neutral-400 text-xs xs:text-sm sm:text-base leading-relaxed mb-5 sm:mb-7">
              At Nirvana Nuts, we are committed to delivering high-quality bulk whey protein and certified functional food ingredients that support modern health and athletic performance.
            </p>
            <div className="flex gap-8 xs:gap-10 sm:gap-14 mt-4">
              <div>
                <p className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-black text-amber-400">6+</p>
                <p className="text-[8px] xs:text-[9px] tracking-widest text-neutral-500 mt-0.5 font-bold uppercase">Years of Trust</p>
              </div>
              <div>
                <p className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-black text-amber-400">100%</p>
                <p className="text-[8px] xs:text-[9px] tracking-widest text-neutral-500 mt-0.5 font-bold uppercase">Natural & Lab Tested</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-4 sm:gap-5" data-aos="fade-left" data-aos-delay="200">
            {[
              { icon: Award, title: "WPC 80 Instant", desc: "Premium instantized whey protein concentrate with 99.9% solubility and optimal biological value." },
              { icon: Dumbbell, title: "20kg Bulk Protein", desc: "High-quality whey protein available in 20kg bulk packaging, ideal for gyms, supplement brands, and fitness entities." },
              { icon: Heart, title: "Quality & Trust", desc: "Every batch undergoes strict quality checks to ensure purity, consistency, and nutritional accuracy." },
              { icon: ShieldCheck, title: "No Harmful Additives", desc: "No artificial preservatives, no unnecessary fillers — just clean, performance-driven nutrition." },
            ].map((card, i) => (
              <div key={i} className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 xs:p-5 sm:p-6 hover:border-amber-400/40 transition-all duration-300 group hover:bg-neutral-900">
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center mb-3 group-hover:bg-amber-400/20 transition-colors">
                  <card.icon className="text-amber-400" size={20} />
                </div>
                <h3 className="text-sm xs:text-base sm:text-lg font-bold mb-1.5">{card.title}</h3>
                <p className="text-neutral-400 text-[10px] xs:text-[11px] sm:text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 7: FAQ
          ═══════════════════════════════════════════════ */}
      <section data-aos="fade-up" className="bg-[#FAFBF9] py-10 xs:py-12 sm:py-16 lg:py-20 xl:py-24 px-4 xs:px-5 sm:px-6 md:px-12 lg:px-20 border-b border-neutral-200/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 xs:mb-10 sm:mb-12">
            <span className="inline-block text-amber-700 font-bold uppercase tracking-[0.2em] text-[10px] xs:text-[11px] sm:text-xs mb-2 xs:mb-3">Got Questions?</span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-neutral-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3 xs:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 60}
              >
                <div
                  className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${activeIndices.includes(index) ? 'border-amber-200 shadow-md shadow-amber-100/30' : 'border-neutral-200/60 hover:border-neutral-300'}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center text-left px-5 py-4 xs:px-6 xs:py-5 focus:outline-hidden cursor-pointer"
                    aria-expanded={activeIndices.includes(index)}
                  >
                    <span className="text-sm xs:text-base font-bold text-neutral-900 pr-4">{faq.question}</span>
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 text-sm font-medium ${activeIndices.includes(index) ? 'bg-amber-100 text-amber-800 rotate-45' : 'bg-neutral-100 text-neutral-500'}`}>+</span>
                  </button>
                  <div className={`transition-all duration-300 ease-in-out overflow-hidden ${activeIndices.includes(index) ? "max-h-[300px] border-t border-neutral-100" : "max-h-0"}`}>
                    <p className="text-neutral-600 text-xs xs:text-sm sm:text-base p-5 xs:p-6 leading-relaxed bg-amber-50/30">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 8: CTA BANNER
          ═══════════════════════════════════════════════ */}
      <section data-aos="fade-up" className="relative h-[50vh] sm:h-[55vh] lg:h-[60vh] text-center flex items-center justify-center overflow-hidden">
        <div className='absolute inset-0 z-0 w-full h-full'>
          <Image
            src="/image-slider-07.avif"
            alt="Nirvana Nuts bulk whey protein background"
            fill
            sizes="100vw"
            className='object-cover object-center'
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/60 to-neutral-950/80 z-10"></div>
        <div className="relative z-20 py-8 px-4 xs:px-5 sm:px-6 max-w-3xl mx-auto text-center" data-aos="zoom-in">
          <span className="inline-block text-amber-400 font-bold uppercase tracking-[0.2em] text-[10px] xs:text-[11px] sm:text-xs mb-3 xs:mb-4">Get In Touch</span>
          <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
            Ready to Power Your Nutrition Brand?
          </h2>
          <p className="text-neutral-200 text-xs xs:text-sm sm:text-base mt-3 max-w-lg mx-auto leading-relaxed">
            Have questions about our bulk 20kg whey protein or food ingredients? We'd love to hear from you!
          </p>
          <div className="flex flex-wrap justify-center gap-3 xs:gap-4 mt-7 xs:mt-8">
            <Link href="/food-ingredients" className="group bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs xs:text-sm font-bold tracking-wider uppercase px-6 py-3.5 rounded-xl shadow-lg transition-all inline-flex items-center gap-2 hover:scale-105">
              Shop Now <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 text-white text-xs xs:text-sm font-bold tracking-wider uppercase px-6 py-3.5 rounded-xl shadow-sm transition-all hover:scale-105">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 9: CUSTOMER REVIEWS
          ═══════════════════════════════════════════════ */}
      <section data-aos="fade-up" className="bg-gradient-to-b from-amber-50 to-[#FFFBF5] py-10 xs:py-12 sm:py-14 md:py-16 lg:py-20 xl:py-24 2xl:py-28 flex flex-col items-center border-t border-neutral-200/40 overflow-hidden">
        <div className="max-w-7xl w-full px-4 xs:px-5 sm:px-6 flex flex-col items-center">
          <span className="inline-block text-amber-700 font-bold uppercase tracking-[0.2em] text-[10px] xs:text-[11px] sm:text-xs mb-2 xs:mb-3">Testimonials</span>
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-center text-neutral-900 mb-2 leading-tight">
            Loved by 70K+ Customers
          </h2>
          <p className="text-center text-neutral-500 text-xs xs:text-sm sm:text-base mb-8 xs:mb-10 sm:mb-14 md:mb-16">See why thousands trust Nirvana Nuts for premium quality snacks.</p>

          {reviews.length > 0 && (
            <div className="w-full relative overflow-hidden perspective-distant min-h-[380px] xs:min-h-[360px] sm:min-h-[340px] md:min-h-[320px] flex items-center justify-center" data-aos="zoom-in-up" data-aos-delay="100">
              <div className="relative w-full max-w-4xl h-80 xs:h-76 sm:h-72 flex justify-center items-center">
                {reviews.map((rev, index) => {
                  let position = index - current;
                  if (position < -1 || position > 1) return null;

                  const offsetWidth = typeof window !== 'undefined'
                    ? (window.innerWidth < 320
                      ? 240
                      : window.innerWidth < 375
                        ? 280
                        : window.innerWidth < 425
                          ? 330
                          : window.innerWidth < 768
                            ? 380
                            : window.innerWidth < 1024
                              ? 420
                              : 440)
                    : 440;

                  return (
                    <article
                      key={rev.id}
                      className="absolute bg-white w-[240px] xs:w-[270px] sm:w-[320px] md:w-[380px] lg:w-[440px] xl:w-[480px] border border-neutral-200/60 shadow-lg rounded-2xl p-5 xs:p-6 sm:p-7 md:p-8 transition-all duration-700 ease-in-out flex flex-col justify-between"
                      style={{
                        transform: `
                          translateX(${position * offsetWidth}px)
                          scale(${position === 0 ? 1 : 0.82})
                          rotateY(${position * -12}deg)
                        `,
                        zIndex: position === 0 ? 20 : 10,
                        opacity: position === 0 ? 1 : 0.3,
                      }}
                    >
                      <div>
                        <header className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 xs:w-10 xs:h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm xs:text-base shadow-md">
                              {rev.name.charAt(0)}
                            </div>
                            <div>
                              <h3 className="text-xs xs:text-sm sm:text-base md:text-lg font-bold text-neutral-900 tracking-tight">{rev.name}</h3>
                              <p className="text-[9px] xs:text-[10px] sm:text-xs text-neutral-400 mt-0.5">{rev.location}</p>
                            </div>
                          </div>
                          <div className="text-amber-500 text-xs xs:text-sm sm:text-base tracking-xs flex" aria-label={`Rated ${rev.rating} out of 5 stars`}>
                            {"★".repeat(rev.rating)}
                            {"☆".repeat(5 - rev.rating)}
                          </div>
                        </header>
                        <p className="text-neutral-600 text-[10px] xs:text-[11px] sm:text-xs md:text-sm leading-relaxed mt-3 xs:mt-4 sm:mt-5 italic">"{rev.text}"</p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrent((prev) => (prev === 0 ? maxIndex : prev - 1))}
                aria-label="Previous review"
                className="absolute left-1 xs:left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white border border-neutral-200 hover:bg-amber-50 text-neutral-800 shadow-md w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full cursor-pointer z-30 transition-all hover:border-amber-300"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                onClick={() => setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1))}
                aria-label="Next review"
                className="absolute right-1 xs:right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white border border-neutral-200 hover:bg-amber-50 text-neutral-800 shadow-md w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full cursor-pointer z-30 transition-all hover:border-amber-300"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          <div className="flex gap-1.5 xs:gap-2 sm:gap-2.5 mt-8 xs:mt-10 sm:mt-14">
            {Array.from({ length: totalDots }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index * cardsPerView)}
                aria-label={`Go to reviews page ${index + 1}`}
                className={`h-1.5 sm:h-2 rounded-full cursor-pointer transition-all duration-300 ${current >= index * cardsPerView && current < (index + 1) * cardsPerView
                  ? "bg-amber-700 w-5 xs:w-6 sm:w-7 shadow-sm"
                  : "bg-neutral-300/60 w-1.5 xs:w-2 hover:bg-neutral-400"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default Hero;