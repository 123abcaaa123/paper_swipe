/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',           // 关键：静态导出
  images: { unoptimized: true }, // 使用 <Image/> 时需要
  reactStrictMode: true,
  trailingSlash: true,        // 路径带 / 结尾，有利于 OSS
  // 如果部署到子路径，取消注释并修改
  // assetPrefix: '/app/',
  // basePath: '/app',
}

module.exports = nextConfig