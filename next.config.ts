import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async rewrites() {
    // live concept sites are plain HTML files in public/concepts/<slug>/index.html
    return [{ source: "/concepts/:slug", destination: "/concepts/:slug/index.html" }];
  },
  async redirects() {
    return [
      { source: "/resume", destination: "/resume.pdf", permanent: false },
      { source: "/cv", destination: "/resume.pdf", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
