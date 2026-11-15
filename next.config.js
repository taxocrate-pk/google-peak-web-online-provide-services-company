/** @type {import('next').NextConfig} */
module.exports = {
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/services/:path*', destination: '/google-business-profile/', permanent: true },
      { source: '/digital-marketing-services/', destination: '/google-business-profile/', permanent: true },
      { source: '/e-commerce/', destination: 'https://digitocrate.com/web-development/', permanent: true },
      { source: '/content-writing/', destination: 'https://seocontentmaster.com/seo-content-writing-marketing-services/', permanent: true },
    ];
  },
};
