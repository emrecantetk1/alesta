import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Bozcaada" : "Bozcaada",
    description: isEn
      ? "Discover Bozcaada: crystal beaches, vineyards, historic castle, and Greek village texture. All near Alesta Hotel."
      : "Bozcaada'yı keşfedin: berrak plajlar, üzüm bağları, tarihi kale ve Rum köy dokusu. Hepsi Alesta Otel'e yakın.",
  };
}

const attractions = [
  {
    icon: "🏖️",
    titleTr: "Plajlar",
    titleEn: "Beaches",
    descTr: "Ayazma, Habbele ve Polente plajları Bozcaada'nın en güzel koylarıdır. Berrak Ege suyu ve doğal kum.",
    descEn: "Ayazma, Habbele, and Polente beaches are Bozcaada's most beautiful coves. Crystal Aegean water and natural sand.",
  },
  {
    icon: "🍇",
    titleTr: "Üzüm Bağları & Şarap",
    titleEn: "Vineyards & Wine",
    descTr: "Ada, Corvus ve Amadeus gibi yerel şaraplarıyla ünlüdür. Bağ turları ve şarap tadımları düzenlenmektedir.",
    descEn: "The island is famous for local wines like Corvus and Amadeus. Vineyard tours and wine tastings are organized.",
  },
  {
    icon: "🏰",
    titleTr: "Tarihi Kale",
    titleEn: "Historic Castle",
    descTr: "15. yüzyıldan kalma Bozcaada Kalesi adanın simgesidir. İçinden Ege'nin panoramik manzarasını seyredebilirsiniz.",
    descEn: "Bozcaada Castle from the 15th century is the island's symbol. From inside you can enjoy panoramic Aegean views.",
  },
  {
    icon: "🏘️",
    titleTr: "Rum Köy Dokusu",
    titleEn: "Greek Village Texture",
    descTr: "Renkli ahşap panjurlar, dar taş sokaklar ve çiçekli balkonlarla dolu büyüleyici köy. Fotoğraf cenneti.",
    descEn: "Charming village full of colorful wooden shutters, narrow stone streets, and flower-covered balconies. A photographer's paradise.",
  },
  {
    icon: "🐟",
    titleTr: "Taze Deniz Ürünleri",
    titleEn: "Fresh Seafood",
    descTr: "Balık restoranları ve meyhanalerde taptaze ahtapot, midye ve balık tadabilirsiniz.",
    descEn: "You can taste the freshest octopus, mussels, and fish at fish restaurants and traditional taverns.",
  },
  {
    icon: "🌅",
    titleTr: "Gün Batımı Manzarası",
    titleEn: "Sunset Views",
    descTr: "Polente Feneri'nden veya kale surlarından seyredilen gün batımı, Bozcaada'nın en unutulmaz anlarından biridir.",
    descEn: "The sunset viewed from Polente Lighthouse or the castle walls is one of Bozcaada's most unforgettable moments.",
  },
];

export default async function BozcaadaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bozcaada" });
  const isEn = locale === "en";

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-turquoise to-ocean py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 800 400" className="w-full h-full">
            <circle cx="600" cy="100" r="200" fill="white" />
            <circle cx="100" cy="300" r="150" fill="white" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Çanakkale, Türkiye
          </span>
          <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-4">
            {t("pageTitle")}
          </h1>
          <p className="text-white/85 text-lg max-w-2xl mx-auto">{t("pageSubtitle")}</p>
        </div>
      </div>

      {/* Wave */}
      <div className="overflow-hidden -mt-1">
        <svg viewBox="0 0 1440 50" className="w-full fill-white" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,50 L0,50 Z" />
        </svg>
      </div>

      {/* Description */}
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-12 text-center">
        <p className="text-gray-600 text-lg leading-relaxed">{t("description")}</p>
      </div>

      {/* Attractions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((a, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-lg transition-shadow duration-300 hover:border-seafoam"
            >
              <div className="text-4xl mb-4">{a.icon}</div>
              <h3 className="font-display text-xl font-semibold text-navy mb-2">
                {isEn ? a.titleEn : a.titleTr}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {isEn ? a.descEn : a.descTr}
              </p>
            </div>
          ))}
        </div>

        {/* Getting there */}
        <div className="mt-16 bg-seafoam rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-display font-bold text-navy mb-6">
            {isEn ? "How to Get There" : "Nasıl Gidilir?"}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700 text-sm leading-relaxed">
            <div>
              <h3 className="font-semibold text-ocean mb-2">
                {isEn ? "By Car" : "Araçla"}
              </h3>
              <p>
                {isEn
                  ? "Drive to Geyikli or Yükyeri ferry port (Çanakkale). Take the ferry to Bozcaada. The ferry ride takes about 35 minutes."
                  : "Çanakkale'deki Geyikli veya Yükyeri feribot iskelesine araçla gidin. Bozcaada feribotuna binin. Geçiş yaklaşık 35 dakika sürer."}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ocean mb-2">
                {isEn ? "By Public Transport" : "Toplu Taşıma ile"}
              </h3>
              <p>
                {isEn
                  ? "Take a bus from Istanbul or Çanakkale to Geyikli. Then take the Gestaş ferry. Ferries run several times daily."
                  : "İstanbul veya Çanakkale'den Geyikli'ye otobüs ile gelin. Ardından Gestaş feribotuna binin. Günde birkaç sefer bulunmaktadır."}
              </p>
            </div>
          </div>
        </div>

        {/* Map embed */}
        <div className="mt-12 rounded-3xl overflow-hidden shadow-lg h-80">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12332.5!2d26.0609!3d39.8329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b4e0e7e0000001%3A0x0!2zQm96Y2FhZGE!5e0!3m2!1str!2str!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bozcaada Haritası"
          />
        </div>
      </div>
    </div>
  );
}
