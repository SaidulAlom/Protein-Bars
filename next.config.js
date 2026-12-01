/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';
const repositoryBase = isGitHubPages ? '/Protein-Bars' : '';

const nextConfig = {
  output: 'export',
  ...(repositoryBase ? { basePath: repositoryBase, assetPrefix: `${repositoryBase}/` } : {}),
  trailingSlash: true,
  allowedDevOrigins: ['3000-isrof1fmyjt9i36ommm3x.e2b.app'],
};

module.exports = nextConfig;
