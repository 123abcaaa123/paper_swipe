#!/bin/bash

# Paper Swipe 一键打包脚本
echo "🚀 开始打包 Paper Swipe 项目..."

# 1. 清理旧的打包文件
echo "📦 清理旧文件..."
rm -rf aliyun-deploy
rm -f paper-swipe-package.zip

# 2. 创建打包目录
echo "📁 创建打包目录..."
mkdir -p aliyun-deploy

# 3. 复制源代码
echo "📋 复制源代码..."
cp -r src aliyun-deploy/
cp -r public aliyun-deploy/

# 4. 复制配置文件
echo "⚙️  复制配置文件..."
cp next.config.js aliyun-deploy/
cp tailwind.config.js aliyun-deploy/
cp postcss.config.js aliyun-deploy/
cp tsconfig.json aliyun-deploy/

# 5. 创建简化的 package.json
echo "📦 创建 package.json..."
cat > aliyun-deploy/package.json << 'EOF'
{
  "name": "paper-swipe",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "serve:mobile": "next dev --hostname 0.0.0.0",
    "export": "next build"
  },
  "dependencies": {
    "next": "14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.16",
    "zustand": "^4.4.7",
    "@heroicons/react": "^2.0.18"
  },
  "devDependencies": {
    "@types/node": "^20.10.5",
    "@types/react": "^18.2.45",
    "@types/react-dom": "^18.2.18",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.3.3"
  }
}
EOF

# 6. 创建 README 文档
echo "📄 创建说明文档..."
cat > aliyun-deploy/README.md << 'EOF'
# Paper Swipe 项目

React + Next.js 开发的现代化 Web 应用。

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 开发模式
```bash
npm run dev
```
访问 http://localhost:3000

### 3. 手机访问（局域网）
```bash
npm run serve:mobile
```
手机访问 http://[你的IP]:3000

### 4. 构建生产版本
```bash
npm run build
npm run start
```

## 项目结构
- `src/app/` - 页面组件
- `src/components/` - 可复用组件
- `src/lib/` - 工具函数
- `src/types/` - 类型定义

## 技术栈
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
EOF

# 7. 创建启动脚本
echo "🚀 创建启动脚本..."
cat > aliyun-deploy/start.sh << 'EOF'
#!/bin/bash
echo "安装依赖..."
npm install
echo "启动开发服务器..."
npm run serve:mobile
EOF

chmod +x aliyun-deploy/start.sh

# 8. 显示统计信息
echo "📊 打包统计："
echo "   文件数量: $(find aliyun-deploy -type f | wc -l | xargs)"
echo "   文件夹大小: $(du -sh aliyun-deploy | cut -f1)"

# 9. 自动创建压缩包
echo "🗜️  创建压缩包..."
zip -rq paper-swipe-package.zip aliyun-deploy/
echo "✅ 压缩包已创建: paper-swipe-package.zip ($(du -h paper-swipe-package.zip | cut -f1))"

echo ""
echo "✅ 打包完成！"
echo "📁 打包目录: aliyun-deploy/"
echo ""
echo "🎯 使用方法:"
echo "   1. 进入目录: cd aliyun-deploy"
echo "   2. 安装依赖: npm install"
echo "   3. 启动服务: npm run serve:mobile"
echo "   4. 手机访问: http://$(ipconfig getifaddr en0):3000"
echo ""