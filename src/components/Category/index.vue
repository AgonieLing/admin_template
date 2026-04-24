<template>
    <div>
        <el-card>
            <el-form inline>
                <el-form-item label="一级分类">
                    <el-select :disabled="scene === 0 ? false : true" v-model="categoryStore.c1Id" @change="handler" style="width: 150px;">
                        <el-option v-for="item in categoryStore.c1Arr" :key="item.id" :label="item.name" :value="item.id"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="二级分类">
                    <el-select :disabled="scene === 0 ? false : true" v-model="categoryStore.c2Id" @change="handler1" style="width: 150px;">
                        <el-option v-for="item in categoryStore.c2Arr" :key="item.id" :label="item.name" :value="item.id"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item  label="三级分类">
                    <el-select :disabled="scene === 0 ? false : true" v-model="categoryStore.c3Id" style="width: 150px;">
                        <el-option v-for="item in categoryStore.c3Arr" :key="item.id" :label="item.name" :value="item.id"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
// 引入分类相关的仓库
import useCategoryStore from '@/store/modules/category';

// 引入分类相关的仓库
let categoryStore = useCategoryStore();

// 分类全局组件挂载完毕，通知仓库发请求获取一级分类数据
onMounted(() => {
    categoryStore.getCategory1();
});
// 一级分类下拉菜单的change事件
const handler = () => {
    // 将二、三级数据清空
    categoryStore.c2Id = '';
    categoryStore.c3Id = '';
    categoryStore.c3Arr = [];
    // 通知仓库获取二级分类数据
    categoryStore.getCategory2();
}
// 二级分类下拉菜单的change事件
const handler1 = () => {
    // 将三级数据清空
    categoryStore.c3Id = '';
    // 通知仓库获取三级分类数据
    categoryStore.getCategory3();
}

defineProps(['scene']);
</script>

<style scoped lang="scss">
</style>
