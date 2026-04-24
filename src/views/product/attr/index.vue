<template>
    <div>
        <Category :scene="scene" />
        <el-card style="margin-top: 10px;">
            <div v-show="scene === 0">
                <el-button type="primary" size="default" icon="Plus" :disabled="!categoryStore.c3Id" @click="addAttr" style="background-color: skyblue">添加属性</el-button>
                <el-table border :data="attrArr" style="margin: 10px 0;">
                    <el-table-column label="序号" align="center" type="index" width="80px"></el-table-column>
                    <el-table-column label="属性名称" width="120px" prop="attrName"></el-table-column>
                    <el-table-column label="属性值名称">
                        <template #="scope">
                            <el-tag v-for="item in scope.row.attrValueList" :key="item.id" type="primary" style="margin: 5px;">{{item.valueName}}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="120px">
                        <template #="scope">
                            <el-button type="primary" size="small" icon="Edit" @click="upateAttr(scope.row)">编辑</el-button>
                            <el-popconfirm :title="`确认删除${scope.row.attrName}吗?`" width="200px" @confirm="deleteAttr(scope.row.id)">
                                <template #reference>
                                    <el-button type="danger" size="small" icon="Delete">删除</el-button>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <!-- 展示添加属性与修改数据的结构 -->
            <div v-show="scene === 1">
                <el-form :inline="true">
                    <el-form-item label="属性名称">
                        <el-input v-model="attrParams.attrName" placeholder="请输入属性名称"></el-input>
                    </el-form-item>
                </el-form>
                <el-button @click="addAttrValue" :disabled="attrParams.attrName ? false : true" type="primary" size="default" icon="Plus" style="background-color: skyblue;">添加属性值</el-button>
                <el-button type="primary" size="default" @click="cancel" style="background-color: silver;">取消</el-button>
                <el-table :data="attrParams.attrValueList" border style="margin: 10px 0;">
                    <el-table-column width="80px" align="center" type="index" label="序号"></el-table-column>
                    <el-table-column label="属性值名称">
                        <template #="scope">
                            <el-input :ref="(vc:any) => inputArr[scope.$index] = vc" v-if="scope.row.flag" @blur="toLook(scope.row,scope.$index)" v-model="scope.row.valueName" size="small" placeholder="请输入属性值名称"></el-input>
                            <div v-else @click="toEdit(scope.row,scope.$index)">{{ scope.row.valueName }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="属性值操作">
                        <template #="scope">
                            <el-button type="primary" size="small" icon="Delete" @click="attrParams.attrValueList.splice(scope.$index, 1)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button type="primary" size="default" @click="save" style="background-color: skyblue;" :disabled="attrParams.attrValueList.length>0?false:true">保存</el-button>
                <el-button type="primary" size="default" @click="cancel" style="background-color: skyblue;">取消</el-button>
            </div>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import useCategoryStore from '@/store/modules/category';
import {watch,ref,reactive,nextTick,onBeforeUnmount} from 'vue';
import {reqAttr, reqAddOrUpdateAttr, reqRemoveAttr} from '@/api/product/attr';
import type {AttrResponseData,Attr,AttrValue} from '@/api/product/attr/type';
import {ElMessage} from 'element-plus';

// 引入分类相关的仓库
let categoryStore = useCategoryStore();
// 存储已有的属性与属性值
let attrArr = ref<Attr[]>([]);
// 定义卡片组件内容切换的变量
let scene = ref<number>(0); 
// 手机新增属性的数据
let attrParams = reactive<Attr>({
    attrName: '',   // 属性名字
    categoryId: '',  // 三级分类id
    categoryLevel: 3,   // 代表三级分类
    attrValueList: [],  // 属性值
})
// 存储对应的组件实例el-input
let inputArr = ref<any>([]);

// 监听三级分类id的变化
watch(() => categoryStore.c3Id, () => {
    // 清空上次查询的属性与属性值
    attrArr.value = [];
    // 保证三级分类得有才能发请求
    if(!categoryStore.c3Id) return;
    getAttr();
})
// 获取已有的属性与属性值方法
const getAttr = async () => {
    const {c1Id, c2Id, c3Id} = categoryStore;
    const res: AttrResponseData = await reqAttr(c1Id, c2Id, c3Id);
    if(res.code === 200){
        attrArr.value = res.data;
    }   
}
// 添加按钮的回调
const addAttr = () => {
    // 每次点击 先清空数据
    Object.assign(attrParams, {
        attrName: '',
        categoryId: categoryStore.c3Id,
        categoryLevel: 3,
        attrValueList: [],
    })
    scene.value = 1;
}
// 编辑按钮的回调
const upateAttr = (row:Attr) => {
    scene.value = 1;
    // 将已有的属性对象赋值给attrParams
    Object.assign(attrParams, JSON.parse(JSON.stringify(row)));
}
// 删除属性按钮的回调
const deleteAttr = async (attrId: number) => {
    // 发送请求
    let res:any = await reqRemoveAttr(attrId);
    if(res.code === 200){
        // 刷新数据
        getAttr();
        ElMessage({
            message: '删除成功',
            type: 'success',
        })
    }else{
        ElMessage({
            message: '删除失败',
            type: 'error',
        })
    }
}
// 取消按钮的回调
const cancel = () => {
    scene.value = 0;
}
// 添加属性值按钮的回调
const addAttrValue = () => {
    // 点击按钮时 向数组添加一个属性值对象
    attrParams.attrValueList.push({
        valueName: '',
        flag: true, // 控制每个属性值的编辑模式与查看模式的切换
    });
    // 获取最后的el-input组件 聚焦
    nextTick(() => {
        inputArr.value[attrParams.attrValueList.length-1].focus();
    })
}
// 保存按钮的回调
const save = async () => {
    // 发送请求
    let res:any = await reqAddOrUpdateAttr(attrParams);
    if(res.code === 200){
        // 切换卡片内容
        scene.value = 0;
        // 提示i西南西
        ElMessage({
            message: attrParams.id ? '修改成功' : '添加成功',
            type: 'success',
        })
        // 刷新数据
        getAttr();
    }else{
        ElMessage({
            message: attrParams.id ? '修改失败' : '添加失败',
            type: 'error',
        })
    }
}
// 属性值表单元素失去焦点的事件
const toLook = (row:AttrValue, index:number) => {
    // 属性值是否为空判断
    if(row.valueName.trim() === ''){
        // 清空属性值
        attrParams.attrValueList.splice(index, 1);
        ElMessage({
            message: '属性值不能为空',
            type: 'warning',
        })
        return;
    }
    // 属性值是否重复判断
    let repeat = attrParams.attrValueList.find((item) => {
        if(item != row){
            return item.valueName === row.valueName;
        }
    })
    if(repeat){
        // 将重复的属性值从数组中去除
        attrParams.attrValueList.splice(index, 1);
        ElMessage({
            message: '属性值不能重复',
            type: 'warning',
        })
        return;
    }
    row.flag = false;
}
// 属性值表单元素点击事件
const toEdit = (row:AttrValue, index:number) => {
    row.flag = true;
    // nextTick 响应式数据发生变化 获取更新的DOM组件实例
    nextTick(() => {
        inputArr.value[index].focus();
    })
}
// 组件销毁时，将仓库分类相关的数据清空
onBeforeUnmount(() => {
    categoryStore.$reset();
})
</script>

<style scoped lang="scss">
</style>
