# Paper Swipe 部署 Makefile

.PHONY: help install dev build preview deploy clean

# 默认目标
help:
	@echo "Paper Swipe 部署工具"
	@echo ""
	@echo "可用命令:"
	@echo "  make install   - 安装依赖"
	@echo "  make dev       - 启动开发服务器"
	@echo "  make build     - 构建生产版本"
	@echo "  make preview   - 预览构建结果"
	@echo "  make deploy    - 部署到 OSS (需要设置 BUCKET)"
	@echo "  make clean     - 清理构建文件"
	@echo ""
	@echo "示例:"
	@echo "  make deploy BUCKET=my-bucket-name"

# 安装依赖
install:
	npm ci

# 开发模式
dev:
	npm run dev

# 构建
build:
	@echo "🔨 构建 Paper Swipe..."
	npm run build
	@echo "✅ 构建完成，输出目录: ./out"

# 预览构建结果
preview: build
	@echo "🚀 启动预览服务器..."
	npm run preview

# 清理构建文件
clean:
	@echo "🧹 清理构建文件..."
	rm -rf out dist .next
	@echo "✅ 清理完成"

# 部署到 OSS
deploy: build
ifndef BUCKET
	@echo "❌ 请指定 BUCKET 名称"
	@echo "使用方法: make deploy BUCKET=your-bucket-name"
	@exit 1
endif
	@echo "🚀 部署到 OSS..."
	./deploy.sh $(BUCKET)

# 快速部署（跳过依赖检查）
deploy-quick:
ifndef BUCKET
	@echo "❌ 请指定 BUCKET 名称"
	@echo "使用方法: make deploy-quick BUCKET=your-bucket-name"
	@exit 1
endif
	@echo "⚡ 快速部署到 OSS..."
	npm run build
	@find out -type f | while read file; do \
		relative_path=$${file#out/}; \
		aliyun oss cp "$$file" "oss://$(BUCKET)/$$relative_path" --force; \
	done
	@echo '<?xml version="1.0" encoding="UTF-8"?><WebsiteConfiguration><IndexDocument><Suffix>index.html</Suffix></IndexDocument><ErrorDocument><Key>404.html</Key></ErrorDocument></WebsiteConfiguration>' > /tmp/website.xml
	aliyun oss website oss://$(BUCKET) /tmp/website.xml --method put
	@rm -f /tmp/website.xml
	@echo "✅ 快速部署完成"

# 本地静态服务器（用于手机测试）
serve-mobile:
	@echo "📱 启动移动端测试服务器..."
	@LOCALIP=$$(ipconfig getifaddr en0 2>/dev/null || echo "localhost"); \
	echo "本机IP: $$LOCALIP"; \
	echo "手机访问: http://$$LOCALIP:3000"; \
	npm run dev -- --hostname 0.0.0.0

# 检查部署环境
check-env:
	@echo "🔍 检查部署环境..."
	@command -v npm >/dev/null 2>&1 || { echo "❌ npm 未安装"; exit 1; }
	@command -v aliyun >/dev/null 2>&1 || { echo "❌ aliyun-cli 未安装，请运行: brew install aliyun-cli"; exit 1; }
	@echo "✅ 环境检查通过"