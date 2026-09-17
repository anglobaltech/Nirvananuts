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
  Zap,
  Dumbbell,
  Droplet
} from "lucide-react";

const faqs = [
  {
    question: "What is Creatine Monohydrate?",
    answer: "Creatine Monohydrate is one of the most rigorously researched and scientifically validated sports nutrition supplements in the world. It is a naturally occurring compound that plays a critical role in the production of cellular energy (ATP) during high-intensity, short-duration exercise.",
  },
  {
    question: "Why is '200 Mesh' important?",
    answer: "200 Mesh refers to the particle size of the powder. A 200 Mesh powder is ultra-fine (micronized), meaning it dissolves much faster and more completely in liquids compared to standard grades. This prevents the gritty texture often associated with lower-quality creatine.",
  },
  {
    question: "Does it have a taste or odor?",
    answer: "Our premium Creatine Monohydrate is completely odorless and virtually tasteless, making it incredibly versatile for use in unflavored powders or mixed into heavily flavored pre-workout and post-workout formulations without altering the intended taste profile.",
  },
  {
    question: "Who uses this ingredient?",
    answer: "It is a staple ingredient for supplement manufacturers producing pre-workouts, intra-workouts, recovery powders, and mass gainers targeted at bodybuilders, sprinters, and endurance athletes looking to improve power output and lean muscle mass.",
  },
  {
    question: "Is this product vegan?",
    answer: "Yes, our Creatine Monohydrate is synthesized from non-animal sources, making it 100% vegan-friendly and suitable for all plant-based dietary supplement formulations.",
  },
];

export default function CreatineMonohydratePage() {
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
            ★ Premium Sports Nutrition
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            Creatine Monohydrate
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            Explosive Power. Muscle Endurance. Micronized 200 Mesh.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            The gold standard in performance enhancement. Our ultra-pure, micronized Creatine Monohydrate is engineered for maximum absorption, effortless mixing, and undeniable results in strength and conditioning formulations.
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

          {/* Left: Product Image */}
          <div data-aos="fade-up" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]">
            <Image
              src="/creatine-monohydrate.webp"
              alt="Creatine Monohydrate"
              width={400}
              height={400}
              className="object-contain drop-shadow-lg mix-blend-multiply transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Right: Info */}
          <div className="space-y-8 flex flex-col justify-center">
            <div data-aos="fade-up" data-aos-delay="100" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 text-stone-50 opacity-50 rotate-12">
                <Zap size={180} />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Product Overview</h3>
                <p className="text-base text-stone-600 leading-relaxed">
                  Our Creatine Monohydrate boasts a highly concentrated active purity level of ≥ 99.5%. It is produced in state-of-the-art facilities to ensure a product free from contaminants, by-products (like dicyandiamide), and heavy metals, meeting the strictest global dietary supplement standards.
                </p>
                <p className="text-base text-stone-600 leading-relaxed mt-4">
                  Milled to an ultra-fine 200 Mesh, this micronized powder offers superior dispersion and solubility. This makes it an absolute favorite among formulators looking to create clear, non-gritty RTD (Ready-To-Drink) beverages, smooth pre-workout blends, and highly bioavailable capsules.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex gap-3 text-base text-stone-700 font-medium">
                    <CheckCircle2 size={20} className="text-amber-600 shrink-0 mt-0.5" /> ≥ 99.5% Purity
                  </div>
                  <div className="flex gap-3 text-base text-stone-700 font-medium">
                    <CheckCircle2 size={20} className="text-amber-600 shrink-0 mt-0.5" /> Micronized (200 Mesh)
                  </div>
                  <div className="flex gap-3 text-base text-stone-700 font-medium">
                    <CheckCircle2 size={20} className="text-amber-600 shrink-0 mt-0.5" /> High Solubility
                  </div>
                  <div className="flex gap-3 text-base text-stone-700 font-medium">
                    <CheckCircle2 size={20} className="text-amber-600 shrink-0 mt-0.5" /> Vegan-Friendly
                  </div>
                  <div className="flex gap-3 text-base text-stone-700 font-medium">
                    <CheckCircle2 size={20} className="text-amber-600 shrink-0 mt-0.5" /> Tasteless & Odorless
                  </div>
                  <div className="flex gap-3 text-base text-stone-700 font-medium">
                    <CheckCircle2 size={20} className="text-amber-600 shrink-0 mt-0.5" /> Dietary Supplement Grade
                  </div>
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
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">The cornerstone ingredient for explosive athletic performance and muscle building.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "ATP Regeneration", desc: "Rapidly replenishes Adenosine Triphosphate (ATP) stores, providing immediate cellular energy during intense, short bursts of exercise." },
            { icon: Dumbbell, title: "Strength & Power", desc: "Clinically proven to significantly increase maximal strength, explosive power output, and overall athletic performance." },
            { icon: Droplet, title: "Cellular Hydration", desc: "Draws water into muscle cells, increasing muscle volume (volumization) which can trigger protein synthesis and muscle growth." },
            { icon: ShieldCheck, title: "Muscle Recovery", desc: "Reduces muscle cell damage and inflammation following exhaustive exercise, promoting faster recovery times." },
            { icon: Factory, title: "Formulation Superiority", desc: "The micronized 200 Mesh structure ensures zero grit, preventing the powder from settling at the bottom of the shaker cup." },
            { icon: Globe, title: "Cognitive Support", desc: "Emerging research suggests creatine supplementation may also improve brain function, memory, and reduce mental fatigue." }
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
                    <td className="py-3 md:py-4 text-stone-500">Assay (Creatine Monohydrate)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≥ 99.5%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Loss on Drying</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 12.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Residue on Ignition</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 0.1%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Dicyandiamide (DCD)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 50 ppm</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Heavy Metals (as Pb)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 10 ppm</td>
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Fine White Crystalline Powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Odor / Taste</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Odorless / Tasteless</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Granulation</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">200 Mesh (Micronized)</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Standard Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">25 kg Carton/Drum</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Shelf Life</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">36 Months</td>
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
