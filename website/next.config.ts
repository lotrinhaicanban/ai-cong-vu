import type { NextConfig } from 'next';
import { resolve } from 'node:path';

const pilot = process.env.NEXT_PUBLIC_AICV_WORKSPACE_PILOT === '1';
const config: NextConfig = {
  output: 'export', trailingSlash: true, images: { unoptimized: true },
  // Static default build must not emit the pilot client/worker or its fixtures.
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      'aicv-workspace-entry$': resolve(process.cwd(), pilot ? 'app/workspace/client.tsx' : 'app/workspace/disabled.tsx'),
    };
    return config;
  },
};
export default config;
