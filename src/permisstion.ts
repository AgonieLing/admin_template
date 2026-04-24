// 路由鉴权：项目当中路由能不能被访问到
import router from '@/router';
import nprogress from 'nprogress';
import 'nprogress/nprogress.css';
import useUserStore from './store/modules/user';
import pinia from './store';
import setting from '@/setting';

// 获取用户相关小仓库内部token数据 去判断用户是否登陆成功
let userStore = useUserStore(pinia);
// 取消进度条的旋转小球样式
nprogress.configure({
    showSpinner: false
});

// 全局前置守卫
router.beforeEach(async(to:any, _from:any, next:any) => {
    document.title = `${setting.title}-${to.meta.title}`;
    // 访问某一个路前的守卫
    // 任意路由切换实现进度条业务 ---nprogress
    nprogress.start();
    // 获取token
    let token = userStore.token;
    // 获取用户名字
    let username = userStore.username;
    if(token){
        // 用户登录成功
        if(to.path === '/login'){
            next({path: '/'});
        }else{
            if(username){
                // 有用户信息 放行
                next();
            }else{
                // 若无 则放请求获取用户信息后再放行
                try{
                    // 请求成功 放行
                    await userStore.userInfo();
                    next();
                }catch(_err){
                    // token过期 无法获取用户信息
                    // 用户手动修改token信息
                    // 退出登录->删除用户数据
                    await userStore.userLogout();
                    next({path: '/login', query: {redirect: to.path}});
                }
            }
        }
    }else{
        // 用户未登录
        (to.path === '/login') ? next() : next({path: '/login', query: {redirect: to.path}});
    }
})

// 全局后置守卫
router.afterEach((_to:any, _from:any) => {
    nprogress.done();
})

// 路由鉴权（路由组件访问权限的设置）
// 全部路由组件： 登录|404|任意路由|首页|数据大屏|权限管理(三个子路由)|商品管理(四个子路由)
// 用户未登录：可以访问登录 其余均不能访问 得指向登录
// 用户已登录：不可访问登录 指向首页 其余均能访问