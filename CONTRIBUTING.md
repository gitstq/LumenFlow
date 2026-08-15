# 贡献指南 / Contributing Guide

欢迎为 LumenFlow 贡献力量！请遵循以下约定。

## 环境准备

```bash
npm install
```

## 常用命令

```bash
npm run dev          # 启动 demo 开发服务器
npm run typecheck    # TypeScript 类型检查
npm test             # 运行单元测试
npm run lint         # ESLint 检查
npm run build        # 构建库与 demo 站点
```

## 提交流程

1. Fork 本仓库并创建特性分支：`feat/xxx` 或 `fix/xxx`。
2. 遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范提交。
3. 新增功能时请补充单元测试（`tests/`）。
4. 提交 Pull Request，并附上变更说明。

## 代码规范

- 使用 TypeScript，保持严格模式（`strict: true`）。
- 新效果请实现 `EffectFactory` 并注册到 `src/index.ts`。
- 保持零运行时依赖，保证可 tree-shaking。

## License

MIT，详见 [LICENSE](./LICENSE)。