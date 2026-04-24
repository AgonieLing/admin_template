// 小仓库：layout组件相关配置仓库
import { defineStore } from 'pinia';

let useLayOutSettingStore = defineStore('SettingStore', {
    // 数据存储
    state: () => {
        return {
            fold: false,    //用户控制菜单折叠还是收起
            refresh: false,   //控制刷新页面
        }
    },
})

export default useLayOutSettingStore;