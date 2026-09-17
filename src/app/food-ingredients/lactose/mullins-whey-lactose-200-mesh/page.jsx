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
  Droplet
} from "lucide-react";

const faqs = [
  {
    question: "What makes Mullins Whey Lactose 200 Mesh unique?",
    answer: "Mullins Whey Lactose is produced in the USA under strict quality standards. The 200 mesh specification ensures an extremely fine particle size, providing excellent solubility, consistent bulk density, and smooth blending without grittiness.",
  },
  {
    question: "What are the common applications for this ingredient?",
    answer: "It is widely used in dairy blends, infant nutrition, bakery products, dry mixes, confectionery, and meat processing as a natural filler, flavor enhancer, and browning agent.",
  },
  {
    question: "What is the origin of this lactose?",
    answer: "This premium lactose is manufactured by Mullins Whey Inc., located in Wisconsin, USA, a region globally recognized for its high-quality dairy production.",
  },
  {
    question: "Does it help with browning in baked goods?",
    answer: "Yes, lactose is a reducing sugar. It interacts with proteins during baking (the Maillard reaction) to produce a desirable golden-brown color and improved flavor.",
  },
  {
    question: "How is the product packaged?",
    answer: "It is typically supplied in 25 Kg (or 50 lb) multi-wall kraft paper bags with a polyethylene inner liner to protect against moisture.",
  },
];

export default function MullinsWheyLactosePage() {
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
            ★ Imported Premium Quality (USA)
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            Mullins Whey Lactose 200 Mesh
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            Exceptional Purity. Superior Blending.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            A highly refined, edible-grade crystalline alpha-lactose monohydrate manufactured in the USA. Designed for consistent performance in food, dairy, and nutritional applications.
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
              src="/mullins-whey-lactose.webp" 
              alt="Mullins Whey Lactose 200 Mesh" 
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
                Mullins Whey Lactose is produced from fresh, sweet whey through an advanced process of concentration, crystallization, separation, and drying. As an edible-grade milk sugar, it maintains a clean, slightly sweet flavor profile that enhances food products without overpowering them.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed mt-4">
                The 200 mesh variant is specifically milled to a fine powder, guaranteeing uniform distribution in dry blends, excellent flowability in manufacturing lines, and rapid dissolving characteristics in liquid formulations.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> High Lactose Purity
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> 200 Mesh Fine Powder
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> USA Origin (Wisconsin)
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Free-flowing properties
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Clean, Neutral Taste
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Edible/Food Grade
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH & FUNCTIONAL BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Functional Benefits</h2>
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Versatile, functional, and essential for modern food manufacturing.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Droplet, title: "Fine Dispersibility", desc: "Milled to 200 mesh to ensure smooth textures in finished products, preventing grit or sedimentation." },
            { icon: Factory, title: "Browning Agent", desc: "Acts as a reducing sugar to facilitate the Maillard reaction, yielding excellent crust color and flavor in bakery applications." },
            { icon: ShieldCheck, title: "Flavor Enhancement", desc: "Absorbs and retains volatile flavors, making it a superb carrier for seasoning blends and flavor packets." },
            { icon: Beaker, title: "Standardization", desc: "Used to standardize protein and fat levels in dairy products without altering the natural dairy flavor profile." },
            { icon: Package, title: "Anti-Caking", desc: "Low moisture formulation prevents lumping and ensures the powder remains free-flowing during storage and processing." },
            { icon: Globe, title: "USA Dairy Excellence", desc: "Sourced from Mullins Whey in Wisconsin, guaranteeing premium milk sourcing and state-of-the-art processing." }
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
                    <td className="py-3 md:py-4 text-stone-500">Lactose (Dry Basis)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≥ 99.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Particle Size</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">200 Mesh</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Moisture</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 5.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Ash</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 0.3%</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">pH (10% Solution)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">4.5 - 7.5</td>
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Fine Powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Manufacturer</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Mullins Whey Inc.</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Origin</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">USA</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Standard Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">25 kg Bag</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Grade</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Edible / Food Grade</td>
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
