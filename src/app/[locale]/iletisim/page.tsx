import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/ui/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Contact" : "İletişim",
    description: isEn
      ? "Contact Alesta Hotel Bozcaada for reservations. Phone, WhatsApp, or online form."
      : "Alesta Otel Bozcaada'ya rezervasyon için ulaşın. Telefon, WhatsApp veya çevrimiçi form.",
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  const isEn = locale === "en";

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-ocean to-navy py-20 px-4">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-display font-semibold text-navy mb-6">
                {isEn ? "Get in Touch" : "Bize Ulaşın"}
              </h2>

              {/* Contact cards */}
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-4 p-5 bg-seafoam rounded-2xl">
                  <div className="w-10 h-10 bg-ocean rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-navy text-sm mb-1">{t("address")}</div>
                    <div className="text-gray-600 text-sm">
                      Alay Bey Mah., Doğan Öz Cad. No:23
                      <br />
                      Bozcaada, Çanakkale 17680
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 p-5 bg-seafoam rounded-2xl">
                  <div className="w-10 h-10 bg-ocean rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-navy text-sm mb-1">{t("phone")}</div>
                    <a href="tel:+902866978685" className="text-ocean hover:underline text-sm block">
                      (0286) 697 86 85
                    </a>
                    <a href="tel:+905363179275" className="text-ocean hover:underline text-sm block">
                      (0536) 317 92 75
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/905363179275?text=Merhaba%2C%20Alesta%20Otel%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 bg-green-50 rounded-2xl hover:bg-green-100 transition-colors group"
                >
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-green-700 text-sm mb-1">WhatsApp</div>
                    <div className="text-green-600 text-sm group-hover:underline">
                      {isEn ? "Message us directly" : "Doğrudan mesaj gönderin"}
                    </div>
                  </div>
                </a>

                {/* Hours */}
                <div className="flex items-start gap-4 p-5 bg-seafoam rounded-2xl">
                  <div className="w-10 h-10 bg-ocean rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-navy text-sm mb-1">{t("hours")}</div>
                    <div className="text-gray-600 text-sm">{t("hoursValue")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
            <ContactForm />
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-lg h-80">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152!2d26.0609!3d39.8329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b4e0a000000001%3A0x1234!2sAlesta%20Otel!5e0!3m2!1str!2str!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Alesta Otel Haritası"
          />
        </div>
      </div>
    </div>
  );
}
