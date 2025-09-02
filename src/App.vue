<script setup lang="ts">
import { onMounted } from "vue";
import HouseList from "./mock/data.json";
import { AMapDeveloperKey } from "./config";
import { loadAmap, MassMarksStyles } from "./utils/amap";

const defaultFocusCityName = "深圳";
let map: any = null;
onMounted(async () => {
  map = await loadAmap(AMapDeveloperKey, defaultFocusCityName);
  setMassMarks(map, HouseList);
})

function setMassMarks(map: any, houseData: any[]) {
  const markerList = houseData.map((item) => ({
    lnglat: item.location.split(","),
    name: item.projName,
    id: item.id,
    style: item.level - 1,
  }));
  // TODO: 解决 typescript 报错 "AMap type not found"
  const massMarks = new AMap.MassMarks(markerList, {
    zIndex: 500, // 海量点图层叠加的顺序
    zooms: [3, 15], // 在指定地图缩放级别范围内展示海量点图层
    style: MassMarksStyles, // 设置样式数组
  });
  massMarks.setMap(map);
}

</script>

<template>
  <div class="container">
    <div id="map"></div>
  </div>
</template>

<style lang="scss" scoped>
.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  #map {
    width: 100%;
    height: 100%;
  }
  .loading-wrapper {
    background: rgba(0, 0, 0, 0.5);
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>