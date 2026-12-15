/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Las fotos propias están en /public/img. Si pegas una URL https desde el admin, también se muestra.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  // Incluye la "base de datos" JSON en el despliegue de Vercel
  outputFileTracingIncludes: {
    "/api/**/*": ["./data/**/*.json"],
  },
};

export default nextConfig;
