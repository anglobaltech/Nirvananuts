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
  Clock
} from "lucide-react";

const faqs = [
  {
    question: "What is Potassium Sorbate?",
    answer: "Potassium Sorbate is the potassium salt of sorbic acid. It is a highly effective, widely used, and naturally occurring food preservative that actively prevents the growth of mold, yeast, and certain bacteria in foods and beverages.",
  },
  {
    question: "What types of food products is it used in?",
    answer: "It is extremely versatile and commonly used in baked goods, cheeses, wines, hard ciders, soft drinks, fruit juices, dried fruits, syrups, jams, and even dietary supplement liquids to prevent spoilage.",
  },
  {
    question: "Does it affect the taste or smell of the food?",
    answer: "When used at typical recommended levels (usually 0.025% to 0.1%), Potassium Sorbate is completely tasteless and odorless, preserving the natural flavor profile of your product.",
  },
  {
    question: "How does it compare to Sodium Benzoate?",
    answer: "Potassium Sorbate is often preferred because it is effective across a wider pH range (up to pH 6.5) and is generally considered to have a cleaner taste profile than Sodium Benzoate, which can sometimes impart a slight metallic aftertaste.",
  },
  {
    question: "Is it water-soluble?",
    answer: "Yes, our Potassium Sorbate comes in highly soluble granular or powder forms, dissolving quickly and completely in water, making it incredibly easy to integrate into liquid processing lines.",
  },
];

export default function PotassiumSorbatePage() {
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
            ★ Premium Food Preservative
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            Potassium Sorbate
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            Maximum Shelf Life. Zero Flavor Impact. Highly Soluble.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            The industry standard for broad-spectrum mold and yeast inhibition. Specially manufactured for high-purity and rapid solubility, ensuring your products stay fresh, safe, and delicious for longer.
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

      {/* OVERVIEW & HIGHLIGHTS GRID WITH IMAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8">
          <div data-aos="fade-up" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]">
            <Image src="/potassium-sorbate.webp" alt="Potassium Sorbate" width={400} height={400} className="object-contain drop-shadow-lg mix-blend-multiply transition-transform duration-700 hover:scale-105" />
          </div>
          <div className="space-y-8 flex flex-col justify-center">
            <div data-aos="fade-up" data-aos-delay="100" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Product Overview</h3>
              <p className="text-base text-stone-600 leading-relaxed">Potassium Sorbate (E202) is a highly reliable, GRAS-approved preservative that actively extends the shelf life of food and beverage products. It works by altering the cell membrane permeability of molds and yeasts, preventing their reproduction.</p>
              <p className="text-base text-stone-600 leading-relaxed mt-4">Unlike many other preservatives, it is exceptionally effective in slightly acidic to neutral environments. Its granular/crystalline structure prevents irritating dust during manufacturing while dissolving instantly when added to water or liquid formulations.</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> High Purity (≥ 99.0%)</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Broad pH Efficacy</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Odorless & Tasteless</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Prevents Mold & Yeast</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Water Soluble</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Dust-Free Extruded Form</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH & FUNCTIONAL BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Functional Benefits</h2>
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Essential for maintaining product safety and commercial viability.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Clock, title: "Shelf Life Extension", desc: "Significantly prolongs the viable commercial shelf life of products by inhibiting the growth of spoilage organisms." },
            { icon: ShieldCheck, title: "Food Safety", desc: "Prevents the proliferation of mycotoxin-producing molds, ensuring the product remains safe for consumers." },
            { icon: Droplet, title: "Excellent Solubility", desc: "Dissolves rapidly in ambient temperature water, making it extremely easy to dose accurately into liquid vats." },
            { icon: Factory, title: "Clean Label Profile", desc: "A naturally occurring compound that is widely accepted globally as a safe and effective food additive." },
            { icon: Beaker, title: "pH Versatility", desc: "Maintains its antimicrobial effectiveness across a wider pH range compared to alternatives like sodium benzoate." },
            { icon: Globe, title: "Flavor Integrity", desc: "Completely neutral taste and odor profile means it won't interfere with delicate flavors in wines, juices, or baked goods." }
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
                    <td className="py-3 md:py-4 text-stone-500">Assay (on dry basis)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">99.0% - 101.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Loss on Drying</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 1.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Acidity / Alkalinity</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Passes test (Neutral)</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Heavy Metals (as Pb)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 10 ppm</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">E-Number</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">E202</td>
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
                    <td className="py-3 md:py-4 text-stone-500">Appearance</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">White Granules/Crystals</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Odor</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Odorless</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Solubility</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Freely soluble in water</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Standard Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">25 kg Carton/Bag</td>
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
