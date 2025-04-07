"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { NetworkNodes } from "./NetworkNodes";
import { ParticleFlow } from "./ParticleFlow";
import { FallbackMessage } from "./FallbackMessage";

function NetworkAnimation() {
  return (
    <div className="relative h-[80vh] w-full">
      <Suspense fallback={<FallbackMessage />}>
        <Canvas
          camera={{ position: [0, 0, 15], fov: 75 }}
          dpr={[1, 2]}
          className="bg-transparent"
        >
          <NetworkNodes />
          <ParticleFlow />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
        </Canvas>
      </Suspense>
    </div>
  );
}

export default NetworkAnimation;