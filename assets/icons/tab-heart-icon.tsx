import React from "react";
import Svg, { Path } from "react-native-svg";

export const TabHeartIcon: React.FC<{
  style?: object;
  width?: number;
  height?: number;
  color?: string;
  active?: boolean;
}> = ({ style, width = 20, height = 18, color, active = false }) => {
  const fillColor = active ? "#915314" : "none";
  const strokeColor = active ? "#ECEDEE" : color || "#333740";
  const strokeWidth = active ? "1" : "1.5";

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 20 18"
      fill="none"
      style={style}
    >
      <Path
        d="M9.75 3.90428C7.75 -0.790161 0.75 -0.290161 0.75 5.70987C0.75 11.7099 9.75 16.7101 9.75 16.7101C9.75 16.7101 18.75 11.7099 18.75 5.70987C18.75 -0.290161 11.75 -0.790161 9.75 3.90428Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
