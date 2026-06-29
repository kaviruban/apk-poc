import React from "react";
import Svg, { Path } from "react-native-svg";

export const ProfileIcon: React.FC<{
  style?: object;
  width?: number;
  height?: number;
  color?: string;
  active?: boolean;
}> = ({ style, width = 17, height = 18, color, active = false }) => {
  const fillColor = active ? "#915314" : "none";
  const strokeColor = active ? "#ECEDEE" : color || "#333740";
  const strokeWidth = active ? "1" : "1.5";

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 17 18"
      fill="none"
      style={style}
    >
      <Path
        d="M8.06261 11.25C5.2888 11.25 2.82206 12.5893 1.25161 14.6677C0.913605 15.1151 0.744603 15.3387 0.750131 15.641C0.754402 15.8745 0.901054 16.1692 1.08481 16.3134C1.32265 16.5 1.65225 16.5 2.31144 16.5H13.8138C14.473 16.5 14.8026 16.5 15.0404 16.3134C15.2242 16.1692 15.3708 15.8745 15.3751 15.641C15.3806 15.3387 15.2116 15.1151 14.8736 14.6677C13.3032 12.5893 10.8364 11.25 8.06261 11.25Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8.06261 8.625C10.2372 8.625 12.0001 6.86212 12.0001 4.6875C12.0001 2.51288 10.2372 0.75 8.06261 0.75C5.88799 0.75 4.12511 2.51288 4.12511 4.6875C4.12511 6.86212 5.88799 8.625 8.06261 8.625Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
