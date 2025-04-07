"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Line } from "@react-three/drei";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";

export function NetworkNodes() {
  const nodesRef = useRef<THREE.Group>(null);
  const mousePosition = useMousePosition();
  
  const nodes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * 20 - 10;
      const y = Math.random() * 20 - 10;
      const z = Math.random() * 20 - 10;
      temp.push(new THREE.Vector3(x, y, z));
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.rotation.x = mousePosition.y * 0.1;
      nodesRef.current.rotation.y = mousePosition.x * 0.1;
    }
  });

  return (
    <group ref={nodesRef}>
      {nodes.map((position, i) => (
        <Sphere key={i} position={position} args={[0.1]}>
          <meshStandardMaterial
            color={i % 2 ? "#4f46e5" : "#7c3aed"}
            emissive={i % 2 ? "#4f46e5" : "#7c3aed"}
            emissiveIntensity={0.5}
          />
        </Sphere>
      ))}
    </group>
  );
}