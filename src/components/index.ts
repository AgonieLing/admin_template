import SvgIcon from './SvgIcon/index.vue';
import Category from './Category/index.vue';
// 引入element-plus提供全部图标组件
import * as ElementPlusIconsVue from '@element-plus/icons-vue';


const allGlobalComponents = {
    SvgIcon,
    Category,
}
// 对外暴露插件对象
export default {
    install(app:any){
        // 注册所有全局组件
        Object.keys(allGlobalComponents).forEach(key => {
            app.component(key, allGlobalComponents[key as keyof typeof allGlobalComponents])
        });
        // 注册element-plus图标组件
        for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
            app.component(key, component)
        }   
    }
}