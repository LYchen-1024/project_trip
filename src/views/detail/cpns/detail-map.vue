<template>
  <div class="map">
    <div class="map-inner">
      <detail-section title="位置周边" more-text="查看更多周边信息">
        <div class="baidu">使用BMapGL,需要获取百度地图官方密钥等操作暂时跳过</div>
      </detail-section>
    </div>
  </div>
</template>

<script setup>
import detailSection from '@/components/detail-section/detail-section.vue';
import { onMounted, ref } from "vue";

defineProps({
  position:{
    type:Object,
    default:()=>({})
  }
})

const mapRef = ref()

onMounted(() => {
  // const map = new BMapGL.Map(mapRef.value); // 创建地图实例 
  // const point = new BMapGL.Point(props.position.longitude, props.position.latitude); // 创建点坐标 
  // map.centerAndZoom(point, 15); // 初始化地图，设置中心点坐标和地图级别
  // const marker = new BMapGL.Marker(point);  
  // map.addOverlay(marker)
})

</script>

<style lang="less" scoped>

.baidu {
  height: 250px;
  text-align: center;
  align-items: center;
}

</style>