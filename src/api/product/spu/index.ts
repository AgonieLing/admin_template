// SPU管理模块的接口
import req from '@/utils/request';
import type { SkuInfoData, SpuData, SkuData, HasSpuResponseData, AllTradeMark, SpuImageList, SaleAttrResponseData, HasSaleAttrResponseData } from './type';

const API = {
    // 获取SPU
    HASSPU_URL: '/admin/product/',
    // 获取全部品牌数据
    ALLTRADEMARK_URL: '/admin/product/baseTrademark/getTrademarkList',
    // 获取某个SPU下的全部的售卖商品图片
    IMAGE_URL: '/admin/product/spuImageList/',
    // 获取某个SPU下的全部的销售属性
    SPUHASSALEATTR_URL: '/admin/product/spuSaleAttrList/',
    // 获取全部的销售属性[颜色 版本 尺码]
    ALLSALEATTR_URL: '/admin/product/baseSaleAttrList',
    // 添加新的SPU
    ADDSPU_URL: '/admin/product/saveSpuInfo',
    // 更新已有的SPU
    UPDATESPU_URL: '/admin/product/updateSpuInfo',
    // 追加新的一个新的SKU地址
    ADDSKU_URL: '/admin/product/saveSkuInfo',
    // 查看某个已有的SPU下的全部SKU数据
    SKUINFO_URL: '/admin/product/findBySpuId/',
    // 删除已有的SPU
    REMOVESPU_URL: '/admin/product/deleteSpu/',
}

// 获取某个三级分类下的SPU数据
export const reqHasSpu = (page: number, limit: number, category3Id: number|string) => req.get<any, HasSpuResponseData>(API.HASSPU_URL + `${page}/${limit}?category3Id=${category3Id}`);
// 获取全部品牌数据
export const reqAllTrademark = () => req.get<any, AllTradeMark>(API.ALLTRADEMARK_URL);
// 获取某一个已有的SPU下全部商品的图片地址
export const reqSpuImageList = (spuId: number) => req.get<any, SpuImageList>(API.IMAGE_URL + spuId);
// 获取某个已有的SPU下全部的销售属性
export const reqSpuHasSaleAttr = (spuId: number) => req.get<any, SaleAttrResponseData>(API.SPUHASSALEATTR_URL + spuId);
// 获取全部的销售属性[颜色 版本 尺码]
export const reqAllSaleAttr = () => req.get<any, HasSaleAttrResponseData>(API.ALLSALEATTR_URL);
// 添加新的或更新已有的SPU  data: 新增SPU对象或者已有的SPU对象
export const reqAddOrUpdateSpu = (data: SpuData) => {
    // 若有id则更新，否则添加
    if(data.id) {
        // 更新已有的SPU
        return req.post<any, any>(API.UPDATESPU_URL, data);
    } else {
        // 添加新的SPU
        return req.post<any, any>(API.ADDSPU_URL, data);
    }
}
// 添加SKU
export const reqAddSku = (data: SkuData) => req.post<any, any>(API.ADDSKU_URL, data);
// 获取SKU数据
export const reqSkuList = (spuId: number|string) => req.get<any, SkuInfoData>(API.SKUINFO_URL + spuId);
// 删除已有的SPU
export const reqRemoveSpu = (spuId: number|string) => req.delete<any, any>(API.REMOVESPU_URL + spuId);
