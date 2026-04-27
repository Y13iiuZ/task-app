# Task App

本项目是一个基于 Expo 的 React Native 应用。

## 📦 项目依赖包说明

对于刚接触 React Native 的开发者，这里列出了项目中各项依赖的作用：

### 核心框架

*   **`expo`**: Expo 核心框架。它在 React Native 之上封装了大量好用的原生 API（如相机、定位等），并提供了极简的运行和打包工具。
*   **`react`**: 构建用户界面的核心 JavaScript 库。
*   **`react-native`**: React Native 核心库，让我们可以使用 React 语法来编写 iOS 和 Android 的原生应用。

### 页面导航 (React Navigation)

*   **`@react-navigation/native`**: 导航库的核心包，提供了路由管理的基础功能。
*   **`@react-navigation/native-stack`**: 原生堆栈导航器，负责页面之间的跳转和返回，并提供接近原生的丝滑切换动画。
*   **`react-native-screens`**: 导航库的底层核心依赖！它将 RN 视图映射为 iOS/Android 原生导航控制器，大幅提升页面切换性能和内存管理。
*   **`react-native-safe-area-context`**: 用于处理现代手机的“安全区域”（比如刘海屏、灵动岛、底部小黑条），确保你的 UI 元素不会被这些硬件区域遮挡。

### Web 端支持

*   **`react-native-web`**: 将 React Native 的组件和 API 转换为 Web 端的 DOM 元素。当你在终端运行 `npm run web` 时，全靠它让 App 在浏览器里跑起来。
*   **`react-dom`**: React 的 Web 端渲染器，与 `react-native-web` 配合使用。

### UI 工具
*   **`expo-status-bar`**: 用于控制手机顶部状态栏（显示时间、电量、信号的那一栏）的样式，例如将状态栏文字设置为黑色或白色，以适配你的 App 背景色。

### 开发依赖 (devDependencies)
*   **`typescript`**: TypeScript 语言核心库，提供强类型支持，能在写代码时帮你揪出很多低级错误。
*   **`@types/react`**: React 的 TypeScript 类型声明文件，让你在写 React 代码时拥有完善的代码提示。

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

**Q4: 项目的某些依赖看似没用到实则是必须的？**
A: 比如说 `react-native-screens` 和 `react-native-web` 是为了支持 React Native 在 iOS 和 Android 上的屏幕动画和 Web 环境的渲染。这些依赖在项目中被直接使用，而不是作为中间件或插件，因此是必须的。其实也可以通过 `npm view @react-navigation/native-stack peerDependencies`去查看就知道了。
