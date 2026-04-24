<template>
    <div class="line_box">
        <div class="title">
            <p>未来7天游客数量趋势图</p>
            <img src="../../images/dataScreen-title.png" alt="">
        </div>
        <div class="charts" ref="line">
        </div>
    </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'

let line = ref()

onMounted(() => {
    let myLine = echarts.init(line.value)
    myLine.setOption({
        xAxis: {
            type: 'category',
            data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            boundaryGap: false,
            splitLine: {
                show: false
            },
        },
        yAxis: {
            splitLine: {
                show: false
            },
            axisLine: {
                show: true
            },
            axisTick: {
                show: true
            }
        },
        series: [{
            type: 'line',
            data: [120, 1240, 66, 2299, 321, 890, 1200],
            smooth: true,
            areaStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {offset: 0, color: 'yellow'},
                        {offset: 1, color: 'yellowgreen'},
                    ]
                }
            }
        }],
        grid: {
            left: 40,
            top: 0,
            bottom: 20,
            right: 0,
        }
    })
})
</script>

<style scoped lang="scss">
.line_box {
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-cb.png) no-repeat;
    background-size: 100% 100%;
    margin: 0 10px;

    .title {
        margin-left: 20px;
        margin-bottom: 20px;

        p {
            color: white;
            font-size: 20px;
            margin-bottom: 10px;
        }
    }

    .charts {
        height: calc(100% - 70px);
    }
}
</style>
