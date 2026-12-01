/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false, // tira o botão "N" do canto inferior esquerdo (só aparece em desenvolvimento)
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
