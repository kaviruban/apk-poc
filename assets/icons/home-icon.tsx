import React from "react";
import Svg, { Path } from "react-native-svg";

export const HomeIcon: React.FC<{
  style?: object;
  width?: number;
  height?: number;
  color?: string;
  active?: boolean;
}> = ({ style, width = 18, height = 19, color, active = false }) => {
  const fillColor = active ? "#915314" : "none";
  const strokeColor = active ? "#ECEDEE" : color || "#333740";
  const strokeWidth = active ? "1" : "1.5";

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 18 19"
      fill="none"
      style={style}
    >
      <Path
        d="M0.899902 8.69441V14.0424C0.899902 15.1625 0.899902 15.7229 1.11789 16.1507C1.30964 16.5271 1.61538 16.8327 1.9917 17.0245C2.4191 17.2423 2.9789 17.2423 4.09681 17.2423H13.703C14.8209 17.2423 15.3799 17.2423 15.8073 17.0245C16.1836 16.8327 16.4904 16.5271 16.6821 16.1507C16.8999 15.7233 16.8999 15.1638 16.8999 14.0458V8.69441C16.8999 8.16008 16.8994 7.89276 16.8345 7.64412C16.7769 7.42377 16.6824 7.21526 16.5545 7.02683C16.4101 6.8142 16.2095 6.63788 15.8073 6.28601L11.0073 2.08601C10.2607 1.43273 9.88741 1.10625 9.46729 0.982009C9.09709 0.872533 8.70251 0.872533 8.33232 0.982009C7.91252 1.10616 7.53975 1.43233 6.79427 2.08462L1.99268 6.28601C1.59054 6.63788 1.38994 6.8142 1.24561 7.02683C1.11769 7.21526 1.02245 7.42377 0.964874 7.64412C0.899902 7.89276 0.899902 8.16007 0.899902 8.69441Z"
        stroke={strokeColor}
        fill={fillColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
