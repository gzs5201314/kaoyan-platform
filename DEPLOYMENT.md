# 考研分析平台 - Vercel 自动部署指南

## 一、推送到 GitHub 仓库

### 1.1 初始化 Git 仓库

```bash
cd c:\Users\Lenovo\Desktop\110
git init
git add .
git commit -m "Initial commit: 考研分析平台"
```

### 1.2 创建 GitHub 仓库

1. 登录 [GitHub](https://github.com/)
2. 创建新仓库（推荐私有仓库）
3. 复制仓库地址

### 1.3 推送代码

```bash
git remote add origin https://github.com/your-username/graduate-exam-platform.git
git branch -M main
git push -u origin main
```

## 二、配置 Vercel 自动部署

### 2.1 登录 Vercel

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 使用 GitHub 账号登录

### 2.2 导入项目

1. 点击 **"Add New"** → **"Project"**
2. 选择你的 GitHub 仓库
3. 点击 **"Import"**

### 2.3 项目配置

在配置页面设置以下选项：

| 配置项 | 值 | 说明 |
|--------|-----|------|
| Framework Preset | Vite | Vercel 自动识别 |
| Build Command | `npm run build` | 前端构建命令 |
| Output Directory | `dist` | 构建产物目录 |
| Install Command | `npm install` | 依赖安装命令 |

### 2.4 添加环境变量

在 **"Environment Variables"** 部分添加：

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `VITE_API_BASE` | `https://your-backend-url.com/api` | 后端 API 地址 |

> ⚠️ **注意**：后端服务需要单独部署（推荐使用 Render 或 Railway）

### 2.5 部署

点击 **"Deploy"** 按钮开始部署

Vercel 会自动执行：
1. `npm install` - 安装依赖
2. `npm run build` - 构建项目
3. 部署 `dist` 目录到 CDN

## 三、自动部署触发条件

### 3.1 默认触发

每次推送到 `main` 分支时，Vercel 会自动触发部署

### 3.2 手动触发

- 在 Vercel Dashboard 中点击 **"Redeploy"**
- 支持预览部署（Pull Request 自动创建预览环境）

## 四、配置文件说明

### 4.1 vercel.json

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "installCommand": "npm install",
  "env": {
    "VITE_API_BASE": "@VITE_API_BASE"
  },
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html",
      "headers": {
        "Cache-Control": "no-cache"
      }
    }
  ]
}
```

**配置说明：**
- `buildCommand`: 构建命令
- `outputDirectory`: 输出目录
- `framework`: 指定框架为 Vite
- `env`: 环境变量映射
- `routes`: SPA 路由配置（支持 React Router）

### 4.2 .gitignore

```
node_modules/
dist/
.env
.env.local
.env.development.local
.env.production.local
.DS_Store
*.log
.vite/
.cache/
```

**忽略说明：**
- `node_modules/`: 依赖目录（Vercel 会自动安装）
- `dist/`: 构建产物（Vercel 会自动构建）
- `.env*`: 环境变量文件（敏感信息不应提交）

## 五、后端部署方案

### 5.1 使用 Render（推荐）

1. 登录 [Render](https://render.com/)
2. 创建 **"Web Service"**
3. 连接 GitHub 仓库
4. 配置：
   - Build Command: `npm install`
   - Start Command: `npx tsx api/server.ts`
   - Environment Variable: `PORT=10000`

### 5.2 使用 Railway

1. 登录 [Railway](https://railway.app/)
2. 创建 **"New Project"** → **"Deploy from GitHub repo"**
3. 配置启动命令：`npx tsx api/server.ts`

### 5.3 更新前端 API 地址

部署后端后，在 Vercel 项目设置中更新：
```
VITE_API_BASE=https://your-backend.onrender.com/api
```

## 六、验证部署

### 6.1 检查部署状态

- 访问 Vercel Dashboard 查看部署日志
- 检查是否有构建错误

### 6.2 测试网站

访问部署后的 URL（格式：`https://graduate-exam-platform.vercel.app`）

### 6.3 常见问题

**Q1: 页面显示空白或 404？**
- 检查 `vercel.json` 的 routes 配置
- 确保 `outputDirectory` 为 `dist`

**Q2: API 请求失败？**
- 检查 `VITE_API_BASE` 环境变量是否正确
- 确保后端服务已启动且 CORS 配置正确

**Q3: 样式加载失败？**
- 检查 TailwindCSS 配置文件是否已提交
- 确保 `npm run build` 在本地能成功执行

## 七、CI/CD 工作流

### 7.1 自动部署流程

```
Git Push → GitHub → Vercel Webhook → 构建部署 → 生产环境
```

### 7.2 预览环境

每次提交 Pull Request，Vercel 会自动创建预览环境：
- 预览 URL: `https://graduate-exam-platform-git-feature-branch.vercel.app`
- 方便团队成员审查和测试

### 7.3 自定义域名

1. 在 Vercel Dashboard → **Settings** → **Domains**
2. 添加自定义域名（如 `exam.your-domain.com`）
3. 在域名 DNS 中添加 CNAME 记录

---

## 八、部署清单

- [ ] ✅ 创建 GitHub 仓库
- [ ] ✅ 推送代码到 GitHub
- [ ] ✅ 在 Vercel 导入项目
- [ ] ✅ 配置构建命令和输出目录
- [ ] ✅ 添加环境变量 `VITE_API_BASE`
- [ ] ✅ 部署后端服务
- [ ] ✅ 更新前端 API 地址
- [ ] ✅ 验证网站正常运行

---

## 九、参考链接

- [Vercel 官方文档](https://vercel.com/docs)
- [Vite 部署指南](https://vitejs.dev/guide/static-deploy.html)
- [Render 文档](https://render.com/docs)
