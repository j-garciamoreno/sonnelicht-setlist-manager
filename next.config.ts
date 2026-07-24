import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  // pdfkit lee sus archivos de métricas de fuentes (.afm) del disco en tiempo de
  // ejecución; si el bundler lo empaqueta, esas rutas se rompen. Lo dejamos externo.
  serverExternalPackages: ["pdfkit"],
};

export default nextConfig;
