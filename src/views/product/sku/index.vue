<template>
    <el-card>
        <el-table border style="margin: 10px 0;" :data="skuArr">
            <el-table-column label="序号" type="index" width="150px" align="center"></el-table-column>
            <el-table-column label="名称" show-overflow-tooltip width="250px" prop="skuName"></el-table-column> 
            <el-table-column label="描述" show-overflow-tooltip width="250px" prop="skuDesc"></el-table-column>
            <el-table-column label="图片" width="250px">
                <template #="scope">
                    <img :src="scope.row.skuDefaultImg" alt="" style="width: 100px; height: 100px;" >
                </template>
            </el-table-column>  
            <el-table-column label="重量" width="250px" prop="weight"></el-table-column>  
            <el-table-column label="价格" width="250px" prop="price"></el-table-column>  
            <el-table-column label="操作" fixed="right" width="250px">
                <template #="scope">
                    <el-button @click="updateSale(scope.row)" type="primary" size="small" :icon="scope.row.isSale === 1 ? 'Top' : 'Bottom'" style="background-color: greenyellow;"></el-button>
                    <el-button @click="updateSku" type="primary" size="small" icon="Edit" style="background-color: skyblue;"></el-button>
                    <el-button @click="findSku(scope.row)" type="primary" size="small" icon="InfoFilled" style="background-color: silver;"></el-button>
                    <el-popconfirm @confirm="removeSku(scope.row)" :title="`确认删除${scope.row.skuName}吗？`" icon="Delete" width="200px">
                        <template #reference>
                            <el-button type="primary" size="small" icon="Delete" style="background-color: red;"></el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>  
        </el-table>
        <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[10, 15, 20, 30]" 
            layout="prev, pager, next, jumper, ->, sizes, total"  :total="total" :background="true"
            @current-change="getHasSku" @size-change="handler"/>
        <!-- 抽屉组件：展示商品的详情 -->
        <el-drawer v-model="drawer" title="查看商品详情">
            <template #default>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">名称</el-col>
                    <el-col :span="18">{{ skuInfo.skuName }}</el-col>
                </el-row>
                <el-row  style="margin: 10px 0;">
                    <el-col :span="6">描述</el-col>
                    <el-col :span="18">{{ skuInfo.skuDesc }}</el-col>
                </el-row>
                <el-row  style="margin: 10px 0;">
                    <el-col :span="6">价格</el-col>
                    <el-col :span="18">{{ skuInfo.price }}</el-col>
                </el-row>
                <el-row  style="margin: 10px 0;">
                    <el-col :span="6">平台属性</el-col>
                    <el-col :span="18">
                        <el-tag v-for="item in skuInfo.skuAttrValueList" :key="item.id" style="margin-right: 5px;">{{ item.valueName }}</el-tag>
                    </el-col>
                </el-row>
                <el-row  style="margin: 10px 0;">
                    <el-col :span="6">销售属性</el-col>
                    <el-col :span="18">
                        <el-tag v-for="item in skuInfo.skuSaleAttrValueList" :key="item.id" style="margin-right: 5px;">{{ item.saleAttrValueName }}</el-tag>
                    </el-col>
                </el-row>
                <el-row  style="margin: 10px 0;">
                    <el-col :span="6">商品图片</el-col>
                    <el-col :span="18">
                        <el-carousel :intercal="4000" type="card" height="200px">
                            <el-carousel-item v-for="item in skuInfo.skuImageList" :key="item.id">
                                <img :src="item.imgUrl" alt="" style="width: 100%; height: 100%;" >
                            </el-carousel-item>
                        </el-carousel>
                    </el-col>
                </el-row>
            </template>
        </el-drawer>
    </el-card>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { ref, onMounted } from 'vue'
import { reqSkuList, reqOnSale, reqCancelSale, reqSkuInfo, reqRemoveSku } from '@/api/product/sku'
import type { SkuResponseData, SkuData, SkuInfoData  } from '@/api/product/sku/type'

let pageNo = ref<number>(1)
let pageSize = ref<number>(10)
let total = ref<number>(100)
// 存储sku数据
let skuArr = ref<SkuData[]>([])
// 控制抽屉显示与隐藏
let drawer = ref<boolean>(false)
let skuInfo = ref<SkuData>({});

// 组件挂载完毕
onMounted(() => {
    getHasSku();
});
// 获取SKU
const getHasSku = async (pager=1) => {
    pageNo.value = pager;
    let res: SkuResponseData = await reqSkuList(pageNo.value, pageSize.value);
    if (res.code === 200) {
        total.value = res.data.total;
        skuArr.value = res.data.records;
    }
}
// 分页器下来菜单发生变化时触发
const handler = () => {
    getHasSku();
}
// 商品上架与下架操作
const  updateSale = async (row: SkuData) => {
    if(row.isSale === 1){
        await reqCancelSale((row.id as number));
        row.isSale = 0;
        ElMessage.success({
            message: '下架成功',
            type: 'success'
        });
        getHasSku(pageNo.value);
    } else {
        await reqOnSale((row.id as number));
        row.isSale = 1;
        ElMessage.success({
            message: '上架成功',
            type: 'success'
        });
        getHasSku(pageNo.value);
    }
}
// 更新已有的SKU
const updateSku = () => {
    ElMessage.success({
        message: '努力开发中.....',
        type: 'success'
    });
}
// 查看商品详情按钮的回调
const findSku = async (row: SkuData) => {
    // 显示抽屉
    drawer.value = true;
    // 获取已有的商品详情数据
    let res: SkuInfoData = await reqSkuInfo((row.id as number));
    if (res.code === 200) {
        skuInfo.value = res.data;
    }
}
// 删除按钮的回调
const removeSku = async (row: SkuData) => {
    let res:any = await reqRemoveSku((row.id as number));
    if (res.code === 200) {
        ElMessage.success({
            message: '删除成功',
            type: 'success'
        });
        getHasSku(skuArr.value.length>1?pageNo.value:pageNo.value-1);
    }else{
        ElMessage.error({
            message: '系统数据无法删除',
            type: 'error'
        });
    }
}
</script>

<style scoped lang="scss">
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 150px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
