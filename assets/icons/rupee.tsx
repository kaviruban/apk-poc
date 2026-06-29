import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

export const RupeeIcon: React.FC<SvgProps> = (props) => {
  const { width = 24, height = 24, color = "#333740", ...rest } = props;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      {...rest}
    >
      <Path
        d="M6 3H18M6 8H18M14.5 21L6 13H9C15.667 13 15.667 3 9 3"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
