<script setup lang="ts">
import { onMounted } from "vue";
import HouseList from "./mock/data.json";
import { AMapDeveloperKey } from "./config";
import { loadAmap, MassMarksStyles } from "./utils/amap";

const defaultFocusCityName = "深圳";
let map: AMap.Map | null = null;
onMounted(async () => {
  map = await loadAmap(AMapDeveloperKey, defaultFocusCityName);
  setMassMarks(map!, HouseList);
  setLabels(map!, HouseList);
  addClick2HighlightListener();
})

function setMassMarks(map: AMap.Map, houseData: any[]) {
  const markerList = houseData.map((item) => ({
    lnglat: item.location.split(","),
    name: item.projName,
    id: item.id,
    style: item.level - 1,
  }));
  const massMarks = new AMap.MassMarks(markerList, {
    zIndex: 500, // 海量点图层叠加的顺序
    zooms: [3, 20], // 在指定地图缩放级别范围内展示海量点图层
    style: MassMarksStyles, // 设置样式数组
  });
  massMarks.setMap(map);
}

const PRICE_CLASS_LIST = ["low", "normal", "high"];
const setLabels = (map: AMap.Map, houseData: any[]) => {
  const labels = houseData.map((item) => {
    // 气泡文案部分 ⬇️
    const normalMarker = new AMap.Marker({
      zooms: [15, 20],
      offset: new AMap.Pixel(0, -15),
      extData: item,
    });
    normalMarker.setContent(
      `<div class="amap-info-window__${PRICE_CLASS_LIST[item.level - 1]}">
              <div class="amap-info-title">${item.projName}</div>
              <div class="amap-info-price">${item.price}元/平方米</div>
          </div>`
    );
    normalMarker.setPosition(item.location.split(","));
    return normalMarker;
  });
  map.add(labels);
};

const addClick2HighlightListener = () => {
  const markersContainer: HTMLDivElement | null = document.querySelector('.amap-markers');
  if (!markersContainer) {
    console.error()
    return;
  }
  let selectedMarker: HTMLDivElement | null = null;
  markersContainer.addEventListener('click', (e) => {
    // debugger;
    const markerDiv = (e.target as HTMLElement).closest('.amap-marker') as HTMLDivElement;
    // if click the same one as last, do nothing
    if (selectedMarker === markerDiv) {
      return;
    } else if (selectedMarker) {
      selectedMarker.id = '';
    }
    // check whether has been selected
    const isSelected = markerDiv.id == 'amap-info-window__selected';
    if (isSelected) {
      console.error('unexpected selected status');
    }
    // if not selected before, add selected style
    markerDiv.id = 'amap-info-window__selected';
    selectedMarker = markerDiv;
    markersContainer.appendChild(selectedMarker);
  })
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