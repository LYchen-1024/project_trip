<template>
  <div class="section">
    <div class="header">
      <h2 class="title">{{ title }}</h2>
    </div>
    <div class="content">
      <slot>
        <h3>我是默认内容</h3>
      </slot>
    </div>
    <div class="footer" v-if="moreText.length">
      <span class="more">{{ moreText }}</span>
      <van-icon name="arrow" />
    </div>
  </div>
</template>

<script setup>

defineProps({
  title: {
    type: String,
    default: "默认标题"
  },
  moreText: {
    type: String,
    default: ""
  }
})

</script>

<style lang="less" scoped>
  .section {
    padding: 0 10px;
    margin-top: 12px;
    border-top: 5px solid #f2f3f4;//即每个模块中间灰色的间距
    background-color: #fff;

    .header {
      height: 50px;
      line-height: 50px;
      border-bottom: 0px solid #eee;

      .title {
        font-size: 20px;
        color: #333;
      }
    }

    .content {
      padding: 1px;
    }

    .footer {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      height: 24px;
      line-height: 44px;
      padding-top: 10px;
      color: #ff9645;
      font-size: 14px;
      font-weight: 600;
    }
  }
</style>
