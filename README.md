# 任务管理应用 (Task App)

这是一个基于 React Native (Expo) 开发的轻量级任务管理移动端应用，作为编码测试的交付产物。

## 🚀 功能特性 (Functional Requirements)

- **任务列表 (Task List)**：
  - 浏览所有任务及其当前状态（Done / Not Done）。
  - 支持快速新建任务（包含标题和可选描述）。
  - 支持一键切换任务完成状态、删除任务。
  - 列表空状态提示。
  - 点击列表项可进入任务详情页。
- **任务详情 (Task Detail)**：
  - 展示任务的完整标题、状态及描述。
  - 提供返回列表的便捷操作。
- **状态管理**：使用 React Context API 实现内存级状态管理，无需依赖复杂后端。
- **跨平台**：完美兼容并运行在 iOS 与 Android 双端设备上。

## 📁 项目结构 (Project Structure)

项目遵循大厂常见的关注点分离 (Separation of Concerns) 规范，不仅提升了代码可读性，还增强了组件的可复用性和可测试性：

```text
task-app/
├── App.tsx                     # 应用入口，配置各类 Providers (Context, Navigation)
├── src/
│   ├── components/             # 通用的、无状态的 UI 组件库 (如 TaskItem, TaskInput)
│   ├── context/                # 全局状态管理 (TaskContext)
│   ├── navigation/             # 路由与堆栈导航配置 (AppNavigator)
│   ├── screens/                # 页面级智能组件 (TaskListScreen, TaskDetailScreen)
│   └── types/                  # TypeScript 类型定义声明 (index.ts)
```

## 🛠️ 如何运行 (How to run)

### 环境要求
- [Node.js](https://nodejs.org/) (建议 v18 以上)
- 手机端安装 [Expo Go](https://expo.dev/client) 或配置好 iOS/Android 模拟器环境。

### 安装与启动
1. 将项目克隆到本地并进入目录：
   ```bash
   cd task-app
   ```
2. 安装项目依赖：
   ```bash
   npm install
   ```
3. 启动 Expo 开发服务器：
   ```bash
   npx expo start -c
   ```
4. 运行方式：
   - **iOS**: 在终端按 `i` 键启动 iOS 模拟器 (需 macOS 环境)。
   - **Android**: 在终端按 `a` 键启动 Android 模拟器 (需预装 Android Studio)。
   - **真机测试**: 使用手机自带的相机 (iOS) 或 Expo Go (Android) 扫描终端中生成的二维码。

## 💡 Q&A (常见问题解答)

**Q1: 为什么项目使用的是 React 18 和 Expo SDK 51？**
A: 最新的 Expo SDK 52+ 默认绑定了 React 19，而部分第三方库（包括一些基础的导航和UI库）在 `npm install` 阶段尚未完全解决与 React 19 的 Peer Dependency 冲突。为了保证应用在任何环境下评测时的绝对稳定性和可复现性，本项目主动将 React 降级至 `18.2.0`，并将 Expo 锁定在 `SDK 51`，从而彻底规避了依赖冲突问题，符合大厂在生产环境求稳的最佳实践。

**Q2: 状态管理为什么选择 Context API 而不是 Redux / Zustand？**
A: 根据需求，本项目仅需在内存中维护简单的任务列表状态（增删改查）。Context API 是 React 原生自带的功能，对于这类轻量级的状态共享不仅零包体积成本，且足以保证性能。避免引入外部重型库可以防止过度设计 (Over-engineering)。

**Q3: 项目的组件设计规范是什么？**
A: 项目遵循“木偶组件 (Dumb Components)”与“智能组件 (Smart Components)”相分离的原则。我们将纯 UI 渲染层（如 `TaskItem`, `TaskInput`）抽离到了 `components` 目录下，而将核心业务逻辑、路由跳转和状态分发保留在 `screens` 层，这样大大提升了代码结构的清晰度和后续的可扩展性。
