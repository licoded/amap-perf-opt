import AMapLoader from "@amap/amap-jsapi-loader";

function getLocationAsync(geocoder: any, cityName: string): Promise<[number, number]> {
    return new Promise((resolve, reject) => {
      geocoder.getLocation(cityName, (status: string, result: any) => {
        if (status === "complete" && result.info === "OK") {
          // 成功时，resolve location 数据
          const location: [number, number] = [
            result.geocodes[0].location.lng,
            result.geocodes[0].location.lat,
          ];
          resolve(location);
        } else {
          // 失败时，reject 并附带错误信息
          reject(new Error(`根据地址查询位置失败: status=${status}, result=${JSON.stringify(result)}`));
        }
      });
    });
  }

export async function loadAmap(secretKey: string, defaultFocusCityName: string) {
    let map: any = null;
    if (!secretKey) {
        console.error("请设置高德地图开发者Key");
        return map;
    }

    try {
        const AMap = await AMapLoader.load({
            key: secretKey, // 申请好的Web端开发者Key，首次调用 load 时必填
            version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
            plugins: ["AMap.Geocoder"], // 需要使用的的插件列表，如比例尺'AMap.Scale'、'AMap.CitySearch'等
        });
        const geocoder = new AMap.Geocoder();
        const location = await getLocationAsync(geocoder, defaultFocusCityName);
        map = new AMap.Map("map", { // 这里的map是容器id
            resizeEnable: true, //是否监控地图容器尺寸变化
            zoom: 11, //初始化地图层级
            center: location, //初始化地图中心点
        }); // 展示地图 map
    } catch (e) {
        console.error(e);
    }
    return map;
}