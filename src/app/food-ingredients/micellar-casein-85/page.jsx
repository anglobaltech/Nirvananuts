"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Package,
  Globe,
  Factory,
  Beaker,
  Droplet,
  Dumbbell
} from "lucide-react";

const faqs = [
  {
    question: "What is Micellar Casein 85?",
    answer: "Micellar Casein 85 is a premium dairy protein extracted directly from milk without the use of heat or acids, keeping its native micellar structure intact. It contains approximately 85% protein and provides a slow, sustained release of amino acids.",
  },
  {
    question: "What are the primary applications of this ingredient?",
    answer: "It is highly sought after in the sports nutrition industry for overnight recovery shakes, meal replacement powders, protein bars, ready-to-drink (RTD) beverages, and functional dairy products.",
  },
  {
    question: "How does it differ from Whey Protein?",
    answer: "While whey protein is fast-digesting and ideal for post-workout recovery, Micellar Casein is slow-digesting. It forms a gel in the stomach, releasing amino acids slowly over several hours, making it perfect for sustained muscle repair.",
  },
  {
    question: "Does it have a clean taste profile?",
    answer: "Yes, Micellar Casein 85 has a very clean, neutral dairy flavor, making it easy to formulate with and preventing off-notes in the final product.",
  },
  {
    question: "What is the standard packaging available?",
    answer: "We typically supply Micellar Casein 85 in standard 20 Kg or 25 Kg multi-wall paper bags with protective inner liners to maintain freshness and prevent moisture absorption.",
  },
];

export default function MicellarCaseinPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="bg-[#FDFCFB] selection:bg-amber-500 selection:text-white pb-20 overflow-x-hidden w-full">
      
      {/* TOP HEADER SECTION */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-b from-stone-50 to-[#FDFCFB]">
        <div className="absolute top-0 right-0 -z-10 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />
        <div className="absolute bottom-0 left-0 -z-10 h-56 w-56 rounded-full bg-amber-50 blur-3xl" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-800 mb-6 uppercase tracking-widest border border-amber-500/20">
            ★ Premium Dairy Protein
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            Micellar Casein 85
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            Slow-Digesting. Sustained Release. High Purity.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            A native, highly pure milk protein isolate that maintains its natural micellar structure. Formulated to provide long-lasting nutrition and superior functional performance in sports supplements, beverages, and health foods.
          </p>

          <div className="mt-10 flex justify-center">
            <Link href="/contact">
              <button className="flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 text-sm md:text-base bg-stone-900 hover:bg-amber-800 text-white font-bold rounded-xl transition-all shadow-md cursor-pointer">
                Request Bulk Pricing <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* OVERVIEW & HIGHLIGHTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Left: Product Image */}
          <div data-aos="fade-up" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]">
            <Image 
              src="/macellar-casein.jpeg" 
              alt="Micellar Casein 85" 
              width={400} 
              height={400} 
              className="object-contain drop-shadow-lg mix-blend-multiply transition-transform duration-700 hover:scale-105" 
            />
          </div>

          {/* Right: Info */}
          <div className="space-y-8 flex flex-col justify-center">
            <div data-aos="fade-up" data-aos-delay="100" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Product Overview</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Micellar Casein 85 is gently processed using advanced microfiltration to separate the casein from whey, lactose, and fat without denaturing the protein structure. This ensures maximum bio-availability and a highly functional ingredient profile.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed mt-4">
                Renowned for its unique anti-catabolic properties, this ingredient is a staple in the formulation of premium night-time recovery blends, offering a creamy texture and excellent nutritional benefits.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> ≥ 85% Protein Content
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Sustained Amino Acid Release
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Low Fat & Lactose
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Excellent Heat Stability
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Clean, Neutral Taste
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> High in Calcium
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH & FUNCTIONAL BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Functional & Health Benefits</h2>
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Optimized for high-performance nutrition and versatile food applications.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Dumbbell, title: "Muscle Recovery", desc: "Provides a slow, steady stream of amino acids, making it the perfect anti-catabolic protein for nighttime consumption." },
            { icon: Droplet, title: "Superior Emulsification", desc: "Improves texture and consistency, providing a rich, creamy mouthfeel in shakes, yogurts, and protein bars." },
            { icon: ShieldCheck, title: "Clean Label", desc: "Non-denatured and minimally processed, preserving the native structural benefits of milk proteins." },
            { icon: Factory, title: "Heat Stability", desc: "Outstanding thermal stability allows it to withstand high-temperature processing like UHT for RTD beverages." },
            { icon: Beaker, title: "High Bio-Availability", desc: "Rich in branched-chain amino acids (BCAAs) and essential minerals like calcium and phosphorus." },
            { icon: Globe, title: "Versatile Application", desc: "Easily incorporated into dry mixes, baked goods, weight management products, and clinical nutrition." }
          ].map((item, i) => (
            <div key={i} data-aos="fade-up" data-aos-delay={i * 100} className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mb-6">
                <item.icon size={28} className="text-amber-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{item.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Technical Specifications</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-10">
          
          {/* Chemical/Physical Profile */}
          <div data-aos="fade-right" className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg">
            <div className="bg-stone-50/80 px-8 py-5 border-b border-stone-100">
              <h3 className="font-bold text-stone-900 text-lg flex items-center gap-3">
                <Beaker size={20} className="text-amber-600" /> Typical Analysis
              </h3>
            </div>
            <div className="p-8">
              <table className="w-full text-sm md:text-base text-left">
                <tbody>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Protein (Dry Basis)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≥ 85.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Fat</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 1.5%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Moisture</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 5.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Ash</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 8.0%</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">pH (10% Solution)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">6.5 - 7.2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* General Specs */}
          <div data-aos="fade-left" className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg">
             <div className="bg-stone-50/80 px-8 py-5 border-b border-stone-100">
              <h3 className="font-bold text-stone-900 text-lg flex items-center gap-3">
                <Package size={20} className="text-amber-600" /> General Information
              </h3>
            </div>
            <div className="p-8">
              <table className="w-full text-sm md:text-base text-left">
                <tbody>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Form</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Fine Spray-Dried Powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Color</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">White to Creamy</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Flavor</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Clean, Bland Dairy</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Standard Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">20kg / 25kg Bag</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Shelf Life</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">24 Months</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <h2 className="text-3xl font-bold text-center text-stone-900 mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-stone-200 rounded-2xl bg-white shadow-xs hover:shadow-sm transition-shadow">
              <button onClick={() => toggleFAQ(index)} className="w-full flex justify-between items-center text-left p-6 md:p-8 cursor-pointer">
                <span className="font-bold text-stone-800 text-sm md:text-lg">{faq.question}</span>
                <ChevronDown className={`transition-transform duration-300 text-stone-400 ${openIndex === index ? "rotate-180 text-amber-600" : ""}`} />
              </button>
              <div className={`px-6 md:px-8 overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-60 pb-6 md:pb-8 opacity-100" : "max-h-0 opacity-0"}`}>
                <p className="text-stone-600 text-sm md:text-base leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
