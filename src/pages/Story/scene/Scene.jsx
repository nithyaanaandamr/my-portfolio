import { Canvas } from "@react-three/fiber";
import Director from "./Director";
import Timeline from "./Timeline";
import Particles from "./Particles";
import NowSet from "./sets/NowSet";
import ZohoSet from "./sets/ZohoSet";
import InternSet from "./sets/InternSet";
import CollegeSet from "./sets/CollegeSet";
import FutureSet from "./sets/FutureSet";

export default function Scene({ slideId }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 50, near: 0.1, far: 700, position: [24, 7, 15] }} gl={{ antialias: true }}>
      <color attach="background" args={["#140a0a"]} />
      <fog attach="fog" args={["#140a0a", 10, 160]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[10, 14, 10]} intensity={1.6} />
      <Director slideId={slideId} />
      <Timeline />
      <Particles />
      <NowSet />
      <ZohoSet />
      <InternSet />
      <CollegeSet />
      <FutureSet />
    </Canvas>
  );
}
