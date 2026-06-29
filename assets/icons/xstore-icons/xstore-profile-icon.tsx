import React from "react";
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Mask,
  Stop,
  SvgProps,
} from "react-native-svg";

export const XstoreProfileIcon: React.FC<SvgProps & { active?: boolean }> = ({
  active = false,
  ...props
}) => {
  return (
    <Svg width={27} height={27} viewBox="0 0 27 27" fill="none" {...props}>
      {active ? (
        <>
          <Mask
            id="mask0"
            maskUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={27}
            height={27}
          >
            <Circle cx={13.0909} cy={13.0909} r={13.0909} fill="#4F39F6" />
          </Mask>
          <G mask="url(#mask0)">
            <Circle
              cx={13.0909}
              cy={13.0909}
              r={12.2727}
              stroke="#5F5F5F"
              strokeWidth={1.63636}
            />
            <Circle
              cx={13.0909}
              cy={13.0909}
              r={13.0909}
              fill="url(#paint0_linear)"
            />
            <Circle
              cx={13.1684}
              cy={23.0827}
              r={5.94813}
              stroke="white"
              strokeWidth={1.63636}
            />
            <Circle
              cx={13.1681}
              cy={10.2434}
              r={3.54545}
              stroke="white"
              strokeWidth={1.63636}
            />
          </G>
          <Defs>
            <LinearGradient
              id="paint0_linear"
              x1={13.0909}
              y1={0}
              x2={13.0909}
              y2={26.1818}
              gradientUnits="userSpaceOnUse"
            >
              <Stop offset="0" stopColor="#4F39F6" />
              <Stop offset="1" stopColor="#8071F7" />
            </LinearGradient>
          </Defs>
        </>
      ) : (
        <>
          <Mask
            id="mask1"
            maskUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={27}
            height={27}
          >
            <Circle cx={13.0909} cy={13.0909} r={13.0909} fill="#5E5F60" />
          </Mask>
          <G mask="url(#mask1)">
            <Circle
              cx={13.0909}
              cy={13.0909}
              r={12.2727}
              stroke="#5F5F5F"
              strokeWidth={1.63636}
            />
            <Circle
              cx={13.1681}
              cy={23.0827}
              r={5.94813}
              stroke="#5F5F5F"
              strokeWidth={1.63636}
            />
            <Circle
              cx={13.1681}
              cy={10.2435}
              r={3.54545}
              stroke="#5F5F5F"
              strokeWidth={1.63636}
            />
          </G>
        </>
      )}
    </Svg>
  );
};
