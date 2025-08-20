# 🔧 安装和配置 aliyun-cli

## 快速安装

### macOS
```bash
brew install aliyun-cli
```

### 其他系统
```bash
# 使用 pip (推荐)
pip install aliyun-cli

# 或使用 pip3
pip3 install aliyun-cli
```

### 验证安装
```bash
aliyun --version
```

## 配置访问密钥

### 1. 获取 AccessKey

1. 登录 [阿里云控制台](https://ram.console.aliyun.com/manage/ak)
2. 头像 → AccessKey 管理
3. 创建 AccessKey（记录 ID 和 Secret）

### 2. 配置 aliyun-cli

```bash
aliyun configure
```

按提示输入：
```
Configuring profile 'default' in '' authenticate mode...
Access Key Id []: your-access-key-id
Access Key Secret []: your-access-key-secret
Default Region Id []: cn-hangzhou
Default Output Format [json]: json
Default Language [zh|en] en: en
```

### 3. 验证配置

```bash
# 查看配置
aliyun configure list

# 测试 OSS 命令
aliyun oss ls
```

## 常见问题

### Q: pip 安装失败
```bash
# 升级 pip
pip install --upgrade pip

# 使用国内源
pip install -i https://pypi.tuna.tsinghua.edu.cn/simple aliyun-cli
```

### Q: 权限不足
```bash
# 使用 sudo (Linux/macOS)
sudo pip install aliyun-cli

# 或用户安装
pip install --user aliyun-cli
```

### Q: 找不到 aliyun 命令
```bash
# 检查 PATH
which aliyun

# 手动添加到 PATH (macOS/Linux)
echo 'export PATH=$PATH:~/.local/bin' >> ~/.bashrc
source ~/.bashrc
```

## 完成安装后

运行部署脚本：
```bash
./deploy.sh accoo
```