// app/about/layout.jsx

export const metadata = {
  // Google Search mein dikhne wala precise Title (Perfect for Brand & Authority Ranking)
  title: "About Nirvana Nuts | Our Heritage, Vision & Leadership Team",
  
  // High-CTR Description jo users ko search result par click karne par majboor karegi
  description: "Discover the journey of Nirvana Nuts. Delivering certified 20kg bulk whey protein and high-purity functional food ingredients across India.",
  
  // Google aur baki search engines ke crawlers ke liye highly targeted long-tail keywords
  keywords: [
    "About Nirvana Nuts",
    "Bulk whey protein supplier India",
    "Instant WPC 80 protein",
    "Commercial whey protein 20kg",
    "Nirvana Nuts founder leadership",
    "Food ingredients wholesale supplier"
  ],

  // Social Sharing Layout Optimization (WhatsApp/LinkedIn links ke liye)
  openGraph: {
    title: "Our Story & Global Standards | Nirvana Nuts",
    description: "Committed to purity, performance, and international safety standards in bulk whey protein and nutrition ingredients.",
    type: "website",
    url: "https://www.nirvananuts.com/about",
  },
  alternates: {
    canonical: "https://www.nirvananuts.com/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Nirvana Nuts | Our Heritage, Vision & Leadership Team",
    description: "Discover the journey of Nirvana Nuts. Supplying high-grade 20kg bulk whey protein and nutritional ingredients.",
  }
};

export default function AboutLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}