export function JsonLd() {
  const baseUrl = "https://resumekraft.in";

  // WebSite schema — enables Google site name display + sitelinks search box
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ResumeKraft",
    "alternateName": ["Resume Kraft", "ResumeKraft India", "ResumeKraft.in"],
    "url": baseUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${baseUrl}/dashboard/resumes/new?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  // Organization schema — brand knowledge panel + social profiles
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ResumeKraft",
    "legalName": "ResumeKraft India",
    "url": baseUrl,
    "logo": `${baseUrl}/logo.png`,
    "image": `${baseUrl}/logo.png`,
    "description": "India's #1 Free AI Resume Builder & ATS Tailor. Create professional resumes optimized for Naukri, LinkedIn, and top Indian companies.",
    "foundingDate": "2026",
    "foundingLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "addressCountry": "IN"
      }
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "support@resumekraft.in",
      "contactType": "customer support",
      "availableLanguage": ["English", "Hindi"]
    },
    "sameAs": [
      "https://www.linkedin.com/company/resumekraft-in/",
      "https://www.instagram.com/resumekraft.in"
    ]
  };

  // WebApplication schema — app listing in search
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "ResumeKraft",
    "alternateName": "ResumeKraft AI Resume Builder",
    "url": baseUrl,
    "logo": `${baseUrl}/logo.png`,
    "image": `${baseUrl}/logo.png`,
    "description": "Free AI Resume Builder & ATS Tailor built for Indian job seekers. Tailor resumes for Naukri, LinkedIn, TCS, Infosys, and top tech companies.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "inLanguage": "en-IN",
    "browserRequirements": "Requires a modern web browser",
    "author": {
      "@type": "Organization",
      "name": "ResumeKraft India",
      "url": baseUrl,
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

  // FAQPage schema — rich FAQ results in Google
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is ResumeKraft different from Naukri's resume builder?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! Naukri's builder creates generic resumes tied to their platform. ResumeKraft tailors your resume for each specific job description, with smart career gap handling, IT Services vs Product mode, and works across all platforms — Naukri, LinkedIn, Foundit, and company portals."
        }
      },
      {
        "@type": "Question",
        "name": "Does ResumeKraft work for freshers with no experience?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely! Our Fresher mode emphasizes projects, internships, hackathons, and relevant coursework. It frames your college projects as real-world problem-solving and highlights skills that recruiters look for in fresh graduates."
        }
      },
      {
        "@type": "Question",
        "name": "How does career gap handling work in ResumeKraft?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our AI detects gaps in your resume and helps reframe them positively. Whether it's UPSC preparation, family responsibilities, higher studies, or a layoff — we suggest professional language that turns potential weaknesses into strengths, along with certifications or projects you did during the gap."
        }
      },
      {
        "@type": "Question",
        "name": "What's the difference between IT Services and Product mode?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "IT Services mode (TCS, Infosys, Wipro) emphasizes process adherence, certifications, team sizes, and delivery metrics with heavy keyword density. Product mode (Google, Flipkart, startups) focuses on impact, quantified achievements, system design, and ownership. The AI completely restructures your bullets based on the mode."
        }
      },
      {
        "@type": "Question",
        "name": "Is my resume data safe on ResumeKraft?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your data is completely private. We use Supabase with Row Level Security — no one, not even our team, can access your resumes. Your data is never used for AI training. You can delete your account and all data anytime."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use UPI to pay for ResumeKraft?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We use Razorpay which supports UPI (GPay, PhonePe, Paytm), all debit/credit cards, net banking, and wallets. The payment is instant and your premium access is activated immediately."
        }
      },
      {
        "@type": "Question",
        "name": "How accurate is the ATS score in ResumeKraft?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our ATS scoring simulates popular systems used by Indian companies (Zoho Recruit, Freshteam, SAP SuccessFactors). It checks keyword matching, format compatibility, section completeness, and gives actionable suggestions. Most users see a 20-40 point improvement after tailoring."
        }
      }
    ]
  };

  // SiteNavigationElement — helps Google understand navigation for sitelinks
  const navigationSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "SiteNavigationElement",
        "position": 1,
        "name": "Resume Templates",
        "description": "Browse professional resume templates optimized for Indian job market",
        "url": `${baseUrl}/#templates`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": "Features",
        "description": "AI resume tailoring, ATS optimization, and career gap handling",
        "url": `${baseUrl}/#features`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": "Pricing",
        "description": "Free and premium plans for resume building",
        "url": `${baseUrl}/#pricing`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": "Login",
        "description": "Sign in to your ResumeKraft account",
        "url": `${baseUrl}/login`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 5,
        "name": "Sign Up Free",
        "description": "Create a free ResumeKraft account",
        "url": `${baseUrl}/signup`
      }
    ]
  };

  // BreadcrumbList for homepage
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(navigationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
