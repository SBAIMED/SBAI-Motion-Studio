import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";

/**
 * Condensateur électrolytique (modèle 3D simplifié, non à l'échelle) :
 * gaine bleue, bande claire « − » côté borne négative, patte négative plus courte.
 */
const useSleeveTexture = () =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = "#1F4FA0"; g.fillRect(0, 0, 1024, 512);
    // bande négative (≈ 1/6 de la circonférence)
    g.fillStyle = "#D9DEE7"; g.fillRect(0, 0, 170, 512);
    g.fillStyle = "#1B2A41"; g.font = "bold 70px Arial"; g.textAlign = "center";
    for (let y = 90; y < 512; y += 110) g.fillRect(55, y, 60, 14); // signes « − »
    g.fillStyle = "#FFFFFF"; g.font = "bold 78px Arial";
    g.fillText("100 µF", 520, 220);
    g.font = "bold 54px Arial"; g.fillText("25 V", 520, 310);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

const Body: React.FC<{ spin: number; tilt: number; glow: number }> = ({ spin, tilt, glow }) => {
  const tex = useSleeveTexture();
  return (
    <group rotation={[tilt, spin, 0]}>
      <mesh>
        <cylinderGeometry args={[1, 1, 2.6, 96, 1, true]} />
        <meshStandardMaterial map={tex} roughness={0.45} metalness={0.05} emissive={new THREE.Color("#3A7BFF")} emissiveIntensity={0.25 * glow} side={THREE.DoubleSide} />
      </mesh>
      {/* sommet aluminium avec évent en croix */}
      <mesh position={[0, 1.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1, 96]} />
        <meshStandardMaterial color="#C9CED6" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.31, 0]}><boxGeometry args={[1.2, 0.01, 0.06]} /><meshStandardMaterial color="#7D848F" /></mesh>
      <mesh position={[0, 1.31, 0]}><boxGeometry args={[0.06, 0.01, 1.2]} /><meshStandardMaterial color="#7D848F" /></mesh>
      {/* bouchon caoutchouc */}
      <mesh position={[0, -1.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1, 96]} />
        <meshStandardMaterial color="#20242B" roughness={0.9} />
      </mesh>
      {/* pattes : la négative (côté bande) est plus courte */}
      {/* la bande occupe u ∈ [0 ; 1/6] de la texture, centrée sur θ = 30° : x = sin θ, z = cos θ */}
      <mesh position={[-0.225, -2.3, -0.39]}><cylinderGeometry args={[0.05, 0.05, 2, 16]} /><meshStandardMaterial color="#D5D9E0" metalness={0.9} roughness={0.25} /></mesh>
      <mesh position={[0.225, -2.05, 0.39]}><cylinderGeometry args={[0.05, 0.05, 1.5, 16]} /><meshStandardMaterial color="#D5D9E0" metalness={0.9} roughness={0.25} /></mesh>
    </group>
  );
};

export const Capacitor3D: React.FC<{ width: number; height: number; spin: number; tilt?: number; glow?: number; scale?: number }> = ({ width, height, spin, tilt = 0.25, glow = 0, scale = 1 }) => (
  <ThreeCanvas width={width} height={height} camera={{ position: [0, 0.4, 8], fov: 35 }} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.7} />
    <directionalLight position={[4, 6, 6]} intensity={2.2} />
    <pointLight position={[-5, -2, 4]} intensity={20} color="#BFD4FF" />
    <group scale={scale} position={[0, 0.35, 0]}>
      <Body spin={spin} tilt={tilt} glow={glow} />
    </group>
  </ThreeCanvas>
);
