import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

export const ArrowLeftIcon: React.FC<SvgProps> = (props) => {
  return (
    <Svg width={18} height={14} viewBox="0 0 18 14" fill="none" {...props}>
      <Path
        d="M17 7H1M1 7L7 13M1 7L7 1"
        stroke={props.color || "currentColor"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
