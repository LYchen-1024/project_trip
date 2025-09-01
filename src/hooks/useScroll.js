import { onMounted, onUnmounted, ref } from 'vue';
import { throttle } from 'underscore';//

export default function useScroll(elRef){
  let el = window
  const isReachBottom = ref(false)
  const clientHeight = ref(0)
  const scrollTop = ref(0)
  const scrollHeight = ref(0)

//因为是窗口在滚动所以监控window，还有一种情况是组件界面内滚动，在favor会体现
  const scrollListener = throttle(()=>{ //throttle是节流函数，让这个监听不那么频繁
    // 二次修改滑块，既可以监控windows，又可以监控某个组件内的滚动
    if(el === window){
      clientHeight.value = document.documentElement.clientHeight
      scrollTop.value = document.documentElement.scrollTop 
      scrollHeight.value = document.documentElement.scrollHeight
    }else{
      clientHeight.value = el.clientHeight
      scrollTop.value = el.scrollTop 
      scrollHeight.value = el.scrollHeight
    }
    const current = clientHeight.value + scrollTop.value
    // console.log("监听到滚动")
    if( current + 1 >= scrollHeight.value){
      console.log("到底了")
      isReachBottom.value = true
    }
  },100)
  //但是别的页面如果滚动，这里还在监听，所以需要及时卸载利用生命周期函数
  //先挂载后卸载
  onMounted(() => {
    if(elRef) el = elRef.value
    el.addEventListener("scroll",scrollListener)
  })

  onUnmounted(()=>{
    el.removeEventListener("scroll",scrollListener)
  })

  return { isReachBottom,clientHeight,scrollTop,scrollHeight }

 }
