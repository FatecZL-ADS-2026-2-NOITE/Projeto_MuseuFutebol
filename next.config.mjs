/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  basePath: isProd ? '/Projeto_MuseuFutebol' : '',
  assetPrefix: isProd ? '/Projeto_MuseuFutebol' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;