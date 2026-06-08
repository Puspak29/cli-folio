"use client";

import { useEffect, useState } from "react";

interface MonitorProps {
  children: React.ReactNode;
}

export default function Monitor({ children }: MonitorProps) {
  const [powered, setPowered] = useState(false);
  const [screenOn, setScreenOn] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPowered(true), 400);
    const t2 = setTimeout(() => setScreenOn(true), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* ── Monitor body ── */}
      <div
        className="relative w-full"
        style={{
          maxWidth: "min(1200px, 96vw)",
        }}
      >
        {/* Outer bezel */}
        <div
          className="relative rounded-2xl p-3 md:p-4"
          style={{
            background: "linear-gradient(145deg, #1e2430 0%, #12161e 60%, #0e1117 100%)",
            boxShadow:
              "0 0 0 1px #2a3040, 0 30px 80px rgba(0,0,0,0.8), 0 0 60px rgba(57,211,83,0.04), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* Top bar – traffic lights + title */}
          <div
            className="flex items-center gap-2 px-3 py-2 mb-3 rounded-lg"
            style={{
              background: "rgba(255,255,255,0.03)",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: "#ff5f56" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#ffbd2e" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#27c93f" }} />
            </div>

            {/* Title bar */}
            <div className="flex-1 flex justify-center">
              <div
                className="px-4 py-0.5 rounded text-xs font-mono"
                style={{ color: "var(--terminal-gray)", background: "rgba(255,255,255,0.04)" }}
              >
                visitor@portfolio: ~ — bash
              </div>
            </div>

            {/* Power LED */}
            <div
              className="w-2 h-2 rounded-full transition-all duration-700"
              style={{
                background: powered ? "#39d353" : "#333",
                boxShadow: powered ? "0 0 6px #39d353, 0 0 12px rgba(57,211,83,0.5)" : "none",
              }}
            />
          </div>

          {/* Screen area */}
          <div
            className="relative rounded-lg overflow-hidden transition-all duration-700"
            style={{
              height: "min(72vh, 600px)",
              background: screenOn ? "var(--terminal-bg)" : "#000",
              boxShadow: screenOn
                ? "inset 0 0 80px rgba(0,0,0,0.6), 0 0 30px rgba(57,211,83,0.08)"
                : "inset 0 0 40px #000",
              border: "1px solid rgba(57,211,83,0.08)",
            }}
          >
            {/* CRT scan line flash on boot */}
            {!screenOn && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: "#000" }}
              >
                <div
                  className="w-full h-0.5 opacity-60"
                  style={{
                    background: "linear-gradient(90deg, transparent, #39d353, transparent)",
                    animation: "scanDown 0.5s ease forwards",
                  }}
                />
              </div>
            )}

            {/* Reflection / glare overlay */}
            <div
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.015) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)",
              }}
            />

            {/* Terminal content */}
            <div
              className="relative z-0 h-full text-sm"
              style={{
                opacity: screenOn ? 1 : 0,
                transition: "opacity 0.4s ease 0.5s",
                fontSize: "clamp(11px, 1.3vw, 14px)",
              }}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
