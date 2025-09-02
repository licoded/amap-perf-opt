<script setup lang="ts">
import AMapLoader from "@amap/amap-jsapi-loader";
import { AMapDeveloperKey } from "./config";

let map: any = null; // 地图母版
let geocoder = null; // 地图编码转换器
const cityName = "深圳";

const getCityLngLat = (cityId: number) => {
  AMapLoader.load({
    key: AMapDeveloperKey, // 申请好的Web端开发者Key，首次调用 load 时必填
    version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
    plugins: ["AMap.Geocoder"], // 需要使用的的插件列表，如比例尺'AMap.Scale'、'AMap.CitySearch'等
  })
    .then((AMap) => {
      // 准备地图编码器 geocoder
      geocoder = new AMap.Geocoder({
        city: cityId, // city 指定进行编码查询的城市，支持传入城市名、adcode 和 citycode
      });
      geocoder.getLocation(cityName, function (status: string, result: any) {
        if (status === "complete" && result.info === "OK") {
          let location = [
            result.geocodes[0].location.lng,
            result.geocodes[0].location.lat,
          ];
          map = new AMap.Map("map", {
            resizeEnable: true, //是否监控地图容器尺寸变化
            zoom: 10, //初始化地图层级
            center: location, //初始化地图中心点
          }); // 展示地图 map
        }
      });
    })
    .catch((e) => {
      console.log(e);
    });
};

if (AMapDeveloperKey) {
  getCityLngLat(197);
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