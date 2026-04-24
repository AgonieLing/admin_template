# 运营平台后台管理系统

基于 Vue 3 + TypeScript + Vite + Element Plus 的后台管理系统模板

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - JavaScript 的超集，提供类型安全
- **Vite** - 下一代前端构建工具
- **Element Plus** - 基于 Vue 3 的组件库
- **Pinia** - Vue 的状态管理库
- **Vue Router** - Vue 的官方路由管理器
- **Axios** - HTTP 客户端
- **Sass** - CSS 预处理器
- **Mock.js** - 模拟数据生成

## 项目结构

```
src/
├── api/              # API 接口
│   ├── acl/         # 权限管理接口
│   │   ├── menu/     # 菜单管理接口
│   │   ├── role/     # 角色管理接口
│   │   └── user/     # 用户管理接口
│   ├── product/     # 商品管理接口
│   │   ├── attr/     # 属性管理接口
│   │   ├── sku/      # SKU 管理接口
│   │   ├── spu/      # SPU 管理接口
│   │   └── trademark/ # 品牌管理接口
│   └── user/        # 用户接口
├── assets/          # 静态资源
│   ├── icons/       # 图标资源
│   └── images/      # 图片资源
├── components/      # 公共组件
│   ├── Category/    # 分类组件
│   ├── SvgIcon/     # SVG 图标组件
│   └── index.ts     # 组件导出
├── layout/          # 布局组件
│   ├── logo/        # Logo 组件
│   ├── main/        # 主内容区
│   ├── menu/        # 菜单组件
│   ├── tabbar/      # 顶部导航
│   │   ├── breadcrumb/  # 面包屑
│   │   └── setting/      # 设置
│   └── index.vue    # 布局主组件
├── router/          # 路由配置
│   ├── index.ts     # 路由实例
│   └── routes.ts    # 路由配置
├── store/           # 状态管理
│   ├── modules/     # 模块化状态
│   │   ├── types/   # 类型定义
│   │   ├── category.ts  # 分类状态
│   │   └── setting.ts   # 布局设置状态
│   └── index.ts     # 状态导出
├── views/           # 页面组件
│   ├── acl/         # 权限管理页面
│   │   ├── user/     # 用户管理
│   │   ├── role/     # 角色管理
│   │   └── permission/ # 菜单管理
│   ├── home/        # 首页
│   ├── product/     # 商品管理页面
│   │   ├── attr/     # 属性管理
│   │   ├── sku/      # SKU 管理
│   │   ├── spu/      # SPU 管理
│   │   └── trademark/ # 品牌管理
│   ├── screen/      # 数据大屏
│   │   └── components/  # 数据大屏组件
│   │       └── map/     # 地图组件
│   └── login/       # 登录页面
├── App.vue          # 根组件
├── main.ts          # 入口文件
├── permisstion.ts   # 权限控制
└── setting.ts       # 全局配置
```

## 功能特性

- **用户认证**：登录、退出登录
- **权限管理**：用户管理、角色管理、菜单管理
- **商品管理**：品牌管理、SPU 管理、SKU 管理、属性管理
- **数据大屏**：数据可视化展示、地图展示
- **布局功能**：
  - 侧边栏菜单（支持折叠）
  - 顶部导航栏
  - 面包屑导航
  - 全屏切换
  - 页面刷新
  - 深色模式
  - 主题颜色自定义

## 开发指南

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

### 代码检查

```bash
pnpm lint
```

### 自动修复代码

```bash
pnpm fix
```

## 环境变量

项目使用 `.env.development` 文件配置开发环境变量：

```env
# 变量必须以 VITE_ 为前缀才能暴露给外部读取
Node_ENV = 'development'
VITE_APP_TITLE = '运营平台'
VITE_APP_BASE_URL = '/api'
# 本地MOCK
VITE_SERVE = 'http://127.0.0.1:4523/m1/8119668-7876785-default'
```

## 配置说明

### ESLint 配置

项目使用 ESLint 进行代码检查，配置文件为 `eslint.config.js`，支持：
- JavaScript/TypeScript 检查
- Vue 3 组件检查
- Prettier 代码格式化

### TypeScript 配置

项目使用 TypeScript 进行类型检查，配置文件为 `tsconfig.app.json`，支持：
- 路径别名配置（`@/` 指向 `./src/`）
- 严格类型检查
- 未使用变量检查

### 样式配置

项目使用 Sass 进行样式预处理，支持：
- 全局样式变量
- 深色模式
- 自定义主题颜色

## 开发注意事项

1. **路由配置**：路由配置在 `src/router/routes.ts` 中，支持嵌套路由和路由元信息
2. **状态管理**：使用 Pinia 进行状态管理，状态定义在 `src/store/modules/` 中
3. **API 接口**：API 接口定义在 `src/api/` 中，使用 Axios 进行 HTTP 请求
4. **组件开发**：公共组件放在 `src/components/` 中，页面组件放在 `src/views/` 中
5. **样式规范**：使用 Sass 进行样式编写，支持模块化和变量定义
6. **数据大屏**：数据大屏相关组件放在 `src/views/screen/components/` 中
7. **地图组件**：地图相关数据放在 `src/views/screen/components/map/` 中

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 许可证

MIT