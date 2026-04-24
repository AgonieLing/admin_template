<template>
    <div class="couter_box">
        <div class="title">
            <p>数据统计</p>
            <img src="../../images/dataScreen-title.png" alt="">
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'

let charts = ref()

onMounted(() => {
    let mycharts = echarts.init(charts.value)
    let option = {
        title: {
            text: '游客消费统计',
            textStyle: {
                color: 'yellowgreen',
                fontSize: 12
            }
        },
        radar: {
            indicator: [
                { name: '消费水平', max: 6500 },
                { name: '好感度', max: 16000 },
                { name: '出行', max: 30000 },
                { name: '小吃', max: 38000 },
                { name: '爱好', max: 52000 },
                { name: '景区', max: 25000 }
            ]
        },
        series: [
            {
            name: 'Budget vs spending',
            type: 'radar',
            data: [
                {
                value: [4200, 3000, 20000, 35000, 50000, 18000],
                name: '购物'
                },
                {
                value: [5000, 14000, 28000, 26000, 42000, 21000],
                name: '饮食'
                }
            ]
            }
        ]
    };
    mycharts.setOption(option)
})
</script>

<style scoped lang="scss">
.couter_box {
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;

    .title {
        margin-left: 20px;
        margin-top: 10px;

        p {
            color: white;
            font-size: 20px;
            margin-bottom: 10px;
        }
    }

    .charts {
        height: calc(100% - 40px);
    }
}
</style>
