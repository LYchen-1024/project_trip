<template>
  <div class="detail top-page" ref="detailRef">
    <tab-control
      :titles=names
      v-if="showTabs"
      class="tabs"
      @tabItemClick = tabClick
      ref="tabControlRef">

    </tab-control>
    <van-nav-bar 
      title="房屋详情"
      left-arrow
      @click-left="onClickLeft"
    />

    <div class="main" v-if="mainPart" v-memo="[mainPart]">
      <detail-swipe :swipe-data="mainPart.topModule.housePicture.housePics"/>
      <detail-infos name="描述" :ref="getSectionRef" :top-infos="mainPart.topModule"/> 
      <detail-facility name="设施" :ref="getSectionRef" :house-facility="mainPart.dynamicModule.facilityModule.houseFacility"/> 
      <detail-landlord name="房东" :ref="getSectionRef" :landlord="mainPart.dynamicModule.landlordModule"/> 
      <detail-comment name="评论" :ref="getSectionRef" :comment="mainPart.dynamicModule.commentModule"/> 
      <detail-notice name="须知" :ref="getSectionRef" :order-rules="mainPart.dynamicModule.rulesModule.orderRules"/>
      <detail-map name="周边" :ref="getSectionRef" :position="mainPart.dynamicModule.positionModule"/>
      <detail-intro :price-intro="mainPart.introductionModule"/>
    </div>
    
  </div>
</template>

<script setup>
//:swipe-data="mainPart.topModule.housePicture.housePics"
import { useRoute, useRouter } from 'vue-router';
import { computed, ref,watch } from 'vue'
import { getDetailInfos } from '@/service/modules/detail';

import detailSwipe from './cpns/detail-swipe.vue';
import detailInfos from './cpns/detail-infos.vue';
import detailFacility from './cpns/detail-facility.vue';
import detailLandlord from './cpns/detail-landlord.vue';
import detailComment from './cpns/detail-comment.vue';
import detailNotice from './cpns/detail-notice.vue';
import detailMap from './cpns/detail-map.vue';
import detailIntro from './cpns/detail-intro.vue';
import tabControl from '@/components/tab-control/tab-control.vue';
import useScroll from '@/hooks/useScroll';

const route = useRoute()
const router = useRouter()
const houseId = route.params.id

//这里发送网络请求本应是写在对应的store中，写在这里是为了熟悉怎么不用store
const detailInfoss = ref({})
const mainPart = computed(() => detailInfoss.value.mainPart)
getDetailInfos(houseId).then(res => {
  detailInfoss.value = res.data
  // console.log(detailInfos.value)
})

const onClickLeft = () => router.back()

//设置顶部导航栏在规定位置才出现
const detailRef = ref()
const { scrollTop } = useScroll(detailRef)
const showTabs = computed(()=>{
   return scrollTop.value >= 300
})

const sectionEls = ref({})
const getSectionRef = (value) => { //:ref会自动获取当前组件实例作为参数,
  // 防御性编程
  if (value === null) {
    // console.log('组件卸载，清理引用')
    return
  }
  // 统一处理组件实例和DOM元素
  const el = value.$el || value

  // 类型检查
  if (!el || !el.getAttribute) {
    return
  }

  const name = el.getAttribute('name') //通过getAttribute方法获取组件中name属性的值
  if (name) { 
    sectionEls.value[name] = el //将这些值作为key，组件实例作为value存储在sectionEls中
  } 
}

const names = computed(() => { //计算属性通过Object.keys方法，读取sectionEls中所有的key即可使用
  return Object.keys(sectionEls.value)
})


let isClick = false
let currentDistance = -1
//导航栏按钮生效，点击滑到对应位置
const tabClick = (index) => {
  const key = Object.keys(sectionEls.value)[index]
  const el = sectionEls.value[key]
  let distance = el.offsetTop
  if (index !== 0) {
    distance = distance - 44
  }
  //添加变量，控制点击切换时滑块挨个滑动的小bug
  isClick = true
  currentDistance = distance

  detailRef.value.scrollTo({
    top:distance,
    behavior:"smooth"
  })
}

  

// 页面滚动, 滚动时匹配对应的tabControll的index
const tabControlRef = ref()
watch(scrollTop, (newValue) => {
  if (newValue === currentDistance) {
    isClick = false
  }
  if (isClick) return

  // 1.获取所有的区域的offsetTops
  const els = Object.values(sectionEls.value)
  const values = els.map(el => el.offsetTop)

  // 2.根据newValue去匹配想要索引
  let index = values.length - 1
  for (let i = 0; i < values.length; i++) {
    if (values[i] > newValue + 44) {
      index = i - 1
      break
    }
  }
  // console.log(index)
  tabControlRef.value?.setCurrentIndex(index)
})

</script>

<style lang="less" scoped>
.tabs {
  position: fixed;
  z-index: 9;
  left: 0;
  right: 0;
  top: 0;
}

.footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 120px;

  img {
    width: 123px;
  }

  .text {
    margin-top: 12px;
    font-size: 12px;
    color: #7688a7;
  }
}

</style>