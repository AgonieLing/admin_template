import type { RouteRecordRaw } from 'vue-router';
import type { CategoryObj } from '@/api/product/attr/type';

// 定义小仓库数据类型
export interface UserState{
    token: string | null;
    menuRoutes: RouteRecordRaw[];
    username: string;
    avatar: string;
}

// 定义分类仓库对象类型
export interface CategoryState {
    c1Arr: CategoryObj[],  // 一级分类数组
    c1Id: string|number,     // 一级分类id
    c2Arr: CategoryObj[],  // 二级分类数组
    c2Id: string|number,     // 二级分类id
    c3Arr: CategoryObj[],  // 三级分类数组
    c3Id: string|number,     // 三级分类id
}