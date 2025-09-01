<template>

  
  <router-view v-slot="props">
    <keep-alive include="home">
      <component :is="props.Component"></component>
    </keep-alive>
  </router-view>
  
  
  <tab-bar v-show="!route.meta.hideTabBar"></tab-bar> <!-- 让导航栏在一些页面不显示的方法，配合router中的meta配置使用 -->
  <!-- <tab-bar></tab-bar> -->
   <loading></loading>
</template>

<script setup>
import { useRoute } from 'vue-router';
import tabBar from './components/tabBar/tabBar.vue';
import loading from './components/loading/loading.vue';

const route = useRoute()


</script>

<style scoped>

</style>
