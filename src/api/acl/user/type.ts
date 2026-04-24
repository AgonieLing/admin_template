export interface ResponseData {
    code: number;
    message: string;
}

// 账号信息的数据类型
export interface User {
    id?: number;
    createTime?: string;
    updateTime?: string;
    username: string;
    password: string;
    name: string;
    phone?: null;
    roleName?: string;
}
// 数组包含全部的用户信息
export type Records = User[];
// 获取全部用户信息接口返回的数据类型
export interface UserResponseData extends ResponseData {
    data: {
        records: Records;
        total: number;
        size: number;
        current: number;
        pages: number;
    }
}

// 一个角色的数据类型
export interface RoleDate {
    id?: number;
    roleName: string;
    createTime?: string;
    updateTime?: string;
}
// 所有角色的数据类型
export type AllRole = RoleDate[];
// 获取全部角色以及当前用户已有角色的接口返回的数据类型
export interface AllRoleResponseData extends ResponseData {
    data: {
        assignRoles: AllRole;
        allRolesList: AllRole;
    }
}

// 给用户分配角色接口携带参数的数据类型
export interface SetRoleData {
    userId: number;
    roleIdList: number[];
}