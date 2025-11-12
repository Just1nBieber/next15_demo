// next.config.js
import path from 'path'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 配置 Sass 使用 sass-embedded
  sassOptions: {
    implementation: 'sass-embedded',
    includePaths: [path.join(process.cwd(), 'src/styles')], // 可选：让 SCSS 能直接找到全局样式
  },

  // 保留你原来的 alias 配置
  webpack(config) {
    config.resolve.alias['@'] = path.resolve(process.cwd(), 'src')
    return config
  },

    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.music.126.net",
      },
      {
        protocol: "http",
        hostname: "**.music.126.net",
      },
    ],
  },
}

export default nextConfig
