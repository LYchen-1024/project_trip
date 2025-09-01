<template>
  <div class="categories">
    <template v-for="(item,index) in categoriesData" :key="item.id">
      <div class="item">
        <img :src="item.pictureUrl"></img>
        <div>{{ item.title }}</div>
      </div>
    </template>
  </div>
</template>

<script setup>
import useHomeStore from '@/stores/modules/homeHot';
import { storeToRefs } from 'pinia';

  const homeStore = useHomeStore()
  homeStore.fetchCategoriesData()
  const { categoriesData } = storeToRefs(homeStore)
</script>

<style lang="less" scoped>

.categories{
  display: flex;
  overflow-x: auto;
  height: 80px;
  padding: 0 10px; /* 添加内边距避免边缘内容被裁剪 */
  scrollbar-width: none; /* 隐藏滚动条（Firefox） */
  // -ms-overflow-style: none; /* 隐藏滚动条（IE） */用不了
  .item{
    width: 70px;
    flex-shrink: 0;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    img{
      width:32px;
      height: 32px;
      
    }
  }

}
</style>