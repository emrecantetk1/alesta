import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { hotelSchema } from "@/lib/schema";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import RoomsPreview from "@/components/home/RoomsPreview";
import BozcaadaSection from "@/components/home/BozcaadaSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    title: isEn
      ? "Alesta Hotel Bozcaada | Boutique Hotel Near the Sea"
      : "Alesta Otel Bozcaada | Denize Yakın Butik Otel",
    description: isEn
      ? "Boutique family hotel in the heart of Bozcaada, Çanakkale. 9 unique rooms, homemade breakfast, steps from the sea. Serving since 2009."
      : "Bozcaada'nın kalbinde, denize yakın butik aile oteli. 9 eşsiz oda, ev yapımı kahvaltı. 2009'dan beri hizmetinizdeyiz.",
    alternates: {
      canonical: isEn ? "https://alestaotel.com/en" : "https://alestaotel.com",
      languages: {
        tr: "https://alestaotel.com",
        en: "https://alestaotel.com/en",
      },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;
  const schema = hotelSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HeroSection />
      <FeaturesSection />
      <RoomsPreview />
      <BozcaadaSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
