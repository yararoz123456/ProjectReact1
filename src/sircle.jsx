import React from "react";
const Circle = ({variablecircle,cirlce}) => {
  const x = ()=>{
    return (
      <svg width="200" height="200">
        <circle
          cx="100"
          cy="100"
          r="90"
          stroke="#eee"
          stroke-width="20"
          fill="none"
        />
        <circle
          cx="100"
          cy="100"
          r="90"
          stroke="rgb(195, 42, 42)"
          stroke-width="10"
          fill="none"
          stroke-dasharray="565"
          stroke-dashoffset={`${variablecircle}`}
          transform="rotate(-90 100 100)"
        />
        <text  x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="40" fill="white">
          {cirlce}
        </text>
      </svg>
    );
  };
  return <>{x()}</>;
};
export default Circle;
