<template>
    <div class="tabber">
        <!-- 左侧 -->
        <div class="tabber_left">
            <Breadcrumb />
        </div>
        <!-- 右侧 -->
        <div class="tabber_right">
            <Setting />
        </div>
    </div>
</template>

<script setup lang="ts">
import Setting from './setting/index.vue';
import Breadcrumb from './breadcrumb/index.vue';
</script>

<script lang="ts">
export default {
    name: 'Tabbar',
}
</script>

<style scoped lang="scss">
.tabber {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;

    .tabber_left {
        display: flex;
        align-items: center;
        margin-left: 20px;
    }

    .tabber_right {
        display: flex;
        align-items: center;

    }
}
</style>
