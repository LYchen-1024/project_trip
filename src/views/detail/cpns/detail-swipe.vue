<template>
  <div class="swipe">
    <van-swipe class="swipe-list" :autoplay="3000" indicator-color="white">

      <template v-for="(item,index) in swipeData">
        <van-swipe-item class="item">
          <img :src="item.url" alt=""></img>
        </van-swipe-item>
      </template>

      <!-- <template #indicator="props"> 普通的页码
        <div class="indicator">{{ props.active + 1 }}/{{ props.total }}</div>
      </template> -->

      <template #indicator="props">
        <div class="indicator">
          <template v-for="(value,key,index) in groupedData" :key="key">
            <div
              class="item"
              :class="{ active:swipeData[props.active]?.enumPictureCategory == key }"
            >
              <span class="text">{{ value[0].title.replace("：","").replace("【","").replace("】","") }}</span>
              <span class="count" v-if="swipeData[props.active]?.enumPictureCategory == key">
                {{ getCategoryIndex(swipeData[props.active]) }}/{{ value.length }}
              </span>
            </div>
            
            <!-- <template v-for="(item,index) in value" :key="index">
              <div class="item" >{{ item.title }}</div>
            </template> -->
            
          </template>
        </div>
      </template>
    </van-swipe>


  </div>
</template>

<script setup>

const props = defineProps({
  swipeData:{
    type:Array,
    default:()=>[],
  }
})

//自定义方法，传入原始数据，然后根据
const groupByCategory = (data) => {
  return data.reduce((result, item) => {
    const category = item.enumPictureCategory
    if (!result[category]) 
      result[category] = []
    result[category].push(item)
    return result
  }, {})
}

const groupedData = groupByCategory(props.swipeData)
//获取目前显示的
const getCategoryIndex = (item) => {
  const valueArray = groupedData[item.enumPictureCategory] //
  return valueArray.findIndex(data => data === item) + 1
}

</script>

<style lang="less" scoped>
.swipe{
  .swipe-list{
    .item{
      
      img{
        width: 100%;
      }
    }
    .indicator{
      position: absolute;
      right: 5px;
      bottom: 5px;
      display: flex;
      padding: 2px 5px;
      font-size: 12px;
      color: #fff;
      background: rgba(0, 0, 0, 0.8);

      .item{
        margin: 0 3px;

        &.active {
          padding: 0 3px;
          border-radius: 5px;
          background-color: #fff;
          color: #333;
        }
      }
      
    }

  }
}
  
</style>