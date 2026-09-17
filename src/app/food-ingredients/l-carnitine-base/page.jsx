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
  Zap
} from "lucide-react";

const faqs = [
  {
    question: "What is L-Carnitine Base?",
    answer: "L-Carnitine Base is the purest and most concentrated form of L-Carnitine, a naturally occurring amino acid derivative. It plays a critical role in energy metabolism by transporting long-chain fatty acids into the mitochondria to be oxidized for energy production.",
  },
  {
    question: "What are the typical applications in food and beverages?",
    answer: "Due to its high solubility and effectiveness, it is widely used in functional beverages, sports nutrition drinks, energy bars, pre-workout supplements, and weight management formulations.",
  },
  {
    question: "Is it highly soluble in liquids?",
    answer: "Yes, L-Carnitine Base is highly hygroscopic and extremely soluble in water, making it an excellent choice for clear RTD (Ready-to-Drink) beverages and liquid supplements without causing cloudiness or sediment.",
  },
  {
    question: "How does it support weight management and sports nutrition?",
    answer: "By facilitating the conversion of fat into usable energy, L-Carnitine helps delay muscle fatigue, improves endurance, and supports fat metabolism, making it highly valued by athletes and active individuals.",
  },
  {
    question: "What are the storage recommendations?",
    answer: "Because it is highly hygroscopic (absorbs moisture rapidly from the air), it must be stored in a cool, dry place in tightly sealed, original packaging to prevent clumping and degradation.",
  },
];

export default function LCarnitineBasePage() {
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
            ★ Premium Grade Amino Acid
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            L-Carnitine Base
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            Cellular Energy. Fat Metabolism. Maximum Purity.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            The purest form of L-Carnitine, meticulously refined for high-performance sports nutrition and functional foods. Designed to deliver exceptional solubility and rapid absorption for advanced energy and endurance formulations.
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
              src="/l-carnitine-base.webp" 
              alt="L-Carnitine Base" 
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
                L-Carnitine Base is a vital nutrient for athletes and active individuals, functioning as a physiological carrier for long-chain fatty acids. With a purity level exceeding 99.0%, it guarantees absolute efficacy for fat oxidation and energy release.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed mt-4">
                Available as a fine, white crystalline powder, it boasts complete water solubility and excellent stability in both liquid and dry formulations, making it the premier choice for state-of-the-art nutritional supplements.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> ≥ 99.0% Active Purity
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> 100% Water Soluble
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Rapid Absorption
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Clear in Solutions
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Food & Pharma Grade
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Enhances Fat Metabolism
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
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Engineered for peak performance, endurance, and seamless manufacturing.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "Energy & Endurance", desc: "Shuttles fatty acids into the mitochondria for beta-oxidation, maximizing ATP energy production during intense exercise." },
            { icon: Droplet, title: "Unmatched Solubility", desc: "Dissolves instantly in water without residue, perfect for clear sports drinks, shots, and functional beverages." },
            { icon: ShieldCheck, title: "Weight Management", desc: "Actively promotes the utilization of stored body fat for energy, supporting healthy weight loss formulations." },
            { icon: Factory, title: "Formulation Flexibility", desc: "Easily incorporated into dry powder blends, capsules, and liquid concentrates with excellent stability." },
            { icon: Beaker, title: "Recovery Support", desc: "Helps reduce muscle tissue damage and mitigates muscle soreness by reducing the accumulation of metabolic waste." },
            { icon: Globe, title: "Global Compliance", desc: "Manufactured under stringent quality standards meeting international food and dietary supplement requirements." }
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
                    <td className="py-3 md:py-4 text-stone-500">Specific Rotation</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">-29.0° to -32.0°</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Water (Loss on Drying)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 4.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Residue on Ignition</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 0.5%</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">pH (5% Solution)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">5.5 - 9.5</td>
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">White Crystalline Powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Odor</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Slight characteristic odor</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Solubility</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Freely soluble in water</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Standard Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">25 kg Drum / Carton</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Storage</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Cool, dry, tightly sealed</td>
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
