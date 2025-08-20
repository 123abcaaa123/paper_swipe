# 📦 Paper Swipe 部署指南

这份指南将帮你把 Paper Swipe 部署到阿里云 OSS，实现全平台（包括手机）访问。

## 🎯 部署概览

- **产物类型**：Next.js 静态导出（纯前端文件）
- **部署目标**：阿里云 OSS + 可选 CDN
- **访问方式**：支持桌面和移动端浏览器
- **产物目录**：`./out/`（包含 index.html、CSS、JS 等）

## 🛠️ 环境准备

### 1. 安装 aliyun-cli

**macOS (推荐):**
```bash
brew install aliyun-cli
```

**其他系统:**
```bash
# 使用 pip 安装
pip install aliyun-cli

# 或下载二进制文件
# https://github.com/aliyun/aliyun-cli/releases
```

### 2. 配置阿里云访问

```bash
aliyun configure
```

按提示输入：
- **Region**: `cn-hangzhou` (选择你的区域)
- **Access Key ID**: 你的阿里云 AccessKey ID
- **Access Key Secret**: 你的阿里云 AccessKey Secret
- **Output Format**: `json`

> 💡 **获取 AccessKey**: 阿里云控制台 → 头像 → AccessKey 管理 → 创建 AccessKey

## 🚀 快速部署

### 方法1：一键脚本部署

```bash
# 1. 构建并部署
./deploy.sh your-bucket-name

# 2. 查看帮助
./deploy.sh --help
```

### 方法2：Makefile 部署

```bash
# 1. 检查环境
make check-env

# 2. 构建并部署
make deploy BUCKET=your-bucket-name

# 3. 快速部署（跳过检查）
make deploy-quick BUCKET=your-bucket-name
```

### 方法3：手动部署

```bash
# 1. 构建静态文件
npm run build

# 2. 上传文件到 OSS
find out -type f | while read file; do
  relative_path=${file#out/}
  aliyun oss cp "$file" "oss://your-bucket-name/$relative_path" --force
done

# 3. 配置静态网站
# 创建配置文件
cat > website.xml <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<WebsiteConfiguration>
    <IndexDocument>
        <Suffix>index.html</Suffix>
    </IndexDocument>
    <ErrorDocument>
        <Key>404.html</Key>
    </ErrorDocument>
</WebsiteConfiguration>
EOF

# 应用配置
aliyun oss website oss://your-bucket-name website.xml --method put
```

## 📱 手机访问设置

### 本地开发时手机访问

```bash
# 启动移动端测试服务器
npm run serve:mobile

# 或使用 make
make serve-mobile
```

会显示类似输出：
```
本机IP: 192.168.1.100
手机访问: http://192.168.1.100:3000
```

在手机浏览器输入显示的地址即可访问。

### 生产环境手机访问

部署成功后，手机浏览器直接访问：
```
http://your-bucket-name.oss-website-cn-hangzhou.aliyuncs.com
```

## 🏗️ OSS Bucket 配置

### 1. 创建 Bucket

在阿里云 OSS 控制台：
1. **基础配置**
   - Bucket 名称：`paper-swipe-prod`（举例）
   - 区域：选择就近区域
   - 存储类型：标准存储
   - 读写权限：**公共读**

2. **静态网站配置**
   - 默认首页：`index.html`
   - 默认 404 页：`404.html`

### 2. 权限配置

确保 Bucket 权限为 **公共读**，或配置 Bucket Policy：

```json
{
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "oss:GetObject",
      "Resource": "acs:oss:*:*:your-bucket-name/*"
    }
  ],
  "Version": "1"
}
```

## 🚀 CDN 加速（可选但推荐）

### 1. 开通 CDN

1. 阿里云 CDN 控制台 → 域名管理 → 添加域名
2. **加速域名**：`paper-swipe.yourdomain.com`
3. **源站类型**：OSS 域名
4. **源站地址**：选择你的 Bucket

### 2. 配置 CDN

**缓存规则**：
```
*.html     - 缓存时间：0秒（不缓存）
*.css,*.js - 缓存时间：1年
*.png,*.jpg - 缓存时间：30天
/          - 缓存时间：0秒
```

**HTTPS 配置**：
- 申请免费 SSL 证书
- 强制 HTTPS 跳转

### 3. 修改部署配置

在 `deploy.sh` 中设置 CDN 域名：
```bash
CDN_DOMAIN="paper-swipe.yourdomain.com"
```

## 📋 部署脚本说明

### deploy.sh 功能

- ✅ 自动构建 Next.js 项目
- ✅ 上传文件到 OSS
- ✅ 设置不同文件类型的缓存策略
- ✅ 配置静态网站
- ✅ 显示访问地址

### Makefile 命令

```bash
make help         # 显示帮助
make install      # 安装依赖
make dev          # 开发模式
make build        # 构建
make preview      # 预览构建结果
make deploy       # 部署（需要 BUCKET 参数）
make clean        # 清理构建文件
make serve-mobile # 手机测试模式
make check-env    # 检查部署环境
```

## 🔧 自定义配置

### 修改构建输出

编辑 `next.config.js`：
```javascript
const nextConfig = {
  output: 'export',
  assetPrefix: '/app/',  // 如果部署到子路径
  basePath: '/app',      // 子路径配置
  images: { unoptimized: true }
}
```

### 修改缓存策略

编辑 `deploy.sh` 中的缓存设置：
```bash
# 静态资源长缓存
--meta="Cache-Control:public,max-age=31536000"

# HTML 文件不缓存
--meta="Cache-Control:public,max-age=0,must-revalidate"
```

## 🐛 常见问题

### 1. 权限错误
```
AccessDenied: You have no right to access this object
```
**解决**：检查 Bucket 权限设置为"公共读"

### 2. 404 错误
**问题**：页面刷新后显示 404
**解决**：确保 OSS 静态网站配置中设置了 404 页面回退

### 3. 样式不加载
**问题**：页面显示但样式丢失
**解决**：检查 `next.config.js` 中的 `assetPrefix` 配置

### 4. 手机无法访问
**问题**：电脑能访问，手机访问不了
**解决**：
- 确保手机和电脑在同一WiFi
- 检查电脑防火墙设置
- 使用 `--hostname 0.0.0.0` 启动开发服务器

## 📊 部署验证

### 1. 检查文件上传

```bash
ossutil ls oss://your-bucket-name/
```

### 2. 测试访问

```bash
curl -I http://your-bucket-name.oss-website-cn-hangzhou.aliyuncs.com
```

### 3. 移动端测试

在手机浏览器中：
1. 测试首页加载
2. 测试滑动操作
3. 测试键盘快捷键（外接键盘）
4. 测试页面刷新

## 🎉 部署成功！

部署完成后，你将获得：

- 🌐 **桌面端访问**：OSS 提供的域名
- 📱 **移动端访问**：同样的域名，响应式设计
- ⚡ **CDN 加速**：全球访问加速（如果配置）
- 🔒 **HTTPS 支持**：通过 CDN 配置
- 📊 **访问统计**：OSS 控制台查看

**下一步**：
1. 绑定自定义域名
2. 配置 HTTPS 证书
3. 设置访问监控
4. 集成 API 数据源（OpenAlex）

---

🎊 **恭喜！Paper Swipe 已成功部署，可以开始你的学术探索之旅了！**