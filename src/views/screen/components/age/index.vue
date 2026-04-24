<template>
    <div class="age_box">
        <div class="title">
            <p>年龄比例</p>
            <img src="../../images/dataScreen-title.png" alt="">
        </div>
        <div class="charts" ref="charts">
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

// 获取图表容器的DOM元素
let charts = ref()

// 组件挂载完毕
onMounted(() => {
    // 初始化图表实例
    let mycharts = echarts.init(charts.value)
    // 配置图表
    mycharts.setOption({
        tooltip: {
            trigger: 'item'
        },
        legend: {
            top: 40,
            right: 30,
            orient: 'vertical',
            textStyle: {
                color: 'white',
                fontSize: 14
            }
        },
        series: [
            {
                name: '年龄比例',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    position: 'inside',
                    color: 'white'
                },
                data: [
                    { value: 1048, name: '军事'},
                    { value: 735, name: '新闻'},
                    { value: 580, name: '直播'},
                    { value: 484, name: '娱乐'},
                    { value: 300, name: '财经'}
                ]
            }
        ],
        grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0
        }
    })
})
</script>

<style scoped lang="scss">
.age_box {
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
        height: 230px;
    }
}
</style>