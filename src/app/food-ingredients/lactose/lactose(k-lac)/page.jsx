"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ShieldCheck,
  HeartPulse,
  Dumbbell,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Package,
  Globe,
  Calendar,
  Factory,
  Beaker,
  Droplet
} from "lucide-react";

const faqs = [
  {
    question: "What is K-LAC Lactose primarily used for?",
    answer: "It is widely used in infant formula, pharmaceutical tablets, bakery products, confectionery, and various dairy formulations due to its high purity and uniform blending capabilities.",
  },
  {
    question: "What does '200 Mesh' mean?",
    answer: "The '200 Mesh' specification indicates a very fine particle size, which ensures uniform blending, excellent flowability, and consistency in dry powder mixes and pharmaceutical applications.",
  },
  {
    question: "Where is this lactose manufactured?",
    answer: "It is manufactured by Ba'emek Advanced Technologies Ltd. and imported directly from Israel, ensuring world-class quality and adherence to strict manufacturing standards.",
  },
  {
    question: "Is this product suitable for pharmaceutical applications?",
    answer: "Yes, its high purity (≥ 99.3%) and excellent flowability make it suitable for both food-grade and pharmaceutical-grade applications.",
  },
  {
    question: "What is the shelf life and packaging?",
    answer: "It comes in 25 Kg bags and has a reliable shelf life when stored properly in a cool and dry place.",
  },
];

export default function LactoseKLACPage() {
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
            ★ Imported Premium Quality
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            Lactose (K-LAC) 200 Mesh
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            High Purity. Reliable Performance.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            Refined milk sugar produced from whey using advanced processing techniques. Ideal for food, nutraceutical, and pharmaceutical applications. Imported from Israel.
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
              src="/lactose.jpeg" 
              alt="Lactose (K-LAC) 200 Mesh" 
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
                K-LAC 2040 Lactose (200 Mesh) is a highly refined milk sugar produced from whey using advanced crystallization and drying techniques. Manufactured by Ba&apos;emek Advanced Technologies Ltd., it is designed to meet strict quality requirements.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed mt-4">
                With a very fine particle size (200 mesh), it ensures uniform blending, making it exceptionally well-suited for infant formulas, bakery products, dairy formulations, and pharmaceutical tablets.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> ≥ 99.3% Purity
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> 200 Mesh Particle Size
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Low Moisture Content
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Excellent Flowability
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Food & Pharma Grade
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Imported from Israel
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
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Engineered for superior reliability across various industrial applications.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, title: "High Purity", desc: "Lactose ≥ 99.3% purity ensures consistent formulation quality, especially critical for infant and pharmaceutical products." },
            { icon: Droplet, title: "Fine Particle Size", desc: "The 200 mesh specification allows for uniform blending without grittiness or settling in dry mixes." },
            { icon: Package, title: "Excellent Flowability", desc: "Free-flowing powder with consistent bulk density improves handling and processing efficiency in manufacturing facilities." },
            { icon: Beaker, title: "Low Moisture Content", desc: "Enhances the stability and shelf-life of the final blended products by reducing the risk of clumping." },
            { icon: Globe, title: "Versatile Applications", desc: "Suitable for a broad range of uses from bakery and confectionery to specialized dairy formulations." },
            { icon: Factory, title: "Reliable Sourcing", desc: "Manufactured by Ba'emek Advanced Technologies Ltd., guaranteeing rigorous quality control and safety standards." }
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
                <Beaker size={20} className="text-amber-600" /> Physical & Chemical Properties
              </h3>
            </div>
            <div className="p-8">
              <table className="w-full text-sm md:text-base text-left">
                <tbody>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Lactose Purity</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≥ 99.3%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Particle Size</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">200 Mesh</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Bulk Density</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">0.74 g/ml</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">pH (5% Solution)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">5.85</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Allergen Info</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Contains Milk</td>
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Manufacturer</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Ba&apos;emek Advanced Technologies Ltd.</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Origin</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Israel</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">25 kg Bag</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Certifications</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Food/Pharma Grade</td>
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
