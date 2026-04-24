<template>
    <el-table :data="permissionArr" style="width: 100%; margin-bottom: 20px;" row-key="id" border>
        <el-table-column label="名称" prop="name"></el-table-column>
        <el-table-column label="权限值" prop="code"></el-table-column>
        <el-table-column label="修改时间" prop="updateTime"></el-table-column>
        <el-table-column label="操作">
            <template #="scope">
                <el-button @click="addPermission(scope.row)" :disabled="scope.row.level===4?true:false" type="primary" style="background-color: skyblue; width: 80px;">{{ scope.row.level===3?'添加功能':'添加菜单' }}</el-button>
                <el-button @click="updatePermission(scope.row)" :disabled="scope.row.level===1?true:false" type="primary" style="background-color: skyblue; width: 50px;">编辑</el-button>
                <el-popconfirm @confirm="removeMenu(scope.row)" :title="`确定删除${scope.row.name}吗？`" icon="Warning" width="200px">
                    <template #reference>
                        <el-button :disabled="scope.row.level===1?true:false" type="primary" style="background-color: skyblue; width: 50px;">删除</el-button>
                    </template>
                </el-popconfirm>
            </template>
        </el-table-column>
    </el-table>
    <!-- 对话框组件 添加或者更新菜单 -->
    <el-dialog v-model="dialogVisible" :title="menuData.id? '更新菜单' : '添加菜单'">
        <template #default>
            <el-form>
                <el-form-item label="名称" label-width="80px">
                    <el-input v-model="menuData.name" placeholder="请输入名称"></el-input>
                </el-form-item>
                <el-form-item label="权限值" label-width="80px">
                    <el-input v-model="menuData.code" placeholder="请输入权限值"></el-input>
                </el-form-item>
            </el-form>
        </template>
        <template #footer>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button @click="save" type="primary" style="background-color: skyblue;">确定</el-button>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { ref, onMounted, reactive } from 'vue';
import { reqAllPermission, reqAddOrUpdateMenu, reqRemoveMenu } from '@/api/acl/menu';
import type { PermissionResponseData, PermissionList, PermissionData, MenuParams } from '@/api/acl/menu/type';

// 存储菜单数据
let permissionArr = ref<PermissionList>([]);
// 对话框是否显示
let dialogVisible = ref(false);
// 携带的参数
let menuData = reactive<MenuParams>({
    code: '',
    name: '',
    level: 0,
    id: 0
})

// 组件挂载完毕
onMounted(() => {
    getHasPermission();
})
// 获取菜单数据
const getHasPermission = async () => {
    let res: PermissionResponseData = await reqAllPermission();
    if(res.code === 200) {
        permissionArr.value = res.data;
    }
}
// 添加菜单
const addPermission = async (row: PermissionData) => {
    // 清空
    Object.assign(menuData, {
        code: '',
        name: '',
        level: 0,
        id: 0
    })
    dialogVisible.value = true;
    // 收集数据
    menuData.level = row.level + 1;
}
// 更新菜单
const updatePermission = async (row: PermissionData) => {
    dialogVisible.value = true;
    Object.assign(menuData, row);
}
// 保存菜单
const save = async () => {
    let res: any = await reqAddOrUpdateMenu(menuData);
    if(res.code === 200) {
        getHasPermission();
        dialogVisible.value = false;
        ElMessage.success({
            message: menuData.id? '更新成功' : '添加成功',
            type: 'success'
        });
    } else {
        ElMessage.error({
            message: menuData.id? '更新失败' : '添加失败',
            type: 'error'
        });
    } 
}
// 删除菜单
const removeMenu = async (row: PermissionData) => {
    let res: any = await reqRemoveMenu(row.id);
    if(res.code === 200) {
        ElMessage.success({
            message: '删除成功',
            type: 'success'
        });
        getHasPermission();
    } else {
        ElMessage.error({
            message: '删除失败',
            type: 'error'
        });
    }
}
</script>

<style scoped lang="scss">
</style>
