<template>
  <div class="notice">
    <div class="notice-inner">
      <detail-section title="预订须知">
        <template v-for="(item,index) in orderRules" :key="index">
          <div class="item">
            <div class="title">{{ item.title }}</div>
            <div class="intro">{{ item.introduction }}</div>
            <div class="tips" v-if="item.tips">查看说明</div>
          </div>
        </template>
      </detail-section>
    </div>
    
  </div>
</template>

<script setup>
import detailSection from '@/components/detail-section/detail-section.vue';

defineProps({
  orderRules:{
    type:Array,
    default:[]
  }
})
</script>

<style lang="less" scoped>

.item{
  display: flex;
  font-size: 12px;
  
  .title{
    margin-bottom: 10px;
    width: 50px;
    color: #666;
  }

  .intro{
    padding-left: 20px;
    flex: 1;
    color: #333;
  }

}

</style>