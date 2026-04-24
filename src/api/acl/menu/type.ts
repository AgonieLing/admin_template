export interface ResponseData {
    code: number;
    msg: string;
}

// 菜单与按钮数据的数据类型
export interface PermissionData {
    id: number;
    pid: number;
    name: string;
    type: number;
    level: number;
    children?:  PermissionList;
    select: boolean;
    code: string;
    createTime?: string;
    updateTime?: string;
}
export type PermissionList = PermissionData[];
// 菜单与按钮权限的数据类型
export interface PermissionResponseData extends ResponseData {
    data: PermissionList;
}

// 添加与修改菜单携带参数的数据类型
export interface MenuParams {
    id?: number;
    code: string;
    name: string;
    level: number;
}