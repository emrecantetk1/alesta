import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Gallery" : "Galeri",
    description: isEn
      ? "Photo gallery of Alesta Hotel Bozcaada — rooms, garden, and Bozcaada views."
      : "Alesta Otel Bozcaada galeri — odalar, bahçe ve Bozcaada manzaraları.",
  };
}

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    alt: "Deniz manzaralı oda",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    alt: "Küp Bağı odası",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80",
    alt: "Oda iç görünümü",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600&q=80",
    alt: "Banyo",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80",
    alt: "İspanyol İzbarço",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    alt: "Deniz Rüzgârı Süiti",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80",
    alt: "Kelepçe Bağı odası",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80",
    alt: "Oda detay",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    alt: "Bozcaada manzarası",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    alt: "Otel odası",
    span: "",
  },
];

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy to-turquoise py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl font-display font-bold mb-4">{t("title")}</h1>
          <p className="text-white/80 text-lg">{t("subtitle")}</p>
        </div>
      </div>

      {/* Wave */}
      <div className="overflow-hidden -mt-1">
        <svg viewBox="0 0 1440 50" className="w-full fill-white" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,50 L0,50 Z" />
        </svg>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden group ${img.span || ""}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
