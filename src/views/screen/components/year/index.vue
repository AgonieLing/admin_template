<template>
    <div class="year_box">
        <div class="title">
            <p>年度游客量对比</p>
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
    mycharts.setOption({
        title: {
            text: '散点图',
            textStyle: {
            color: 'white',
            fontSize: 20
            }
        },
        xAxis: {
            type: 'category',
        },
        yAxis: {
            show: false
        },
        grid: {
            left: 10,
            top: 40,
            bottom: 30,
            right: 10,
        },
        series: {
            type: 'scatter',
            data: [33, 88, 21, 9, 788, 234, 1213, 1331, 1474, 3, 88, 21, 1034, 199],
            symbol: 'diamond',
            symbolSize: 16,
            label: {
                show: true,
                position: 'top',
                color: 'cyan'
            },
            itemStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {offset: 0, color: 'rgba(255, 0, 0, 0.8)'},
                        {offset: 1, color: 'rgba(0, 255, 0, 0.8)'},
                    ]
                }
            }
        }
    })
})
</script>

<style scoped lang="scss">
.year_box {
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;
    margin-bottom: 10px;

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
        height: calc(100% - 30px);
    }
}
</style>
