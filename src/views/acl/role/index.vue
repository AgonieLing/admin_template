<template>
    <el-card style="height: 80px;">
        <el-form :inline="true" class="form">
            <el-form-item label="角色名称">
                <el-input v-model="keyword" placeholder="请输入角色名称" />
            </el-form-item>
            <el-form-item>
                <el-button @click="search" :disabled="!keyword" type="primary" style="background-color: skyblue;">查询</el-button>
                <el-button @click="reset" type="primary" style="background-color: skyblue;">重置</el-button>
            </el-form-item>
        </el-form>
    </el-card>
    <el-card style="margin: 10px 0">
        <el-button @click="addRole" type="primary" style="background-color: skyblue;" icon="Plus">新增角色</el-button>
        <el-table :data="allRole" border style="margin:10px 0;">
            <el-table-column type="index" label="#" align="center"></el-table-column>
            <el-table-column label="ID" align="center" prop="id"></el-table-column>
            <el-table-column label="角色名称" align="center" show-overflow-tooltip prop="roleName"></el-table-column>
            <el-table-column label="创建时间" align="center" show-overflow-tooltip prop="createTime"></el-table-column>
            <el-table-column label="更新时间" align="center" show-overflow-tooltip prop="updateTime"></el-table-column>
            <el-table-column label="操作" width="240px" align="center">
                <template #="scope">
                    <el-button @click="setPremission(scope.row)" type="primary" size="small" icon="User" style="background-color: skyblue;">分配权限</el-button>
                    <el-button @click="updateRole(scope.row)" type="primary" size="small" icon="Edit" style="background-color: skyblue;">编辑</el-button>
                    <el-popconfirm @confirm="removeRole(scope.row.id)" :title="`确定删除${scope.row.roleName}吗？`" width="180px" icon="Warning">
                        <template #reference>
                            <el-button type="primary" size="small" icon="Delete" style="background-color: skyblue;">删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[10, 20, 30, 40]" 
            layout="prev, pager, next, jumper, ->, sizes, total"  :total="total" :background="true"
            @current-change="getHasRole" @size-change="handler"/>
    </el-card>
    <!-- 添加或更新角色的结构 对话框 -->
    <el-dialog v-model="dialogVisible" :title="roleParams.id ? '更新角色' : '新增角色'">
        <el-form :model="roleParams" :rules="rules" ref="formRef">
            <el-form-item label="角色名称" prop="roleName">
                <el-input v-model="roleParams.roleName" placeholder="请输入角色名称" />
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button type="primary" @click="dialogVisible = false" style="background-color: silver;">取消</el-button>
            <el-button type="primary" @click="save" style="background-color: skyblue;">确定</el-button>
        </template>
    </el-dialog>
    <!-- 抽屉组件： 分配权限 -->
    <el-drawer v-model="drawer" title="分配菜单与按钮的权限">
        <template #default>
            <!-- 树形控件 -->
            <el-tree ref="treeRef" :data="menuArr" :props="defalutProps" node-key="id" :default-checked-keys="selectArr" show-checkbox default-expand-all />
        </template>
        <template #footer> 
            <el-button type="primary" @click="drawer=false" style="background-color: silver;">取消</el-button>
            <el-button type="primary" @click="savePermission" style="background-color: skyblue;">确定</el-button>
        </template>
    </el-drawer>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, nextTick } from 'vue'
import { reqAllRole, reqAddOrUpdateRole, reqAllMenuList, reqSetPermission, reqRemoveRole } from '@/api/acl/role/index'
import type { RoleResponseData, Records, RoleData, MenuResponseData, MenuList } from '@/api/acl/role/type'
import useLayoutSettingStore from '@/store/modules/setting'
import { ElMessage } from 'element-plus'

let pageNo = ref<number>(1)
let pageSize = ref<number>(10)
let total = ref<number>(0)
// 收集用户需要搜索的角色关键字
let keyword = ref<string>('')
// 存储已有的角色
let allRole = ref<Records>([])
let settingStore = useLayoutSettingStore()
// 控制对话框的显示与隐藏
let dialogVisible = ref<boolean>(false)
// 收集用户输入的角色名称
let roleParams = reactive<RoleData>({
    roleName: '',
    id: 0
})
// 表单实例
let formRef = ref<any>()
// 控制抽屉的显示与隐藏
let drawer = ref<boolean>(false)
// 存储用户权限数据
let menuArr = ref<MenuList>([])
// 树形控件的配置
const defalutProps = {
    children: 'children',
    label: 'name'
}
// 存储勾选的节点的ID数组
let selectArr = ref<number[]>([]);
// 获取树形控件实例
let treeRef = ref<any>()

// 组件挂载完毕
onMounted(() => {
    getHasRole()
})
// 获取全部角色
const getHasRole = async (pager=1) => {
    pageNo.value = pager
    let res: RoleResponseData = await reqAllRole(pageNo.value, pageSize.value, keyword.value)
    if (res.code === 200) {
        total.value = res.data.total
        allRole.value = res.data.records
    }
}
// 分页器下拉菜单改变时触发
const handler = () => {
    getHasRole()
}
// 搜索角色
const search = () => {
    getHasRole()
    keyword.value = ''
}
// 重置按钮回调
const reset = () => {
    settingStore.refresh = !settingStore.refresh
}
// 新增角色按钮
const addRole = () => {
    dialogVisible.value = true
    Object.assign(roleParams, {
        id: 0,
        roleName: '',
    })
    // 清空上一次表单校验结果
    nextTick(() => {
        formRef.value.resetFields()
    })
}
// 更新角色按钮
const updateRole = (row: RoleData) => {
    dialogVisible.value = true
    Object.assign(roleParams, row)
    // 清空上一次表单校验结果
    nextTick(() => {
        formRef.value.resetFields()
    })
}
// 校验角色名称
const validateRoleName = (_rule: any, value: string, callback: any) => {
    if (value.trim().length >= 2) {
        callback()
    } else {
        callback(new Error('角色名称不能少于2个字符'))
    }
}
// 表单校验规则
const rules = {
    roleName: [{required: true, trigger: 'blur', validator: validateRoleName}]
}
// 确定按钮的回调
const save = async () => {
    // 保证表单校验通过 否则不发请求
    await formRef.value.validate()
    // 新增或更新角色
    let res: any = await reqAddOrUpdateRole(roleParams)
    if (res.code === 200) {
        ElMessage.success({
            message: roleParams.id ? '更新成功' : '新增成功',
            type: 'success'
        })
        dialogVisible.value = false
        window.location.reload()
    }else{
        ElMessage.error({
            message: roleParams.id ? '更新失败' : '新增失败',
            type: 'error'
        })
        dialogVisible.value = false
    }
}
// 分配权限按钮的回调
const setPremission = async (row: RoleData) => {
    drawer.value = true
    Object.assign(roleParams, row)
    // 获取全部菜单与按钮权限
    let res: MenuResponseData = await reqAllMenuList((row.id as number))    
    if (res.code === 200) {
        menuArr.value = res.data
        selectArr.value = filterSelectArr(menuArr.value, [])
    }
}
// 递归获取四级权限的ID数组
const filterSelectArr = (allData: any, initArr: any) => {
    allData.forEach((item: any) => {
        if(item.select && item.level === 4){
            initArr.push(item.id)
        }
        if(item.children && item.children.length > 0){
            filterSelectArr(item.children, initArr)
        }
    })
    return initArr
}
// 抽屉组件 分配角色权限 确认按钮的回调
const savePermission = async () => {
    // 角色ID
    const roleId = (roleParams.id as number)
    // 选中权限的ID
    const permissionId = [...treeRef.value.getCheckedKeys(), ...treeRef.value.getHalfCheckedKeys()]
    // 发送请求
    let res: any = await reqSetPermission(roleId, permissionId)
    if (res.code === 200) {
        ElMessage.success({
            message: '分配成功',
            type: 'success'
        })
        drawer.value = false
        window.location.reload()
    }else{
        ElMessage.error({
            message: '分配失败',
            type: 'error'
        })
        drawer.value = false
    }
}
// 删除角色
const removeRole = async (roleId: number) => {
    let res: any = await reqRemoveRole(roleId)
    if (res.code === 200) {
        ElMessage.success({
            message: '删除成功',
            type: 'success'
        })
        getHasRole(allRole.value.length>1 ? pageNo.value : pageNo.value-1)
    }else{
        ElMessage.error({
            message: '删除失败',
            type: 'error'
        })
    }
}
</script>

<style scoped lang="scss">
.form {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

:deep(.el-card__body) {
  overflow: visible !important;
}
</style>
