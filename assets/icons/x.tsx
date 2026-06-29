import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

export const XIcon: React.FC<SvgProps> = (props) => {
  return (
    <Svg width={25} height={24} viewBox="0 0 25 24" fill="none" {...props}>
      <Path
        d="M18.25 6L6.25 18"
        stroke={props.color || "currentColor"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6.25 6L18.25 18"
        stroke={props.color || "currentColor"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
