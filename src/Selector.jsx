import { Link } from 'react-router-dom';
import { variants, business } from './data/content';

export default function Selector() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <header className="mb-12 md:mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-500">
            Propuesta visual · {business.name}
          </p>
          <h1 className="mt-3 text-4xl md:text-6xl font-serif leading-tight">
            ¿Cuál te gusta más?
          </h1>
          <p className="mt-4 text-stone-600 max-w-xl">
            Tres direcciones creativas con el mismo contenido. Elige la que
            mejor refleje a Tacita Café y avanzamos a producción final.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {variants.map((v, i) => (
            <Link
              key={v.id}
              to={v.path}
              className={`group block rounded-2xl border border-stone-200 overflow-hidden hover:shadow-xl transition-shadow ${v.accent}`}
            >
              <div className="aspect-[4/5] flex flex-col justify-between p-6">
                <span className="text-xs tracking-[0.25em] uppercase opacity-70">
                  Variante {String.fromCharCode(65 + i)}
                </span>
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl leading-tight">
                    {v.name}
                  </h2>
                  <p className="mt-3 text-sm opacity-80">{v.line}</p>
                  <span className="inline-block mt-6 text-sm underline underline-offset-4 group-hover:translate-x-1 transition-transform">
                    Ver propuesta →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <footer className="mt-20 text-xs text-stone-500">
          Tuxpan, Veracruz · {business.hoursShort}
        </footer>
      </div>
    </main>
  );
}
