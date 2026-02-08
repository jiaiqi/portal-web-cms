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
```
