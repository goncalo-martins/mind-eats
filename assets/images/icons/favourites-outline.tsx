import React from 'react';
import Svg, { Path } from 'react-native-svg';

type Props = {
  size?: number;
  color?: string;
};

export default function FavouritesOutlineIcon({
  size = 24,
  color = '#000',
}: Props) {
  return (
    <Svg width={size} height={size} viewBox='0 0 24 24' fill='none'>
      <Path
        d='M12 21s-6.716-4.35-9.33-7.03C.98 12.28 1.12 9.36 3.1 7.9c1.74-1.28 4.2-.88 5.9.9L12 11l3-2.2c1.7-1.78 4.16-2.18 5.9-.9 1.98 1.46 2.12 4.38.43 6.07C18.716 16.65 12 21 12 21z'
        stroke={color}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </Svg>
  );
}
