<template>
  <div class="city top-page">   <!--top-page为提前设置好的格式在css中，等于下面的.city内容-->
    
    <van-search
      v-model="searchValue"
      shape="round"
      placeholder="城市/区域/位置"
      show-action
      @cancel="cancelClick"/>

    <van-tabs v-model:active="tabActive" color="#eeb174" line-height="3">

      <van-tab
        v-for="(value,key,index) in allCities"
        :title="value.title"
        :key="key"
        :name="key"> <!-- 设置用name绑定到tabActive上而不是0,1索引,从而区别出点击不同所传的是名字而直接识别读取信息 -->
      </van-tab>

      <div class="content">
        <template v-for="(value,key,index) in allCities" :key="key">
          <city-group v-show="tabActive === key" :group-data="value"></city-group>
        </template>
        
      </div>
    </van-tabs>

    
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import  useCityStore  from '@/stores/modules/city';
import { storeToRefs } from 'pinia';
import cityGroup from './cpns/city-group.vue';

  const searchValue = ref("")
  const router = useRouter()
  //  取消返回功能
  const cancelClick = () => {
    router.back()
  }

  // tab切换
  const tabActive = ref("")

  const cityStore = useCityStore()
  cityStore.fetchAllCitiesData()
  const { allCities } = storeToRefs(cityStore)  //这里直接解构的原本useCityStore中的数据allCities，所以名字得一致

  const currentGroup = computed(()=>allCities.value[tabActive.value]) //为了将数据变为响应式而使用computed

</script>

<style lang="less" scoped>
  .city{
  //   position: relative;
  //   z-index: 9;
  //   height: 100vh;
  //   background-color: #fff;
  //   // 页面不显示导航栏的方法，硬盖 
  //   overflow-y: auto;

    --van-tabs-line-height:44px;
    --van-tabs-card-height:30px;
  
    .content{
      height: calc(100vh - 98px);
      overflow-y: auto;
    }
  }
</style>