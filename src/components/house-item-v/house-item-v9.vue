<template>
  <div class="house-item">
    <div class="house-inner">
      <div class="cover">
        <img :src="itemData.image.url"></img>
      </div>
      <div class="infos">
        <div class="summary">{{ itemData.summaryText }}</div>
        <div class="name">{{ itemData.houseName }}</div>
        <div class="score-Price">
          <van-rate v-model="itemStore" color="#fff" :size="15" readonly allow-half/>
          <div class="price">￥{{ itemData.finalPrice }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';


  const props = defineProps({
    itemData:{
      type:Object,
      default:() => ({})
    }
  })

  const itemStore = computed(()=>{
    return Number(props.itemData.commentScore)
  })



</script>

<style lang="less" scoped>
.house-item {
  width: 50%;

  .house-inner {
    position: relative;
    margin: 5px;
    background: #fff;
    border-radius: 6px;
    overflow: hidden;

    .cover {
      img {
        width: 100%;
      }
    }

    .infos {
      position: absolute;
      bottom: 0;
      padding: 8px 10px;
      color: #fff;

      .summary {
        font-size: 12px;
      }

      .name {
        margin: 5px 0;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        // -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .score-Price {
        display: flex;
        align-items: center; /* 垂直居中 */
        justify-content: space-between;
        margin-top: 10px;
      }
    }
  }
}
</style>