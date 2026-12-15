import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import ProductRail from "@/components/ProductRail";
import SafeImage from "@/components/SafeImage";

const FEATURES = [
  { t: "Libros nuevos y originales", d: "Todos los ejemplares son nuevos, de las mejores editoriales." },
  { t: "Envíos a todo el país", d: "Despachamos en 24 horas. Gratis desde Bs 1.500." },
  { t: "Cambios en 30 días", d: "Si llegó dañado o no era el que pedías, lo cambiamos." },
];

const FAQ = [
  { q: "¿Los libros son originales?", a: "Sí, todos son nuevos y de editoriales reconocidas." },
  { q: "¿Cuánto demora el envío?", a: "En ciudades principales de 1 a 3 días hábiles. Al resto del país de 3 a 6 días." },
  { q: "¿Cómo uso el cupón?", a: "En el carrito, escribe tu código en \"Añadir cupón\" y se descuenta el 10%." },
  { q: "¿Puedo cambiar mi pedido?", a: "Sí, tienes 30 días para cambiarlo si el libro llegó dañado o no es el que pediste." },
];

export default function Home() {
  const total = PRODUCTS.length;
  const hero = ["p1", "p11", "p30"].map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Librería online</span>
            <h1>Libros que te hacen pensar, soñar y aprender</h1>
            <p className="hero-sub">
              Más de {total} títulos: novelas, fantasía, ciencia, matemática, historia y superación personal, para grandes y chicos.
            </p>
            <div className="hero-cta">
              <Link href="/tienda" className="btn btn-primary btn-lg">Ver libros</Link>
              <Link href="/tienda?cat=ofertas" className="btn btn-ghost btn-lg">Ver ofertas</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-books">
              {hero.map((p) => (
                <Link key={p.id} href={`/producto/${p.slug}`} className="hero-book">
                  <SafeImage src={p.images[0]} alt={p.name} sizes="(max-width: 900px) 30vw, 200px" priority />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Géneros</span>
              <h2>Explora por categoría</h2>
            </div>
          </div>
          <div className="collections">
            {CATEGORIES.map((c) => (
              <div key={c.slug} className="col-wrap">
                <Link href={`/tienda?cat=${c.slug}`} className="col-card">
                  <div className="col-text">
                    <small>{c.tagline}</small>
                    <h3>{c.name}</h3>
                    <span>Ver libros →</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductRail mode="masvendidos" eyebrow="Los favoritos" title="Más vendidos" link="/tienda" limit={4} />
      <ProductRail mode="ofertas" eyebrow="Descuentos" title="Ofertas" link="/tienda?cat=ofertas" limit={4} />
      <ProductRail mode="ciencia" eyebrow="Para mentes curiosas" title="Ciencia y matemática" link="/tienda?cat=ciencia" limit={4} />
      <ProductRail mode="fantasia" eyebrow="Aventura" title="Fantasía y misterio" link="/tienda?cat=fantasia" limit={4} />
      <ProductRail mode="infantiles" eyebrow="Para los más jóvenes" title="Infantiles y juveniles" link="/tienda?cat=infantiles" limit={4} />
      <ProductRail mode="superacion" eyebrow="Mejora tu vida" title="Superación y negocios" link="/tienda?cat=superacion" limit={4} />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Por qué LibroVerso</span>
              <h2>Compra con confianza</h2>
            </div>
          </div>
          <div className="features">
            {FEATURES.map((f) => (
              <div key={f.t} className="feature">
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="section-head">
            <div>
              <span className="eyebrow">Ayuda</span>
              <h2>Preguntas frecuentes</h2>
            </div>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
