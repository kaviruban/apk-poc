import React from "react";
import Svg, {
  Defs,
  LinearGradient,
  Path,
  Stop,
  SvgProps,
} from "react-native-svg";

export const XstoreHomeIcon: React.FC<SvgProps & { active?: boolean }> = ({
  active = false,
  ...props
}) => {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      {active ? (
        <>
          <Path
            d="M0 10.8078V18.6171C0 21.067 1.98602 23.053 4.4359 23.053H17.5359C19.9858 23.053 21.9718 21.067 21.9718 18.6171V10.8078C21.9718 7.87037 20.3731 5.16578 17.7996 3.7496L12.928 1.06872C11.7188 0.40329 10.2531 0.403289 9.04386 1.06872L4.1722 3.74959C1.59873 5.16578 0 7.87037 0 10.8078Z"
            fill="url(#paint0_linear)"
          />
          <Path
            d="M5.95093 18.0082H16.0213"
            stroke="white"
            strokeWidth={2.01408}
            strokeLinecap="round"
          />
          <Defs>
            <LinearGradient
              id="paint0_linear"
              x1={10.9859}
              y1={0}
              x2={10.9859}
              y2={23.053}
              gradientUnits="userSpaceOnUse"
            >
              <Stop offset="0" stopColor="#4F39F6" />
              <Stop offset="1" stopColor="#8071F7" />
            </LinearGradient>
          </Defs>
        </>
      ) : (
        <>
          <Path
            d="M0.75528 10.9934V18.8028C0.75528 21.2527 2.7413 23.2387 5.19118 23.2387H18.2912C20.7411 23.2387 22.7271 21.2527 22.7271 18.8028V10.9934C22.7271 8.05604 21.1284 5.35145 18.5549 3.93527L13.6833 1.25439C12.4741 0.588959 11.0083 0.588958 9.79914 1.25438L4.92748 3.93526C2.35401 5.35145 0.75528 8.05604 0.75528 10.9934Z"
            stroke="#5F5F5F"
            strokeWidth={1.51056}
          />
          <Path
            d="M6.70604 18.1938H16.7764"
            stroke="#5F5F5F"
            strokeWidth={2.01408}
            strokeLinecap="round"
          />
        </>
      )}
    </Svg>
  );
};
