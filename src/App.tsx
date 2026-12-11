import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Cursor } from "./components/Cursor";
import { CornerMarks } from "./components/CornerMarks";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { Achievements } from "./sections/Achievements";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { About } from "./sections/About";
import { Footer } from "./sections/Footer";
import { initLenis } from "./lib/lenis";
import { WavyDivider } from "./components/Doodles";
import DotField from "./components/reactbits/DotField";
import SwarmCursor from "./components/reactbits/SwarmCursor";

function Divider({ color }: { color: string }) {
  return (
    <div className="px-6 md:px-12">
      <WavyDivider className="mx-auto h-6 w-full max-w-6xl" color={color} />
    </div>
  );
}

export default function App() {
  const [finePointer, setFinePointer] = useState(true);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setFinePointer(!coarse);
  }, []);

  useEffect(() => initLenis(), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="pointer-events-none fixed inset-0 z-0">
        <DotField
          pattern="grid"
          dotRadius={1.35}
          dotSpacing={20}
          gradientFrom="#8b5cf6"
          gradientTo="#38bdf8"
          glowColor="#a3e635"
          glowRadius={190}
          glowIntensity={0.85}
          cursorRadius={240}
          bulgeStrength={0.6}
          twist={30}
          waveAmplitude={2.5}
          sparkle
          baseOpacity={0.34}
          interactive={finePointer}
        />
      </div>

      {finePointer && (
        <div className="pointer-events-none fixed inset-0 z-50">
          <SwarmCursor
            count={240}
            size={2.2}
            shape="streak"
            color="#a3e635"
            accentColor="#38bdf8"
            spread={72}
            speed={1.05}
            swirl={0.65}
            tail={0.55}
            trail={0.75}
            clickEffect="burst"
            idle="hide"
            hideCursor={false}
          />
        </div>
      )}

      <Cursor />
      <CornerMarks />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Achievements />
        <Divider color="var(--color-violet)" />
        <Projects />
        <Divider color="var(--color-coral)" />
        <Skills />
        <Divider color="var(--color-cyan)" />
        <About />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </MotionConfig>
  );
}
