<template>
    <div class="rank_box">
        <div class="title">
            <p>热门景区排行</p>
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
            text: '热门景区排行',
            textStyle: {
                color: 'yellowgreen',
                fontSize: 20
            },
            subtext: '各大景区排行',
            subtextStyle: {
                color: 'skybule',
                fontSize: 16
            }
        },
        xAxis: {
            type: 'category',
        },
        yAxis: {
        },
        series: [
            {
                type: 'bar',
                data: [10, 20, 30, 40, 50, 60, 70],
                label: {
                    show: true,
                    position: 'insideTop',
                    color: 'white'
                },
                showBackground: true,
                backgroundColorStyle: {
                    color: 'rgba(255, 255, 255, 0.2)'
                },
                itemStyle: {
                    borderRadius: [10, 10, 0, 0],
                    color: function(data:any){
                        let arr = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']
                        return arr[data.dataIndex]
                    }
                }
            },
            {
                type: 'line',
                data: [10, 20, 30, 40, 50, 60, 90],
                smooth: true,
            }
        ],
        grid: {
            left: 20,
            right: 20,
            bottom: 20
        },
         tooltip: {
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            textStyle: {
                color: 'white',
                fontSize: 16
            }
        }
    })
})

</script>

<style scoped lang="scss">
.rank_box {
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;
    margin: 10px 0;

    .title {
        margin-left: 20px;
        margin-top: 20px;

        p {
            color: white;
            font-size: 20px;
            margin-bottom: 10px;
            
        }
    }

    .charts {
        height: calc(100% - 30px);
        padding-top: 20px;
    }
}
</style>
