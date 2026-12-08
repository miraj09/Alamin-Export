import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  // Legacy WordPress URLs (alaminexport.com/index.php/...) redirect to the new clean routes.
  async redirects() {
    const legacy: Array<[string, string]> = [
      ["/index.php/about-us", "/company"],
      ["/index.php/gallery", "/lookbook"],
      ["/index.php/contact-us", "/contact"],
      ["/index.php/services", "/process"],
      ["/index.php/design-sampling", "/process/design-sampling"],
      ["/index.php/knitting", "/process/knitting"],
      ["/index.php/manufacturing", "/process"],
      ["/index.php/finishing", "/process/finishing-qc"],
      ["/index.php/embroidery", "/process/embroidery"],
      ["/index.php/menswear", "/products/menswear"],
      ["/index.php/ladieswear", "/products/ladieswear"],
      ["/index.php/christmas-jumpers-accessories", "/products/christmas-jumpers"],
      ["/index.php/knitted-accessories", "/products/knitted-accessories"],
      ["/index.php/dog-jumpers", "/products/dog-jumpers"],
      ["/index.php/homeware", "/products/homeware"],
    ];
    return legacy.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
