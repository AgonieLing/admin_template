<template>
    <el-icon style="margin-right: 10px;" @click="changeIcon">
        <component :is="layOutSettingStore.fold ? 'Expand' : 'Fold'" />
    </el-icon>
    <!-- 面包屑 -->
    <el-breadcrumb separator-icon="ArrowRight">
        <!-- 动态展示路由名字与标题 -->
        <el-breadcrumb-item v-for="(item, index) in $route.matched" :key="index" v-show="item.meta.title" :to="item.path">
            <el-icon>
                <component :is="item.meta.icon" />
            </el-icon>
            <span style="margin: 0 5px;">{{item.meta.title}}</span>
        </el-breadcrumb-item>
    </el-breadcrumb>
</template>

<script setup lang="ts">
import useLayOutSettingStore from '@/store/modules/setting.ts';
import { useRoute } from 'vue-router';

// 获取layout配置相关小仓库
let layOutSettingStore = useLayOutSettingStore();
// 获取路由对象
const $route = useRoute();

// 点击图标->切换图标
const changeIcon = () => {
    layOutSettingStore.fold = !layOutSettingStore.fold;
}


</script>

<script lang="ts">
export default {
    name: 'Breadcrumb',
}
</script>


<style scoped lang="scss">
</style>