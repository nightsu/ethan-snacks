import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  turbopack: { root: __dirname },
  images: { unoptimized: true },
  devIndicators: false,
};

export default config;
