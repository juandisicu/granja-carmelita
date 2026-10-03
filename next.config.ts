import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Hostinger (Node.js): build autocontenido para el servidor
  output: 'standalone',
  serverExternalPackages: ['mariadb'],
  poweredByHeader: false,
};

export default nextConfig;
