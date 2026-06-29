import React from "react";
import Svg, { ClipPath, Defs, G, Path, Rect, SvgProps } from "react-native-svg";

export const LineFilterIcon: React.FC<SvgProps> = (props) => {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" {...props}>
      <Defs>
        <ClipPath id="clip0_562_20806">
          <Rect width="20" height="20" fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0_562_20806)">
        <Path
          d="M0.75 2.75H14.75"
          stroke={props.color || "#303030"}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M16.75 4.75C17.8546 4.75 18.75 3.85457 18.75 2.75C18.75 1.64543 17.8546 0.75 16.75 0.75C15.6454 0.75 14.75 1.64543 14.75 2.75C14.75 3.85457 15.6454 4.75 16.75 4.75Z"
          stroke={props.color || "#303030"}
          strokeWidth={1.5}
        />
        <Path
          d="M18.7501 9.75H5.20312"
          stroke={props.color || "#303030"}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M2.75 11.75C1.64543 11.75 0.75 10.8546 0.75 9.75C0.75 8.64543 1.64543 7.75 2.75 7.75C3.85457 7.75 4.75 8.64543 4.75 9.75C4.75 10.8546 3.85457 11.75 2.75 11.75Z"
          stroke={props.color || "#303030"}
          strokeWidth={1.5}
        />
        <Path
          d="M0.75 16.75H14.1105"
          stroke={props.color || "#303030"}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M16.75 18.75C17.8546 18.75 18.75 17.8546 18.75 16.75C18.75 15.6454 17.8546 14.75 16.75 14.75C15.6454 14.75 14.75 15.6454 14.75 16.75C14.75 17.8546 15.6454 18.75 16.75 18.75Z"
          stroke={props.color || "#303030"}
          strokeWidth={1.5}
        />
      </G>
    </Svg>
  );
};
