/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // 开启静态导出
  basePath: '/agrinova',  // GitHub Pages 需要这个
  images: {
    unoptimized: true,  // 静态导出不支持图片优化
  },
};

export default nextConfig;
