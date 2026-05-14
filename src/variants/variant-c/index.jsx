import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Instagram, Facebook, MapPin, Clock, Phone, Star, ArrowUpRight } from 'lucide-react';
import { business, about, menu, gallery, nav } from '../../data/content';
import WhatsAppButton from '../../shared/WhatsAppButton';

const fade = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
};

export default function VariantC() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <div className="bg-c-cream text-c-ink font-outfit">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-40 bg-c-cream/80 backdrop-blur-md border-b border-c-ink/5">
        <nav className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <a href="#top" className="font-playfair text-2xl tracking-tight">
            Tacita<span className="text-c-bronze">.</span>
          </a>
          <ul className="hidden md:flex gap-10 text-sm tracking-wide">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="relative hover:text-c-bronze transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-c-bronze hover:after:w-full after:transition-all after:duration-500">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppButton className="text-xs tracking-[0.2em] uppercase border border-c-ink px-5 py-2.5 hover:bg-c-ink hover:text-c-cream transition-colors duration-500">
            Reservar
          </WhatsAppButton>
        </nav>
      </header>

      {/* HERO — full-bleed parallax */}
      <section ref={heroRef} id="top" className="relative h-screen min-h-[640px] overflow-hidden">
        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0"
        >
          <img
            src={gallery[0].src}
            alt={gallery[0].alt}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-c-ink/30 via-c-ink/20 to-c-ink/70" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-20 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="max-w-4xl text-c-cream"
          >
            <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-c-bronze">
              Tuxpan · Veracruz · Desde 7:30 AM
            </p>
            <h1 className="mt-6 font-playfair text-6xl md:text-8xl lg:text-9xl leading-[0.95] font-medium">
              El río,<br />
              <em className="text-c-bronze font-light">a la mesa.</em>
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg text-c-cream/80 leading-relaxed">
              {business.tagline}
            </p>
            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <WhatsAppButton className="group inline-flex items-center gap-3 bg-c-bronze text-c-ink px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-c-cream transition-colors duration-500">
                Reservar mesa
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-500" />
              </WhatsAppButton>
              <a href="#menu" className="text-sm tracking-[0.2em] uppercase text-c-cream/80 hover:text-c-bronze transition border-b border-c-cream/30 pb-1">
                Conocer el menú
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 right-6 md:right-10 z-10 text-c-cream/60 text-xs tracking-[0.3em] uppercase rotate-90 origin-bottom-right hidden md:block"
        >
          scroll
        </motion.div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-40">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <motion.div {...fade} className="md:col-span-5">
            <p className="text-xs tracking-[0.4em] uppercase text-c-bronze">— Sobre nosotros</p>
            <h2 className="mt-6 font-playfair text-4xl md:text-6xl leading-[1.05] font-medium">
              Un lugar pensado para <em className="text-c-bronze">quedarse</em>.
            </h2>
          </motion.div>
          <motion.div {...fade} className="md:col-span-7 md:pt-6">
            <p className="text-lg leading-relaxed text-c-ink/75">{about.long}</p>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8 mt-12 pt-10 border-t border-c-ink/10">
              {about.highlights.map((h, i) => (
                <div key={h.title}>
                  <p className="font-playfair text-c-bronze text-sm">0{i + 1}</p>
                  <h3 className="mt-3 font-playfair text-2xl">{h.title}</h3>
                  <p className="mt-2 text-sm text-c-ink/65 leading-relaxed">{h.body}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-c-ink text-c-cream py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div {...fade} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
            <div>
              <p className="text-xs tracking-[0.4em] uppercase text-c-bronze">— La carta</p>
              <h2 className="mt-6 font-playfair text-5xl md:text-7xl leading-[1] font-medium max-w-2xl">
                Especialidades<br />
                <em className="text-c-bronze">de la casa.</em>
              </h2>
            </div>
            <p className="max-w-sm text-c-cream/70 text-sm leading-relaxed">
              Café de origen y cocina huasteca con técnica de brunch contemporáneo.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {menu.map((item, i) => (
              <motion.article
                key={item.name}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.08 }}
                className="group"
              >
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-c-bronze/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-c-cream/15 pb-3">
                  <h3 className="font-playfair text-2xl md:text-3xl">{item.name}</h3>
                  <span className="font-playfair text-c-bronze text-sm">0{i + 1}</span>
                </div>
                <p className="mt-4 text-sm text-c-cream/65 leading-relaxed">{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA — editorial grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-40">
        <motion.div {...fade} className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-c-bronze">— Galería</p>
            <h2 className="mt-6 font-playfair text-5xl md:text-7xl leading-[1] font-medium">
              Momentos<br /><em className="text-c-bronze">de Tacita.</em>
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-12 gap-3 md:gap-5">
          {gallery.map((g, i) => {
            const layouts = [
              'col-span-12 md:col-span-7 aspect-[4/3]',
              'col-span-12 md:col-span-5 aspect-[4/3] md:aspect-auto',
              'col-span-6 md:col-span-4 aspect-square',
              'col-span-6 md:col-span-4 aspect-square',
              'col-span-12 md:col-span-4 aspect-square',
              'col-span-12 aspect-[16/7]',
            ];
            return (
              <motion.div
                key={g.src}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.06 }}
                className={`overflow-hidden group ${layouts[i] || 'col-span-6 aspect-square'}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* VISITANOS */}
      <section id="visitanos" className="bg-c-ink text-c-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-12 gap-10 md:gap-16">
          <motion.div {...fade} className="md:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.4em] uppercase text-c-bronze">— Visítanos</p>
              <h2 className="mt-6 font-playfair text-5xl md:text-6xl leading-[1] font-medium">
                Centro de Tuxpan,<br /><em className="text-c-bronze">frente al río.</em>
              </h2>
            </div>
            <ul className="mt-10 md:mt-0 space-y-5 text-c-cream/85">
              <li className="flex gap-4"><MapPin className="w-5 h-5 text-c-bronze shrink-0 mt-0.5" /><span className="leading-relaxed">{business.address}</span></li>
              <li className="flex gap-4"><Clock className="w-5 h-5 text-c-bronze shrink-0 mt-0.5" /><span>{business.hours}</span></li>
              <li className="flex gap-4"><Phone className="w-5 h-5 text-c-bronze shrink-0 mt-0.5" /><a href={`tel:${business.phone}`} className="hover:text-c-bronze">{business.phoneDisplay}</a></li>
              <li className="flex gap-4"><Star className="w-5 h-5 text-c-bronze shrink-0 mt-0.5" /><span>{business.googleRating.stars} · {business.googleRating.count} reseñas en Google</span></li>
            </ul>
          </motion.div>
          <motion.div {...fade} className="md:col-span-7">
            <iframe
              title="Mapa Tacita Café"
              src={business.mapsEmbed}
              className="w-full aspect-[4/3] md:aspect-[5/4] grayscale border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* RESERVAR */}
      <section id="reservar" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={gallery[5].src} alt="" aria-hidden className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-c-ink/70" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 md:px-10 py-32 md:py-44 text-center text-c-cream">
          <motion.div {...fade}>
            <p className="text-xs tracking-[0.4em] uppercase text-c-bronze">— Reservar</p>
            <h2 className="mt-6 font-playfair text-5xl md:text-8xl leading-[0.95] font-medium">
              Te esperamos<br /><em className="text-c-bronze">junto al río.</em>
            </h2>
            <p className="mt-8 text-c-cream/80 max-w-md mx-auto leading-relaxed">
              Aparta tu mesa por WhatsApp. Te confirmamos en minutos.
            </p>
            <WhatsAppButton className="group inline-flex items-center gap-3 mt-12 bg-c-bronze text-c-ink px-10 py-5 text-sm tracking-[0.25em] uppercase hover:bg-c-cream transition-colors duration-500">
              Reservar por WhatsApp
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-500" />
            </WhatsAppButton>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-c-cream text-c-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-12 gap-10 text-sm">
          <div className="md:col-span-5">
            <p className="font-playfair text-3xl">Tacita<span className="text-c-bronze">.</span></p>
            <p className="mt-3 text-c-ink/60 max-w-xs leading-relaxed">{business.addressShort}</p>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.3em] uppercase text-c-bronze">Contacto</p>
            <p className="mt-3">{business.phoneDisplay}</p>
            <p className="text-c-ink/70">{business.hoursShort}</p>
          </div>
          <div className="md:col-span-3 flex md:justify-end gap-5 items-start">
            <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-c-bronze transition"><Instagram className="w-5 h-5" /></a>
            <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-c-bronze transition"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>
        <div className="border-t border-c-ink/10">
          <p className="max-w-7xl mx-auto px-6 md:px-10 py-6 text-xs tracking-wider text-c-ink/40 flex flex-col md:flex-row md:justify-between gap-2">
            <span>© {new Date().getFullYear()} Tacita Café · Tuxpan, Veracruz</span>
            <span>Diseño · Modern Bistro</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
