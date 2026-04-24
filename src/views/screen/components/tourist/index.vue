<template>
    <div class="tourist_box">
        <div class="top">
            <p class="title">实时游客统计</p>
            <p class="bg"></p>
            <p class="right">可预约总量<span>99999</span>人</p>
        </div>
        <div class="number">
            <span v-for="(item, index) in people" :key="index">{{item}}</span>
        </div>
        <div class="charts" ref="charts">

        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
// 水球图插件
import 'echarts-liquidfill'

let people = ref('215908人')
// 获取图标节点
let charts = ref()

onMounted(() => {
    // 获取echarts类的实例
    let mycharts = echarts.init(charts.value)
    // 设置实例的配置项
    mycharts.setOption({
        // 系列组件 决定展示什么样的图形图标
        series: [{
            type: 'liquidFill',
            data: [0.6, 0.4, 0.2],
            waveAnimation: true,
            animationDuration: 3,
            animationDurationUpdate: 0,
            radius: '80%',
            outline: {
                show: true,
                borderDistance: 8,
                itemStyle: {
                    color: '#29fcff',
                    borderColor: '#294D99',
                    borderWidth: 8,
                    shadowBlur: 20,
                    shadowColor: '#29fcff',
                }
            }
        }]
    }) 
})

</script>

<style scoped lang="scss">
.tourist_box {
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;
    margin-top: 10px;

    .top{
        margin-left: 20px;
        margin-top: 20px;

        .title{
            color: white;
            font-size: 20px;
        }

        .bg{
            background: url(../../images/dataScreen-title.png) no-repeat;
            background-size: 100% 100%;
            width: 68px;
            height: 7px;
            margin-top: 10px;
        }

        .right{
            float: right;
            color: white;
            font-size: 20px;
            
            span {
                color: yellowgreen;
            }
        }
    }

    .number {
        margin-top: 30px;
        display: flex;
        padding: 15px;

        span {
            flex: 1;
            height: 40px;
            text-align: center;
            line-height: 40px;
            background: url(../../images/total.png) no-repeat;
            background-size: 100% 100%;
            color: #29fcff;
            font-size: 20px;
        }
    }

    .charts {
        width: 100%;
        height: 250px;
    }
}
</style>