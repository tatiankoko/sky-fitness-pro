import type { NextConfig } from 'next';

module.exports = {
  redirects() {
    return [
      {
        source: '/',
        destination: '/main',
        permanent: true,
      },
    ];
  },
};

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: false,
  partialPrefetching: true,
};

export default nextConfig;
