<template>
    <el-card class="box-card">
        <!-- 卡片顶部添加品牌按钮 -->
        <el-button type="primary" size="medium" icon="Plus" style="background-color: skyblue;" @click="addTradeMark">添加品牌</el-button>
        <!-- 表格组件 展示已有的品牌数据 -->
        <el-table style="margin: 10px 0" border :data="tradeMarkArr">
            <el-table-column label="序号" width="80px" align="center" type="index"/>
            <el-table-column label="品牌名称" prop="name"/>
            <el-table-column label="品牌LOGO">
                <template #="scope">
                    <img :src="scope.row.logoUrl" alt="图片加载失败" style="width: 150px; height: 150px;">
                </template>
            </el-table-column>
            <el-table-column label="品牌操作">
                <template #="scope">
                    <el-button type="primary" size="default" icon="Edit" style="background-color: orange;" @click="changeTradeMark(scope.row)"></el-button>
                    <el-popconfirm :title="`确定要删除${ scope.row.name }吗？`" width="200px" icon="Delete" @confirm="removeTradeMark(scope.row.id)">
                        <template #reference>
                            <el-button type="primary" size="default" icon="Delete" style="background-color: red;"></el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <!-- 
            v-model:current-page 当前页码
            v-model:page-size 每页显示条数
            :page-sizes 每页显示条数[可选值]
            :background 是否显示按钮背景颜色
            layout 可设置六个分页组件布局跳整
            :total 分页总数
            :pager-count 分页器显示页码数量
            @current-change 分页器当前页码发生变化会触发
            @size-change 分页器每页显示条数发生变化会触发
        -->
        <el-pagination
            v-model:current-page="pageNow"
            v-model:page-size="limit"
            :page-sizes="[3, 5, 7, 9]"
            :background="true"
            layout="prev, pager, next, jumper, ->, sizes, total"
            :total="total"
            :pager-count="9"
            @current-change="getHasTrademark"
            @size-change="sizeChange"
        />
    </el-card>
    <!-- 对话框组件 添加品牌或修改已有品牌是使用 -->
    <!--
        v-model 对话框是否显示
        title 对话框标题
    -->
    <el-dialog
        :title="tradeMarkParams.id ? '修改品牌' : '添加品牌'"
        v-model="dialogFormVisible"
    >
        <el-form style="width: 80%;" :model="tradeMarkParams" :rules="rules" ref="formRef">
            <el-form-item label="品牌名称" label-width="100px" prop="name">
                <el-input placeholder="请输入品牌名称" v-model="tradeMarkParams.name"></el-input>
            </el-form-item>
            <el-form-item label="品牌LOGO" label-width="100px" prop="logoUrl">
                <!-- el-upload组件相应的属性 -->
                <!-- 
                    action 图片上传接口地址
                    :show-file-list 是否显示上传文件列表
                    :on-success 上传成功会触发的钩子
                    :before-upload 上传前会触发的钩子
                -->
                <el-upload
                    class="avatar-uploader"
                    action="/api/admin/product/fileUpload"
                    :show-file-list="false"
                    :on-success="handleAvatarSuccess"
                    :before-upload="beforeAvatarUpload"
                >
                    <img v-if="tradeMarkParams.logoUrl" :src="tradeMarkParams.logoUrl" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                </el-upload>
            </el-form-item>
        </el-form>
        <!-- 具名插槽 footer -->
        <template #footer>
            <el-button type="primary" size="default" @click="cancel" style="background-color: silver;">取消</el-button>
            <el-button type="primary" size="default" @click="confirm" style="background-color: skyblue;">确定</el-button>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { UploadProps } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import {ref, onMounted, reactive} from 'vue';
import {reqHasTrademark, reqAddOrUpdateTrademark, reqDeleteTrademark} from '@/api/product/trademark';
import type {Records, HasTrademarkResponseData, TradeMark} from '@/api/product/trademark/type';

// 当前页面
let pageNow = ref<number>(1);
// 每页显示数据条数
let limit = ref<number>(3);
// 存储已有商品数据总数
let total = ref<number>(0);
// 存储已有商品数据
let tradeMarkArr = ref<Records>([]);
// 对话框是否显示
let dialogFormVisible = ref<boolean>(false);
// 收集品牌数据
let tradeMarkParams = reactive<TradeMark>({
    name: '',
    logoUrl: ''
});
// 获取el-form组件实例
let formRef = ref();

// 获取已有品牌的接口封装为一个函数
const getHasTrademark = async () => {
    let res: HasTrademarkResponseData =  await reqHasTrademark(pageNow.value, limit.value);
    console.log(res);
    if(res.code === 200){
        // 存储已有商品数据总数
        total.value = res.data.total; 
        // 存储已有商品数据
        tradeMarkArr.value = res.data.records;
    }
}
// 组件挂载完毕 -> 调用获取已有品牌的接口
onMounted(() => {
    getHasTrademark();
})
const sizeChange = () => {
    pageNow.value = 1;
    getHasTrademark();
}
// 添加品牌按钮回调
const addTradeMark = () => {
    dialogFormVisible.value = true;
    // 清空品牌数据
    tradeMarkParams.name = '';
    tradeMarkParams.logoUrl = '';
    tradeMarkParams.id = 0;
    // 清空表单校验结果
    formRef.value?.clearValidate('name');
    formRef.value?.clearValidate('logoUrl');
}
// 修改品牌按钮回调
// row 即为当前已有的品牌数据
const changeTradeMark = (row: TradeMark) => {
    dialogFormVisible.value = true;
    formRef.value?.clearValidate('name');
    formRef.value?.clearValidate('logoUrl');
    Object.assign(tradeMarkParams, row);
}
// 取消按钮回调
const cancel = () => {
    dialogFormVisible.value = false;
}
// 确认按钮回调
const confirm = async () => {
    // 在发送请求前 对表单进行校验
    await formRef.value.validate();
    const res:any = await reqAddOrUpdateTrademark(tradeMarkParams);
    if(res.code === 200){
        // 添加|修改品牌成功
        // 关闭对话框
        dialogFormVisible.value = false;
        // 提示用户添加成功
        ElMessage.success({
            type: 'success',
            message: tradeMarkParams.id ? '修改品牌成功' : '添加品牌成功' // 修改品牌成功
        });
        // 修改留在当前页 添加返回第一页
        if(!tradeMarkParams.id){
            pageNow.value = 1;
        }
        // 再次发请求获取已有品牌数据
        getHasTrademark();
    }else {
        // 添加|修改品牌失败
        ElMessage.error({
            type: 'error',
            message: tradeMarkParams.id ? '修改品牌失败' : '添加品牌失败' // 修改品牌失败
        })
        // 关闭对话框
        dialogFormVisible.value = false;
    }
}
// 图片上传成功之前的钩子函数
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
    // 上传前可以约束文件类型与大小
    // 上传文件格式为png|jpg|gif 4M
    if(rawFile.type === 'image/png' || rawFile.type === 'image/jpeg' || rawFile.type === 'image/gif'){
        if(rawFile.size / 1024 / 1024 < 4){
            return true;
        }else{
            ElMessage.error({
                type: 'error',
                message: '上传文件大小不能超过4MB'
            })
            return false;
        }
    }else{
        ElMessage.error({
            type: 'error',
            message: '上传文件格式务必PNG|JPG|GIF'
        })
        return false;
    }
}
// 图片上传成功后的钩子函数
const handleAvatarSuccess: UploadProps['onSuccess'] = (response, _uploadFile) => {
    // response 这次上传图片成狗返回的数据
    tradeMarkParams.logoUrl = response.data;
    // 清除掉对应图片校验结果
    formRef.value.clearValidate('logoUrl');
}
// 品牌名称自定义校验规则
const validatorName = (_rule: any, value: string, callback: any) => {
    if(value.trim().length >= 2){
        callback();
    }else{
        callback(new Error('品牌名称长度必须不小于2位'));
    }
}
// 品牌LOGO自定义校验规则
const validatorLogoUrl = (_rule: any, value: any, callback: any) => {
    if(!value){
        callback(new Error('请上传品牌LOGO'));
    }else{
        callback();
    }
}
// 气泡确认框的确认按钮回调
const removeTradeMark = async (id: number) => {
    let res = await reqDeleteTrademark(id);
    if(res.code === 200){
        // 删除品牌成功
        ElMessage.success({
            type: 'success',
            message: '删除品牌成功'
        });
        pageNow.value = tradeMarkArr.value.length > 1 ? pageNow.value : pageNow.value - 1;
        // 再次发请求获取已有品牌数据
        getHasTrademark();
    }else {
        // 删除品牌失败
        ElMessage.error({
            type: 'error',
            message: '删除品牌失败'
        })
    }
}


// 表单校验规则对象
const rules = {
    name:[{required: true, trigger: 'blur', validator: validatorName}],
    logoUrl:[{required: true, validator: validatorLogoUrl}],
}
</script>

<style scoped lang="scss">
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
