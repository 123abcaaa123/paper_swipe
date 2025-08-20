#!/bin/bash

# Paper Swipe OSS 部署脚本
# 使用方法：./deploy.sh [bucket-name]

set -e

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 配置
BUCKET_NAME=${1:-"your-bucket-name"}
DIST_DIR="out"
CDN_DOMAIN="" # 可选：如果有 CDN 域名

echo -e "${BLUE}🚀 Paper Swipe 部署开始...${NC}"

# 检查必要工具
check_tools() {
    echo -e "${YELLOW}📋 检查部署工具...${NC}"
    
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}❌ npm 未安装${NC}"
        exit 1
    fi
    
    if ! command -v aliyun &> /dev/null; then
        echo -e "${RED}❌ aliyun-cli 未安装，请先安装：${NC}"
        echo "方法1: brew install aliyun-cli (macOS)"
        echo "方法2: pip install aliyun-cli"
        echo "方法3: 下载 https://github.com/aliyun/aliyun-cli"
        exit 1
    fi
    
    echo -e "${GREEN}✅ 工具检查完成${NC}"
}

# 构建项目
build_project() {
    echo -e "${YELLOW}🔨 构建 Paper Swipe...${NC}"
    
    # 清理旧构建
    if [ -d "$DIST_DIR" ]; then
        rm -rf "$DIST_DIR"
        echo "清理旧构建文件"
    fi
    
    # 安装依赖（如果需要）
    if [ ! -d "node_modules" ]; then
        echo "安装依赖..."
        npm ci
    fi
    
    # 构建
    npm run build
    
    if [ ! -d "$DIST_DIR" ]; then
        echo -e "${RED}❌ 构建失败，未找到 $DIST_DIR 目录${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ 构建完成${NC}"
}

# 上传到 OSS
upload_to_oss() {
    echo -e "${YELLOW}📤 上传到 OSS: $BUCKET_NAME${NC}"
    
    # 检查 aliyun 配置
    if ! aliyun configure list 2>/dev/null | grep -q "Profile"; then
        echo -e "${RED}❌ aliyun-cli 未配置，请先运行：${NC}"
        echo "aliyun configure"
        exit 1
    fi
    
    # 递归上传所有文件
    echo "上传静态文件..."
    find "$DIST_DIR" -type f | while read file; do
        # 计算相对路径
        relative_path=${file#$DIST_DIR/}
        
        # 设置缓存策略
        if [[ "$file" == *.html ]]; then
            cache_control="no-cache"
        else
            cache_control="max-age=31536000"
        fi
        
        echo "上传: $relative_path"
        aliyun oss cp "$file" "oss://$BUCKET_NAME/$relative_path" \
            --meta "Cache-Control:$cache_control" \
            --force
    done
    
    echo -e "${GREEN}✅ 上传完成${NC}"
}

# 配置网站
configure_website() {
    echo -e "${YELLOW}🌐 配置静态网站...${NC}"
    
    # 创建临时 XML 配置文件
    cat > /tmp/website.xml <<EOF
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
    
    # 设置默认首页和错误页
    aliyun oss website "oss://$BUCKET_NAME" /tmp/website.xml --method put
    
    # 清理临时文件
    rm -f /tmp/website.xml
    
    echo -e "${GREEN}✅ 网站配置完成${NC}"
}

# 刷新 CDN（可选）
refresh_cdn() {
    if [ -n "$CDN_DOMAIN" ]; then
        echo -e "${YELLOW}🔄 刷新 CDN...${NC}"
        # 这里需要根据你的 CDN 提供商添加刷新命令
        # 阿里云 CDN 刷新示例：
        # aliyun cdn PushObjectCache --ObjectPath="https://$CDN_DOMAIN/*"
        echo "CDN 刷新需要手动执行或集成 CDN API"
    fi
}

# 显示部署信息
show_deployment_info() {
    echo -e "\n${GREEN}🎉 部署成功！${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${YELLOW}📋 部署信息：${NC}"
    echo "   OSS Bucket: $BUCKET_NAME"
    echo "   访问地址: http://$BUCKET_NAME.oss-website-<region>.aliyuncs.com"
    if [ -n "$CDN_DOMAIN" ]; then
        echo "   CDN 地址: https://$CDN_DOMAIN"
    fi
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${YELLOW}📱 手机访问：${NC}"
    echo "   在手机浏览器输入上述地址即可访问"
    echo -e "${YELLOW}💡 提示：${NC}"
    echo "   - 如需 HTTPS，请配置 CDN"
    echo "   - 如需自定义域名，请在 OSS 控制台绑定"
    echo "   - 如有缓存问题，请等待 5-10 分钟"
}

# 主流程
main() {
    echo -e "${BLUE}Paper Swipe 部署脚本${NC}"
    echo "目标 Bucket: $BUCKET_NAME"
    echo ""
    
    check_tools
    build_project
    upload_to_oss
    configure_website
    refresh_cdn
    show_deployment_info
}

# 帮助信息
if [ "$1" = "-h" ] || [ "$1" = "--help" ]; then
    echo "Paper Swipe OSS 部署脚本"
    echo ""
    echo "使用方法:"
    echo "  ./deploy.sh [bucket-name]"
    echo ""
    echo "示例:"
    echo "  ./deploy.sh my-paper-swipe-bucket"
    echo ""
    echo "环境要求:"
    echo "  - npm/node.js"
    echo "  - aliyun-cli (阿里云命令行工具)"
    echo ""
    echo "安装 aliyun-cli:"
    echo "  brew install aliyun-cli  # macOS"
    echo "  pip install aliyun-cli   # 其他系统"
    echo ""
    echo "配置 aliyun-cli:"
    echo "  aliyun configure"
    exit 0
fi

# 执行主流程
main