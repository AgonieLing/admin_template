<template>
    <div class="layout_container">
        <!-- 左侧菜单 -->
         <div class="layout_silder">
            <Logo />
            <!-- 菜单列表 -->
            <!-- 滚动组件 -->
            <el-scrollbar class="scrollbar" >
                <!-- 菜单组件 -->
                <el-menu :default-active="$route.path" background-color="#001529" 
                text-color="white" :collapse="layOutSettingStore.fold ? true : false" 
                active-text-color="yellowgreen">
                    <Menu :menuList="userStore.menuRoutes" />
                </el-menu>
            </el-scrollbar>
         </div>
         <!-- 顶部导航 -->
         <div class="layout_tabbar" :class="{'fold': layOutSettingStore.fold ? true : false}">
            <Tabbar />
         </div>
         <!-- 主体内容 -->
         <div class="layout_main" :class="{'fold': layOutSettingStore.fold ? true : false}">
            <Main />
         </div>
    </div>
</template>

<script setup lang="ts">
import Logo from './logo/index.vue';
import Menu from './menu/index.vue';
import Tabbar from './tabbar/index.vue';
// 引入用户相关的小仓库
import useUserStore from '@/store/modules/user.ts';
// 右侧内容展示区
import Main from './main/index.vue';
import { useRoute } from 'vue-router';
// 引入layout配置相关的小仓库
import useLayOutSettingStore from '@/store/modules/setting.ts';


// 获取路由对象
const $route = useRoute();
// 获取用户小仓库
let userStore = useUserStore();
// 获取layout配置相关小仓库
let layOutSettingStore = useLayOutSettingStore();
</script>

<script lang="ts">
export default{
    name: 'Layout',
}
</script>

<style scoped lang="scss">
.layout_container {
    width: 100%;
    height: 100vh;
    
    .layout_silder {
        color: white;
        width: $base-menu-width;
        height: 100vh;
        background-color: $base-menu-backround;
        transition: all 0.3s;

        .scrollbar {
            width: 100%;
            height: calc(100vh - $base-menu-logo-height);
            .el-menu {
                border-right: none;
            }
        }
    }

    .layout_tabbar {
        width: calc(100% - $base-menu-width);
        height: $base-tabbar-height;
        position: fixed;
        top: 0;
        left: $base-menu-width;
        transition: all 0.3s;

        &.fold {
            width: calc(100vw - $base-menu-fold-width);
            left: $base-menu-fold-width;
        }
    }

    .layout_main {
        width: calc(100% - $base-menu-width);
        height: calc(100vh - $base-tabbar-height);
        background-color: white;
        position: absolute;
        top: $base-tabbar-height;
        left: $base-menu-width;
        padding: 20px;
        overflow: auto;
        transition: all 0.3s;

        &.fold {
            width: calc(100vw - $base-menu-fold-width);
            left: $base-menu-fold-width;
        }
    }
}
</style>