import antfu from '@antfu/eslint-config'

export default antfu({
  // 应用类型
  type: 'app',

  // Vue 支持
  vue: true,

  // TypeScript 支持
  typescript: true,

  // 禁用 UnoCSS ESLint（与旧 Vue 文件有兼容问题）
  unocss: false,

  // 格式化 CSS/HTML
  formatters: {
    css: true,
    html: true,
  },

  // 样式配置
  stylistic: {
    indent: 2,
    quotes: 'single',
  },

  // 减少侵入性规则（适合迁移旧项目）
  lessOpinionated: true,

  // 忽略文件 - 先只 lint 新代码和 portal
  ignores: [
    '**/dist',
    '**/node_modules',
    '**/.output',
    '**/.nuxt',
    '**/public',
    // 暂时忽略旧代码，后续逐步迁移
    'apps/admin/**',
    'apps/server/**',
    'pnpm-workspace.yaml',
  ],
}, {
  // 规则覆盖 - 适配现有代码风格
  rules: {
    'style/max-statements-per-line': 'off',
    'node/prefer-global/process': 'off',
    'no-debugger': 'warn',
    'unused-imports/no-unused-vars': 'warn',
  },
})
