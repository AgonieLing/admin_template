<template>
  <el-card>
    <div class="box">
      <img :src="userStore.avatar" alt="" class="avatar">
      <div class="bottom">
        <h3 class="title">{{ getTime() }}好! {{ userStore.username }}</h3>
        <p class="subtitle">xxx运营平台</p>
      </div>
    </div>
  </el-card>
  <div class="bottoms">
    <svg-icon name="welcome" width="2000px" height="2000px" />
  </div>
</template>

<script setup lang="ts">
// 引入用户相关仓库 获取用户头像与昵称
import useUserStore from '@/store/modules/user';
import { getTime } from '@/utils/time';

// 实例化用户仓库
let userStore = useUserStore();
</script>

<style scoped lang="scss">
.box {
  display: flex;

  .avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }

  .bottom {
    margin-left: 20px;

    .title {
      font-size: 30px;
      margin-bottom: 30px;
      font-weight: 900;
    }

    .subtitle {
      font-style: italic;
      color: skyblue;
    }
  }
}

.bottoms {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}
</style>