import lowIcon from '@/assets/images/price-low.png';
import normalIcon from '@/assets/images/price-normal.png';
import highIcon from '@/assets/images/price-high.png';

const priceIcons = [lowIcon, normalIcon, highIcon];

export const MassMarksStyles = priceIcons
    .map((icon) => ({
        url: icon,
        size: [30, 30],
        anchor: "center",
    })) as unknown as AMap.MassMarkersStyleOptions[];
