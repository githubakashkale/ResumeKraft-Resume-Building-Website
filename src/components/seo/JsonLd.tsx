import { BRAND_PRIMARY_LOGO_PATH } from "@/lib/brand-assets";

export function JsonLd() {
  const baseUrl = "https://resumekraft.in";

  // WebSite schema — enables Google site name display + sitelinks search box
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ResumeKraft",
    "alternateName": ["Resume Kraft", "ResumeKraft.in"],
    "url": baseUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${baseUrl}/templates?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  // Organization schema — brand knowledge panel + social profiles
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ResumeKraft",
    "legalName": "ResumeKraft",
    "url": baseUrl,
    "logo": `${baseUrl}${BRAND_PRIMARY_LOGO_PATH}`,
    "image": `${baseUrl}${BRAND_PRIMARY_LOGO_PATH}`,
    "description": "#1 Free AI Resume Builder & ATS Optimizer. Create professional resumes optimized for LinkedIn, Indeed, and every major ATS.",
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
    "logo": `${baseUrl}${BRAND_PRIMARY_LOGO_PATH}`,
    "image": `${baseUrl}${BRAND_PRIMARY_LOGO_PATH}`,
    "description": "Free AI Resume Builder & ATS Optimizer. Tailor resumes for LinkedIn, Indeed, Glassdoor, and top companies worldwide.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "inLanguage": "en",
    "browserRequirements": "Requires a modern web browser",
    "author": {
      "@type": "Organization",
      "name": "ResumeKraft",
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
      "26+ Free ATS Resume Templates",
      "AI Resume Tailoring",
      "Career Gap AI Explainer",
      "IT Services vs Product Company Mode",
      "Job-Specific Keyword Injection",
      "Instant PDF & DOCX Export",
      "Job Application Tracker"
    ]
  };

  // FAQPage schema — rich FAQ results in Google
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How is ResumeKraft different from other resume builders?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most resume builders create generic resumes. ResumeKraft tailors your resume for each specific job description, with smart career gap handling, IT Services vs Product mode, and works across all platforms — LinkedIn, Indeed, Glassdoor, and company portals."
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
        "name": "Can I download resumes in Word DOCX and PDF format?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! ResumeKraft allows you to export all 26+ templates in both high-resolution ATS-optimized PDF and fully editable Microsoft Word DOCX formats."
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
        "name": "Create Resume Free",
        "description": "Create an ATS-friendly resume online with AI in minutes",
        "url": `${baseUrl}/create`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": "Resume Templates (26+)",
        "description": "Browse 26+ ATS-optimized resume templates in PDF & Word format",
        "url": `${baseUrl}/templates`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": "AI Features & ATS Tools",
        "description": "AI resume tailoring, ATS scoring, career gap reframing, and IT services mode",
        "url": `${baseUrl}/features`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": "Sign Up Free",
        "description": "Create a free ResumeKraft account with unlimited tailoring",
        "url": `${baseUrl}/signup`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 5,
        "name": "Login",
        "description": "Sign in to your ResumeKraft account",
        "url": `${baseUrl}/login`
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
