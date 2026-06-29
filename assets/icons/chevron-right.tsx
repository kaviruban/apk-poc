// chevron-right.tsx
import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

export const ChevronRightIcon: React.FC<SvgProps> = (props) => {
  const { width = 20, height = 20, color = "#000000", ...rest } = props;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      {...rest}
    >
      <Path
        d="M9 18L15 12L9 6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
