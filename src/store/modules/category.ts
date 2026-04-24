// 商品分类全局组件的小仓库
import {defineStore} from 'pinia';
// 引入分类接口方法
import { reqC1, reqC2, reqC3 } from '@/api/product/attr';
import type { CategoryResponseData } from '@/api/product/attr/type';
import type { CategoryState } from './types/type';

let useCategoryStore = defineStore('category', {
    state: (): CategoryState => ({
        c1Arr: [],  // 一级分类数组
        c1Id: '',     // 一级分类id
        c2Arr: [],  // 二级分类数组
        c2Id: '',     // 二级分类id
        c3Arr: [],  // 三级分类数组
        c3Id: '',     // 三级分类id
    }),
    actions: {
        // 一级分类数据的方法
        async getCategory1() {
            let res: CategoryResponseData = await reqC1();
            if (res.code === 200) {
                this.c1Arr = res.data;
            }
        },
        // 二级分类数据的方法
        async getCategory2() {
            let res: CategoryResponseData = await reqC2(this.c1Id);
            if (res.code === 200) {
                this.c2Arr = res.data;
            }
        },
        // 三级分类数据的方法
        async getCategory3() {
            let res: CategoryResponseData = await reqC3(this.c2Id);
            if (res.code === 200) {
                this.c3Arr = res.data;
            }
        },
    },
    getters: {
    }
})

export default useCategoryStore;