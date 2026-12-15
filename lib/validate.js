import { slugify } from "@/lib/format";

import { CATS, variantsOf } from "@/lib/catalog";

const str = (v, max = 300) => String(v ?? "").trim().slice(0, max);
const isUrl = (u) => /^(https?:\/\/|\/img\/)[^\s]+$/i.test(u);

// Devuelve un producto limpio o { error }
export function cleanProduct(input, base = {}) {
  const p = { ...base, ...input };
  const name = str(p.name, 120);
  const price = Number(p.price);
  const stock = Math.floor(Number(p.stock));
  const oldPrice = p.oldPrice ? Number(p.oldPrice) : null;
  const images = (Array.isArray(p.images) ? p.images : []).map((u) => str(u, 600)).filter(isUrl).slice(0, 6);

  if (!name) return { error: "El nombre es obligatorio." };
  if (!Number.isFinite(price) || price <= 0) return { error: "Precio no válido." };
  if (!Number.isFinite(stock) || stock < 0) return { error: "Stock no válido." };
  if (oldPrice !== null && (!Number.isFinite(oldPrice) || oldPrice <= price))
    return { error: "El precio anterior debe ser mayor al precio actual." };
  if (!CATS.includes(p.category)) return { error: "Categoría no válida." };
  if (images.length === 0) return { error: "Agrega al menos una imagen (URL https)." };

  return {
    ...base,
    id: base.id,
    slug: base.slug,
    name,
    brand: str(p.brand, 60) || "Autor desconocido",
    category: p.category,
    price: Math.round(price),
    oldPrice: oldPrice ? Math.round(oldPrice) : null,
    badge: str(p.badge, 30) || (oldPrice ? "Oferta" : null),
    colors: Array.isArray(p.colors) && p.colors.length ? p.colors.slice(0, 8) : [{ name: "Único", hex: "#b45309" }],
    sizes: variantsOf(p.category),
    stock,
    images,
    description: str(p.description, 1200) || "Sin descripción.",
    rating: Number(p.rating) || 4.5,
    reviews: Number(p.reviews) || 0,
    featured: !!p.featured,
    active: p.active !== false,
  };
}

export function uniqueSlug(name, list, selfId) {
  const root = slugify(name) || "producto";
  let slug = root;
  let n = 2;
  while (list.some((x) => x.slug === slug && x.id !== selfId)) slug = `${root}-${n++}`;
  return slug;
}

export const isEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e));
