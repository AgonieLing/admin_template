// 进行axios二次封装：使用请求与响应拦截器
import axios from 'axios';
import { ElMessage } from 'element-plus';
// 引入用户相关的仓库
import useUserStore from '@/store/modules/user.ts';

// 利用axois对象的create方法创建一个实例
let request = axios.create({
    // 基础路径
    baseURL: import.meta.env.VITE_APP_BASE_URL, // 基础路径上会携带/api
    timeout: 5000, // 超时的时间设置 5秒
});

// 请求拦截器
request.interceptors.request.use((config) => {
    // 获取用户相关的小仓库：获取内部token，登录成功后携带给服务器
    let userStore = useUserStore();
    if(userStore.token){
        config.headers.token = userStore.token;
    }
    // 返回配置对象
    return config;
});

// 响应拦截器
request.interceptors.response.use((response) => {
    return response.data;
}, (error) => {
    // 存储网络错误信息
    let message: string;
    // http状态码
    let status = error.response.status;
    
    switch(status){
        case 401:
            message = 'TOKEN过期';
            break;
        case 403:
            message = '无权访问';
            break;
        case 404:
            message = '请求地址错误';
            break;
        case 500:
            message = '服务器出现问题';
            break;
        default:
            message = '网络出现问题';
            break;
    };
    // 提示错误信息
    ElMessage({
        type: 'error',
        message,
    });

    return Promise.reject(error);
})

export default request;