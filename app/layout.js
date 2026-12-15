import "./globals.css";
import { StoreProvider } from "@/components/StoreContext";

export const metadata = {
  title: { default: "LibroVerso — Librería online", template: "%s · LibroVerso" },
  description: "Los libros más leídos de todos los géneros. Tienda de demostración hecha con Next.js.",
};

export const viewport = { themeColor: "#0b0b0d" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
