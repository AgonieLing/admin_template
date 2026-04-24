<template>
    <el-from>
        <el-form-item label="SKU名称">
            <el-input v-model="skuParams.skuName" placeholder="请输入SKU名称"></el-input>
        </el-form-item>
        <el-form-item label="价格(元)">
            <el-input v-model="skuParams.price" placeholder="请输入价格" type="number"></el-input>
        </el-form-item>
        <el-form-item label="重量(克)">
            <el-input v-model="skuParams.weight" placeholder="请输入重量" type="number"></el-input>
        </el-form-item>
        <el-form-item label="SKU描述">
            <el-input v-model="skuParams.skuDesc" placeholder="请输入SKU描述"></el-input>
        </el-form-item>
        <el-form-item label="平台属性">
            <el-form :inline="true">
                <el-form-item v-for="item in attrArr" :key="item.id" :label="item.attrName">
                    <el-select v-model="item.attrIdAndValueId" style="width: 150px;">
                        <el-option v-for="attrValue in item.attrValueList" :value="`${item.id}:${attrValue.id}`" :key="attrValue.id" :label="attrValue.valueName"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-form-item>
        <el-form-item label="销售属性">
            <el-form :inline="true">
                <el-form-item v-for="item in saleArr" :key="item.id" :label="item.saleAttrName">
                    <el-select v-model="item.saleIdAndValueId" style="width: 150px;">
                        <el-option v-for="saleAttrValue in item.spuSaleAttrValueList" :value="`${item.id}:${saleAttrValue.id}`" :key="saleAttrValue.id" :label="saleAttrValue.saleAttrValueName"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-form-item>
        <el-form-item label="图片名称">
            <el-table border :data="imageArr" ref="table">
                <el-table-column type="selection" align="center" width="80px"></el-table-column>
                <el-table-column label="图片">
                    <template #="scpoe">
                        <img :src="scpoe.row.imgUrl" alt="" style="width: 100px; height: 100px;">
                    </template>
                </el-table-column>
                <el-table-column label="名称" prop="imgName"></el-table-column>
                <el-table-column label="操作">
                    <template #="scpoe">
                        <el-button @click="handler(scpoe.row)" type="primary" size="small" style="background-color: skyblue;">设置默认</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-form-item>
        <el-form-item>
            <el-button @click="save" type="primary" size="defalut" style="background-color: skyblue;">保存</el-button>
            <el-button @click="cancel" type="primary" size="defalut" style="background-color: silver;">取消</el-button>
        </el-form-item>
    </el-from>
</template> 

<script lang="ts" setup>
import {reactive, ref} from 'vue';
import {reqAttr} from '@/api/product/attr';
import {reqSpuImageList, reqSpuHasSaleAttr, reqAddSku} from '@/api/product/spu';
import type { SkuData } from '@/api/product/spu/type';
import {ElMessage} from 'element-plus';

let $emit = defineEmits(['changeScene']);
// 平台属性
let attrArr = ref<any>([]);
// 销售属性
let saleArr = ref<any>([]);
// 图片数据
let imageArr = ref<any>([]);
// 收集SKU参数
let skuParams = reactive<SkuData>({
    category3Id: '',
    tmId: '',
    spuId: '',
    skuName: '',
    price: '',
    weight: '',
    skuDesc: '',
    skuDefaultImg: '',
    skuAttrValueList: [],
    skuSaleAttrValueList: [],
});
// 获取table组件实例
let table = ref<any>(null);

// 取消按钮的回调
const cancel = () => {
    $emit('changeScene', {flag: 0, params: ''});
}
// 设置默认按钮的回调
const handler = (row: any) => {
    // 点击时 全部复选框不勾选
    imageArr.value.forEach((item: any) => {
        table.value.toggleRowSelection(item, false);
    });
    // 选中复选框
    table.value.toggleRowSelection(row, true);
    skuParams.skuDefaultImg = row.imgUrl;
}
// 保存按钮的回调
const save = async () => {
    // 整理参数
    skuParams.skuAttrValueList = attrArr.value.reduce((prev: any, next: any) => {
        if(next.attrIdAndValueId) {
            let [attrId, valueId] = next.attrIdAndValueId.split(':');
            prev.push({attrId, valueId});
        }
        return prev;
    }, []);
    skuParams.skuSaleAttrValueList = saleArr.value.reduce((prev: any, next: any) => {
        if(next.saleIdAndValueId) {
            let [saleAttrId, saleAttrValueId] = next.saleIdAndValueId.split(':');
            prev.push({saleAttrId, saleAttrValueId});
        }
        return prev;
    }, []);
    // 添加SKU请求
    let res:any = await reqAddSku(skuParams);
    if(res.code === 200) {
        ElMessage.success({
            message: '添加SKU成功',
            type: 'success',
        });
        $emit('changeScene', {flag: 0, params: ''});
    } else {
        ElMessage.error({
            message: '添加SKU失败',
            type: 'error',
        });
    }
}
// 当前子组件的方法对外暴露
const initSkuData = async (c1Id: number|string, c2Id: number|string, spu: any) => {
    // 获取平台属性
    let platformAttrList:any = await reqAttr(c1Id, c2Id, spu.category3Id);
    // 获取销售属性
    let saleAttrList:any = await reqSpuHasSaleAttr(spu.id);
    // 获取图片数据
    let imageList:any = await reqSpuImageList(spu.id);
    // 赋值
    attrArr.value = platformAttrList.data;
    saleArr.value = saleAttrList.data;
    imageArr.value = imageList.data;
    // 收集数据
    skuParams.category3Id = spu.category3Id;
    skuParams.tmId = spu.tmId;
    skuParams.spuId = spu.id;
}
defineExpose({initSkuData});
</script>

<style scoped lang="scss">
</style>
