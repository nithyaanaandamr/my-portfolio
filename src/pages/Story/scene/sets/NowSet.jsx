import Emblem from "./Emblem";
import { yearToX } from "../constants";
import gatewayLogo from "../../../../assets/logos/llm-gateway.svg";
import petLogo from "../../../../assets/logos/pet-slm.svg";
import allyLogo from "../../../../assets/logos/ally-checker.svg";
import videoLogo from "../../../../assets/logos/video-gen.svg";

const X = yearToX(2026);

// The four things being built right now, as floating logos.
export default function NowSet() {
  return (
    <group position={[X, 0, -3]}>
      <Emblem url={gatewayLogo} label="LLM Gateway" glow="#e8706a" position={[3.8, 2.3, 0]} size={2.8} />
      <Emblem url={petLogo} label="pet-slm" glow="#ff8f87" position={[0.7, 2.3, 0]} size={2.8} phase={1.3} />
      <Emblem url={allyLogo} label="ally-checker" glow="#7be0a8" position={[-2.8, 2.3, 0]} size={2.8} phase={2.6} />
      <Emblem url={videoLogo} label="video-gen · hobby" glow="#b79cff" position={[-6.3, 2.3, 0]} size={2.8} phase={3.9} />
    </group>
  );
}
