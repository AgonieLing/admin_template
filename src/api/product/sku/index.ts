// SKU模块接口管理
import req from '@/utils/request';
import type { SkuResponseData, SkuInfoData } from './type';

const API = {
    // 获取SKU列表
    SKU_URL: '/admin/product/list/',
    // 上架
    ON_SALE_URL: '/admin/product/onSale/',
    // 下架
    CANCEL_SALE_URL: '/admin/product/cancelSale/',
    // 获取商品详情
    SKUINFO_URL: '/admin/product/getSkuInfo/',
    // 删除SKU
    REMOVESKU_URL: '/admin/product/deleteSku/',
}

// 获取SKU接口
export const reqSkuList = (page: number, limit: number) => req.get<any, SkuResponseData>(API.SKU_URL + `${page}/${limit}`);
// 上架接口
export const reqOnSale = (skuId: number) => req.get<any, any>(API.ON_SALE_URL + skuId);
// 下架接口
export const reqCancelSale = (skuId: number) => req.get<any, any>(API.CANCEL_SALE_URL + skuId);
// 获取商品详情接口
export const reqSkuInfo = (skuId: number) => req.get<any, SkuInfoData>(API.SKUINFO_URL + skuId);
// 删除SKU接口
export const reqRemoveSku = (skuId: number) => req.get<any, any>(API.REMOVESKU_URL + skuId);
