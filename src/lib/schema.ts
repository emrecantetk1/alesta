import { Room } from "@/data/rooms";

export function hotelSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Alesta Otel Bozcaada",
    description:
      "Bozcaada'nın kalbinde denize yakın butik aile oteli. 2009'dan beri hizmet vermektedir.",
    url: "https://alestaotel.com",
    telephone: "+902866978685",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alay Bey Mah., Doğan Öz Cad. No:23",
      addressLocality: "Bozcaada",
      addressRegion: "Çanakkale",
      postalCode: "17680",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 39.8329,
      longitude: 26.0609,
    },
    sameAs: ["https://www.tripadvisor.com"],
    checkinTime: "14:00",
    checkoutTime: "12:00",
    numberOfRooms: 9,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Breakfast included", value: true },
      { "@type": "LocationFeatureSpecification", name: "Garden", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
    ],
    image: "https://alestaotel.com/og-image.jpg",
    priceRange: "$$",
  };
}

export function roomSchema(room: Room, locale: string) {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: isEn ? room.nameEn : room.nameTr,
    description: isEn ? room.descriptionEn : room.descriptionTr,
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: room.capacity,
    },
    amenityFeature: (isEn ? room.featuresEn : room.features).map((f) => ({
      "@type": "LocationFeatureSpecification",
      name: f,
      value: true,
    })),
    image: room.images[0],
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
