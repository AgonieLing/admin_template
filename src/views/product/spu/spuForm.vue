<template>
    <el-form label-width="100px">
        <el-form-item label="SPU名称">
            <el-input v-model="spuParams.spuName" placeholder="请输入SPU名称" />
        </el-form-item>
        <el-form-item label="SPU品牌">
            <el-select v-model="spuParams.tmId" style="width: 200px;">
                <el-option v-for="(item) in allTradeMark" :key="item.id" :label="item.tmName" :value="item.id"/>
            </el-select>
        </el-form-item>
        <el-form-item label="SPU描述">
            <el-input v-model="spuParams.description" type="textarea" placeholder="请输入SPU描述" />
        </el-form-item>
        <el-form-item label="SPU图片">
            <!-- 
                v-model:file-list: 展示默认图片
                action: 上传图片的接口地址
                list-type: 文件列表的类型[picture-card: 照片墙、text: 文本列表、picture: 照片列表]
                on-preview: 照片墙点击预览按钮时触发的钩子
                on-remove: 照片墙点击删除按钮时触发的钩子
                before-upload: 照片墙上传成功前的钩子
            -->
            <el-upload v-model:file-list="imgList" action="/api/admin/product/fileUpload"
            list-type="picture-card" :on-preview="handlePictureCardPreview" :on-remove="handleRemove"
            :before-upload="beforeUpload">
                <el-icon><Plus /></el-icon>
            </el-upload>
            <el-dialog v-model="dialogVisible">
                <img w-full :src="dialogImageUrl" alt="图片加载失败" style="width: 100%; height: 100%;" />
            </el-dialog>
        </el-form-item>
        <el-form-item label="SPU销售属性">
            <!-- 展示销售属性的下拉菜单 -->
            <el-select v-model="saleAttrIdAndValueName" :placeholder="unSelectSaleAttr.length ? `还未选择${unSelectSaleAttr.length}个销售属性` : '暂无销售属性可选择'" style="width: 200px;">
                <el-option v-for="(item) in unSelectSaleAttr" :key="item.id" :label="item.name" :value="`${item.id}:${item.name}`" />
            </el-select>
            <el-button @click="addSaleAttr" :disabled="saleAttrIdAndValueName?false:true" type="primary" icon="Plus" style="margin-left: 10px; background-color: skyblue;">添加属性</el-button>
            <!-- 展示销售属性与属性值的表格 -->
            <el-table :data="saleAttr" border style="margin-top: 10px;">
                <el-table-column label="序号" type="index" width="80px" />
                <el-table-column label="销售属性名称" width="120px" prop="saleAttrName"/>
                <el-table-column label="销售属性值">
                    <template #default="scope">
                        <el-tag @close="scope.row.spuSaleAttrValueList.splice(scope.$index, 1)" v-for="tag in scope.row.spuSaleAttrValueList" :key="tag.id" closable style="margin-right: 5px;">
                            {{ tag.saleAttrValueName }}
                        </el-tag>
                        <el-input @blur="toLook(scope.row)" v-model="scope.row.saleAttrValue" v-if="scope.row.flag===true" placeholder="请输入属性值" size="small" style="width: 100px; margin-right: 5px;"></el-input>
                        <el-button @click="toEdit(scope.row)" v-else type="primary" size="small" icon="Plus" style="background-color: greenyellow;"></el-button>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="120px">
                    <template #="scope">
                        <el-button @click="saleAttr.splice(scope.$index, 1)" type="primary" size="small" icon="Delete" style="background-color: silver;"></el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-form-item>
        <el-form-item>
            <el-button :disabled="saleAttr.length>0?false:true" @click="save" type="primary" size="default" style="background-color: skyblue;">保存</el-button>
            <el-button @click="cancel" type="primary" size="default" style="background-color: silver;">取消</el-button>
        </el-form-item>
    </el-form>
</template> 

<script lang="ts" setup>
import { ElMessage } from 'element-plus';
import { ref, computed } from 'vue';
import type { SpuData } from '@/api/product/spu/type';
import { reqAllTrademark, reqSpuImageList, reqSpuHasSaleAttr, reqAllSaleAttr, reqAddOrUpdateSpu } from '@/api/product/spu';
import type { SaleAttrValue, AllTradeMark, SpuImageList, SaleAttrResponseData, HasSaleAttrResponseData, TradeMark, SpuImage, SaleAttr, HasSaleAttr } from '@/api/product/spu/type';

let $emit = defineEmits(['changeScene']);
// 全部品牌数据
let allTradeMark = ref<TradeMark[]>([]);
// 已有的售卖商品的图片
let imgList = ref<SpuImage[]>([]);
// 已有的销售属性
let saleAttr = ref<SaleAttr[]>([]);
// 全部销售属性
let allSaleAttr = ref<HasSaleAttr[]>([]);
// 存储已有的SPU对象
let spuParams = ref<SpuData>({
    category3Id: '', // 收集三级分类的id
    tmId: '',    // 收集品牌id
    spuName: '',    // SPU名称
    description: '',    // SPU描述
    spuSaleAttrList: [],    // 收集SPU销售属性
    spuImageList: []    // 收集SPU图片
});
// 控制对话框的显示与隐藏效果
let dialogVisible = ref<boolean>(false);
// 存储预览图片的url
let dialogImageUrl = ref<string>('');
// 收集未选择的销售属性的ID与名称
let saleAttrIdAndValueName = ref<string>('');

// 点击取消按钮 通知父组件切换场景为0
const cancel = () => {
    $emit('changeScene', {flag: 0, params: 'update'});
}
// 初始化SPU数据
const initSpuData = async (spuData: SpuData) => {
    // spuData 即为父组件传递过来的已有SPU对象[不完整]
    // 存储已有的SPU对象
    spuParams.value = spuData;
    // 获取全部品牌属性
    let trademarkList: AllTradeMark = await reqAllTrademark();
    // 获取某个品牌下的全部售卖商品的图片
    let spuHasImageList: SpuImageList = await reqSpuImageList((spuData.id as number));
    // 获取已有的SPU销售属性
    let spuHasSaleAttrList: SaleAttrResponseData = await reqSpuHasSaleAttr((spuData.id as number));
    // 获取全部销售属性
    let allSaleAttrList: HasSaleAttrResponseData = await reqAllSaleAttr();

    // 存储全部品牌数据
    allTradeMark.value = trademarkList.data;
    // 存储全部售卖商品的图片
    imgList.value = spuHasImageList.data.map(item => {
        return {
            name: item.imgName,
            url: item.imgUrl
        }
    });
    // 存储已有的销售属性
    saleAttr.value = spuHasSaleAttrList.data;
    // 存储全部销售属性
    allSaleAttr.value = allSaleAttrList.data;
}
// 添加一个新的SPU初始化请求方法
const initAddSpu = async (c3Id: number|string) => {
    // 清空数据
    Object.assign(spuParams.value, {
        category3Id: '', // 收集三级分类的id
        tmId: '',    // 收集品牌id
        spuName: '',    // SPU名称
        description: '',    // SPU描述
        spuSaleAttrList: [],    // 收集SPU销售属性
        spuImageList: []    // 收集SPU图片
    });
    imgList.value = [];
    saleAttr.value = [];
    saleAttrIdAndValueName.value = '';
    // 获取全部品牌属性
    let trademarkList: AllTradeMark = await reqAllTrademark();
    // 获取全部销售属性
    let allSaleAttrList: HasSaleAttrResponseData = await reqAllSaleAttr();
    // 存储全部品牌数据
    allTradeMark.value = trademarkList.data;
    // 存储全部销售属性
    allSaleAttr.value = allSaleAttrList.data;
    // 存储三级分类的id
    spuParams.value.category3Id = c3Id;
}
// 照片墙点击预览按钮时触发的钩子
const handlePictureCardPreview = (file: any) => {
    // 存储预览图片的url
    dialogImageUrl.value = file.url;
    // 对话框弹出
    dialogVisible.value = true;
}
// 照片墙点击删除按钮时触发的钩子
const handleRemove = () => {
    // 从文件列表中删除当前文件
    // imgList.value = imgList.value.filter(item => item.url !== file.url);
}
// 照片墙上传成功前的钩子 约束照片的文件类型与大小
const beforeUpload = (file: any) => {
    if(file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/gif'){
        if(file.size/1024/1024 < 3){
            return true;
        }else{
            ElMessage.error({
                message: '图片大小不能超过3MB',
                type: 'error'
            });
            return false;
        }
    }else{
        ElMessage.error({
            message: '请上传jpg、png、gif格式的图片',
            type: 'error'
        });
        return false;
    }
}
// 计算出当前SPU还未拥有的销售属性
const unSelectSaleAttr = computed(() => {
    let unSelectArr = allSaleAttr.value.filter(item => {
        return saleAttr.value.every(item1 => {
            return item.name !== item1.saleAttrName;
        });
    });
    return unSelectArr;
})
// 添加销售属性按钮的回调
const addSaleAttr = () => {
    const [baseSaleAttrId, saleAttrName] = saleAttrIdAndValueName.value.split(':');
    // 准备一个新的销售属性对象 
    let newSaleAttr: SaleAttr = {
        baseSaleAttrId,
        saleAttrName,
        spuSaleAttrValueList: []
    }
    // 追加到数组当中
    saleAttr.value.push(newSaleAttr);
    // 清空输入框
    saleAttrIdAndValueName.value = '';
}
// 属性值按钮的点击事件
const toEdit = (row: SaleAttr) => {
    // 点击按钮后 input组件显示且按钮隐藏
    row.flag = true;
    row.saleAttrValue = '';
}
// 表单元素失去焦点的事件回调
const toLook = (row: SaleAttr) => {
    // 收集属性的id与属性值
    const {baseSaleAttrId, saleAttrValue} = row;
    // 整理成服务器需要的属性值形式
    let newSaleAttrValue: SaleAttrValue = {
        baseSaleAttrId,
        saleAttrValueName: (saleAttrValue as string)
    }

    // 属性值是否为空判断
    if((saleAttrValue as string).trim() === ''){
        ElMessage.error({
            message: '属性值不能为空',
            type: 'warning'
        });
        row.flag = false;
        return;
    }
    // 属性值是否重复判断
    let repeat = row.spuSaleAttrValueList.find(item => item.saleAttrValueName === (saleAttrValue as string));
    if(repeat){
        ElMessage.error({
            message: '属性值已存在',
            type: 'warning'
        });
        row.flag = false;
        return;
    }
    // 追加新的属性值对象
    row.spuSaleAttrValueList.push(newSaleAttrValue);
    // 切换为查看模式
    row.flag = false;
}
// 保存按钮的回调
const save = async () => {
    // 整理参数
    // 1.照片墙数据
    spuParams.value.spuImageList = imgList.value.map((item: any) => {
        return {
            imgName: item.name,
            imgUrl: (item.response && item.response.data) || item.url
        }
    });
    // 2.整理销售属性的数据
    spuParams.value.spuSaleAttrList = saleAttr.value;

    let res = await reqAddOrUpdateSpu(spuParams.value);
    if(res.code === 200){
        ElMessage.success({
            message: spuParams.value.id ? '更新成功' : '新增成功',
            type: 'success'
        });
        // 通知父组件 切换场景为0
        $emit('changeScene', {flag: 0, params: spuParams.value.id ? 'update' : 'add'});
    } else {
        ElMessage.error({
            message: spuParams.value.id ? '更新失败' : '新增失败',
            type: 'error'
        });
    }
}
// 对外暴露
defineExpose({initSpuData, initAddSpu});
</script>

<style scoped lang="scss">
</style>
