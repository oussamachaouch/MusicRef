import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
  images: { // configuration for using images from the internet usign an URL
    remotePatterns: [
        {
            protocol: 'https',
            hostname: '**',
            port: '',
            pathname: '**',
        },
    ],
  },
  env: {
    SERVER_PATH: process.env.SERVER_PATH,
    API_PATH: process.env.API_PATH,
    MAIL_TO: process.env.MAIL_TO
  },
  eslint: {
    ignoreDuringBuilds: true,
  }
};

export default withNextIntl(nextConfig);
