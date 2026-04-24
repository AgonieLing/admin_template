<template>
    <div>
        <Category :scene="scene" />
        <el-card style="margin-top: 10px;">
            <!-- 显示已有的SPU组件 -->
            <div v-show="scene===0">
                <el-button @click="addSpu" type="primary" size="default" icon="Plus" style="background-color: skyblue;" :disabled="!categoryStore.c3Id">添加SPU</el-button>
                <el-table style="margin: 10px 0;" border :data="records">
                    <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
                    <el-table-column label="SPU名称" prop="spuName"></el-table-column>
                    <el-table-column label="SPU描述" prop="description" show-overflow-tooltip></el-table-column>
                    <el-table-column label="SPU操作">
                        <template #="scope">
                            <el-button @click="addSku(scope.row)" type="primary" size="samll" icon="Plus" title="添加SKU" style="background-color: skyblue;"></el-button>
                            <el-button @click="updateSpu(scope.row)" type="primary" size="samll" icon="Edit" title="修改SPU" style="background-color: orange;"></el-button>
                            <el-button @click="findSku(scope.row)" type="primary" size="samll" icon="View" title="查看SKU列表" style="background-color: yellowgreen;"></el-button>
                            <el-popconfirm @confirm="deleteSpu(scope.row)" :title="`确认删除${scope.row.spuName}吗？`" icon="Delete" width="200px">
                                <template #reference>
                                    <el-button type="primary" size="samll" icon="Delete" title="删除SPU" style="background-color: silver;"></el-button>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column> 
                </el-table>
                <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]" 
                layout="prev, pager, next, jumper, ->, sizes, total"  :total="total" :background="true"
                @current-change="getHasSpu" @size-change="changeSize"/>
            </div>
            <!-- 添加|修改SPU子组件 -->
            <SpuForm ref="spuFormRef" v-show="scene===1" @changeScene="changeScene"/>
            <!-- 添加SKU子组件 -->
            <SkuForm ref="skuFormRef" v-show="scene===2" @changeScene="changeScene"/>
            <!-- dialog对话框：展示已有的SKU数据 -->
            <el-dialog v-model="show" title="SKU列表">
                <el-table border :data="skuArr">
                    <el-table-column label="SKU名称" prop='skuName'></el-table-column>
                    <el-table-column label="SKU价格" prop='price'></el-table-column>
                    <el-table-column label="SKU重量" prop="weight"></el-table-column>
                    <el-table-column label="SKU图片">
                        <tempalte #="scope">
                           <img :src="scope.row.skuDefaultImg" style="width: 100px; height: 100px;"> 
                        </tempalte>
                    </el-table-column>
                </el-table>
            </el-dialog>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import {ref, watch, onBeforeUnmount} from 'vue';
import useCategoryStore from '@/store/modules/category';
import { reqSkuList, reqHasSpu, reqRemoveSpu } from '@/api/product/spu';
import type { HasSpuResponseData, Records, SpuData, SkuInfoData, SkuData } from '@/api/product/spu/type';
import SkuForm from './skuForm.vue';
import SpuForm from './spuForm.vue';

// 场景数据
let scene = ref<number>(0);    // 0: 显示已有的SPU 1：显示添加|修改SPU 2：显示添加SKU
// 分页器默认页码
let pageNo = ref<number>(1);
// 每页多少数据
let pageSize = ref<number>(3);
let categoryStore = useCategoryStore();
// 存储SPU数据
let records = ref<Records>([]);
// 存储已有的SPU总个数
let total = ref<number>(0);
// 获取子组件实例SpuForm
let spuFormRef = ref<any>();
// 获取子组件实例SkuForm
let skuFormRef = ref<any>();
// 存储全部的SKU数据
let skuArr = ref<SkuData[]>([]);
// 控制展示SKU数据的对话框是否显示
let show = ref<boolean>(false);

// 监听三级分类ID变化
watch(() => categoryStore.c3Id, () => {
    // 保证有三级分类
    if(!categoryStore.c3Id) return;
    getHasSpu();
});
// 获取某三级分类的全部SPU数据
const getHasSpu = async (pager=1) => {
    // 修改当前页码
    pageNo.value = pager;
    let res: HasSpuResponseData = await reqHasSpu(pageNo.value, pageSize.value, categoryStore.c3Id);
    if(res.code === 200) {
        records.value = res.data.records;
        total.value = res.data.total;
    }
}
// 分页器下拉菜单发生变化时触发
const changeSize = () => {
    getHasSpu();
}
// 点击添加SPU按钮的回调
const addSpu = () => {
    // 切换为场景1
    scene.value = 1;
    // 调用子组件实例方法 获取已有的SPU数据
    spuFormRef.value.initAddSpu(categoryStore.c3Id as number|string);
}
// 点击修改SPU按钮的回调
const updateSpu = (row: SpuData) => {
    // 切换为场景1
    scene.value = 1;
    // 调用子组件实例方法 获取已有的SPU数据
    spuFormRef.value.initSpuData(row);
}
// 子组件SpuForm绑定自定义事件 让子组件通知父组件切换场景为0
const changeScene = (obj:any) => {
    // 子组件SpuForm点击取消变为场景0
    scene.value = obj.flag;
    if(obj.params === 'update') {
        // 更新留在当前页
        getHasSpu(pageNo.value);
    }else{
        // 添加返回第一页
        getHasSpu();
    }
}
// 点击添加SKU按钮的回调
const addSku = (row: SpuData) => {
    // 切换场景为2
    scene.value = 2;
    // 调用子组件实例方法 获取已有的SKU数据
    skuFormRef.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row);
}
// 查看SKU按钮的回调
const findSku = async (row: SpuData) => {
    let res: SkuInfoData = await reqSkuList((row.id as number));
    if(res.code === 200) {
        skuArr.value = res.data;
        show.value = true;
    }
}
// 删除已有的SPU按钮的回调
const deleteSpu = async (row: SpuData) => {
    let res: any = await reqRemoveSpu((row.id as number));
    if(res.code === 200) {
        ElMessage.success({
                message: '删除成功',
                type: 'success'
        });
        // 获取剩余的SPU数据
        getHasSpu(records.value.length>1 ? pageNo.value : pageNo.value-1);
    }else {
        ElMessage.error({
                message: '删除失败',
                type: 'error'
        });
    }
}
onBeforeUnmount(() => {
    categoryStore.$reset();
})
</script>

<style scoped lang="scss">
</style>
