/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // As fotos já vêm prontas da pasta /public/fotos
    unoptimized: process.env.STATIC_EXPORT === "1",
  },
  // Usado só para gerar uma prévia estática; na Vercel não precisa mexer.
  output: process.env.STATIC_EXPORT === "1" ? "export" : undefined,
  basePath: process.env.BASE_PATH || "",
};

export default nextConfig;
