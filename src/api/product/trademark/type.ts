export interface ResponseData {
    code: number,
    message: string,
}

// 已有品牌的数据类型
export interface TradeMark {
    id?: number,
    name: string,
    logoUrl: string,
}

// 包含全部品牌数据的类型
export type Records = TradeMark[];

// 获取的已有全部品牌数据类型
export interface HasTrademarkResponseData extends ResponseData {
    data: {
        records: Records,   // 品牌列表数据
        total: number,  // 品牌总数
        size: number,  // 每页显示条数
        current: number,  // 当前页码   
        searchCount: boolean,  // 是否搜索总数
        pages: number,  // 总页数
    },
}