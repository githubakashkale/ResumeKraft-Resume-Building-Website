export function JsonLd() {
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "ResumeKraft",
    "alternateName": "ResumeKraft AI Resume Builder",
    "url": "https://resumekraft.in",
    "logo": "https://resumekraft.in/logo.png",
    "image": "https://resumekraft.in/logo.png",
    "description": "Free AI Resume Builder & ATS Tailor built for Indian job seekers. Tailor resumes for Naukri, LinkedIn, TCS, Infosys, and top tech companies.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "inLanguage": "en-IN",
    "author": {
      "@type": "Organization",
      "name": "ResumeKraft India",
      "url": "https://resumekraft.in",
      "sameAs": [
        "https://www.linkedin.com/company/resumekraft-in/",
        "https://www.instagram.com/resumekraft.in"
      ]
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "ratingCount": "1450",
      "bestRating": "5",
      "worstRating": "1"
    },
    "featureList": [
      "AI Resume Tailoring",
      "ATS Compatibility Optimization",
      "Naukri & LinkedIn Format Support",
      "Career Gap AI Explainer",
      "AI Cover Letter Generator",
      "Instant PDF & DOCX Export"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
    />
  );
}
