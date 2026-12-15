import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="logo">
            LIBRO<span>VERSO</span>
          </div>
          <p className="muted" style={{ marginTop: 12, maxWidth: 300 }}>
            Librería online con los libros más leídos de todos los géneros. Proyecto de demostración.
          </p>
        </div>
        <div>
          <h4>Comprar</h4>
          <Link href="/tienda?cat=literatura">Novelas y clásicos</Link>
          <Link href="/tienda?cat=fantasia">Fantasía y misterio</Link>
          <Link href="/tienda?cat=ciencia">Ciencia y matemática</Link>
          <Link href="/tienda?cat=historia">Historia y sociedad</Link>
          <Link href="/tienda?cat=superacion">Superación y negocios</Link>
          <Link href="/tienda?cat=infantiles">Infantiles</Link>
        </div>
        <div>
          <h4>Ayuda</h4>
          <Link href="/carrito">Mi carrito</Link>
          <a href="#">Formatos</a>
          <a href="#">Cambios y devoluciones</a>
          <a href="#">Envíos</a>
        </div>
        <div>
          <h4>Contacto</h4>
          <span>hola@libroverso.demo</span>
          <span>+591 700 00000</span>
          <span>Sucre, Bolivia</span>
          <Link href="/admin" className="admin-link">Acceso administrador</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} LibroVerso. Sitio de demostración: no se procesan pagos reales.</span>
      </div>
    </footer>
  );
}
