import { slugify } from "@/lib/format";
import { VARIANTS } from "@/lib/catalog";

// Las portadas vienen por URL desde Open Library (según el ISBN del libro): no hay que descargar nada.
// Para cambiar una portada, pega otra URL https desde el panel admin.
export const cover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;

// Respaldo: si una portada no carga, se muestra una portada ilustrada local (nunca queda roto)
export const FALLBACK = {};

export const CATEGORIES = [
  { slug: "literatura", name: "Novelas y clásicos", tagline: "Las historias que no pasan de moda", desc: "Los grandes clásicos de la literatura universal.", isbn: "9780307474728" },
  { slug: "fantasia", name: "Fantasía y misterio", tagline: "Aventura, magia y suspenso", desc: "Sagas, thrillers y novelas para no soltar el libro.", isbn: "9788478884452" },
  { slug: "ciencia", name: "Ciencia y matemática", tagline: "Para mentes curiosas", desc: "Física, matemática, programación y divulgación científica.", isbn: "9780553380163" },
  { slug: "historia", name: "Historia y sociedad", tagline: "Entiende el mundo", desc: "Historia, estrategia y pensamiento crítico.", isbn: "9780062316110" },
  { slug: "superacion", name: "Superación y negocios", tagline: "Mejora tu vida y tus finanzas", desc: "Hábitos, dinero, liderazgo y desarrollo personal.", isbn: "9780735211292" },
  { slug: "infantiles", name: "Infantiles y juveniles", tagline: "Para los más jóvenes", desc: "Historias divertidas para niños y adolescentes.", isbn: "9780142410370" },
  { slug: "ofertas", name: "Ofertas", tagline: "Precios que duran poco", desc: "Libros con descuento. Hasta agotar stock.", isbn: "9780141439518" },
].map((c, i) => {
  const url = cover(c.isbn);
  FALLBACK[url] = `/img/book-${i % 4}.svg`;
  return { slug: c.slug, name: c.name, tagline: c.tagline, desc: c.desc, cover: url };
});

const COLORS = [{ name: "Único", hex: "#b45309" }];

// [titulo, autor, categoria, precio, precioAnterior, etiqueta, ISBN, descripcion]
const ROWS = [
  ["Cien años de soledad", "Gabriel García Márquez", "literatura", 120, null, null, "9780307474728", "La saga de la familia Buendía en Macondo. Una de las novelas más importantes de la literatura en español."],
  ["Don Quijote de la Mancha", "Miguel de Cervantes", "literatura", 150, null, null, "9780060934347", "Las aventuras del caballero que confundía molinos con gigantes. La primera gran novela moderna."],
  ["El principito", "Antoine de Saint-Exupéry", "literatura", 70, null, "Más vendido", "9780156012195", "Un cuento breve y profundo sobre la amistad, el amor y lo que de verdad importa. Para todas las edades."],
  ["Crimen y castigo", "Fiódor Dostoievski", "literatura", 110, null, null, "9780143107637", "Un joven estudiante comete un crimen y lucha con su conciencia. Un clásico del drama psicológico."],
  ["Orgullo y prejuicio", "Jane Austen", "literatura", 85, 100, null, "9780141439518", "Elizabeth Bennet y el señor Darcy en la novela romántica más querida de la literatura inglesa."],
  ["Drácula", "Bram Stoker", "literatura", 90, null, null, "9780141439846", "La novela original del conde vampiro. Terror gótico que sigue vigente más de cien años después."],
  ["Frankenstein", "Mary Shelley", "literatura", 80, null, null, "9780141439471", "El científico que creó vida y no supo cuidarla. Considerada la primera novela de ciencia ficción."],
  ["Moby Dick", "Herman Melville", "literatura", 100, null, null, "9780142437247", "La obsesión del capitán Ahab por cazar a la ballena blanca. Aventura y reflexión en alta mar."],
  ["La Odisea", "Homero", "literatura", 95, null, null, "9780140268867", "El largo viaje de Ulises de vuelta a casa. La gran epopeya de la antigua Grecia."],
  ["Los hermanos Karamazov", "Fiódor Dostoievski", "literatura", 160, 180, null, "9780374528379", "Tres hermanos, un padre y un crimen. Una obra sobre la fe, la duda y la libertad."],
  ["Harry Potter y la piedra filosofal", "J. K. Rowling", "fantasia", 130, null, "Más vendido", "9788478884452", "Harry descubre que es mago y entra a Hogwarts. El inicio de la saga más popular de los últimos años."],
  ["El hobbit", "J. R. R. Tolkien", "fantasia", 110, null, null, "9780547928227", "Bilbo Bolsón sale de su cómoda casa rumbo a una aventura con enanos y un dragón."],
  ["El señor de los anillos", "J. R. R. Tolkien", "fantasia", 220, null, null, "9780544003415", "La gran epopeya de la Tierra Media: un anillo, una compañía y una misión para salvar el mundo."],
  ["Juego de tronos", "George R. R. Martin", "fantasia", 140, null, null, "9780553593716", "Casas nobles que luchan por el Trono de Hierro. Intriga, política y fantasía para adultos."],
  ["Los juegos del hambre", "Suzanne Collins", "fantasia", 95, null, "Nuevo", "9780439023528", "Katniss se ofrece para participar en un juego mortal. Acción y emoción de principio a fin."],
  ["Las crónicas de Narnia", "C. S. Lewis", "fantasia", 150, null, null, "9780064471190", "Siete aventuras en un mundo mágico al que se llega por un armario."],
  ["El alquimista", "Paulo Coelho", "fantasia", 90, null, "Más vendido", "9780062315007", "Santiago, un joven pastor, viaja a Egipto en busca de su tesoro y de su destino."],
  ["El código Da Vinci", "Dan Brown", "fantasia", 105, 125, null, "9780307474278", "Un misterio lleno de símbolos, arte y secretos escondidos durante siglos. Muy difícil de soltar."],
  ["It (Eso)", "Stephen King", "fantasia", 170, null, null, "9781501142970", "Siete amigos enfrentan a un payaso que despierta cada 27 años. Terror de Stephen King."],
  ["El sabueso de los Baskerville", "Arthur Conan Doyle", "fantasia", 60, null, null, "9780486282145", "Sherlock Holmes investiga una maldición y un perro fantasma en los páramos."],
  ["Breve historia del tiempo", "Stephen Hawking", "ciencia", 115, null, null, "9780553380163", "Del Big Bang a los agujeros negros explicado para todos, sin fórmulas complicadas."],
  ["Cosmos", "Carl Sagan", "ciencia", 120, null, null, "9780345539434", "Un viaje por el universo y la historia de la ciencia contado de forma apasionante."],
  ["El universo elegante", "Brian Greene", "ciencia", 130, null, null, "9780393338102", "La teoría de cuerdas y las grandes ideas de la física moderna explicadas con claridad."],
  ["El enigma de Fermat", "Simon Singh", "ciencia", 105, null, null, "9780385493628", "La historia real del problema matemático que tardó 358 años en resolverse."],
  ["Los elementos de Euclides", "Euclides", "ciencia", 140, null, null, "9780486600888", "La base de la geometría. Un libro de matemática que se usa desde hace más de 2000 años."],
  ["Cálculo de una variable", "James Stewart", "ciencia", 350, 400, "Universitario", "9781285740621", "El libro de cálculo más usado en universidades: límites, derivadas e integrales con muchos ejercicios."],
  ["Gödel, Escher, Bach", "Douglas Hofstadter", "ciencia", 210, null, null, "9780465026562", "Lógica, matemática, arte y música unidos en un libro para mentes curiosas. Ganó el Pulitzer."],
  ["Clean Code", "Robert C. Martin", "ciencia", 230, null, "Programación", "9780132350884", "La guía clásica para escribir código limpio y fácil de mantener. Para quienes aprenden a programar."],
  ["El diablo de los números", "Hans Magnus Enzensberger", "ciencia", 95, null, "Nuevo", "9780805062014", "Un chico odia la matemática hasta que un diablo le enseña lo divertida que puede ser."],
  ["Sapiens", "Yuval Noah Harari", "historia", 160, null, "Más vendido", "9780062316110", "De animales insignificantes a dueños del planeta: la historia de la humanidad en un solo libro."],
  ["El diario de Ana Frank", "Ana Frank", "historia", 75, null, null, "9780553296983", "El testimonio real de una niña escondida durante la Segunda Guerra Mundial."],
  ["Maus", "Art Spiegelman", "historia", 140, null, null, "9780679406419", "Novela gráfica ganadora del Pulitzer sobre el Holocausto contado con ratones y gatos."],
  ["El arte de la guerra", "Sun Tzu", "historia", 65, null, null, "9781599869773", "El tratado de estrategia más famoso de la historia, aplicable a negocios y a la vida."],
  ["Pedagogía del oprimido", "Paulo Freire", "historia", 120, null, null, "9781501314131", "Una obra clave sobre educación, libertad y sociedad en América Latina."],
  ["Padre rico, padre pobre", "Robert Kiyosaki", "superacion", 90, null, "Más vendido", "9781612680194", "Lo que los ricos enseñan a sus hijos sobre el dinero. Educación financiera sencilla."],
  ["Hábitos atómicos", "James Clear", "superacion", 125, null, "Nuevo", "9780735211292", "Cómo cambiar tu vida con pequeños hábitos diarios. Práctico y muy fácil de leer."],
  ["Los 7 hábitos de la gente altamente efectiva", "Stephen R. Covey", "superacion", 110, null, null, "9781982137274", "Siete principios para ser más productivo y organizar mejor tu tiempo y tus metas."],
  ["Piense y hágase rico", "Napoleon Hill", "superacion", 85, 100, null, "9781585424337", "Un clásico sobre mentalidad, disciplina y éxito basado en entrevistas a grandes empresarios."],
  ["El poder del ahora", "Eckhart Tolle", "superacion", 95, null, null, "9781577314806", "Una guía para vivir el presente, reducir el estrés y encontrar calma."],
  ["Pensar rápido, pensar despacio", "Daniel Kahneman", "superacion", 150, null, null, "9780374533557", "Cómo funciona realmente tu mente al decidir. Del premio Nobel de Economía."],
  ["Alicia en el país de las maravillas", "Lewis Carroll", "infantiles", 65, null, null, "9780141439761", "Alicia sigue a un conejo blanco y cae en un mundo lleno de personajes extraños."],
  ["Matilda", "Roald Dahl", "infantiles", 70, null, "Más vendido", "9780142410370", "Una niña genio con poderes especiales se enfrenta a la terrible directora Trunchbull."],
  ["Charlie y la fábrica de chocolate", "Roald Dahl", "infantiles", 70, 85, null, "9780142410318", "Charlie gana una visita a la fábrica de chocolate más increíble del mundo."],
  ["Diario de Greg", "Jeff Kinney", "infantiles", 80, null, "Nuevo", "9780810993136", "Las divertidas desgracias de Greg en el colegio, contadas con dibujos y mucho humor."]
];

export const PRODUCTS = ROWS.map(([name, author, category, price, oldPrice, badge, isbn, description], i) => {
  const url = cover(isbn);
  FALLBACK[url] = `/img/book-${i % 4}.svg`;
  return {
    id: `p${i + 1}`,
    slug: slugify(name),
    name,
    brand: author,
    category,
    price,
    oldPrice,
    badge: badge || (oldPrice ? "Oferta" : null),
    colors: COLORS,
    sizes: VARIANTS[category],
    stock: i % 11 === 0 && i > 0 ? 0 : 4 + ((i * 5) % 22),
    images: [url],
    description,
    rating: Math.round((4.2 + ((i * 7) % 8) / 10) * 10) / 10,
    reviews: 20 + ((i * 37) % 380),
    featured: i % 4 === 0,
    active: true,
  };
});
