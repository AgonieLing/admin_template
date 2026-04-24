// 登录接口需要携带参数ts类型
export interface LoginFormData{
    username: string,
    password: string
}

// 全部接口返回数据都有的属性
export interface ResponseData{
    code: number,
}

// 登录接口返回数据类型
interface dataType{
    token?: string,
    message?: string,
}

// 登录接口返回数据类型
export interface LoginResponseData extends ResponseData{
    data: dataType,
}

// 服务器返回用户信息相关的数据类型
interface userInfo{
    userId: number,
    avatar: string,
    username: string,
    password: string,
    desc: string,
    roles: string[],
    buttons: string[],
    routes: string[],
    token: string,
}

interface user{
    checkUser: userInfo,
}

// 获取用户信息返回数据类型
export interface UserInfoResponseData extends ResponseData{
    data: user,
}
