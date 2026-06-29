import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

export const AddIcon: React.FC<SvgProps & { color?: string }> = ({
  width = 14,
  height = 14,
  color = "#333740",
  ...props
}) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <Path
        d="M6.66666 0.833313V12.5M0.833328 6.66665H12.5"
        stroke={color}
        strokeWidth={1.66667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
