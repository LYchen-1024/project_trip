<template>
  <div class="tabBar">
    <template v-for="(item,index) in tabBarData">
       <div class="tabBar-item" :class="{active:currentIndex === index}" @click="itemClick(index,item)">
        <img :src="currentIndex === index ? getImageUrl(item.imageActive) : getImageUrl(item.image)"></img>
        <span class="text">{{ item.text }}</span>
       </div>
    </template>
  </div>
</template>

<script setup>
import tabBarData from '@/assets/data/tabbar';
import {getImageUrl} from '@/utils/dynamic_load_Img';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
  
  const currentIndex = ref(0)
  const router = useRouter()

  function itemClick(index,item){
    currentIndex.value = index
    router.push(item.path)
  }
  

</script>

<style lang="less" scoped>
  .tabBar{
    position: fixed;
    bottom:0;
    left: 0;
    right: 0;
    height: 50px;
    display: flex;
    border-top: 1px solid #f3f3f3;//设置一个顶部线条，区分导航栏与界面

    .tabBar-item{
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      
      flex-direction: column;
      // cursor: pointer;

      &.active{
        color: #eeb174;
      }

      img{
        width: 25px;

      }

      .text{
        font-size: 14px;
        margin-top: 2px; //字体周边的margin大小
      }
    }
  }
</style>