import { motion } from 'framer-motion';
import { Instagram, Facebook, MapPin, Clock, Phone, Heart, Coffee } from 'lucide-react';
import { business, about, menu, gallery, nav } from '../../data/content';
import WhatsAppButton from '../../shared/WhatsAppButton';

const fade = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: 'easeOut' },
};

// Decorative SVG scribble
const Scribble = ({ className = '' }) => (
  <svg viewBox="0 0 200 20" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M5 15 Q 30 0, 60 10 T 120 10 T 195 8" />
  </svg>
);

export default function VariantB() {
  return (
    <div className="bg-b-cream text-b-cocoa font-dm overflow-x-hidden">
      {/* NAV */}
      <header className="sticky top-0 z-30 bg-b-cream/90 backdrop-blur border-b-2 border-dashed border-b-cocoa/15">
        <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-fraunces italic text-2xl">
            <Coffee className="w-5 h-5 text-b-terracotta" />
            Tacita
          </a>
          <ul className="hidden md:flex gap-7 text-sm">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-b-terracotta transition">{n.label}</a></li>
            ))}
          </ul>
          <WhatsAppButton className="text-sm bg-b-terracotta text-b-cream px-5 py-2 rounded-full hover:bg-b-cocoa transition shadow-sm">
            Reservar
          </WhatsAppButton>
        </nav>
      </header>

      {/* MARQUEE */}
      <div className="bg-b-cocoa text-b-cream overflow-hidden py-3 border-b border-b-honey/30">
        <div className="flex gap-12 animate-[scroll_30s_linear_infinite] whitespace-nowrap font-caveat text-2xl">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              ☕ Café de especialidad
              <span className="text-b-honey">✦</span>
              Vista al río
              <span className="text-b-honey">✦</span>
              Bocoles huastecos
              <span className="text-b-honey">✦</span>
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>

      {/* HERO */}
      <section id="top" className="relative max-w-6xl mx-auto px-5 pt-16 md:pt-20 pb-20 md:pb-28">
        <div className="absolute top-10 right-5 hidden md:block rotate-12 bg-b-honey text-b-cocoa px-4 py-2 rounded-full text-sm font-caveat text-xl shadow-md">
          ★ 4.6 en Google
        </div>
        <motion.div {...fade} className="max-w-3xl">
          <p className="font-caveat text-3xl text-b-terracotta">Tuxpan, Veracruz</p>
          <h1 className="mt-2 font-fraunces italic text-5xl md:text-7xl lg:text-8xl leading-[1] text-b-cocoa">
            Café <span className="text-b-terracotta">caliente</span>,<br />
            casa <span className="underline decoration-b-honey decoration-4 underline-offset-4">cariñosa</span>.
          </h1>
          <Scribble className="w-48 text-b-honey mt-4" />
          <p className="mt-6 text-lg max-w-xl text-b-cocoa/80">
            {about.short}
          </p>
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <WhatsAppButton className="bg-b-cocoa text-b-cream px-7 py-3 rounded-full text-sm hover:bg-b-terracotta transition shadow-md">
              Reservar mesa
            </WhatsAppButton>
            <a href="#menu" className="font-caveat text-2xl text-b-terracotta hover:text-b-cocoa">
              ver el menú →
            </a>
          </div>
        </motion.div>

        <motion.div {...fade} transition={{ ...fade.transition, delay: 0.2 }} className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden rotate-[-2deg] shadow-lg">
            <img src={gallery[0].src} alt={gallery[0].alt} className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden rotate-[1deg] mt-6 shadow-lg">
            <img src={gallery[1].src} alt={gallery[1].alt} className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden rotate-[3deg] hidden md:block shadow-lg">
            <img src={gallery[2].src} alt={gallery[2].alt} className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="bg-b-sage/20 py-20 md:py-28 relative">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
          <motion.div {...fade}>
            <p className="font-caveat text-3xl text-b-terracotta">Quiénes somos</p>
            <h2 className="font-fraunces italic text-4xl md:text-5xl mt-2 leading-tight">
              Todo lo que servimos<br />
              se siente hecho a mano.
            </h2>
            <p className="mt-6 text-b-cocoa/80 leading-relaxed">{about.long}</p>
          </motion.div>
          <motion.div {...fade} className="grid grid-cols-2 gap-4">
            {about.highlights.map((h, i) => (
              <div key={h.title} className={`bg-b-cream p-5 rounded-2xl shadow-md ${i % 2 ? 'mt-6' : ''} border border-b-honey/30`}>
                <Heart className="w-5 h-5 text-b-terracotta mb-2" />
                <h3 className="font-fraunces italic text-xl">{h.title}</h3>
                <p className="text-sm mt-1 text-b-cocoa/70">{h.body}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="max-w-6xl mx-auto px-5 py-20 md:py-28">
        <motion.div {...fade} className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-caveat text-3xl text-b-terracotta">Del menú</p>
          <h2 className="font-fraunces italic text-4xl md:text-5xl mt-2 leading-tight">
            Lo que la gente pide otra vez.
          </h2>
          <Scribble className="w-32 text-b-honey mx-auto mt-4" />
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {menu.map((item, i) => (
            <motion.article
              key={item.name}
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.06 }}
              className="bg-b-cream rounded-3xl overflow-hidden shadow-md border border-b-honey/20 hover:-translate-y-1 transition-transform"
            >
              <div className="aspect-[5/4] overflow-hidden">
                <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-fraunces italic text-2xl">{item.name}</h3>
                <p className="mt-2 text-sm text-b-cocoa/70 leading-relaxed">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* GALERIA */}
      <section className="bg-b-terracotta/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <motion.div {...fade} className="mb-10 text-center">
            <p className="font-caveat text-3xl text-b-terracotta">El día a día</p>
            <h2 className="font-fraunces italic text-4xl md:text-5xl mt-2">Postales caseras.</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
            {gallery.map((g, i) => (
              <motion.div
                key={g.src}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.05 }}
                className={`overflow-hidden rounded-2xl shadow-md ${i % 2 ? 'rotate-[-1deg]' : 'rotate-[1deg]'} aspect-square`}
              >
                <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VISITANOS */}
      <section id="visitanos" className="max-w-6xl mx-auto px-5 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div {...fade} className="space-y-5">
            <p className="font-caveat text-3xl text-b-terracotta">Pasa a vernos</p>
            <h2 className="font-fraunces italic text-4xl md:text-5xl leading-tight">
              Centro de Tuxpan,<br /> junto al río.
            </h2>
            <ul className="space-y-3 mt-4 text-b-cocoa/80">
              <li className="flex gap-3"><MapPin className="w-5 h-5 text-b-terracotta shrink-0 mt-0.5" /><span>{business.address}</span></li>
              <li className="flex gap-3"><Clock className="w-5 h-5 text-b-terracotta shrink-0 mt-0.5" /><span>{business.hours}</span></li>
              <li className="flex gap-3"><Phone className="w-5 h-5 text-b-terracotta shrink-0 mt-0.5" /><a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></li>
            </ul>
          </motion.div>
          <motion.div {...fade}>
            <iframe
              title="Mapa Tacita Café"
              src={business.mapsEmbed}
              className="w-full aspect-square rounded-3xl border-2 border-dashed border-b-honey/50 shadow-md"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* RESERVAR */}
      <section id="reservar" className="bg-b-cocoa text-b-cream">
        <div className="max-w-3xl mx-auto px-5 py-20 md:py-28 text-center">
          <motion.div {...fade}>
            <p className="font-caveat text-3xl text-b-honey">te esperamos</p>
            <h2 className="font-fraunces italic text-4xl md:text-6xl leading-tight mt-2">
              Aparta tu mesa,<br />nos hacemos cargo.
            </h2>
            <WhatsAppButton className="inline-block mt-10 bg-b-terracotta text-b-cream px-8 py-4 rounded-full text-base hover:bg-b-honey hover:text-b-cocoa transition shadow-lg">
              Reservar por WhatsApp
            </WhatsAppButton>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-b-cream border-t-2 border-dashed border-b-honey/30">
        <div className="max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-fraunces italic text-2xl">Tacita Café</p>
            <p className="mt-2 text-b-cocoa/60">{business.addressShort}</p>
          </div>
          <div>
            <p className="font-caveat text-2xl text-b-terracotta">contacto</p>
            <p className="mt-1">{business.phoneDisplay}</p>
            <p className="text-b-cocoa/70">{business.hoursShort}</p>
          </div>
          <div className="flex gap-4 md:justify-end items-start">
            <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-b-terracotta"><Instagram className="w-5 h-5" /></a>
            <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-b-terracotta"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>
        <p className="text-center text-xs text-b-cocoa/40 pb-6">
          © {new Date().getFullYear()} Tacita Café · Hecho con cariño en Tuxpan
        </p>
      </footer>
    </div>
  );
}
