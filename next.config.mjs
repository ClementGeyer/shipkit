/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals.push('@node-rs/argon2', '@node-rs/bcrypt');
    return config;
  },
  images: {
    domains: ['i.pravatar.cc'], // Add external domain for images
  },
};

export default nextConfig;