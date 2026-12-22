/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // The sign-up page of the game is plain HTML in public/play.
  async rewrites() {
    return [
      { source: '/play', destination: '/play/index.html' },
      { source: '/play/thanks', destination: '/play/thanks/index.html' },
    ];
  },
}

module.exports = nextConfig 
