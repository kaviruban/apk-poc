import React from "react";
import Svg, { Path } from "react-native-svg";

export const XstoreExploreIcon: React.FC<{
  style?: object;
  width?: number;
  height?: number;
  color?: string;
  active?: boolean;
}> = ({ style, width, height, color = "#5F5F5F", active = false }) => {
  if (active) {
    return (
      <Svg
        width={width || 22}
        height={height || 22}
        viewBox="0 0 22 22"
        fill="none"
        style={style}
      >
        <Path
          d="M9.47917 18.1458C14.2656 18.1458 18.1458 14.2656 18.1458 9.47917C18.1458 4.6927 14.2656 0.8125 9.47917 0.8125C4.6927 0.8125 0.8125 4.6927 0.8125 9.47917C0.8125 14.2656 4.6927 18.1458 9.47917 18.1458Z"
          fill="#4F39F6"
        />
        <Path
          d="M20.3125 20.3125L15.6 15.6M18.1458 9.47917C18.1458 14.2656 14.2656 18.1458 9.47917 18.1458C4.6927 18.1458 0.8125 14.2656 0.8125 9.47917C0.8125 4.6927 4.6927 0.8125 9.47917 0.8125C14.2656 0.8125 18.1458 4.6927 18.1458 9.47917Z"
          stroke="#4F39F6"
          strokeWidth="1.625"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  return (
    <Svg
      width={width || 26}
      height={height || 26}
      viewBox="0 0 26 26"
      fill="none"
      style={style}
    >
      <Path
        d="M22.75 22.75L18.0375 18.0375M20.5833 11.9167C20.5833 16.7031 16.7031 20.5833 11.9167 20.5833C7.1302 20.5833 3.25 16.7031 3.25 11.9167C3.25 7.1302 7.1302 3.25 11.9167 3.25C16.7031 3.25 20.5833 7.1302 20.5833 11.9167Z"
        stroke={color}
        strokeWidth="1.625"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
