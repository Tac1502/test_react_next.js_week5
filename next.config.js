/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',            // 静的HTMLを出力
  images: { unoptimized: true },
  basePath: '/test_react_next.js_week5', // GitHubリポジトリ名と一致させる
}

module.exports = nextConfig

