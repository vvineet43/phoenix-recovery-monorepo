import type { NextConfig } from "next";
import withPWAInit, { runtimeCaching } from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  publicExcludes: ["!downloads/**/*", "!*.py", "!45afb9452f561055130cfd130a88907d.txt"],
  workboxOptions: {
    runtimeCaching: [
      {
        urlPattern: /^\/downloads\/.*/,
        handler: "NetworkOnly",
      },
      ...runtimeCaching,
    ],
  },
});

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  compress: true,
};

export default withPWA(nextConfig);
