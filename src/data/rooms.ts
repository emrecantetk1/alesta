export interface Room {
  slug: string;
  nameTr: string;
  nameEn: string;
  descriptionTr: string;
  descriptionEn: string;
  shortDescTr: string;
  shortDescEn: string;
  capacity: number;
  features: string[];
  featuresEn: string[];
  image: string;
  images: string[];
  featured?: boolean;
}

export const rooms: Room[] = [
  {
    slug: "marsibet-cevizi",
    nameTr: "Marsibet Cevizi",
    nameEn: "Marsibet Walnut",
    shortDescTr: "Deniz manzaralı, geniş balkonlu özel oda",
    shortDescEn: "Private room with sea view and spacious balcony",
    descriptionTr:
      "Bozcaada'nın eşsiz deniz manzarasına açılan geniş balkonu ile Marsibet Cevizi odası, romantik bir kaçamak için ideal. Ahşap detaylar ve deniz mavisiyle bezeli iç tasarımı ile kendinizi hemen evinizde hissedeceksiniz.",
    descriptionEn:
      "Marsibet Walnut room opens onto a wide balcony with unparalleled sea views of Bozcaada, ideal for a romantic getaway. With wooden details and a sea blue interior, you'll feel right at home.",
    capacity: 2,
    features: ["Deniz manzarası", "Geniş balkon", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi"],
    featuresEn: ["Sea view", "Wide balcony", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "kup-bagi",
    nameTr: "Küp Bağı",
    nameEn: "Küp Vineyard",
    shortDescTr: "Bağ manzaralı, huzurlu ve ferah oda",
    shortDescEn: "Peaceful room with vineyard view",
    descriptionTr:
      "Bozcaada'nın ünlü bağlarına bakan Küp Bağı odası, şarap adanın ruhunu yaşatır. Doğal ahşap mobilyalar ve samimi atmosferiyle sessizliğe çekilmek isteyenler için mükemmel bir tercih.",
    descriptionEn:
      "Küp Vineyard room faces Bozcaada's famous vineyards, breathing the spirit of the wine island. Natural wooden furniture and a warm atmosphere make it perfect for those seeking tranquility.",
    capacity: 2,
    features: ["Bağ manzarası", "Balkon", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi"],
    featuresEn: ["Vineyard view", "Balcony", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "doblin-izbarco",
    nameTr: "Doblin İzbarço",
    nameEn: "Doblin İzbarço",
    shortDescTr: "Geleneksel Bozcaada mimarisiyle donatılmış oda",
    shortDescEn: "Room decorated with traditional Bozcaada architecture",
    descriptionTr:
      "Doblin İzbarço odası, geleneksel Bozcaada ev mimarisinin en güzel örneklerini barındırır. Taş duvarlar ve ahşap tavan detayları ile adanın tarihi dokusuna dalmak için ideal.",
    descriptionEn:
      "Doblin İzbarço room features the finest examples of traditional Bozcaada home architecture. Stone walls and wooden ceiling details make it ideal for immersing yourself in the island's historical fabric.",
    capacity: 2,
    features: ["Bahçe görünümü", "Teras", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi"],
    featuresEn: ["Garden view", "Terrace", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    ],
  },
  {
    slug: "ispanyol-izbarco",
    nameTr: "İspanyol İzbarço",
    nameEn: "Spanish İzbarço",
    shortDescTr: "Akdeniz ferahlığı taşıyan aydınlık oda",
    shortDescEn: "Bright room with Mediterranean freshness",
    descriptionTr:
      "İspanyol mimarisinden ilham alan İzbarço odası, beyaz ve mavi tonlarıyla Akdeniz ruhunu içine taşır. Sabah güneşini balkonda yakalayan bu oda, günün en güzel başlangıcını sunar.",
    descriptionEn:
      "The Spanish-inspired İzbarço room brings the Mediterranean spirit indoors with white and blue tones. Catching the morning sun on the balcony, this room offers the most beautiful start to the day.",
    capacity: 2,
    features: ["Balkon", "Deniz manzarası", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi"],
    featuresEn: ["Balcony", "Sea view", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "tek-izbarco",
    nameTr: "Tek İzbarço",
    nameEn: "Single İzbarço",
    shortDescTr: "Yalnız gezginler için dingin, konforlu oda",
    shortDescEn: "Peaceful, comfortable room for solo travelers",
    descriptionTr:
      "Tek kişilik kaçamaklar için tasarlanan Tek İzbarço, küçük ama verimli alanı ve samimi atmosferiyle sizi sarmalar. Okumak, dinlenmek ve Bozcaada'yı keşfetmek için mükemmel bir üs.",
    descriptionEn:
      "Designed for solo getaways, Tek İzbarço embraces you with its compact but efficient space and warm atmosphere. The perfect base for reading, resting, and exploring Bozcaada.",
    capacity: 1,
    features: ["Bahçe görünümü", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi"],
    featuresEn: ["Garden view", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    ],
  },
  {
    slug: "elincesi-cevizi",
    nameTr: "Elincesi Cevizi",
    nameEn: "Elincesi Walnut",
    shortDescTr: "Bahçe koltuklarıyla özel terasa sahip butik oda",
    shortDescEn: "Boutique room with private terrace and garden chairs",
    descriptionTr:
      "Elincesi Cevizi odası, özel terasında iki kişilik bahçe koltuklarıyla ikramda bulunur. Sabah kahvaltısını açık havada yapmak için en romantik seçenek.",
    descriptionEn:
      "Elincesi Walnut room treats you to a private terrace with two garden chairs. The most romantic choice for having breakfast outdoors.",
    capacity: 2,
    features: ["Özel teras", "Bahçe görünümü", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi"],
    featuresEn: ["Private terrace", "Garden view", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=80",
    ],
  },
  {
    slug: "anele-bagi",
    nameTr: "Anele Bağı",
    nameEn: "Anele Vineyard",
    shortDescTr: "Üzüm bağlarına komşu, sabah sisleri büyüleyen oda",
    shortDescEn: "Room neighboring vineyards, enchanting in morning mist",
    descriptionTr:
      "Anele Bağı odası, şafak vakti üzüm bağlarının üzerine çöken sis perdesini seyredeceğiniz eşsiz bir manzara sunar. Doğayla iç içe dinginlik arayanlar için biçilmiş kaftan.",
    descriptionEn:
      "Anele Vineyard room offers unparalleled views of morning mist settling over the vineyards at dawn. Tailor-made for those seeking tranquility close to nature.",
    capacity: 2,
    features: ["Bağ manzarası", "Balkon", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi"],
    featuresEn: ["Vineyard view", "Balcony", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
    ],
  },
  {
    slug: "kelepce-bagi",
    nameTr: "Kelepçe Bağı",
    nameEn: "Kelepçe Vineyard",
    shortDescTr: "Özel girişli, mahremiyet odaklı prestij odası",
    shortDescEn: "Prestige room with private entrance for ultimate privacy",
    descriptionTr:
      "Kelepçe Bağı, otelin en özel odası. Bağımsız girişi, geniş alanı ve özel bahçesiyle tam anlamıyla bir ev konforunu yaşarsınız. Balayı veya özel kutlamalar için ideal.",
    descriptionEn:
      "Kelepçe Vineyard is the hotel's most exclusive room. With its independent entrance, spacious layout, and private garden, you experience true home comfort. Ideal for honeymoons or special celebrations.",
    capacity: 2,
    features: ["Özel giriş", "Özel bahçe", "Bağ manzarası", "Klima", "Kahvaltı dahil", "Özel banyo", "Wi-Fi", "Mini buzdolabı"],
    featuresEn: ["Private entrance", "Private garden", "Vineyard view", "Air conditioning", "Breakfast included", "Private bathroom", "Wi-Fi", "Mini fridge"],
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    ],
  },
  {
    slug: "deniz-ruzgari",
    nameTr: "Deniz Rüzgârı",
    nameEn: "Sea Breeze",
    shortDescTr: "Rüzgârın okşadığı, açık deniz manzaralı süit oda",
    shortDescEn: "Suite with open sea views caressed by the breeze",
    descriptionTr:
      "Deniz Rüzgârı Süiti, Alesta Otel'in en geniş ve en lüks konaklama seçeneği. Panoramik deniz manzarası, ayrı oturma alanı ve özenle seçilmiş mobilyalarla size olağanüstü bir deneyim sunuyor.",
    descriptionEn:
      "Sea Breeze Suite is Alesta Hotel's most spacious and luxurious accommodation. With panoramic sea views, a separate sitting area, and carefully selected furnishings, it offers you an extraordinary experience.",
    capacity: 2,
    features: ["Panoramik deniz manzarası", "Ayrı oturma alanı", "Geniş balkon", "Klima", "Kahvaltı dahil", "Jacuzzi", "Wi-Fi", "Mini bar"],
    featuresEn: ["Panoramic sea view", "Separate sitting area", "Wide balcony", "Air conditioning", "Breakfast included", "Jacuzzi", "Wi-Fi", "Mini bar"],
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=80",
    ],
    featured: true,
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}

export function getFeaturedRooms(): Room[] {
  return rooms.filter((r) => r.featured);
}
