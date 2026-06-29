import React from "react";
import Svg, { Path } from "react-native-svg";

export const ChevronDownIcon: React.FC<{
  style?: object;
  width?: number;
  height?: number;
  color?: string;
}> = ({ style, width = 15, height = 8, color = "currentColor" }) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 15 8"
      fill="none"
      style={style}
    >
      <Path
        d="M1.479 1L7.479 7L13.479 1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
