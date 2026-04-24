// 品牌管理模块接口
import req from '@/utils/request';
import type { HasTrademarkResponseData, TradeMark } from './type';

// 接口地址
const API = {
    // 获取已有品牌接口
    TRADEMARK_URL: '/admin/product/baseTrademark/',
    // 增加品牌接口
    ADD_TRADEMARK_URL: '/admin/product/baseTrademark/save',
    // 修改已有品牌接口
    UPDATE_TRADEMARK_URL: '/admin/product/baseTrademark/update/',
    // 删除品牌接口
    DELETE_TRADEMARK_URL: '/admin/product/baseTrademark/delete/',
}

// 获取已有品牌接口的方法
// @param page 当前页码
// @param limit 每页显示条数
// @returns 品牌列表数据
export const reqHasTrademark = (page: number, limit: number) => req.get<any, HasTrademarkResponseData>(API.TRADEMARK_URL + page + '/' + limit);
// 添加与修改已有品牌接口方法
export const reqAddOrUpdateTrademark = (data: TradeMark) => {
    // 修改已有品牌的数据
    if(data.id) {
        return req.put<any, any>(API.UPDATE_TRADEMARK_URL + data.id, data);
    }else{
        // 新增品牌
        return req.post<any, any>(API.ADD_TRADEMARK_URL, data);
    }
}
// 删除品牌数据接口方法
export const reqDeleteTrademark = (id: number) => req.delete<any, any>(API.DELETE_TRADEMARK_URL + id);


