import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { rooms } from "@/data/rooms";
import RoomCard from "@/components/rooms/RoomCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Our Rooms" : "Odalarımız",
    description: isEn
      ? "Explore our 9 unique rooms at Alesta Hotel Bozcaada. Each room is decorated with care, with breakfast included."
      : "Alesta Otel Bozcaada'nın 9 eşsiz odası. Hepsi kahvaltı dahil, özel banyo ve klimayla donatılmıştır.",
    alternates: {
      canonical: isEn
        ? "https://alestaotel.com/en/odalar"
        : "https://alestaotel.com/odalar",
    },
  };
}

export default async function RoomsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "rooms" });

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-ocean py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl font-display font-bold mb-4">{t("pageTitle")}</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">{t("pageSubtitle")}</p>
        </div>
      </div>

      {/* Wave */}
      <div className="overflow-hidden -mt-1">
        <svg viewBox="0 0 1440 50" className="w-full fill-white" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,50 L0,50 Z" />
        </svg>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}
