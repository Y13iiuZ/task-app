import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent 调用 AppRegistry.registerComponent('main', () => App);
// 它还确保无论您是在Expo Go中加载应用还是在原生构建中加载，
// 环境已正确设置

registerRootComponent(App);
