import DebugOverlay from "@/components/DebugOverlay";
import ScrollRig from "@/components/ScrollRig";
import Wordmark from "@/components/ui/Wordmark";
import Experience from "@/components/canvas/Experience";

export default function Home() {
  return (
    <>
      {/* Canvas 3D Fixed Background */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0
        }}
      >
        <Experience />
      </div>

      {/* UI Overlay Layer */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {/* Debug Info */}
        <DebugOverlay />

        {/* Wordmark Logo */}
        <div
          style={{
            position: 'fixed',
            top: '5vh',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60vw',
            maxWidth: '800px',
            zIndex: 10,
            pointerEvents: 'none'
          }}
        >
          <Wordmark />
        </div>
      </div>

      {/* Scroll System */}
      <ScrollRig />

      {/* Spacer for scroll height */}
      <div
        id="scroll-wrapper"
        style={{
          width: '100%',
          height: '600vh',
          position: 'relative'
        }}
      />
    </>
  );
}
