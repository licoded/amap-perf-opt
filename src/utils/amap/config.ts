// TODO: Replace with local images
const priceIconMap = {
    low: "https://t1.focus-img.cn/applet/2022-04-25/a7830c321d0842dea1ce772f622fce02.png",
    normal:
      "https://t1.focus-img.cn/applet/2022-04-25/721f4aee79ed4a3299fee8692b51c81c.png",
    high: "https://t1.focus-img.cn/applet/2022-04-25/37df30680cce4b41b361a6b681edb9b0.png",
};

export const MassMarksStyles = Object.values(priceIconMap)
    .map((icon) => ({
        url: icon,
        size: [30, 30],
        anchor: "center",
    }));
