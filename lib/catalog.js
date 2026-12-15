// Categorías y formatos de los libros
export const CATS = ["literatura", "fantasia", "ciencia", "historia", "superacion", "infantiles"];

export const FORMATS = ["Tapa blanda", "Tapa dura"];

export const VARIANTS = Object.fromEntries(CATS.map((c) => [c, FORMATS]));

export const variantsOf = (category) => VARIANTS[category] || FORMATS;
