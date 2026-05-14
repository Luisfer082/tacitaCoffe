import { motion } from 'framer-motion';
import { Instagram, Facebook, MapPin, Clock, Phone, Star } from 'lucide-react';
import { business, about, menu, gallery, nav } from '../../data/content';
import WhatsAppButton from '../../shared/WhatsAppButton';

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: 'easeOut' },
};

export default function VariantA() {
  return (
    <div className="bg-a-cream text-a-cocoa font-inter">
      {/* NAV */}
      <header className="sticky top-0 z-30 bg-a-cream/85 backdrop-blur border-b border-a-cocoa/10">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="font-fraunces text-xl tracking-tight">
            Tacita<span className="text-a-olive">.</span>
          </a>
          <ul className="hidden md:flex gap-8 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-a-olive transition-colors">{n.label}</a>
              </li>
            ))}
          </ul>
          <WhatsAppButton className="text-sm border border-a-cocoa px-4 py-2 rounded-full hover:bg-a-cocoa hover:text-a-cream transition">
            Reservar
          </WhatsAppButton>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="max-w-6xl mx-auto px-6 pt-16 md:pt-28 pb-20 md:pb-32">
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <motion.div {...fade} className="md:col-span-7">
            <p className="text-xs tracking-[0.3em] uppercase text-a-olive">
              Tuxpan · Veracruz
            </p>
            <h1 className="mt-4 font-fraunces text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
              Una tacita.<br />
              <em className="text-a-olive">Una pausa.</em><br />
              El río enfrente.
            </h1>
            <p className="mt-8 max-w-md text-a-cocoa/70 leading-relaxed">
              {business.tagline} Café de especialidad, cocina huasteca y vista
              al río Tuxpan, todos los días desde las 7:30 AM.
            </p>
            <div className="mt-10 flex gap-4 items-center">
              <WhatsAppButton className="bg-a-cocoa text-a-cream px-7 py-3 rounded-full text-sm hover:bg-a-olive transition">
                Reservar mesa
              </WhatsAppButton>
              <a href="#menu" className="text-sm underline underline-offset-4 hover:text-a-olive">
                Ver menú
              </a>
            </div>
          </motion.div>
          <motion.div {...fade} transition={{ ...fade.transition, delay: 0.15 }} className="md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <img
                src={gallery[0].src}
                alt={gallery[0].alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-a-cocoa/60 italic">
              La terraza al amanecer, sobre el río Tuxpan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="border-y border-a-cocoa/10 bg-a-cream">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-12 gap-12">
          <motion.div {...fade} className="md:col-span-5">
            <p className="text-xs tracking-[0.3em] uppercase text-a-olive">Sobre nosotros</p>
            <h2 className="mt-4 font-fraunces text-4xl md:text-5xl leading-tight">
              Tuxpan se vive distinto desde una tacita caliente.
            </h2>
          </motion.div>
          <motion.div {...fade} className="md:col-span-7 space-y-6 text-a-cocoa/80 leading-relaxed">
            <p>{about.long}</p>
            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              {about.highlights.map((h) => (
                <div key={h.title} className="border-l border-a-olive pl-4">
                  <h3 className="font-fraunces text-lg">{h.title}</h3>
                  <p className="text-sm mt-1 text-a-cocoa/70">{h.body}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <motion.div {...fade} className="mb-12 md:mb-16 max-w-2xl">
          <p className="text-xs tracking-[0.3em] uppercase text-a-olive">Menú destacado</p>
          <h2 className="mt-4 font-fraunces text-4xl md:text-5xl leading-tight">
            Lo que más recuerdan nuestros comensales.
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {menu.map((item, i) => (
            <motion.article key={item.name} {...fade} transition={{ ...fade.transition, delay: i * 0.05 }}>
              <div className="aspect-[4/5] overflow-hidden mb-4 rounded-sm">
                <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-fraunces text-2xl">{item.name}</h3>
              <p className="mt-2 text-sm text-a-cocoa/70 leading-relaxed">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* GALERIA */}
      <section className="bg-a-cocoa text-a-cream py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...fade} className="mb-12 max-w-2xl">
            <p className="text-xs tracking-[0.3em] uppercase text-a-olive">Galería</p>
            <h2 className="mt-4 font-fraunces text-4xl md:text-5xl leading-tight">
              Postales del día a día.
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
            {gallery.map((g, i) => (
              <motion.div
                key={g.src}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.04 }}
                className={`overflow-hidden ${i === 0 || i === 4 ? 'row-span-2 aspect-[3/5]' : 'aspect-square'}`}
              >
                <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VISITANOS */}
      <section id="visitanos" className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-10">
          <motion.div {...fade} className="md:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.3em] uppercase text-a-olive">Visítanos</p>
            <h2 className="font-fraunces text-4xl md:text-5xl leading-tight">
              Estamos en el centro, junto al río.
            </h2>
            <ul className="space-y-4 text-a-cocoa/80">
              <li className="flex gap-3"><MapPin className="w-5 h-5 text-a-olive shrink-0 mt-0.5" /><span>{business.address}</span></li>
              <li className="flex gap-3"><Clock className="w-5 h-5 text-a-olive shrink-0 mt-0.5" /><span>{business.hours}</span></li>
              <li className="flex gap-3"><Phone className="w-5 h-5 text-a-olive shrink-0 mt-0.5" /><a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></li>
              <li className="flex gap-3"><Star className="w-5 h-5 text-a-olive shrink-0 mt-0.5" /><span>{business.googleRating.stars} · {business.googleRating.count} reseñas en Google</span></li>
            </ul>
          </motion.div>
          <motion.div {...fade} className="md:col-span-7">
            <iframe
              title="Mapa Tacita Café"
              src={business.mapsEmbed}
              className="w-full aspect-[4/3] rounded-sm border border-a-cocoa/10"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* RESERVAR */}
      <section id="reservar" className="bg-a-olive/10 border-y border-a-cocoa/10">
        <div className="max-w-3xl mx-auto px-6 py-20 md:py-28 text-center">
          <motion.div {...fade}>
            <h2 className="font-fraunces text-4xl md:text-6xl leading-tight">
              ¿Nos vemos en la terraza?
            </h2>
            <p className="mt-6 text-a-cocoa/70 max-w-lg mx-auto">
              Aparta tu mesa por WhatsApp. Te confirmamos en minutos.
            </p>
            <WhatsAppButton className="inline-block mt-10 bg-a-cocoa text-a-cream px-8 py-4 rounded-full text-sm hover:bg-a-olive transition">
              Reservar por WhatsApp
            </WhatsAppButton>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-a-cocoa text-a-cream/80">
        <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-fraunces text-xl text-a-cream">Tacita Café</p>
            <p className="mt-2 text-a-cream/60">{business.addressShort}</p>
          </div>
          <div>
            <p className="text-a-cream">Contacto</p>
            <p className="mt-2">{business.phoneDisplay}</p>
            <p>{business.hoursShort}</p>
          </div>
          <div className="flex gap-4 md:justify-end items-start">
            <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-a-cream"><Instagram className="w-5 h-5" /></a>
            <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-a-cream"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>
        <div className="border-t border-a-cream/10 py-4 text-center text-xs text-a-cream/40">
          © {new Date().getFullYear()} Tacita Café · Tuxpan, Veracruz
        </div>
      </footer>
    </div>
  );
}
