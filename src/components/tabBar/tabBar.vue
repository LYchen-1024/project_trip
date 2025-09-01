<template>
  <div class="tabBar">
    <van-tabbar v-model="currentIndex" active-color="#eeb174" route>
      <van-tabbar-item v-for="(item,index) in tabBarData" :to="item.path">
        <template #icon>  <!-- 插槽 -->
          <img :src="currentIndex === index ? getImageUrl(item.imageActive) : getImageUrl(item.image)"></img>
          
        </template>
        <span class="text">{{ item.text }}</span>
      </van-tabbar-item>
      
    </van-tabbar>
  </div>
</template>

<script setup>
import tabBarData from '@/assets/data/tabbar';
import {getImageUrl} from '@/utils/dynamic_load_Img';
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
  
  const route = useRoute()
  const currentIndex = ref(0)
  //修整通过url进入页面时图标不高亮问题
  watch(() => route.path, (newPath) => {
    const index = tabBarData.findIndex(item => item.path === newPath)
    if (index !== -1) {
      currentIndex.value = index
    }
  })

</script>

<style lang="less" scoped>
  .tabBar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  display: flex;
  border-top: 1px solid #f3f3f3;
  
  // 覆盖 Vant 默认样式
  // :deep(.van-tabbar) {
  //   height: 100%;
  // }
  
  :deep(.van-tabbar-item) {  
    display: flex;  //:deep(组件名){}直接查找对应子组件选择器，进行修改
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
  }
  
  :deep(.van-tabbar-item__icon) {
    margin-bottom: 2px; // 调整图标与文字间距
    display: flex;
    justify-content: center;
    align-items: center;
    height: 24px;
  }
  
  .icon-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 24px;
  }
  
  .tab-icon {
    height: 24px;
    width: auto;
    max-width: 24px;
    display: block;
  }
  
  .text {
    font-size: 12px;
    line-height: 1;
    margin-top: 2px; // 调整文字位置
  }
}
</style>