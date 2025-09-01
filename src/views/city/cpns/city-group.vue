<template>
  <div class="city-group">
  <van-index-bar highlight-color="#eeb174" :index-list="indexList">
    <van-index-anchor index="热门"/>
      <div class="list">
        <template v-for="(value,index) in groupData.hotCities" :key="index">
          <div class="city" @click="cityClick(value)">{{ value.cityName }}</div>
        </template>
      </div>

    <template v-for="(group,index) in groupData.cities" :key="index" >
      <van-index-anchor :index="group.group" />
      <template v-for="(city,indey) in group.cities" :key="indey" >
        <van-cell :title="city.cityName" @click="cityClick(city)"/>
      </template>
    </template>
  </van-index-bar>

  </div>
</template>

<script setup>
import useCityStore from '@/stores/modules/city';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

//通过props实现父子传递信息进而优化结构
  const props = defineProps({  
    groupData:{
      type:Object,
      default:()=>({})
    }
  })

  // 动态获取索引，并插入‘#’
  const indexList = computed(()=>{
    const list = props.groupData.cities.map(item => item.group)
    list.unshift("#")
    return list
  })

  // 监听城市点击,读取城市信息，返回上一级
  const router = useRouter()
  const cityStore = useCityStore()
  const cityClick = (city) => {
    cityStore.currentCity = city
    router.back()
  }

</script>

<style lang="less" scoped>
  .list{
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    padding: 15px;
    padding-right: 25px;

    .city{
      width: 70px;
      height: 30px;
      border-radius: 14px;
      font-size: 12px;
      color: #000;
      text-align: center;
      line-height: 30px;
      background-color: #fff4ec;
      margin: 5px 0;
    }
  }
  
</style>