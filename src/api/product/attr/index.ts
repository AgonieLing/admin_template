// 属性相关接口
import req from '@/utils/request'
import type { CategoryResponseData, Attr } from './type';

// 属性管理模块接口地址
const API = {
    // 获取一级分类接口地址
    C1_URL: '/admin/product/getCategory1',
    // 获取二级分类接口地址
    C2_URL: '/admin/product/getCategory2/',
    // 获取三级分类接口地址
    C3_URL: '/admin/product/getCategory3/',
    // 获取属性接口地址
    ATTR_URL: '/admin/product/attrInfoList/',
    // 添加或修改属性接口地址
    ADDORUPDATE_ATTR_URL: '/admin/product/saveAttrInfo',
    // 删除属性接口地址
    DELETE_ATTR_URL: '/admin/product/deleteAttr/',
}

// 获取一级分类接口方法
export const reqC1 = () => req.get<any, CategoryResponseData>(API.C1_URL);
// 获取二级分类接口方法
export const reqC2 = (category1Id: number|string) => req.get<any, CategoryResponseData>(API.C2_URL + category1Id);
// 获取三级分类接口方法
export const reqC3 = (category2Id: number|string) => req.get<any, CategoryResponseData>(API.C3_URL + category2Id);
// 获取属性接口方法
export const reqAttr = (category1Id: number|string, category2Id: number|string, category3Id: number|string) => req.get<any, any>(API.ATTR_URL + category1Id + '/' + category2Id + '/' + category3Id);
// 添加或修改属性接口方法
export const reqAddOrUpdateAttr = (data: Attr) => req.post<any, any>(API.ADDORUPDATE_ATTR_URL, data);
// 删除属性接口方法
export const reqRemoveAttr = (attrId: number) => req.delete<any, any>(API.DELETE_ATTR_URL + attrId);