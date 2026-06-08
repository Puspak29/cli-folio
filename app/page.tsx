import Monitor from "@/components/Monitor";
import TerminalWrapper from "@/components/TerminalWrapper";
import QuickCommands from "@/components/QuickCommands";

export default function Home() {
  return (
    <main
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 50% 40%, #0d1f0f 0%, #080d0a 40%, #05080c 100%)",
      }}
    >
      {/* Ambient glow blobs */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "radial-gradient(circle, rgba(57,211,83,0.04) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: "400px",
          height: "400px",
          bottom: "-100px",
          left: "10%",
          background: "radial-gradient(circle, rgba(88,166,255,0.03) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Header */}
      <div className="mb-6 text-center z-10">
        <h1
          className="text-xs font-mono tracking-[0.3em] uppercase mb-1"
          style={{ color: "var(--terminal-green)" }}
        >
          ● Interactive Portfolio Terminal
        </h1>
        <p
          className="text-xs font-mono"
          style={{ color: "var(--terminal-dim)" }}
        >
          Type commands to explore — try{" "}
          <code style={{ color: "var(--terminal-amber)" }}>help</code> to start
        </p>
      </div>

      {/* Monitor + Terminal */}
      <div className="w-full z-10">
        <Monitor>
          <TerminalWrapper />
        </Monitor>
      </div>

      {/* Quick-command pills — client component (has onClick) */}
      <QuickCommands />

      {/* Footer */}
      <footer className="mt-4 text-xs font-mono z-10" style={{ color: "var(--terminal-dim)" }}>
        © {new Date().getFullYear()} Puspak · Built with Next.js + TypeScript
      </footer>
    </main>
  );
}
