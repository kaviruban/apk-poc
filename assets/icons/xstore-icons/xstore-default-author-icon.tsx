import React from "react";
import Svg, { Circle, G, SvgProps } from "react-native-svg";

export const XstoreDefaultAuthorIcon: React.FC<
  SvgProps & { active?: boolean }
> = ({ width = 42, height = 42, active = false, ...rest }) => {
  const strokeColor = active ? "#ECEDEE" : "#333740";
  const strokeWidth = active ? 1 : 1.5;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 42 42"
      fill="none"
      {...rest}
    >
      <G>
        <Circle
          cx="20.9455"
          cy="20.9455"
          r="19.9455"
          stroke="#BEBEBE"
          strokeWidth={2}
        />
        <Circle cx="21.069" cy="36.9325" r="10.8261" fill="#BEBEBE" />
        <Circle cx="21.069" cy="16.3895" r="6.98182" fill="#BEBEBE" />
      </G>
    </Svg>
  );
};
