// 服务器全部接口返回的数据类型
export interface ResponseData {
    code: number;
    msg: string;
}

// SPU数据的类型
export interface SpuData {
    id?: number;
    spuName: string;
    description: string;
    category3Id: number|string;
    tmId: number|string;
    spuSaleAttrList: null|SaleAttr[];
    spuImageList: null|SpuImage[];
}
export type Records = SpuData[]
// 获取已有的SPU接口返回的数据类型
export interface HasSpuResponseData extends ResponseData {
    data: {
        total: number;
        records: Records;
        size: number;
        current: number;
        pages: number;
        searchCount: boolean;
    }
}

// 品牌数据类型
export interface TradeMark{
    id: number;
    tmName: string;
    logoUrl: string;
}
// 品牌接口返回的数据类型
export interface AllTradeMark extends ResponseData {
    data: TradeMark[]
}

// 商品图片的数据类型
export interface SpuImage {
    id?: number;
    spuId?: number;
    imgName?: string;
    imgUrl?: string;
    name?: string;
    url?: string;
}
// 商品图片接口返回的数据类型
export interface SpuImageList extends ResponseData {
    data: SpuImage[]
}

// SPU的销售属性值对象的数据类型
export interface SaleAttrValue {
    id?: number;
    spuId?: number;
    baseSaleAttrId: number|string;
    saleAttrValueName: string;
    saleAttrName?: string;
    isChecked?: null;
}
// 存储已有的销售属性值数组类型
export type spuSaleAttrValueList = SaleAttrValue[];
// 销售属性对象的数据类型
export interface SaleAttr {
    id?: number;
    spuId?: number;
    baseSaleAttrId: number|string;
    saleAttrName: string;
    spuSaleAttrValueList: spuSaleAttrValueList;
    flag?: boolean;
    saleAttrValue?: string;
}
// SPU已有的销售属性接口返回的数据类型
export interface SaleAttrResponseData extends ResponseData {
    data: SaleAttr[]
}

// 已有的全部销售属性的数据类型
export interface HasSaleAttr{
    id: number;
    name: string;
}
// 已有的全部销售属性接口返回的数据类型
export interface HasSaleAttrResponseData extends ResponseData {
    data: HasSaleAttr[]
}

// SKU数据类型
export interface Attr {
    attrId: number|string;
    valueId: number|string;
}
export interface saleAttr {
    saleAttrId: number|string;
    saleAttrValueId: number|string;
}
export interface SkuData {
    category3Id: number|string;
    tmId: number|string;
    spuId: number|string;
    skuName: string;
    price: number|string;
    weight: number|string;
    skuDesc: string;
    skuDefaultImg: string;
    skuAttrValueList?: Attr[];
    skuSaleAttrValueList?: saleAttr[];
}

// 获取SKU数据接口返回的数据类型
export interface SkuInfoData extends ResponseData {
    data: SkuData[]
}