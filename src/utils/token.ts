// 本地存储数据
export const SER_TOKEN = (token:string) => {
    localStorage.setItem('TOKEN', token);
}

// 本地读取数据
export const GET_TOKEN = () => {
    return localStorage.getItem('TOKEN');
}

// 本地清除数据
export const REMOVE_TOKEN = () => {
    localStorage.removeItem('TOKEN');
}
