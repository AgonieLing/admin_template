<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <el-form class="login_form" :model="loginForm" :rules="rules" ref="loginForms">
          <h1>Hello</h1>
          <h2>欢迎来到xxx平台</h2>
          <el-form-item prop="username">
            <el-input :prefix-icon="User" v-model="loginForm.username"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input type="password" :prefix-icon="Lock" v-model="loginForm.password" show-password></el-input>
          </el-form-item>
          <el-form-item>
            <el-button :loading="loading" class="login_btn" type="primary" size="default" @click="login">登录</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { User, Lock } from '@element-plus/icons-vue';
import { reactive, ref } from 'vue';
// 引入用户相关的小仓库
import useUserStore from '@/store/modules/user.ts';
import { useRouter, useRoute } from 'vue-router';
import { ElNotification } from 'element-plus';
// 引入当前时间的函数
import { getTime } from '@/utils/time.ts';

// 获取路由器
let $router = useRouter();
// 获取路由对象
let $route = useRoute();
let userStore = useUserStore();
// 控制按钮状态
let loading = ref(false);
// 收集账号与密码数据
let loginForm = reactive({
  username: 'admin',
  password: '111111',
});
// 表单实例
let loginForms = ref();

// 登录按钮回调
const login = async () => {
  // 保证全部表单项都校验通过
  await loginForms.value.validate();
  // 加载效果：开始加载
  loading.value = true;
  // 通知仓库 发登录请求
  // 请求成功 -> 跳转首页
  // 请求失败 -> 提示用户登录失败
  try {
    // 保证登陆成功
    await userStore.userLogin(loginForm);
    // 是否有浏览记录 若有 则跳转到上次浏览的页面 若无 则跳转到首页
    let redirect = $route.query.redirect;
    $router.push({path: redirect as string || '/'});
    //  登录成功提示信息
    ElNotification.success({
      type: 'success',
      message: '欢迎来到xxx平台',
      title: `Hi, ${getTime()}好`,
    });
    // 加载效果：结束加载
    loading.value = false;
  } catch (err) {
    // 加载效果：结束加载
    loading.value = false;
    // 登录失败
    ElNotification.error({
      type: 'error',
      message: (err as Error).message,
    });
  }
}

// 校验账号
const validatorUserName = (_rule:any, value:any, callback:any) => {
  if(value.length >= 5){
    callback();
  }else{
    callback(new Error('账号长度至少5位'));
  }
}

// 校验密码
const validatorPassword = (_rule:any, value:any, callback:any) => {
  if(value.length >= 6){
    callback();
  }else{
    callback(new Error('密码长度至少6位'));
  }
}

// 表单校验需要配置对象
const rules = {
  username: [
    {trigger: 'change', validator: validatorUserName}
  ],
  password: [
    {trigger: 'change', validator: validatorPassword}
  ]
}

</script>

<style scoped lang="scss">
.login_container {
  width: 100%;
  height: 100vh;
  background: url('@/assets/images/background.jpg') no-repeat;
  background-size: cover;

  .login_form {
    width: 80%;
    position: relative;
    top: 30vh;
    background-color: skyblue;
    padding: 20px;
    border-radius: 10px;

    h1{
      color: white;
      font-size: 40px;
    }

    h2{
      color: white;
      font-size: 20px;
      margin: 20px 0;
    }

    .login_btn{
      width: 100%;
      background-color: aqua;
    }
  }
}
</style>