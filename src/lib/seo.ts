import type { Metadata } from "next";
import { SITE_URL, company, buyerFaqs } from "@/data/site";
import type { Project } from "@/data/projects";

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/brand/og-share.jpg",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const canonical = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  const mimeType = fullImage.toLowerCase().endsWith(".png")
    ? "image/png"
    : fullImage.toLowerCase().endsWith(".webp")
    ? "image/webp"
    : "image/jpeg";

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: company.name,
      title,
      description,
      images: [
        {
          url: fullImage,
          secureUrl: fullImage,
          width: 1200,
          height: 630,
          type: mimeType,
          alt: `${title} — ${company.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: fullImage,
          alt: `${title} — ${company.name}`,
        },
      ],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/brand/logo.svg`,
    image: `${SITE_URL}/images/brand/og-share.jpg`,
    foundingDate: "2003",
    description: company.summary,
    email: company.email,
    telephone: "+917028244344",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: "CBD Belapur, Navi Mumbai",
      addressRegion: "Maharashtra",
      postalCode: company.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.address.coordinates.latitude,
      longitude: company.address.coordinates.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "AdministrativeArea", name: "Ratnagiri" },
      { "@type": "AdministrativeArea", name: "Solapur" },
      { "@type": "AdministrativeArea", name: "Sangli" },
    ],
    founder: [
      { "@type": "Person", name: "Shri Babasaheb Mahadev Bhosale" },
      { "@type": "Person", name: "Shri Prashant Prabhakar Patekar" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+917028244344",
        email: company.email,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi", "mr"],
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: company.name,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function projectJsonLd(project: Project) {
  const url = `${SITE_URL}/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type":
      project.category === "institutional" ? "EducationalOrganization" : "Place",
    "@id": `${url}#place`,
    name: project.name,
    alternateName: project.alternateName,
    description: project.summary,
    url,
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}${project.image}`,
      caption: project.imageAlt,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: project.locality,
      addressRegion: project.state,
      addressCountry: "IN",
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: buyerFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
