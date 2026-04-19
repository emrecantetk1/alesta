"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { Room } from "@/data/rooms";

interface Props {
  room: Room;
}

export default function RoomCard({ room }: Props) {
  const locale = useLocale();
  const t = useTranslations("rooms");
  const isEn = locale === "en";

  const name = isEn ? room.nameEn : room.nameTr;
  const desc = isEn ? room.shortDescEn : room.shortDescTr;
  const features = isEn ? room.featuresEn : room.features;

  const whatsappMsg = encodeURIComponent(
    `Merhaba, ${name} odası hakkında bilgi almak istiyorum.`
  );

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100/80 transition-shadow duration-400"
    >
      {/* Image */}
      <Link href={`/odalar/${room.slug}`} className="block relative h-60 overflow-hidden">
        <Image
          src={room.image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Capacity badge */}
        <div className="absolute top-4 right-4 glass text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {room.capacity}
        </div>
      </Link>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-navy mb-2 group-hover:text-ocean transition-colors duration-200">
          {name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {desc}
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {features.slice(0, 3).map((feat) => (
            <span
              key={feat}
              className="text-xs bg-seafoam text-ocean px-2.5 py-1 rounded-full font-medium"
            >
              {feat}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2.5">
          <Link
            href={`/odalar/${room.slug}`}
            className="flex-1 text-center text-sm font-semibold bg-navy text-white rounded-full py-2.5 hover:bg-ocean transition-colors duration-200"
          >
            {t("viewDetail")}
          </Link>
          <a
            href={`https://wa.me/905363179275?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors duration-200 shrink-0 shadow-sm hover:shadow-md"
            aria-label="WhatsApp"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
