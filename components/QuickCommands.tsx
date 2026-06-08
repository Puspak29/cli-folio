"use client";

const QUICK_COMMANDS = ["help", "about", "skills", "projects", "experience", "contact"];

export default function QuickCommands() {
  const run = (cmd: string) => {
    const input = document.getElementById("terminal-input") as HTMLInputElement | null;
    if (!input) return;
    const nativeSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )?.set;
    nativeSetter?.call(input, cmd);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    setTimeout(() => {
      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true })
      );
    }, 30);
  };

  return (
    <div className="mt-6 flex flex-wrap gap-2 justify-center z-10">
      {QUICK_COMMANDS.map((cmd) => (
        <button
          key={cmd}
          onClick={() => run(cmd)}
          className="px-3 py-1 text-xs font-mono rounded border transition-all duration-200 cursor-pointer hover:shadow-[0_0_10px_rgba(57,211,83,0.25)]"
          style={{
            background: "rgba(57,211,83,0.06)",
            borderColor: "rgba(57,211,83,0.2)",
            color: "var(--terminal-green)",
          }}
          onMouseEnter={(e) => {
            const btn = e.currentTarget;
            btn.style.background = "rgba(57,211,83,0.15)";
            btn.style.borderColor = "rgba(57,211,83,0.5)";
            btn.style.boxShadow = "0 0 10px rgba(57,211,83,0.2)";
          }}
          onMouseLeave={(e) => {
            const btn = e.currentTarget;
            btn.style.background = "rgba(57,211,83,0.06)";
            btn.style.borderColor = "rgba(57,211,83,0.2)";
            btn.style.boxShadow = "none";
          }}
        >
          $ {cmd}
        </button>
      ))}
    </div>
  );
}
