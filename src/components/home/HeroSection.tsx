"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* ── Background ──────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #0B1F35 0%, #0e2d54 30%, #0d3d6e 55%, #0a5a7a 78%, #0097A7 100%)",
        }}
      />

      {/* Radial glow spots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full opacity-25"
          style={{
            width: 700, height: 700,
            right: "-15%", top: "-20%",
            background: "radial-gradient(circle, #00BCD4 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full opacity-20"
          style={{
            width: 500, height: 500,
            left: "-10%", bottom: "0%",
            background: "radial-gradient(circle, #1565C0 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Animated wave rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-white/8"
            style={{
              width:  300 + i * 220,
              height: 300 + i * 220,
              right:  `-${i * 60}px`,
              top:    `${-50 + i * 30}px`,
            }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.06, 0.12, 0.06] }}
            transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { w: 4, h: 4, x: "15%", y: "25%", delay: 0 },
          { w: 6, h: 6, x: "70%", y: "15%", delay: 1.2 },
          { w: 3, h: 3, x: "85%", y: "60%", delay: 0.6 },
          { w: 5, h: 5, x: "30%", y: "75%", delay: 1.8 },
          { w: 4, h: 4, x: "55%", y: "45%", delay: 0.3 },
        ].map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-turquoise-light/30"
            style={{ width: p.w, height: p.h, left: p.x, top: p.y }}
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4 + i * 0.7, repeat: Infinity, delay: p.delay }}
          />
        ))}
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" style={{ display: "block" }}>
          <path d="M0,50 C240,90 480,10 720,50 C960,90 1200,10 1440,50 L1440,80 L0,80 Z" fill="rgba(255,255,255,0.06)" />
          <path d="M0,60 C360,20 720,80 1080,50 C1260,36 1380,60 1440,65 L1440,80 L0,80 Z" fill="rgba(255,255,255,0.04)" />
          <path d="M0,80 L1440,80 L1440,72 C1100,60 740,90 400,70 C220,63 80,74 0,80 Z" fill="white" />
        </svg>
      </div>

      {/* ── Content ──────────────────────────────────── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2.5 mb-7"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-turquoise-light opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-turquoise-light" />
              </span>
              <span className="glass text-white/90 text-xs font-semibold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full">
                {t("badge")}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.05] mb-6"
            >
              <span className="text-white">{t("title")}</span>
              <br />
              <span className="gradient-text">{t("titleHighlight")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-white/65 text-lg leading-relaxed max-w-lg mb-10"
            >
              {t("subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              {/* Primary CTA – WhatsApp */}
              <a
                href="https://wa.me/905363179275?text=Merhaba%2C%20Alesta%20Otel%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2.5 bg-white text-navy font-semibold px-7 py-4 rounded-2xl shadow-xl shadow-black/25 hover:shadow-2xl hover:scale-105 transition-all duration-300 text-base"
              >
                <span className="flex h-2.5 w-2.5 relative shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t("cta_whatsapp")}
              </a>

              {/* Secondary – Phone */}
              <a
                href="tel:+902866978685"
                className="flex items-center justify-center gap-2.5 glass text-white font-semibold px-7 py-4 rounded-2xl hover:bg-white/20 transition-all duration-300 text-base"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {t("cta_call")}
              </a>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-6 mt-10"
            >
              {[
                { num: "9", label: "Oda" },
                { num: "2009", label: "Yılından Beri" },
                { num: "5★", label: "TripAdvisor" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-display font-bold text-white">{s.num}</div>
                  <div className="text-white/50 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating card */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="animate-float">
              {/* Main card */}
              <div className="glass rounded-3xl p-7 shadow-2xl">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-widest">Bozcaada, Çanakkale</span>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className="w-3.5 h-3.5 text-gold-light" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Visual: stylized hotel illustration */}
                <div
                  className="w-full rounded-2xl mb-5 overflow-hidden"
                  style={{ height: 200, background: "linear-gradient(135deg, #0d3d6e 0%, #0a5a7a 50%, #0097A7 100%)" }}
                >
                  <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                    {/* Sea */}
                    <defs>
                      <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0097A7" stopOpacity="0.6"/>
                        <stop offset="100%" stopColor="#0B1F35" stopOpacity="0.9"/>
                      </linearGradient>
                    </defs>
                    <rect width="400" height="200" fill="url(#seaGrad)"/>
                    {/* Waves */}
                    <path d="M0,130 Q50,120 100,130 Q150,140 200,130 Q250,120 300,130 Q350,140 400,130 L400,200 L0,200 Z" fill="rgba(0,151,167,0.3)"/>
                    <path d="M0,145 Q60,135 120,145 Q180,155 240,145 Q300,135 360,145 Q390,150 400,148 L400,200 L0,200 Z" fill="rgba(11,31,53,0.5)"/>
                    {/* Building */}
                    <rect x="140" y="60" width="120" height="100" rx="4" fill="white" opacity="0.15"/>
                    <rect x="150" y="40" width="100" height="25" rx="2" fill="white" opacity="0.2"/>
                    {/* Windows */}
                    {[0,1,2].map(row => [0,1,2,3].map(col => (
                      <rect key={`${row}-${col}`} x={155 + col*22} y={70 + row*22} width={10} height={12} rx="1" fill="rgba(0,188,212,0.6)"/>
                    )))}
                    {/* Moon/sun */}
                    <circle cx="340" cy="40" r="22" fill="rgba(249,168,37,0.15)" />
                    <circle cx="340" cy="40" r="14" fill="rgba(249,168,37,0.25)" />
                    <circle cx="340" cy="40" r="8"  fill="rgba(249,168,37,0.5)" />
                    {/* Stars */}
                    {[[30,20],[70,35],[310,25],[370,60],[50,60]].map(([x,y],i) => (
                      <circle key={i} cx={x} cy={y} r="1.5" fill="white" opacity={0.6}/>
                    ))}
                  </svg>
                </div>

                <div className="font-display text-xl font-bold text-white mb-1">Alesta Otel</div>
                <p className="text-white/55 text-sm mb-5 leading-relaxed">
                  Denize sıfır, 9 butik oda — balkon kahvaltısı dahil
                </p>

                <a
                  href="https://wa.me/905363179275?text=Merhaba%2C%20rezervasyon%20yapmak%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-turquoise-light/20 hover:bg-turquoise-light/30 border border-turquoise-light/30 text-turquoise-light font-semibold py-3 rounded-xl transition-all duration-200 text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Rezervasyon İçin Yaz
                </a>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-5 -left-5 glass rounded-2xl px-4 py-3 shadow-xl"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-white text-xs font-bold">Müsait</div>
                    <div className="text-white/60 text-xs">Hemen rezervasyon</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-white/60 rounded-full" />
        </motion.div>
        <span className="text-white/30 text-[10px] uppercase tracking-widest">{t("scroll")}</span>
      </motion.div>
    </section>
  );
}
