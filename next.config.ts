import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['mariadb'],
  poweredByHeader: false,
};

export default nextConfig;
