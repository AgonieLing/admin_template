<template>
    <el-card style="height: 80px;">
        <el-form :inline="true" class="form">
            <el-form-item label="用户名：">
                <el-input v-model="keyword" placeholder="请输入搜索的用户名"></el-input>
            </el-form-item>
            <el-form-item>
                <el-button @click="search" :disabled="!keyword" type="primary" style="background-color: skyblue;">查询</el-button>
                <el-button @click="reset" type="primary" style="background-color: skyblue;">重置</el-button>
            </el-form-item>
        </el-form>
    </el-card>
    <el-card style="margin: 10px 0;"> 
        <el-button @click="addUser" type="primary" style="background-color: skyblue;">添加用户</el-button>
        <el-button @click="deleteSelectUser" :disabled="selectIdArr.length?false:true" type="primary" style="background-color: skyblue;">批量删除</el-button>
        <!-- table展示用户信息 -->
        <el-table @selection-change="selecChange" :data="userArr" border style="margin: 10px 0;">
            <el-table-column type="selection" align="center"></el-table-column>
            <el-table-column label="#" align="center" type="index"></el-table-column>
            <el-table-column label="ID" align="center" prop="id"></el-table-column>
            <el-table-column label="用户名字" align="center" prop="username" show-overflow-tooltip></el-table-column>
            <el-table-column label="用户名称" align="center" prop="name" show-overflow-tooltip></el-table-column>
            <el-table-column label="用户角色" align="center" prop="roleName" show-overflow-tooltip></el-table-column>
            <el-table-column label="创建时间" align="center" prop="createTime" show-overflow-tooltip></el-table-column>
            <el-table-column label="更新时间" align="center" prop="updateTime" show-overflow-tooltip></el-table-column>
            <el-table-column label="操作" width="240px" align="center">
                <template #default="scope">
                    <el-button @click="setRole(scope.row)" type="primary" style="background-color: skyblue;" icon="User">分配角色</el-button>
                    <el-button @click="updateUser(scope.row)" type="primary" style="background-color: skyblue;" icon="Edit">编辑</el-button>
                    <el-popconfirm @confirm="deleteUser(scope.row.id)" :title="`确定删除${scope.row.username}吗？`" width="200px">
                        <template #reference>
                            <el-button type="primary" style="background-color: skyblue;" icon="Delete">删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页器 -->
        <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[5, 7, 9, 11]" 
            layout="prev, pager, next, jumper, ->, sizes, total"  :total="total" :background="true"
            @current-change="getHasUser" @size-change="handler"/>
    </el-card>
    <!-- 抽屉组件： 完成用户信息添加与编辑 -->
    <el-drawer v-model="drawer" :title="userParams.id ? '更新用户' : '添加用户'">
        <template #default>
            <el-form :model="userParams" :rules="rules" ref="formRef">
                <el-form-item label="用户姓名" prop="username">
                    <el-input v-model="userParams.username" placeholder="请输入用户姓名"></el-input>
                </el-form-item>
                <el-form-item label="用户昵称" prop="name">
                    <el-input v-model="userParams.name" placeholder="请输入用户昵称"></el-input>
                </el-form-item>
                <el-form-item v-if="!userParams.id" label="用户密码" prop="password">
                    <el-input v-model="userParams.password" placeholder="请输入用户密码" type="password"></el-input>
                </el-form-item>
            </el-form>
        </template>
        <template #footer>
            <el-button @click="drawer=false" type="primary" style="background-color: silver;">取消</el-button>
            <el-button @click="save" type="primary" style="background-color: skyblue;">确定</el-button>
        </template>
    </el-drawer>
    <!-- 抽屉组件： 分配角色 -->
    <el-drawer v-model="drawer1" title="分配角色用户">
        <template #default>
            <el-form>
                <el-form-item label="用户名字">
                    <el-input v-model="userParams.username" :disabled="true"></el-input>
                </el-form-item>
                <el-form-item label="角色列表">
                    <el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handleCheckAllChange">全选</el-checkbox>
                    <!-- 显示职位的复选框 -->
                    <el-checkbox-group v-model="userRole" @change="handleCheckedRolesChange">
                        <el-checkbox v-for="item in allRole" :key="item.id" :label="item">{{ item.roleName }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </el-form>
        </template>
        <template #footer>
            <el-button @click="drawer1=false" type="primary" style="background-color: silver;">取消</el-button>
            <el-button @click="confirmClick" type="primary" style="background-color: skyblue;">确定</el-button>
        </template>
    </el-drawer>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, nextTick } from 'vue'
import { reqUserInfo, reqAddOrUpdateUser, reqAllRole, reqSetUserRole, reqRemoveUser, reqBatchRemoveUser } from '@/api/acl/user'
import type { UserResponseData, Records, User, AllRoleResponseData, AllRole, SetRoleData } from '@/api/acl/user/type'
import { ElMessage } from 'element-plus'
import useLayOutSettingStore from '@/store/modules/setting'

let pageNo = ref<number>(1)
let pageSize = ref<number>(5)
let total = ref<number>(20)
// 存储用户数据
let userArr = ref<Records>([])
// 添加与编辑用户抽屉组件是否显示
let drawer = ref<boolean>(false)
// 分配角色抽屉组件是否显示
let drawer1 = ref<boolean>(false)
// 收集用户信息的响应式数据
let userParams = reactive<User>({
    username: '',
    name: '',
    password: '',
    id: 0
})
// 获取form组件实例
let formRef = ref<any>(null)
// 全选复选框是否选中
let checkAll = ref(false)
// 半选状态
let isIndeterminate = ref(true)
// 角色列表
let allRole = ref<AllRole>([])
// 用户已有的角色列表
let userRole = ref<AllRole>([])
// 选中的用户ID
let selectIdArr = ref<number[]>([])
// 收集用户需要搜索的用户关键字
let keyword = ref<string>('')
// 获取setting仓库
let settingStore = useLayOutSettingStore()

// 组件挂载完毕
onMounted(() => {
    getHasUser()
})
// 获取全部已有的用户信息
const getHasUser = async (pager=1) => {
    pageNo.value = pager;
    let res: UserResponseData = await reqUserInfo(pageNo.value, pageSize.value, keyword.value);
    if(res.code === 200) {
        total.value = res.data.total;
        userArr.value = res.data.records;
    }
}
// 下拉菜单自定义事件的回调
const handler = () => {
    getHasUser();
}
// 添加用户按钮的回调
const addUser = () => {
    // 显示抽屉
    drawer.value = true;
    // 清空数据
    Object.assign(userParams, {
        username: '',
        name: '',
        password: '',
        id: 0
    });
    // 清空校验状态 第一次会获取不到formRef  需要使用nextTick方法
    nextTick(() => {
        formRef.value.resetFields();
    })
}
// 编辑用户按钮的回调
const updateUser = (row: User) => {
    // 显示抽屉
    drawer.value = true;
    // 存储收集已有的账号信息
    Object.assign(userParams, row);
    // 清空校验状态 第一次会获取不到formRef  需要使用nextTick方法
    nextTick(() => {
        formRef.value.resetFields();
    })
}
// 添加与更新用户 抽屉组件 确定按钮的回调
const save = async () => {
    // 保证表单校验通过
    await formRef.value.validate();
    // 添加或更新用户信息
    let res: any = await reqAddOrUpdateUser(userParams);
    if(res.code === 200) {
        ElMessage.success({
            message: userParams.id ? '更新成功' : '添加成功',
            type: 'success',
        });
        drawer.value = false;
        // 浏览器自动刷新一次
        window.location.reload();
    } else {
        ElMessage.error({
            message: userParams.id ? '更新失败' : '添加失败',
            type: 'error',
        });
        drawer.value = false;
    }
}
// 校验用户名字回调函数
const validatorUsername = (_rule: any, value: string, callback: any) => {
    // 长度至少5位
    if(value.trim().length >= 5) {
        callback();
    } else {
        callback(new Error('用户名字长度必须至少5位'));
    }
}
// 校验用户昵称回调函数
const validatorName = (_rule: any, value: string, callback: any) => {
    // 长度至少2位
    if(value.trim().length >= 2) {
        callback();
    } else {
        callback(new Error('用户昵称长度必须至少2位'));
    }
}
// 校验用户密码回调函数
const validatorPassword = (_rule: any, value: string, callback: any) => {
    // 长度至少6位
    if(value.trim().length >= 6) {
        callback();
    } else {
        callback(new Error('用户密码长度必须至少6位'));
    }
}
// 表单校验的规则对象
const rules = {
    username: [{ required: true, trigger: 'blur', validator: validatorUsername}],
    name: [{ required: true, trigger: 'blur', validator: validatorName }],
    password: [{ required: true, trigger: 'blur', validator: validatorPassword }],
}
// 分配角色按钮的回调
const setRole = async (row: User) => {
    // 存储收集已有的账号信息
    Object.assign(userParams, row);
    // 获取全部角色的数据以及当前用户已有的角色数据
    let res: AllRoleResponseData = await reqAllRole((userParams.id as number));
    if(res.code === 200) {
        allRole.value = res.data.allRolesList;
        userRole.value = res.data.assignRoles;
        // 显示抽屉
        drawer1.value = true;
    }
}
// 全选复选框的回调
const handleCheckAllChange = (val: boolean) => {
    userRole.value = val ? allRole.value : [];
    isIndeterminate.value = false;
}
// 复选框的回调
const handleCheckedRolesChange = (val: string[]) => {
    checkAll.value = val.length === allRole.value.length;
    isIndeterminate.value = val.length > 0 && val.length < allRole.value.length;
}
// 分配角色 抽屉组件 确定按钮的回调
const confirmClick = async () => {
    // 收集参数
    let data: SetRoleData = {
        userId: userParams.id as number,
        roleIdList: userRole.value.map(item => item.id as number),
    }
    // 分配角色
    let res: any = await reqSetUserRole(data);
    if(res.code === 200) {
        ElMessage.success({
            message: '分配角色成功',
            type: 'success',
        });
        drawer1.value = false;
        // 更新完毕 留在当前页
        getHasUser(pageNo.value);
    } else {
        ElMessage.error({
            message: '分配角色失败',
            type: 'error',
        });
        drawer1.value = false;
    }
}
// 删除某个用户
const deleteUser = async (useId: number) => {
    let res: any = await reqRemoveUser(useId);
    if(res.code === 200) {
        ElMessage.success({
            message: '删除成功',
            type: 'success',
        });
        getHasUser(userArr.value.length>1 ? pageNo.value : pageNo.value-1);
    } else {
        ElMessage.error({
            message: '删除失败',
            type: 'error',
        });
    }
}
// table组件 复选框勾选时触发的事件
const selecChange = (val: any) => {
    // 获取选中用户的ID
    selectIdArr.value = val.map((item:any) => item.id as number);
}
// 批量删除按钮的回调
const deleteSelectUser = async () => {
    let res: any = await reqBatchRemoveUser(selectIdArr.value);
    if(res.code === 200) {
        ElMessage.success({
            message: '删除成功',
            type: 'success',
        });
        getHasUser(userArr.value.length>1 ? pageNo.value : pageNo.value-1);
    } else {
        ElMessage.error({
            message: '删除失败',
            type: 'error',
        });
    }
}
// 搜索按钮的回调
const search = async () => {
    // 根据关键字获取用户信息
    getHasUser();
    // 清空关键字
    keyword.value = '';
}
// 重置按钮的回调
const reset = () => {
    settingStore.refresh = !settingStore.refresh;
}
</script>

<style scoped lang="scss">
.form {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

:deep(.el-card__body) {
  overflow: visible !important;
}
</style>