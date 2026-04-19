import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getRoomBySlug, rooms } from "@/data/rooms";
import { roomSchema, breadcrumbSchema } from "@/lib/schema";

export async function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return {};
  const isEn = locale === "en";
  const name = isEn ? room.nameEn : room.nameTr;
  const desc = isEn ? room.shortDescEn : room.shortDescTr;
  const base = isEn ? "https://alestaotel.com/en" : "https://alestaotel.com";

  return {
    title: `${name} | Alesta Otel Bozcaada`,
    description: `${desc} — Alesta Otel Bozcaada.`,
    openGraph: {
      title: name,
      description: desc,
      images: [{ url: room.images[0], width: 1200, height: 800, alt: name }],
    },
    alternates: {
      canonical: `${base}/odalar/${slug}`,
    },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const isEn = locale === "en";
  const t = await getTranslations({ locale, namespace: "rooms" });
  const name = isEn ? room.nameEn : room.nameTr;
  const desc = isEn ? room.descriptionEn : room.descriptionTr;
  const featureList = isEn ? room.featuresEn : room.features;

  const roomLdJson = roomSchema(room, locale);
  const breadcrumb = breadcrumbSchema([
    { name: "Ana Sayfa", url: "https://alestaotel.com" },
    { name: isEn ? "Rooms" : "Odalar", url: `https://alestaotel.com/odalar` },
    { name, url: `https://alestaotel.com/odalar/${slug}` },
  ]);

  const whatsappMsg = encodeURIComponent(
    `Merhaba, ${name} odası için rezervasyon yapmak istiyorum.`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roomLdJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <div className="pt-20">
        {/* Hero image */}
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <Image
            src={room.images[0]}
            alt={name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
          <div className="absolute bottom-8 left-0 right-0 px-4 sm:px-8">
            <div className="max-w-4xl mx-auto">
              <Link
                href={isEn ? "/en/odalar" : "/odalar"}
                className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-3 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {t("pageTitle")}
              </Link>
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-white">{name}</h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="md:col-span-2">
              {/* Image gallery thumbnails */}
              {room.images.length > 1 && (
                <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
                  {room.images.map((img, i) => (
                    <div key={i} className="relative w-28 h-20 shrink-0 rounded-xl overflow-hidden">
                      <Image
                        src={img}
                        alt={`${name} ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </div>
                  ))}
                </div>
              )}

              <p className="text-gray-600 leading-relaxed text-base mb-8">{desc}</p>

              {/* Features */}
              <h2 className="text-xl font-display font-semibold text-navy mb-4">{t("features")}</h2>
              <div className="grid grid-cols-2 gap-3">
                {featureList.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-5 h-5 bg-seafoam rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {feat}
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="sticky top-24 bg-seafoam rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm text-navy/70">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Maks. {room.capacity} {t("capacity")}</span>
                </div>

                <hr className="border-ocean/20" />

                <p className="text-sm text-navy/80 font-medium">
                  Rezervasyon için bize WhatsApp veya telefonla ulaşın:
                </p>

                <a
                  href={`https://wa.me/905363179275?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {t("reserve")}
                </a>

                <a
                  href="tel:+902866978685"
                  className="flex items-center justify-center gap-2 w-full bg-ocean hover:bg-navy text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  (0286) 697 86 85
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
