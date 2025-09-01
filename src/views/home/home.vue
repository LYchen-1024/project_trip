<template>
  <div class="home" ref="homeRef">

    <div class="nav-bar">
      <div class="title">牛马-旅途</div>
    </div>
    <!-- 图片 -->
    <div class="banner">
      <img src="@/assets/img/home/banner.webp" alt=""></img>
    </div>

    <home-search-box></home-search-box>

    <home-categories></home-categories>

    <div class="search-bar" v-if="isShowSearchBar">
      <search-bar></search-bar>
    </div>

    <home-content></home-content>

    

  </div>
</template>

<script setup>
import { ref,computed, watch, onActivated } from 'vue';
import homeSearchBox from './home-search-box.vue';
import homeCategories from './home-categories.vue';
import homeContent from './home-content.vue';
import searchBar from '@/components/search-bar/search-bar.vue';
import useHomeStore from '@/stores/modules/homeHot';
import useScroll from '@/hooks/useScroll';
import { onMounted, onUnmounted } from 'vue';

  const homeStore = useHomeStore()
  const homeRef = ref()
  const { isReachBottom,scrollTop } = useScroll(homeRef)

  defineOptions({
    name: 'home'
  })
  
//监听是否到达底部，然后请求新的数据，然后重置isReachBottom状态
  watch(isReachBottom,(newValue)=>{
    if(newValue){
      homeStore.fetchRecoHouseList().then(()=>{
        isReachBottom.value = false
      })
    }
  })

  //设置顶部搜索框在固定像素处出现
  const isShowSearchBar = computed(()=>{
    return scrollTop.value >= 300
  })

  onActivated(() => {
    homeRef.value?.scrollTo({
      top:scrollTop.value
    })
  })

</script>

<style lang="less" scoped>
  .home{
    height: 100vh;
    overflow: auto;
    box-sizing: border-box;
    padding-bottom: 50px; /* 假设导航栏高度为60px */
    .nav-bar{
      display: flex;
      justify-content: center;
      align-items: center;
      height: 46px;
    }

    .title{
      color: var(--primary-color);
      font-size: 18px;
      font-weight: 550;
    }

    .banner{
      img{
        width: 100%;
      }
    }
    
    .search-bar{
      position: fixed;
      z-index: 9;
      top: 0;
      left: 0;
      right: 0;
      height: 45px;
      padding: 16px 16px 10px;
      background-color: #fff;
    }
    
  }
</style>