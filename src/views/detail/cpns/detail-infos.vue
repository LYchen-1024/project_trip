<template>
  <div class="infos">
    <div class="name">{{ topInfos.houseName }}</div>
    <div class="tags">
      <template v-for="(item,index) in topInfos.houseTags" :key="index">
        <div
          class="item"
          v-if="item.tagText"
          :style="{color:item.tagText.color,background:item.tagText.background.color}">
          {{ item.tagText.text }}
        </div>
      </template>
    </div>

    <div class="comment extra">
      <div class="left">
        <span class="score">{{ topInfos.commentBrief.overall }}</span>
        <span class="title">{{ topInfos.commentBrief.scoreTitle }}</span>
        <span class="brief">{{ topInfos.commentBrief.commentBrief }}</span>
      </div>
      <div class="right">
        <span class="count">
          {{ topInfos.commentBrief.totalCount }}条评论
          <van-icon name="arrow" />
        </span>
      </div>
    </div>

    <div class="position extra">
      <div class="left address">
        {{ topInfos.nearByPosition.address }}
      </div>
      <div class="right">
        地图·周边
        <van-icon name="arrow" />
      </div>

    </div>
  </div>
</template>

<script setup>
defineProps({
  topInfos:{
    type:Object,
    default:() => ({})
  }
})
</script>

<style lang="less" scoped>
.infos {
  padding: 5px 15px;
  background-color: #fff;


  .name {
    font-weight: 700;  /* 加粗 */
    font-size: 20px;
    color: #333;
    text-align: justify; 
    line-height: 24px; /* 行间距 */
    overflow: hidden; /* 超出的文字部分自动隐藏 */
    margin-bottom: 6px; /* 底部间距 */
  }

  .tags {
    margin: 10px 0; /* 两个参数表示tags整体与其他组件的：上下,左右的间距*/
    display: flex; 
    flex-wrap: wrap;     /* 允许换行 */
    gap: 1px;            /* 设置tags内的元素间距 */

    .item {
      font-size: 12px;
      padding: 2px 6px;  /* 稍微增加内边距 */
      border-radius: 3px; /* 添加圆角 */
      white-space: nowrap; /* 防止文字换行 */
    }
  }

  .extra {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    margin: 12px 0;
    border-radius: 5px;
    font-size: 12px;
    background-color: #f5f7fa;

    .right {
      color: #ff9645;
    }
  }

  .comment {
    .score {
      font-size: 18px;
      font-weight: 700;
      color: #333;
    }

    .title {
      color: #333;
      font-weight: 700;
      margin: 0 3px;
    }

    .brief {
      color: #666;
    }
  }

  .position {
    .address {
      font-size: 14px;
      font-weight: 700;
      color: #333;
    }
  }
}

</style>