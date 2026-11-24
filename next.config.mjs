/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/replicas",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
