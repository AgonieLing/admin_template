<template>
    <el-button size="small" icon="Refresh" circle color="white" @click="updateRefresh" style="background-color: white; color: black;"></el-button>
    <el-button size="small" icon="FullScreen" circle @click="fullScreen" style="background-color: white; color: black;"></el-button>
    <el-popover placement="bottom" title="主题设置" :width="300" trigger="click">
        <el-form>
            <el-form-item label="主题颜色">
                <el-color-picker @change="setColor" v-model="color" size="small" show-alpha :predefine="predefineColors"/>
            </el-form-item>
            <el-form-item label="深色模式">
                <el-switch @change="changeDark" v-model="dark" style="margin-left: 24px" inline-prompt active-icon="Moon" inactive-icon="Sunny" />
            </el-form-item>
        </el-form>
        <template #reference>
            <el-button size="small" icon="Setting" circle style="background-color: white; color: black;"></el-button>
        </template>
    </el-popover>
    <img :src="userStore.avatar" style="width: 24px; height: 24px; margin:0 10px; border-radius: 50%;;">
    <!-- 下拉菜单 -->
    <el-dropdown>
        <span class="el-dropdown-link">
            {{userStore.username}}
            <el-icon class="el-icon--right">
                <arrow-down />
            </el-icon>
        </span>
        <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
        </template>
    </el-dropdown>
</template>

<script setup lang="ts">
// 获取小仓库
import useLayOutSettingStore from '@/store/modules/setting.ts';
// 获取用户的小仓库
import useUserStore from '@/store/modules/user.ts';
import { ElFormItem } from 'element-plus';
// 引入路由对象
import { useRouter, useRoute } from 'vue-router';
import { ref } from 'vue';

// 获取小仓库实例
let layOutSettingStore = useLayOutSettingStore();
// 获取用户的小仓库实例
let userStore = useUserStore();
// 获取路由器对象
const $router = useRouter();
// 获取路由对象
const $route = useRoute();
// 主题颜色
const color = ref('rgba(255, 69, 0, 0.68)')
// 预定义颜色
const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
])
// 深色模式
const dark = ref(false);

// 刷新按钮回调
const updateRefresh = () => {
    layOutSettingStore.refresh = !layOutSettingStore.refresh;
}
// 全屏按钮回调
const fullScreen = () => {
    // 判断是否为全屏
    let isFullScreen = document.fullscreenElement;
    if (isFullScreen) {
        // 退出全屏模式
        document.exitFullscreen();
    } else {
        // 实现全屏模式
        document.documentElement.requestFullscreen();
    }
}
// 退出登录按钮回调
const logout = async () => {
    // 清除用户的小仓库中的用户信息
    await userStore.userLogout();
    // 跳转到登录页
    $router.push({path: '/login', query: {redirect: $route.fullPath}});
}
// 深色模式回调
const changeDark = () => {
    // 获取HTML根节点
    let html = document.documentElement;
    // 判断HTML标签是否有类名Dark
    dark.value ? html.className='dark' : html.className='';
}
// 主题颜色设置
const setColor = () => {
    const html = document.documentElement
    getComputedStyle(html).getPropertyValue(`--el-color-primary`)
    html.style.setProperty('--el-color-primary', color.value)

}
</script>

<script lang="ts">
export default {
    name: 'Setting',
}
</script>

<style scoped lang="scss">
</style>
