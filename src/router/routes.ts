export const constantRoutes = [
    // 登录
    {
        path: '/login',
        component: () => import('@/views/login/index.vue'),
        name: 'login',  
        meta: {
            title:'登录',
            hidden: true  // 代表路由不显示在菜单中
        }
    },
    // 首页
    {
        path: '/',
        component: () => import('@/layout/index.vue'),
        name: 'layout',
        meta: {
            title: '',
            icon: ''
        },
        redirect: '/home',
        children: [
            {
                path: '/home',
                component: () => import('@/views/home/index.vue'),
                meta: {
                    title:'首页',
                    icon: 'HomeFilled'
                }
            },
        ]  
    },
    // 数据大屏
    {
        path: '/screen',
        component: () => import('@/views/screen/index.vue'),
        name: 'Screen',  
        meta: {
            title:'数据大屏',
            icon: 'Platform'
        }
    },
    // 权限管理
    {
        path: '/acl',
        component: () => import('@/layout/index.vue'),
        name: 'Acl',  
        meta: {
            title:'权限管理',
            icon: 'Lock'
        },
        redirect: '/acl/user',
        children: [
            {
                path: '/acl/user',
                component: () => import('@/views/acl/user/index.vue'),
                name: 'AclUser',  
                meta: {
                    title:'用户管理',
                    icon: 'User'
                }
            },
            {
                path: '/acl/role',
                component: () => import('@/views/acl/role/index.vue'),
                name: 'AclRole',  
                meta: {
                    title:'角色管理',
                    icon: 'UserFilled'
                }
            },
            {
                path: '/acl/permission',
                component: () => import('@/views/acl/menu/index.vue'),
                name: 'AclPermission',  
                meta: {
                    title:'菜单管理',
                    icon: 'Operation'
                }
            }
        ]
    },
    // 商品管理模块
    {
        path: '/product',
        component: () => import('@/layout/index.vue'),
        name: 'Product',  
        meta: {
            title:'商品管理',
            icon: 'Goods'
        },
        redirect: '/product/trademark',
        children: [
            {
                path: '/product/trademark',
                component: () => import('@/views/product/trademark/index.vue'),
                name: 'ProductTrademark',  
                meta: {
                    title:'品牌管理',
                    icon: 'ShoppingCart'
                }
            },
            {
                path: '/product/spu',
                component: () => import('@/views/product/spu/index.vue'),
                name: 'ProductSpu',  
                meta: {
                    title:'SPU管理',
                    icon: 'Crop'
                }
            },
            {
                path: '/product/sku',
                component: () => import('@/views/product/sku/index.vue'),
                name: 'ProductSku',  
                meta: {
                    title:'SKU管理',
                    icon: 'Star'
                }
            },
            {
                path: '/product/attr',
                component: () => import('@/views/product/attr/index.vue'),
                name: 'ProductAttr',  
                meta: {
                    title:'属性管理',
                    icon: 'Key'
                }
            },
        ]
    },
    // 404
    {
        path: '/404',
        component: () => import('@/views/404/index.vue'),
        name: '404',  
        meta: {
            title:'404',
            hidden: true
        }
    },
    // 任意路由
    {
        path: '/:pathMatch(.*)*',
        redirect: '/404',
        name: 'Any',
        meta: {
            title:'任意路由',
            hidden:true
        }
    }
]