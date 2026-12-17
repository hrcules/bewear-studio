import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O limite de otimização de imagens da Vercel (plano grátis) estourou e as fotos
  // passaram a dar erro 402. Como já são WebP leves, são servidas direto.
  images: { unoptimized: true },
};

export default nextConfig;
