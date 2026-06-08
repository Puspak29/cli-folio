"use client";

import { useEffect, useRef } from "react";

interface MatrixRainProps {
  onExit: () => void;
}

export default function MatrixRain({ onExit }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Characters definition
    const chars = "ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const charArr = chars.split("");

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize) + 1;
    const drops: number[] = Array(columns).fill(1);

    let animationFrameId: number;

    const draw = () => {
      // Fade out background to create trailing effect
      ctx.fillStyle = "rgba(13, 17, 23, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#39d353";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = charArr[Math.floor(Math.random() * charArr.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Draw character. Add some color variation for bright highlights
        if (Math.random() > 0.98) {
          ctx.fillStyle = "#e6edf3"; // bright highlight
        } else {
          ctx.fillStyle = "#39d353"; // standard green
        }

        ctx.fillText(char, x, y);

        // Reset drop to top if it reaches bottom of canvas (with random delay)
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    // Listen to keypress to exit
    const handleKeyDown = (e: KeyboardEvent) => {
       if (
        e.key === "Escape" ||
        e.key === "Enter" ||
        e.key === " " ||
        e.key === "Backspace"
      ) {
        onExit();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onExit]);

  return (
    <div className="absolute inset-0 z-50 bg-[#0d1117] flex flex-col justify-between overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
      
      {/* Top Banner */}
      <div className="relative z-10 p-4 bg-gradient-to-b from-[#0d1117]/80 to-transparent flex justify-between items-center pointer-events-none">
        <div className="text-[#ff7b72] text-xs font-mono tracking-wider animate-pulse">
          ⚡ SYSTEM BREACH DETECTED ⚡
        </div>
        <div className="text-[#8b949e] text-xs font-mono">
          SYSTEM_PORT: 8080 | SECURE_SHELL
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="relative z-10 p-4 bg-gradient-to-t from-[#0d1117]/80 to-transparent flex justify-between items-center">
        <div className="text-[#bc8cff] text-xs font-mono animate-bounce">
          Running matrix_simulation.exe ...
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onExit();
          }}
          className="px-3 py-1 bg-[#ff7b72]/10 hover:bg-[#ff7b72]/20 border border-[#ff7b72]/40 hover:border-[#ff7b72]/70 text-[#ff7b72] text-xs font-mono rounded cursor-pointer transition-all duration-200"
        >
          [ ESC / Click to Exit ]
        </button>
      </div>
    </div>
  );
}
