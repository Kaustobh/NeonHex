/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS || process.env.GITHUB_PAGES || false;
let repo = '';
if (isGithubActions) {
  const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.replace(/.*?\//, '') : 'NeonHex';
  repo = `/${repoName}`;
}

const nextConfig = {
  output: 'export',
  basePath: repo,
  assetPrefix: repo ? `${repo}/` : undefined,
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  }
};

module.exports = nextConfig;
