"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ayşe K.",
    location: "İstanbul",
    rating: 5,
    text: "Muhteşem bir deneyimdi. Meral Hanım ve ailesi bizi gerçekten evimizde gibi hissettirdi. Kahvaltılar inanılmaz lezzetliydi. Mutlaka tekrar geleceğiz!",
    source: "TripAdvisor",
    initial: "AK",
  },
  {
    name: "Marco & Laura",
    location: "Italy",
    rating: 5,
    text: "The most charming boutique hotel we've ever stayed in. The sea views from the balcony, the delicious breakfast, and the warm family hospitality made our Bozcaada trip unforgettable.",
    source: "Google",
    initial: "ML",
  },
  {
    name: "Mehmet T.",
    location: "Ankara",
    rating: 5,
    text: "Bozcaada'ya her yıl geliyoruz ve Alesta'yı bulmak gerçekten büyük şans. Doğal, samimi ve huzurlu. Şehrin gürültüsünden uzaklaşmak için birebir.",
    source: "TripAdvisor",
    initial: "MT",
  },
  {
    name: "Zeynep & Ali",
    location: "İzmir",
    rating: 5,
    text: "Balayı için tercih ettik. Harika karar! Özel bahçe, deniz sesi, ev yapımı kahvaltı... Daha fazlasını istemek mümkün değil. Teşekkürler Meral Hanım!",
    source: "Google",
    initial: "ZA",
  },
];

export default function TestimonialsSection() {
  const t = useTranslations("testimonials");

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0B1F35 0%, #122744 50%, #1565C0 100%)" }}>
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-turquoise/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-turquoise-light font-semibold text-sm uppercase tracking-widest mb-4">
            {t("eyebrow")}
          </span>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            {t("title")}
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white/8 backdrop-blur-sm border border-white/12 rounded-3xl p-6 hover:bg-white/14 hover:border-white/20 transition-all duration-300"
            >
              {/* Quote mark */}
              <div className="text-turquoise-light/40 text-6xl font-display leading-none mb-2 select-none">&ldquo;</div>

              <p className="text-white/85 text-sm leading-relaxed mb-6">
                {item.text}
              </p>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-gold-light" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-turquoise to-ocean flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {item.initial}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{item.name}</div>
                  <div className="text-white/45 text-xs">{item.location} · {item.source}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <div className="flex items-center gap-4 glass rounded-full px-8 py-4">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((i) => (
                <svg key={i} className="w-5 h-5 text-gold-light" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <div className="text-white/90 text-sm font-semibold">5.0 — Mükemmel</div>
            <div className="w-px h-4 bg-white/20" />
            <div className="text-white/60 text-sm">TripAdvisor & Google</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
