export interface ResponseData {
    code: number;
    msg: string;
}

export interface Attr {
    id?: number|string;
    attrId: number|string;
    valueId?: number|string;
    attrName?: string;
    valueName?: string;
}
export interface saleAttr {
    id?: number|string;
    saleAttrId: number|string;
    saleAttrValueId?: number|string;
    saleAttrValueName?: string;
}
export interface Image {
    id?: number|string;
    imgUrl?: string;
    imgName?: string;
}
// SKU对象的数据类型
export interface SkuData {
    id?: number|string;
    category3Id?: number|string;
    tmId?: number|string;
    spuId?: number|string;
    skuName?: string;
    price?: number|string;
    weight?: number|string;
    skuDesc?: string;
    skuDefaultImg?: string;
    isSale?: number;
    skuAttrValueList?: Attr[];
    skuSaleAttrValueList?: saleAttr[];
    skuImageList?: Image[];
}
// 获取SKU接口返回的数据类型
export interface SkuResponseData extends ResponseData {
    data: {
        records: SkuData[];
        total: number;
        size: number;
        current: number;
        orders: any[];
        optimizeCountSql: boolean;
        hitCount: boolean;
        countId: null;
        maxLimit: null;
        searchCount: boolean;
        pages: number;
    }
}

// 获取商品详情接口返回的数据类型
export interface SkuInfoData extends ResponseData {
    data: SkuData;
}