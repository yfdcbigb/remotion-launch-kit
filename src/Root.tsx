import React from "react";
import { Composition } from "remotion";
import { ProductHero16x9, ProductHeroProps } from "./templates/ProductHero16x9";
import sampleProps from "../config/sample.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ProductHero16x9"
        component={ProductHero16x9}
        durationInFrames={300}
        fps={30}
        width={1280}
        height={720}
        defaultProps={sampleProps as ProductHeroProps}
      />
    </>
  );
};
