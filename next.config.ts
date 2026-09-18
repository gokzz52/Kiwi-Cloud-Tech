import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.DOCKER_BUILD && { output: 'standalone' }),
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/programs', destination: '/#programs', permanent: false },
      { source: '/referrals', destination: '/#referrals', permanent: false },
      { source: '/consulting', destination: '/#consulting', permanent: false },
      { source: '/hire-talent', destination: '/#hire-talent', permanent: false },
      { source: '/success-stories', destination: '/#stories', permanent: false },
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/contact', destination: '/#contact', permanent: false },
    ];
  },
};

export default nextConfig;
