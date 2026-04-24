import { createApp } from 'vue';
import App from '@/App.vue';
// 引入elemt-plus插件与样式
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
// 配置element-plus国际化
import zhCn from 'element-plus/es/locale/lang/zh-cn'
// 引入模板的全局样式
import '@/styles/index.scss'
// svg插件需要配置代码
import 'virtual:svg-icons-register'
// 引入自定义插件对象：注册整个项目全局组件
import globalComponents from '@/components/index.ts'
// 引入路由
import router from '@/router/index.ts'
// 引入仓库
import pinia from '@/store/index.ts'
// 引入路由鉴权
import './permisstion.ts'
// 暗黑模式样式
import 'element-plus/theme-chalk/dark/css-vars.css'

// 获取应用实例对象
const app = createApp(App);
// 挂载应用实例对象
app.use(ElementPlus, {
    locale: zhCn,
});
// 挂载自定义插件对象
app.use(globalComponents);
// 挂载路由
app.use(router);
// 挂载仓库
app.use(pinia);


app.mount('#app');