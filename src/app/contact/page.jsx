// src/app/contact/page.js
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Get in Touch With Nirvana Nuts | Bulk Whey Protein & Nutrition Ingredients",
  description:
    "Connect with Nirvana Nuts for product inquiries, wholesale orders, or corporate distribution. We offer certified bulk whey protein 20kg and performance nutrition ingredients.",
  alternates: {
    canonical: "https://www.nirvananuts.com/contact",
  },
  openGraph: {
    title: "Contact Nirvana Nuts | Bulk Whey Protein & Nutrition",
    description: "Get in touch for bulk orders and wholesale partnership opportunities.",
    url: "https://www.nirvananuts.com/contact",
    type: "website",
  }
};

export default function Page() {
  // JSON-LD Structured Data Schema for Google Rank 1 SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Nirvana Nuts Contact Page",
    "description": "Corporate contact gateway for wholesale and customer support.",
    "url": "https://www.nirvananuts.com/contact"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient />
    </>
  );
}