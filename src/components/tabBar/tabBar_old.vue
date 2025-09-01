<template>
  <div class="tabBar">
    <div class="tabBar-item">
      <img src="@/assets/img/tab-home.png" alt=""></img>
      <span class="text">首页</span>
    </div>
    <div class="tabBar-item">
      <img src="@\assets\img\tab-favor.png" alt=""></img>
      <span class="text">收藏</span>
    </div>
    <div class="tabBar-item">
      <img src="@\assets\img\tab-order.png" alt=""></img>
      <span class="text">订单</span>
    </div>
    <div class="tabBar-item">
      <img src="@\assets\img\tab-message.png" alt=""></img>
      <span class="text">消息</span>
    </div>
  </div>
</template>

<script setup>
  
</script>

<style lang="less" scoped>
  .tabBar{
    position: fixed;
    bottom:0;
    left: 0;
    right: 0;
    height: 50px;
    display: flex;
    border-top: 1px solid #f3f3f3;//设置一个顶部线条，区分导航栏与界面

    .tabBar-item{
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      
      flex-direction: column;
      cursor: pointer;

      img{
        width: 25px;

      }

      .text{
        font-size: 14px;
        margin-top: 2px; //字体周边的margin大小
      }
    }
  }
</style>