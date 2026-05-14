// Tacita Café — single source of truth.
// TODO: validar copy con cliente. Imágenes locales en /public/images.

export const business = {
  name: 'Tacita Café',
  tagline: 'Café de especialidad y cocina huasteca con vista al río.',
  phone: '+527831691229',
  phoneDisplay: '+52 783 169 1229',
  whatsappLink:
    'https://wa.me/527831691229?text=Hola%2C%20me%20gustar%C3%ADa%20reservar%20una%20mesa%20en%20Tacita%20Caf%C3%A9',
  address: 'C. Zózimo Pérez Castañeda, Centro, Tuxpan de Rodríguez Cano, Veracruz, 92800',
  addressShort: 'Centro de Tuxpan, frente al río',
  coordinates: { lat: 20.953344, lng: -97.4098686 },
  hours: 'Lun–Dom · 7:30 AM – 11:00 PM',
  hoursShort: 'Todos los días · 7:30 – 23:00',
  instagram: 'https://instagram.com/tacitacafemx',
  instagramHandle: '@tacitacafemx',
  facebook: 'https://www.facebook.com/p/Tacita-Café-61567056415179/',
  googleRating: { stars: 4.6, count: 324 },
  mapsEmbed:
    'https://www.google.com/maps?q=20.953344,-97.4098686&hl=es&z=17&output=embed',
};

// TODO: validar con cliente
export const about = {
  short:
    'Tuxpan se vive distinto desde una tacita caliente. Café de origen, cocina huasteca y el río justo enfrente.',
  long:
    'Tacita Café nació para darle a Tuxpan un lugar donde la mañana se toma con calma. Trabajamos café de especialidad, mezclamos recetas huastecas con técnica de brunch contemporáneo y nos sentamos junto al río porque la vista también alimenta.',
  highlights: [
    { title: 'Vista al río', body: 'Terraza con vista directa al río Tuxpan.' },
    { title: 'Café de especialidad', body: 'Granos seleccionados, baristas que saben extraer.' },
    { title: 'Cocina huasteca', body: 'Bocoles, plátanos fritos y desayunos de la región.' },
    { title: 'Todos los días', body: 'Abierto de 7:30 AM a 11:00 PM, sin excepción.' },
  ],
};

// TODO: validar nombres y descripciones con cliente
export const menu = [
  {
    name: 'Bocoles huastecos',
    desc: 'Masa de maíz rellena, dorada en comal. La tradición de la región en cada mordida.',
    image: '/images/menu-bocoles.jpg',
  },
  {
    name: 'Plátanos fritos',
    desc: 'Dulces, caramelizados, con crema y queso fresco. Imprescindible del desayuno.',
    image: '/images/menu-platanos.jpg',
  },
  {
    name: 'Latte de especialidad',
    desc: 'Espresso de origen, leche texturizada al punto, arte en cada taza.',
    image: '/images/menu-latte.jpg',
  },
  {
    name: 'Capuchino clásico',
    desc: 'Espuma firme, cuerpo redondo. Como debe ser.',
    image: '/images/menu-capuchino.jpg',
  },
  {
    name: 'Waffles de la casa',
    desc: 'Crujientes por fuera, suaves por dentro. Con fruta, miel o cajeta.',
    image: '/images/menu-waffles.jpg',
  },
  {
    name: 'Cheesecake',
    desc: 'Postre estrella de la barra. Cremoso, con base de galleta artesanal.',
    image: '/images/menu-cheesecake.jpg',
  },
];

export const gallery = [
  { src: '/images/gallery-rio.jpg', alt: 'Vista al río Tuxpan al amanecer' },
  { src: '/images/gallery-interior.jpg', alt: 'Interior cálido del café' },
  { src: '/images/gallery-latteart.jpg', alt: 'Latte art' },
  { src: '/images/gallery-brunch.jpg', alt: 'Brunch en la terraza' },
  { src: '/images/gallery-bocoles.jpg', alt: 'Bocoles recién hechos' },
  { src: '/images/gallery-atardecer.jpg', alt: 'Atardecer junto al río' },
];

export const nav = [
  { label: 'Historia', href: '#sobre' },
  { label: 'Menú', href: '#menu' },
  { label: 'Visítanos', href: '#visitanos' },
  { label: 'Reservar', href: '#reservar' },
];

export const variants = [
  {
    id: 'a',
    path: '/variante-a',
    name: 'Editorial Calm',
    line: 'Minimalista editorial, café de domingo y lectura tranquila.',
    accent: 'bg-a-cream text-a-cocoa',
  },
  {
    id: 'b',
    path: '/variante-b',
    name: 'Warm & Homey',
    line: 'Artesanal y cariñoso, todo se siente hecho a mano.',
    accent: 'bg-b-cream text-b-cocoa',
  },
  {
    id: 'c',
    path: '/variante-c',
    name: 'Modern Bistro',
    line: 'Contemporáneo refinado, el río como protagonista.',
    accent: 'bg-c-cream text-c-ink',
  },
];
