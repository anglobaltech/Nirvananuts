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
  Beaker
} from "lucide-react";

const faqs = [
  {
    question: "Is Valley Queen WPC 80 Instant suitable for clear beverages?",
    answer: "No, while it has excellent solubility, it is not a clear whey protein. It is ideal for creamy protein shakes, dairy blends, and baked goods.",
  },
  {
    question: "Does this protein contain added sugar or flavors?",
    answer: "No, Valley Queen WPC 80 Instant is an unflavored, raw protein ingredient without any added sugars, sweeteners, or artificial flavors.",
  },
  {
    question: "What makes it 'Instant'?",
    answer: "The protein undergoes an agglomeration process, typically using a small amount of sunflower or soy lecithin, which allows it to dissolve rapidly in cold water or milk without clumping.",
  },
  {
    question: "What is the shelf life of this ingredient?",
    answer: "When stored in a cool, dry place in its original sealed packaging, it has a shelf life of 18 to 24 months from the date of manufacture.",
  },
  {
    question: "Is this product suitable for vegetarians?",
    answer: "Yes, it is derived from cow's milk and is 100% vegetarian friendly. However, it is not vegan as it is a dairy product.",
  },
];

export default function WheyProteinValleyQueenPage() {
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
            Whey Protein Concentrate 80 Instant (Valley Queen)
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber-700 font-medium tracking-wide">
            High Purity. Consistent Performance.
          </p>
          <p className="mt-6 text-sm md:text-lg text-stone-600 max-w-3xl mx-auto font-light leading-relaxed">
            Whey Protein Concentrate 80 Instant by Valley Queen is a high-quality protein ingredient imported from Poland, designed for industrial and nutritional applications.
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
              src="/valley-queen-protein.jpeg" 
              alt="Whey Protein Concentrate 80 Instant (Valley Queen)" 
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
                Valley Queen Whey Protein Concentrate 80% is obtained by removing non-protein components from pasteurized whey derived from cheese manufacturing. Utilizing advanced membrane filtration techniques (ultrafiltration and diafiltration), the protein is concentrated while preserving its natural amino acid profile and bioactivity.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed mt-4">
                The product is instantized to ensure superior solubility and dispersibility, making it an ideal choice for dry powder mixes, ready-to-drink beverages, and nutritional bars. Sourced from high-quality European dairy, it delivers consistent performance and a clean, neutral flavor profile.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4 mb-4">Key Highlights</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Protein ≥ 80.18%
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Excellent solubility
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Fat content 7.38%
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Low microbial count
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> Instantized powder
                </div>
                <div className="flex gap-3 text-sm text-stone-700 font-medium">
                  <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" /> European Dairy
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH & FUNCTIONAL BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Health & Functional Benefits</h2>
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">Superior quality and processing ensure maximum nutritional value and functional performance.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Dumbbell, title: "Complete Amino Acid Profile", desc: "Naturally rich in all nine essential amino acids, including a high concentration of BCAAs (Branched-Chain Amino Acids) like leucine, which are critical for protein synthesis." },
            { icon: Factory, title: "Instantized Formula", desc: "Treated with a small amount of emulsifier (usually sunflower or soy lecithin) to ensure rapid and lump-free mixing in liquids." },
            { icon: HeartPulse, title: "High Digestibility", desc: "Whey protein is known for its fast absorption rate, making it an excellent ingredient for post-workout recovery formulas." },
            { icon: ShieldCheck, title: "Immune Support", desc: "Retains important immune-boosting microfractions such as immunoglobulins and lactoferrin due to gentle processing temperatures." },
            { icon: CheckCircle2, title: "Muscle Recovery & Repair", desc: "Provides the necessary building blocks to repair muscle tissue damaged during exercise, accelerating recovery times." },
            { icon: Beaker, title: "Satiety & Weight Management", desc: "High-quality protein promotes a feeling of fullness, which can help control appetite and support healthy weight management goals." }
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

      {/* MANUFACTURING PROCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div data-aos="zoom-in" className="bg-stone-900 text-white rounded-3xl p-10 md:p-16 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 -z-0 opacity-10">
             <Factory size={400} className="translate-x-1/4 -translate-y-1/4 text-white" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-2 block">Origin & Process</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">Advanced Manufacturing</h2>
            <p className="text-stone-300 leading-relaxed text-lg mb-6">
              Sourced from high-quality dairy in Poland, the manufacturing process begins with fresh pasteurized liquid whey. Through advanced ultrafiltration and microfiltration, the protein is separated from lactose, minerals, and water.
            </p>
            <p className="text-stone-300 leading-relaxed text-lg">
              The concentrated liquid is then subjected to low-temperature spray drying to preserve its native protein structure and bioactivity. Finally, the powder undergoes an agglomeration process (instantization), resulting in a fine, free-flowing powder that disperses easily in liquids.
            </p>
          </div>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">Technical Specifications</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-10">
          
          {/* Nutritional Profile */}
          <div data-aos="fade-right" className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg">
            <div className="bg-stone-50/80 px-8 py-5 border-b border-stone-100">
              <h3 className="font-bold text-stone-900 text-lg flex items-center gap-3">
                <Beaker size={20} className="text-amber-600" /> Nutritional Profile (Typical Analysis)
              </h3>
            </div>
            <div className="p-8">
              <table className="w-full text-sm md:text-base text-left">
                <tbody>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Protein (Dry Matter)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">80.18%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Protein (As Is)</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">76.32%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Fat</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">7.38%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Lactose</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">8.15%</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Moisture</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">4.81%</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Ash</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">3.34%</td>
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
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Free-flowing powder</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Color</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Creamy white to light yellow</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Flavor / Odor</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Clean, neutral dairy</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Origin</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">Poland</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-3 md:py-4 text-stone-500">Packaging</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">20 kg multi-wall bags</td>
                  </tr>
                  <tr>
                    <td className="py-3 md:py-4 text-stone-500">Shelf Life</td>
                    <td className="py-3 md:py-4 font-bold text-stone-900 text-right">18-24 months</td>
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
