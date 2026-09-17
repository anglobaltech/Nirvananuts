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
  Wheat
} from "lucide-react";

const faqs = [
  {
    question: "What is Vital Wheat Gluten?",
    answer: "Vital Wheat Gluten is a natural protein derived from wheat flour. It is produced by hydrating the flour to activate the gluten and then washing away the starch, leaving behind a highly concentrated, elastic protein powder.",
  },
  {
    question: "How does it improve baking?",
    answer: "When added to dough, it significantly increases the dough's elasticity and gas retention. This results in breads with better volume, a lighter crumb, extended shelf life, and a chewier texture. It is especially useful when baking with whole grain or low-protein flours.",
  },
  {
    question: "Is it used in vegan and vegetarian products?",
    answer: "Yes, it is the primary ingredient in Seitan (often called 'wheat meat'). Because of its meat-like texture when cooked, it is heavily used as a base for plant-based sausages, burgers, and other meat alternatives.",
  },
  {
    question: "What is the protein content?",
    answer: "Our premium Vital Wheat Gluten contains between 75% to 80% protein, making it an excellent functional and nutritional additive.",
  },
  {
    question: "How should it be stored?",
    answer: "It should be stored in a cool, dry, and well-ventilated area away from direct sunlight and moisture to maintain its functional properties and prevent clumping.",
  },
];

export default function VitalWheatGlutenPage() {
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
            ★ Premium Functional Protein
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            Vital Wheat Gluten
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            Superior Elasticity. Unmatched Volume. High Protein.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            The ultimate natural dough conditioner and structural protein. Perfectly milled to enhance baking performance, fortify flours, and serve as the foundational ingredient for innovative plant-based foods.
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
            <Image src="/vital-wheat-gluten.webp" alt="Vital Wheat Gluten" width={400} height={400} className="object-contain drop-shadow-lg mix-blend-multiply transition-transform duration-700 hover:scale-105" />
          </div>
          <div className="space-y-8 flex flex-col justify-center">
            <div data-aos="fade-up" data-aos-delay="100" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Product Overview</h3>
              <p className="text-base text-stone-600 leading-relaxed">Vital Wheat Gluten is an incredibly versatile, highly concentrated natural protein extracted from premium wheat flour. Known for its remarkable viscoelastic properties, it acts as a binder and structural enhancer in a vast array of food applications.</p>
              <p className="text-base text-stone-600 leading-relaxed mt-4">Whether you are looking to increase the volume of artisanal breads, improve the bite and texture of pasta, or formulate high-protein, plant-based meat alternatives (seitan), our Vital Wheat Gluten provides consistent, reliable performance.</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> High Protein (75-80%)</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Excellent Viscoelasticity</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Enhances Dough Strength</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Improves Bread Volume</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Plant-Based Meat Base</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Clean Label Ingredient</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH & FUNCTIONAL BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Functional Benefits</h2>
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Essential for modern baking and the booming plant-based industry.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Wheat, title: "Dough Conditioning", desc: "Improves the mixing tolerance, gas retention, and structural integrity of doughs, especially when using weak or non-wheat flours." },
            { icon: Factory, title: "Meat Alternatives", desc: "The foundational ingredient for Seitan, providing the distinct chewy, fibrous texture required for high-quality vegan meats." },
            { icon: Droplet, title: "Moisture Retention", desc: "Helps retain moisture in baked goods, resulting in a softer crumb that stays fresh for an extended period." },
            { icon: ShieldCheck, title: "Protein Fortification", desc: "A natural, label-friendly way to boost the overall protein content of cereals, snacks, and nutritional bars." },
            { icon: Beaker, title: "Pasta & Noodle Quality", desc: "Reduces cooking loss, improves firmness, and provides a superior 'al dente' bite to extruded pastas and noodles." },
            { icon: Globe, title: "Pet Food Binding", desc: "Widely used in the pet food industry to improve the texture, shape retention, and nutritional profile of kibble and canned foods." }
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
                    <td className="py-3 md:py-4 text-stone-500">Protein (N x 5.7, dry basis)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≥ 75.0% - 80.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Moisture</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 8.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Ash</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 1.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Water Absorption Rate</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≥ 150%</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Fat</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 2.0%</td>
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Light Cream to Yellowish Powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Odor / Taste</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Bland, characteristic wheat</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Granulation</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">95% passes through 60 mesh</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Standard Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">25 kg Multi-wall Kraft Bag</td>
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
