<template>
  <div class="homeContent">
    <div class="title">热门精选</div>
    <div class="list">
      <template v-for="(item,index) in recoHouseList" :key="item.data.houseId" >
        <house-item-v9 v-if="item.discoveryContentType == 9" :item-data="item.data" @click="itemClick(item.data)"></house-item-v9>
        <house-item-v3 v-else-if="item.discoveryContentType == 3" :item-data="item.data" @click="itemClick(item.data)"></house-item-v3>
      </template>
    </div>
  </div>
</template>

<script setup>
import useHomeStore from '@/stores/modules/homeHot';
import { storeToRefs } from 'pinia';
import houseItemV9 from '@/components/house-item-v/house-item-v9.vue';
import houseItemV3 from '@/components/house-item-v/house-item-v3.vue';
import { useRouter } from 'vue-router';

const homeStore = useHomeStore()
const router = useRouter()
homeStore.fetchRecoHouseList()
const { recoHouseList } = storeToRefs(homeStore)

const itemClick = (item) => {
  router.push("/detail/" + item.houseId)
}



</script>

<style lang="less" scoped>
.homeContent{
  padding: 8px;

  .title{
    font-size: 22px;
    padding-left: 6px;
  }

   .list {
    display: flex;
    flex-wrap: wrap;
  }

}
</style>