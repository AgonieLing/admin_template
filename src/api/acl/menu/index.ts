//  菜单管理模块的接口
import req from '@/utils/request'
import type { PermissionResponseData, MenuParams } from './type'

const API = {
    // 获取全部菜单与按钮的标识数据
    ALLPERMISSION_URL: '/admin/acl/permission',
    // 给某一级菜单新增子菜单
    ADDMENU_URL: '/admin/acl/permission/save',
    // 更新某一级菜单
    UPDATEMENU_URL: '/admin/acl/permission/update',
    // 删除已有的菜单
    DELETEMENU_URL: '/admin/acl/permission/remove/'
}

// 获取菜单数据
export const reqAllPermission = () => req.get<any, PermissionResponseData>(API.ALLPERMISSION_URL);
// 添加与更新菜单方法
export const reqAddOrUpdateMenu = (data: MenuParams) => {
    if(data.id) {
        return req.put<any, any>(API.UPDATEMENU_URL, data);
    }else{
        return req.post<any, any>(API.ADDMENU_URL, data);
    }
}
// 删除菜单方法
export const reqRemoveMenu = (id: number) => req.delete<any, any>(API.DELETEMENU_URL + id);