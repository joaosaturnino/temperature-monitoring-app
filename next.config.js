/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    esmExternals: true,
  },
  // Para garantir compatibilidade com módulos ES
  transpilePackages: ['chart.js', 'react-chartjs-2'],
};

export default nextConfig;