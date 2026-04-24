<template>
    <div class="sex_box">
        <div class="title">
            <p>男女比例</p>
            <img src="../../images/dataScreen-title.png" alt="">
        </div>
        <div class="sex_img">
            <div class="man">
                <img src="../../images/man.png" alt="">
            </div>
            <div class="woman">
                <img src="../../images/woman.png" alt="">
            </div>
        </div>
        <div class="rate">
            <p>男士 58%</p>
            <p>女士 42%</p>
        </div>
        <div class="charts" ref="charts">
        </div>
    </div>
</template>

<script lang="ts" setup>
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'

let charts = ref()

onMounted(() => {
    // 初始化echarts实例
    let mycharts = echarts.init(charts.value)
    // 设置配置项
    mycharts.setOption({
        title: {
            text: '男女比例',
            textStyle: {
                color: 'white',
                fontSize: 20
            }
        },
        xAxis: {
            show: false,
            min: 0,
            max: 100
        },
        yAxis: {
            show: false,
            type: 'category'
        },
        series: [
            {
                type: 'bar',
                data: [58],
                barWidth: 20,
                z: 100,
                itemStyle: {
                    color: 'skyblue',
                    borderRadius: 20
                }
            },
            {
                type: 'bar',
                data: [100],
                barWidth: 20,
                // 调整女士柱条位置
                barGap: '-100%',
                itemStyle: {
                    color: 'pink',
                    borderRadius: 20
                }
            },
        ],
        grid: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
        }
    })
})

</script>

<style scoped lang="scss">
.sex_box {
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;
    margin: 10px 0;

    .title {
        margin-left: 20px;
        margin-top: 10px;

        p {
            color: white;
            font-size: 20px;
            margin-bottom: 10px;
        }
    }

    .sex_img {
        display: flex;
        justify-content: center;
        margin-top: 20px;
        
        .man {
            margin: 20px;
            width: 111px;
            height: 115px;
            background: url(../../images/man-bg.png) no-repeat;
            background-size: 100% 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .woman {
            margin: 20px;
            width: 111px;
            height: 115px;
            background: url(../../images/woman-bg.png) no-repeat;
            background-size: 100% 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        }
    }

    .rate {
        margin-top: 10px;
        display: flex;
        justify-content: space-between;
        color: white;
    }

    .charts {
        height: 100px;
    }
}
</style>