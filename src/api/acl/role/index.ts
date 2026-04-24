// 角色管理模块的接口
import req from '@/utils/request'
import type { RoleResponseData, RoleData, MenuResponseData } from './type'

const API = {
    // 获取全部角色的接口
    ALLROLE_URL: '/admin/acl/role/',
    // 新增角色的接口
    ADDROLE_URL: '/admin/acl/role/save',
    // 更新已有角色的接口
    UPDATEROLE_URL: '/admin/acl/role/update',
    // 获取全部菜单与按钮的数据
    ALLPERMISSION_URL: '/admin/acl/permission/toAssign/',
    // 分配角色权限的接口
    SETPREMISSION_URL: '/admin/acl/permission/doAssign',
    // 删除角色的接口
    REMOVEROLE_URL: '/admin/acl/role/remove/'
}

// 获取全部角色
export const reqAllRole = (page: number , limit: number, roleName?: string) => {
    // 基础地址
  let url = `${API.ALLROLE_URL}${page}/${limit}`;
  // 只有 roleName 有值，才拼接参数
  if (roleName && roleName.trim()) {
    url += `?roleName=${roleName}`;
  }
  return req.get<any, RoleResponseData>(url);
}
// 新增或更新角色
export const reqAddOrUpdateRole = (data: RoleData) => {
    // 有 id 说明是更新角色 否则是新增角色
    if (data.id) {
        return req.put<any, any>(API.UPDATEROLE_URL, data)
    } else {
        return req.post<any, any>(API.ADDROLE_URL, data)
    }
}
// 获取全部菜单与按钮权限
export const reqAllMenuList = (roleId: number) => req.get<any, MenuResponseData>(API.ALLPERMISSION_URL + roleId)
// 分配角色权限
export const reqSetPermission = (roleId: number, permissionId: number[]) => req.post<any, any>(API.SETPREMISSION_URL, {roleId, permissionId})
// 删除角色
export const reqRemoveRole = (roleId: number) => req.delete<any, any>(API.REMOVEROLE_URL + roleId)
