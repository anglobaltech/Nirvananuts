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
  Sprout
} from "lucide-react";

const faqs = [
  {
    question: "What is Pea Protein 80%?",
    answer: "Pea Protein 80% is a highly concentrated plant-based protein extracted from premium yellow peas. It undergoes a gentle water-extraction process to remove starch and fiber, resulting in a pure, highly functional protein powder.",
  },
  {
    question: "Is it suitable for people with food allergies?",
    answer: "Yes, it is entirely naturally hypoallergenic. It is free from dairy, lactose, gluten, soy, and nuts, making it one of the safest and most widely accepted protein sources for consumers with dietary restrictions.",
  },
  {
    question: "Does it contain essential amino acids?",
    answer: "Absolutely. Pea Protein has an excellent amino acid profile and is particularly rich in Branched-Chain Amino Acids (BCAAs)—leucine, isoleucine, and valine—which are critical for muscle repair and building.",
  },
  {
    question: "How is it used in food manufacturing?",
    answer: "Its excellent water-holding and emulsification properties make it ideal for vegan protein shakes, nutrition bars, baked goods, and especially plant-based meat alternatives like vegan burgers and sausages.",
  },
  {
    question: "What does it taste like?",
    answer: "Our Pea Protein 80% is processed to have a very mild, clean, and slightly earthy flavor profile that is easy to mask or blend with other flavors in your formulations.",
  },
];

export default function PeaProteinPage() {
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
            ★ Premium Plant-Based Protein
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
            Pea Protein 80%
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            Hypoallergenic. Highly Soluble. Rich in BCAAs.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            The cornerstone of modern vegan and allergen-free nutrition. Ethically sourced and precisely extracted to deliver exceptional functionality, a clean flavor profile, and outstanding nutritional value for your formulations.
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
              src="/pea-protein-80.webp"
              alt="Pea Protein 80%"
              width={400}
              height={400}
              className="object-contain drop-shadow-lg mix-blend-multiply transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Right: Info */}
          <div className="space-y-8 flex flex-col justify-center">
            <div data-aos="fade-up" data-aos-delay="100" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Product Overview</h3>
              <p className="text-base text-stone-600 leading-relaxed">
                Our Pea Protein (80%) is a high-quality protein isolate derived from non-GMO yellow peas. Utilizing an advanced, chemical-free isolation process, it retains a high biological value while providing excellent functional properties like emulsification and water retention.
              </p>
              <p className="text-base text-stone-600 leading-relaxed mt-4">
                As the demand for plant-based, sustainable, and allergen-free food options skyrockets, Pea Protein has emerged as the premier alternative to soy and dairy proteins. It serves as a superior foundational ingredient for everything from vegan protein powders to plant-based meats.
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> High Protein (≥ 80%)</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> 100% Vegan & Non-GMO</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Dairy, Soy & Gluten Free</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Excellent Amino Profile</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Highly Digestible</div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium"><CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Clean, Mild Flavor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH & FUNCTIONAL BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Functional & Health Benefits</h2>
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Engineered for the plant-based revolution and specialized sports nutrition.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Sprout, title: "Hypoallergenic", desc: "Completely free from common allergens like dairy, soy, gluten, and nuts, making it safe for nearly all dietary profiles." },
            { icon: Droplet, title: "Emulsification", desc: "Possesses excellent binding and emulsifying properties, improving the texture of vegan meats, cheeses, and baked goods." },
            { icon: ShieldCheck, title: "Muscle Recovery", desc: "Naturally rich in BCAAs and arginine, supporting rapid muscle repair, growth, and overall athletic recovery." },
            { icon: Beaker, title: "High Bioavailability", desc: "Provides high digestibility and absorption rates comparable to animal-based proteins without the digestive discomfort." },
            { icon: Factory, title: "Satiety & Weight Management", desc: "A slow-digesting protein that promotes a feeling of fullness, making it an excellent addition to diet and weight-loss shakes." },
            { icon: Globe, title: "Sustainable Sourcing", desc: "Peas have a significantly lower environmental footprint compared to animal proteins, requiring less water and land." }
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≥ 80.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Moisture</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 8.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Ash</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 8.0%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Fat</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">≤ 3.0%</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">pH (10% Solution)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">6.0 - 8.0</td>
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Light Yellow Powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Odor / Taste</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Bland, characteristic pea</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Granulation</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">100 mesh</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Standard Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">20 kg / 25 kg Bag</td>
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
