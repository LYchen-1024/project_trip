<template>
  <div class="loading" v-if="mainStore.requesting" @click="loadingClick">
    <div class="bg">
      <img src="@/assets/img/home/full-screen-loading.gif"></img>
    </div>
  </div>
</template>

<script setup>
import useMainStore from '@/stores/modules/main';
import { storeToRefs } from 'pinia';

const mainStore = useMainStore()
const { requesting } = storeToRefs(mainStore) // 使用地方较多的话就可解构

function loadingClick(){
  requesting.value = false
}

</script>

<style lang="less" scoped>
.loading{
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;

  background-color: rgba(0,0,0,0.2);

  .bg{
    display: flex;
    align-items: center;
    justify-content: center;
    width: 104px;
    height: 104px;
    background: url(@/assets/img/home/loading-bg.png) 0 0 / 100% 100%;

    img{
      width: 70px;
      height: 70px;
      margin-bottom: 10px;
    }
  }
}
</style>