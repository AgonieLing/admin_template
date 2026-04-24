// 用户管理模块的接口
import req from '@/utils/request'
import type { UserResponseData, User, AllRoleResponseData, SetRoleData } from './type'

const API = {
    // 获取全部已有用户账号信息
    ALLUSER_URL: '/admin/acl/user/',
    // 添加用户账号信息
    ADDUSER_URL: '/admin/acl/user/save',
    // 更新用户账号信息
    UPDATEUSER_URL: '/admin/acl/user/update',
    // 获取全部角色以及当前账号拥有的职位接口
    ALLROLE_URL: '/admin/acl/user/toAssign/',
    // 给用户分配角色接口
    ASSIGNROLE_URL: '/admin/acl/user/doAssignRole',
    // 删除某个用户
    DELUSER_URL: '/admin/acl/user/remove/',
    // 批量删除用户
    DELUSER_BATCH_URL: '/admin/acl/user/batchRemove',
}


// 获取用户账号信息接口
export const reqUserInfo = (page: number , limit: number, username?: string) => {
  // 基础地址
  let url = `${API.ALLUSER_URL}${page}/${limit}`;
  // 只有 username 有值，才拼接参数
  if (username && username.trim()) {
    url += `?username=${username}`;
  }
  return req.get<any, UserResponseData>(url);
}
// 添加用户与更新用户的接口
export const reqAddOrUpdateUser = (data: User) => {
    // 若携带id 则为更新用户 若无id 则为添加用户
    if(data.id){
        return req.put<any, any>(API.UPDATEUSER_URL, data);
    }else{
        return req.post<any, any>(API.ADDUSER_URL, data);
    }
}
// 获取全部职位以及包含当前用户的已有职位
export const reqAllRole = (adminId: number) => req.get<any, AllRoleResponseData>(API.ALLROLE_URL + adminId);
// 分配角色
export const reqSetUserRole = (data: SetRoleData) => req.post<any, any>(API.ASSIGNROLE_URL, data);
// 删除某个用户
export const reqRemoveUser = (id: number) => req.delete<any, any>(API.DELUSER_URL + id);
// 批量删除用户
export const reqBatchRemoveUser = (idList: number[]) => req.delete<any, any>(API.DELUSER_BATCH_URL, {data: idList});