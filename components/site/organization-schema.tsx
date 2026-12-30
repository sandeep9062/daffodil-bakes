import { contactInfo, DELIVERY_FEE, FREE_DELIVERY_ABOVE } from "@/lib/data";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": "https://daffodilbakery.in/#organization",
    name: "Daffodil Bakery",
    url: "https://daffodilbakery.in/",
    logo: "https://daffodilbakery.in/icon.svg",
    image: "https://daffodilbakery.in/images/og-homepage.jpg",
    telephone: contactInfo.phone,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No.2, Eco city",
      addressLocality: "Panchkula",
      addressRegion: "Haryana",
      postalCode: "134109",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Panchkula",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.6937,
      longitude: 76.8734,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "07:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "08:00",
        closes: "20:00",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contactInfo.phone,
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://wa.me/919729907448?text=Hi%20Daffodil%20Bakery!%20I%27d%20like%20to%20place%20an%20order.",
      "https://maps.google.com/?q=eco+city+Panchkula+Haryana",
    ],
    hasMenu: "https://daffodilbakery.in/menu",
    servesCuisine: "Bakery, Patisserie, Confectionery",
    dietaryRestrictions: ["Eggless options available"],
    paymentAccepted: ["Cash", "UPI", "Credit Card", "Debit Card"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "3200",
      bestRating: "5",
      worstRating: "1",
    },
    founder: {
      "@type": "Person",
      name: "Meenakshi",
    },
    foundingDate: "2014",
    email: contactInfo.email,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
