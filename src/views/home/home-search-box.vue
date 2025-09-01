<template>
  <!-- 位置信息 -->
  <div class="location">
    <div class="city" @click="cityClick">{{ currentCity.cityName }}</div>
    <div class="position" @click="positionClick">
      <span class="text">我的位置</span>
      <img src="@/assets/img/home/location.png" alt=""></img>
    </div>
  </div>
  <!-- 日期范围 -->
  <div class="section date-range">
    <!-- 入住日期 -->
    <div class="start" @click="openDatePicker">
      <div class="date">
        <span class="tip">入住</span>
        <span class="time">{{ startDateStr }}</span>
      </div>
    </div>
    <!-- 天数 -->  
    <div class="stay">共{{ diffDays }}晚</div>
    <!-- 离店日期 -->
    <div class="end" @click="openDatePicker">
      <div class="date">
        <span class="tip">离店</span>
        <span class="time">{{ endDateStr }}</span>
      </div>
    </div>
  </div>
  <!-- 选择住店日期的盒子 -->
  <div class="searchBox">
    <van-calendar v-model:show="show" type="range" @confirm="onConfirm" color="#eeb174" :round="false"/>
  </div>
  
  <div class="section">
    <div class="start">价格不限</div>
    <div class="end">人数不限</div>
  </div>
  <div class="section keywords">关键字/位置/民宿名</div>
  <!-- 热门地方 -->
  <div class="section hot-recommend">
    <template v-for="(value,key,index) in allHots" :key="key">
      <div class="item" :style="{backgroundColor:value.tagText.background.color}">
        <h4>{{ value.tagText.text }}</h4>
      </div>
    </template>
  </div>

  <div class="section search-btn">
    <div class="btn" @click="searchBtn">开始搜索</div>
  </div>
  

</template>

<script setup>
import useHomeStore from '@/stores/modules/homeHot';
import { formatMD, getDiffDate } from '@/utils/format_date';
import { storeToRefs } from 'pinia';
import { ref, computed} from 'vue'
import { useRouter } from 'vue-router';
import useCityStore from '@/stores/modules/city'
import useMainStore from '@/stores/modules/main';


const router = useRouter()
const cityStore = useCityStore()
const { currentCity } = storeToRefs(cityStore)

const cityClick = () => {
  router.push("/city")  
}

  const mainStore = useMainStore()
  const { startDate,endDate } = storeToRefs(mainStore)

  // 格式化
  const startDateStr = computed(() => formatMD(startDate.value))
  const endDateStr = computed(() => formatMD(endDate.value))
  
  // 计算差值天数
  const diffDays = computed(() => getDiffDate(startDate.value, endDate.value))
  const show = ref(false)
  // 选择日期的盒子弹出
  const openDatePicker = () => {
    show.value = true
  }
  // 点击确定，收起窗口
  const onConfirm = (value) => {
    const selectDate0 = value[0]
    const selectDate1 = value[1]
    mainStore.startDate = selectDate0 
    mainStore.endDate = selectDate1 
    diffDays.value = getDiffDate(selectDate0,selectDate1)
    show.value = false
  }
  
  // 请求热门数据
  const hotStore = useHomeStore()
  hotStore.fetchHotData()
  const { allHots } = storeToRefs(hotStore)

  // 搜索按钮
  const searchBtn = () => {
    router.push({
      path:"/search",
      query:{
        startDate:startDate.value,
        endDate:endDate.value,
        currentCity:currentCity.value.cityName
      }
    })
  }
</script>

<style lang="less" scoped>
  .location{
    display: flex;
    align-items: center;
    height: 44px;
    padding: 0 20px;

    .city{
      flex:1;
      color: #333;
      font-size: 15px;
    }

    .position{
      width: 74px;

      .text{
        position: relative;
        top: 1px;
        color: #666;
        font-size: 14px;
      }

      img{
        
        width: 18px;
        height: 18px;
      }
    }
    
  }

  .date-range{
    height: 44px;
    
    .stay{
      flex: 1;
      text-align: center;
      font-size: 13px;
      color: #666;
      padding-right: 30px;
    }
  }

  .section{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    padding:0 20px;
    color: #999;
    height: 44px;
    
    .start{
      flex:1;
      display: flex;
      align-items: center;
    }

    .end{
      min-width: 25%;
      padding-left: 20px;
    }

    .date{
      display: flex;
      flex-direction: column;

      .trip{
        font-size: 12px;
        color: #999;
      }

      .time{
        margin-top: 3px;
        color: #333;
        font-size: 15px;
        font-weight: 500;
      }
    }
  }

  .searchBox{
    --van-calendar-popup-height:100%
  }

  .keywords{
    height: 33px;
    border-right: 1px solid ;
  }

  .hot-recommend{
    margin: 10px 0;
    line-height: 20px;
    height: auto;
    .item{
      padding: 4px 8px;
      border-radius: 14px;
      margin-left: 1px;
      margin-bottom: 4px;
      font-size: 12px;
      color: #666;
    }
  }

  .search-btn{
    .btn{
      width: 335px;
      height: 40px;
      max-height: 50px;
      font-size: 18px;
      line-height: 38px;
      text-align: center;
      color: #fff;
      background-image: var(--theme-linear-gradient);
      border-radius: 50px;
    }
  }
</style>