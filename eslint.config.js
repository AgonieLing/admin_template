// 导入 ESLint 官方基础规则
import js from '@eslint/js';
// 导入全局变量定义（浏览器、ES、Node 等环境）
import globals from 'globals';
// 导入 TypeScript ESLint 插件
import tseslint from 'typescript-eslint';

// ESLint 10+ 配置
export default [
  // 忽略文件配置
  {
    ignores: [
      'node_modules/**', // 忽略依赖包
      'dist/**', // 忽略打包产物
    ],
  },
  // 基础配置：适用于所有 JS/TS 文件
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    ...js.configs.recommended,
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2021,
        ...globals.node,
        jest: true,
      },
    },
  },
  // TypeScript 配置
  {
    files: ['**/*.{ts,mts,cts}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
];
