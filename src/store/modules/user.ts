// 创建用户相关的小仓库
import { defineStore } from 'pinia';
// 引入接口
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user';
import type { UserState } from './types/type';
// 引入操作本地存储的工具方法
import { SER_TOKEN, GET_TOKEN, REMOVE_TOKEN } from '@/utils/token';
// 引入路由
import { constantRoutes } from '@/router/routes';
import type { LoginFormData, LoginResponseData, UserInfoResponseData } from '@/api/user/type';


// 创建用户小仓库
let useUserStore = defineStore('User', {
    // 数据存储
    state: (): UserState => {
        return {
            token: GET_TOKEN(), // 用户的唯一标识
            menuRoutes: constantRoutes, // 仓库存储生成菜单需要路由
            username: '', // 用户名
            avatar: '', // 用户头像
        }
    },
    // 异步|逻辑地方
    actions: {
        // 用户登录方法
        async userLogin(data:LoginFormData){
            // 登录请求
            let res:LoginResponseData = await reqLogin(data);
            // 登录成功200 -> token
            // 登录失败201 -> 登录失败错误信息
            if(res.code === 200){
                // 登录成功
                // 保存token
                this.token = (res.data.token as string);
                // 本地存储持久化存储一份
                SER_TOKEN((res.data.token as string));
                // 保证当前async函数返回一个成功的promise
                return 'ok';
            }else{
                return Promise.reject(new Error(res.data.message));
            }
        },
        // 获取用户信息方法
        async userInfo() {
            // 获取后存储仓库当中[用户头像 名字]
            let res:UserInfoResponseData = await reqUserInfo();
            // 若获取成功 则存储用户信息
            if(res.code === 200){
                // 存储用户信息
                this.username = res.data.checkUser.username;
                this.avatar = res.data.checkUser.avatar;
                return 'ok';
            }else{
                return Promise.reject('获取用户信息失败');
            }
        },
        // 用户退出登录方法
        async userLogout(){
            // 退出登录请求
            let res:any = await reqLogout();
            // 退出登录成功200 -> 退出登录成功
            // 退出登录失败201 -> 退出登录失败错误信息
            if(res.code === 200){
                // 退出登录成功
                // 清除用户信息
                this.token = '';
                this.username = '';
                this.avatar = '';
                REMOVE_TOKEN();
                return 'ok';
            }else{
                return Promise.reject(new Error(res.data.message));
            }
        }
    },
    getters: {

    }
})

export default useUserStore;