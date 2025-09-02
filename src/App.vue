<script setup lang="ts">
import { onMounted } from "vue";
import { AMapDeveloperKey } from "./config";
import { loadAmap } from "./utils/amap";

const defaultFocusCityName = "深圳";
let map: any = null;
onMounted(async () => {
  map = await loadAmap(AMapDeveloperKey, defaultFocusCityName);
})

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