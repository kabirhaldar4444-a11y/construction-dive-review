import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/assets/photography.html',
        destination: '/photography',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
