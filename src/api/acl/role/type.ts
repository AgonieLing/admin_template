export interface ResponseData {
    code: number;
    msg: string;
}

// 角色数据类型
export interface RoleData {
    id?: number;
    roleName: string;
    createTime?: string;
    updateTime?: string;
}
// 全部角色数据类型
export type Records = RoleData[];
// 获取全部角色接口返回的数据类型
export interface RoleResponseData extends ResponseData {
    data: {
        records: Records;
        total: number;
        size: number;
        current: number;
        pages: number;
    }
}

// 菜单与按钮数据的数据类型
export interface MenuData {
    id: number;
    pid: number;
    name: string;
    type: number;
    level: number;
    children?: MenuList;
    select: boolean;
}
export type MenuList = MenuData[];

// 菜单与按钮权限的数据类型
export interface MenuResponseData extends ResponseData {
    data: MenuList;
}