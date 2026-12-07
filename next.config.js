/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  async redirects() {
    // Le lien de la bio TikTok peut s'afficher ou être saisi sans le « s » :
    // /livre (et /livre/...) renvoie vers la vraie page /livres.
    return [
      { source: "/livre", destination: "/livres", permanent: true },
      { source: "/livre/:path*", destination: "/livres", permanent: true },
    ];
  },
};

module.exports = nextConfig;
