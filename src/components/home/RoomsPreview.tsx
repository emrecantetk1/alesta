"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import RoomCard from "@/components/rooms/RoomCard";
import { getFeaturedRooms } from "@/data/rooms";

export default function RoomsPreview() {
  const t = useTranslations("rooms");
  const locale = useLocale();
  const featured = getFeaturedRooms();

  return (
    <section className="py-28 bg-sand relative overflow-hidden">
      {/* Subtle decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 right-0 w-[600px] h-[600px] bg-white/60 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-block text-turquoise font-semibold text-sm uppercase tracking-widest mb-3">
              {locale === "tr" ? "Konaklamak İçin" : "For Your Stay"}
            </span>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-navy">
              {t("title")}
            </h2>
          </div>
          <p className="text-gray-500 text-lg max-w-md leading-relaxed lg:text-right">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Room cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.slice(0, 3).map((room, i) => (
            <motion.div
              key={room.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <RoomCard room={room} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14"
        >
          <Link
            href="/odalar"
            className="inline-flex items-center gap-3 bg-navy hover:bg-ocean text-white font-semibold px-10 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-navy/20 group"
          >
            {t("viewAll")}
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
