import type { NextConfig } from 'next';

const pilot = process.env.NEXT_PUBLIC_AICV_WORKSPACE_PILOT === '1';
const config: NextConfig = {
  output: 'export', trailingSlash: true, images: { unoptimized: true },
  // Isolate the RSC client graph at module-resolution time. Webpack aliases
  // alone are insufficient because Next also resolves tsconfig paths.
  typescript: { tsconfigPath: pilot ? 'tsconfig.pilot.json' : 'tsconfig.json' },
};
export default config;
