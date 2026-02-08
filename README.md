## 📁 目录结构

```bash
monorepo/
├── apps/
│ ├── admin/ # @nest-admin/admin (Vue 3 管理后台)
│ ├── portal/ # @nest-admin/portal (Nuxt 门户网站)
│ └── server/ # @nest-admin/server (NestJS 后端)
├── packages/
│ └── types/ # @nest-admin/types (共享类型)
├── package.json # 根配置
├── pnpm-workspace.yaml # 工作区 + catalog 版本管理
├── turbo.json # Turborepo 任务
└── tsconfig.base.json # 共享 TypeScript 配置
```

## 🚀 常用命令

```bash
cd monorepo

# 安装依赖
pnpm install

# 启动所有开发服务
pnpm dev

# 构建所有项目
pnpm build

# 单独启动某个项目
pnpm --filter @nest-admin/server dev
pnpm --filter @nest-admin/admin dev
pnpm --filter @nest-admin/portal dev

# ESLint 检查/修复
pnpm lint
pnpm lint:fix
```

## ⚙️ 环境变量

```bash
# 复制示例配置
cp .env.example .env

# 编辑 .env 修改数据库、Redis 等配置
```

## 🐳 Docker 部署

```bash
# 启动所有服务（MySQL + Redis + Server + Admin + Portal）
docker compose up -d

# 查看日志
docker compose logs -f

# 停止服务
docker compose down
```

服务端口：

- **Admin**: http://localhost:80
- **Portal**: http://localhost:3000
- **Server API**: http://localhost:8080
