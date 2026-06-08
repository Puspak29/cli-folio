import { portfolioData } from "./portfolio-data";

export interface TerminalLine {
  id: string;
  type: "input" | "output" | "error" | "system" | "ascii";
  content: string | string[];
  color?: string;
}

const { personal, skills, experience, projects, education, certifications } = portfolioData;

const COLORS = {
  green: "var(--terminal-green)",
  brightGreen: "var(--terminal-bright-green)",
  amber: "var(--terminal-amber)",
  blue: "var(--terminal-blue)",
  purple: "var(--terminal-purple)",
  cyan: "var(--terminal-cyan)",
  red: "var(--terminal-red)",
  white: "var(--terminal-white)",
  gray: "var(--terminal-gray)",
  dim: "var(--terminal-dim)",
};

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

function out(content: string | string[], color?: string): TerminalLine {
  return { id: makeId(), type: "output", content, color };
}

function sys(content: string): TerminalLine {
  return { id: makeId(), type: "system", content, color: COLORS.cyan };
}

function err(content: string): TerminalLine {
  return { id: makeId(), type: "error", content, color: COLORS.red };
}


function cmdHelp(): TerminalLine[] {
  return [
    out(""),
    out("╔══════════════════════════════════════════════════════════╗", COLORS.green),
    out("║              Available Commands                          ║", COLORS.green),
    out("╚══════════════════════════════════════════════════════════╝", COLORS.green),
    out(""),
    out("  about          →  Who am I? Personal introduction", COLORS.white),
    out("  skills         →  Technical skills & tech stack", COLORS.white),
    out("  experience     →  Work history & career timeline", COLORS.white),
    out("  projects       →  Portfolio of projects I've built", COLORS.white),
    out("  education      →  Academic background & certifications", COLORS.white),
    out("  contact        →  Ways to reach me", COLORS.white),
    out("  social         →  Social media links", COLORS.white),
    out("  resume         →  Download / view my resume", COLORS.white),
    out("  whoami         →  Quick identity snapshot", COLORS.white),
    out("  ls             →  List available sections", COLORS.white),
    out("  clear          →  Clear the terminal", COLORS.white),
    out("  banner         →  Show the welcome ASCII banner", COLORS.white),
    out("  echo [text]    →  Echo text back to the terminal", COLORS.white),
    out("  date           →  Show current date & time", COLORS.white),
    out("  history        →  Show command history", COLORS.white),
    out("  hacker         →  Enter Matrix hacker simulation screen", COLORS.white),
    out("  help           →  Show this help menu", COLORS.white),
    out(""),
    out("  💡 Tip: Use ↑ / ↓ arrow keys to navigate command history", COLORS.amber),
    out("  💡 Tip: Press Tab to autocomplete commands", COLORS.amber),
    out(""),
  ];
}

function cmdAbout(): TerminalLine[] {
  return [
    out(""),
    out(`┌─ about ${personal.name} ${"─".repeat(40)}`, COLORS.green),
    out("│", COLORS.dim),
    ...personal.bio.map((line) =>
      out(`│  ${line}`, line === "" ? COLORS.dim : COLORS.white)
    ),
    out("│", COLORS.dim),
    out(`├─ location   ${personal.location}`, COLORS.cyan),
    out(`├─ email      ${personal.email}`, COLORS.cyan),
    out(`├─ github     ${personal.github}`, COLORS.blue),
    out(`└─ website    ${personal.website}`, COLORS.blue),
    out(""),
  ];
}

function cmdWhoami(): TerminalLine[] {
  return [
    out(""),
    out(`  ${personal.name}`, COLORS.brightGreen),
    out(`  ${personal.title}`, COLORS.amber),
    out(`  📍 ${personal.location}`, COLORS.white),
    out(`  ✉  ${personal.email}`, COLORS.white),
    out(`  🌐 ${personal.website}`, COLORS.blue),
    out(""),
  ];
}

function cmdSkills(): TerminalLine[] {
  const renderSkillCategory = (label: string, items: string[]) => [
    out(`  ${label.padEnd(18)}`, COLORS.amber),
    out(`    ${items.map((s) => `[${s}]`).join("  ")}`, COLORS.green),
  ];

  return [
    out(""),
    out("┌─ skills & tech stack ─────────────────────────────────────", COLORS.green),
    out("│", COLORS.dim),

    ...Object.entries(skills).flatMap(([category, items], index, arr) => [
      ...renderSkillCategory(
        category
          .split(" ")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" "),
        items
      ),
      ...(index < arr.length - 1 ? [out("│", COLORS.dim)] : []),
    ]),

    out("└───────────────────────────────────────────────────────────", COLORS.green),
    out(""),
  ];
}

function cmdExperience(): TerminalLine[] {
  const lines: TerminalLine[] = [
    out(""),
    out("┌─ work experience ─────────────────────────────────────────", COLORS.green),
  ];

  experience.forEach((job, i) => {
    lines.push(out("│", COLORS.dim));
    lines.push(out(`│  ● ${job.role}`, COLORS.brightGreen));
    lines.push(out(`│    ${job.company}  ·  ${job.period}  ·  ${job.location}`, COLORS.amber));
    job.highlights.forEach((h) => {
      lines.push(out(`│      ↳ ${h}`, COLORS.white));
    });
    if (i < experience.length - 1) lines.push(out("│", COLORS.dim));
  });

  lines.push(out("│", COLORS.dim));
  lines.push(out("└───────────────────────────────────────────────────────────", COLORS.green));
  lines.push(out(""));
  return lines;
}

function cmdProjects(): TerminalLine[] {
  const lines: TerminalLine[] = [
    out(""),
    out("┌─ projects ────────────────────────────────────────────────", COLORS.green),
  ];

  projects.forEach((p, i) => {
    const statusColor = p.status === "active" ? COLORS.brightGreen : COLORS.amber;
    lines.push(out("│", COLORS.dim));
    lines.push(out(`│  ★ ${p.name}  [${p.status}]  ⭐ ${p.stars}`, statusColor));
    lines.push(out(`│    ${p.description}`, COLORS.white));
    lines.push(out(`│    Tech: ${p.tech.join(" · ")}`, COLORS.cyan));
    lines.push(out(`│    GitHub: ${p.github}`, COLORS.blue));
    lines.push(out(`│    Live:   ${p.live}`, COLORS.purple));
    if (i < projects.length - 1) lines.push(out("│", COLORS.dim));
  });

  lines.push(out("│", COLORS.dim));
  lines.push(out("└───────────────────────────────────────────────────────────", COLORS.green));
  lines.push(out(""));
  return lines;
}

function cmdEducation(): TerminalLine[] {
  const lines: TerminalLine[] = [
    out(""),
    out("┌─ education & certifications ──────────────────────────────", COLORS.green),
    out("│", COLORS.dim),
    out("│  🎓 Academic", COLORS.amber),
  ];

  education.forEach((e) => {
    lines.push(out(`│    ${e.degree}`, COLORS.brightGreen));
    lines.push(out(`│    ${e.school}  ·  ${e.period}  ·  GPA: ${e.gpa}`, COLORS.white));

    if(e.highlights && e.highlights[0] !== "") {
      e.highlights.forEach((h) => lines.push(out(`│      ↳ ${h}`, COLORS.cyan)));
    }
  });

  lines.push(out("│", COLORS.dim));
  lines.push(out("│  📜 Certifications", COLORS.amber));

  certifications.forEach((c) => {
    lines.push(out(`│    ${c.name}`, COLORS.brightGreen));
    lines.push(out(`│    ${c.issuer}  ·  ${c.year}`, COLORS.white));
  });

  lines.push(out("│", COLORS.dim));
  lines.push(out("└───────────────────────────────────────────────────────────", COLORS.green));
  lines.push(out(""));
  return lines;
}

function cmdContact(): TerminalLine[] {
  return [
    out(""),
    out("┌─ contact ─────────────────────────────────────────────────", COLORS.green),
    out("│", COLORS.dim),
    out(`│  📧  Email     →  ${personal.email}`, COLORS.white),
    out(`│  💼  LinkedIn  →  ${personal.linkedin}`, COLORS.blue),
    out(`│  🐙  GitHub    →  ${personal.github}`, COLORS.purple),
    out(`│  🌐  Website   →  ${personal.website}`, COLORS.cyan),
    out("│", COLORS.dim),
    out("│  I'm open to freelance, full-time, internship, and collaboration!", COLORS.amber),
    out("│  Response time: usually within 24 hours ⚡", COLORS.amber),
    out("│", COLORS.dim),
    out("└───────────────────────────────────────────────────────────", COLORS.green),
    out(""),
  ];
}

function cmdSocial(): TerminalLine[] {
  return [
    out(""),
    out(`  🐙  GitHub    →  ${personal.github}`, COLORS.white),
    out(`  💼  LinkedIn  →  ${personal.linkedin}`, COLORS.blue),
    out(`  🐦  Twitter   →  ${personal.twitter}`, COLORS.cyan),
    out(`  ✉   Email     →  ${personal.email}`, COLORS.green),
    out(""),
  ];
}

function cmdResume(): TerminalLine[] {
  return [
    out(""),
    out("  📄 Resume", COLORS.amber),
    out(""),
    out(`  Online version:  ${personal.website}/resume`, COLORS.blue),
    out(`  PDF download:    ${personal.website}/resume.pdf`, COLORS.blue),
    out(""),
    out("  Or type 'contact' to reach out directly!", COLORS.green),
    out(""),
  ];
}

function cmdLs(): TerminalLine[] {
  return [
    out(""),
    out("  about/        experience/   projects/", COLORS.brightGreen),
    out("  skills/       education/    contact/", COLORS.brightGreen),
    out("  social/       resume/       whoami", COLORS.brightGreen),
    out(""),
  ];
}

function cmdDate(): TerminalLine[] {
  const now = new Date();
  return [
    out(""),
    out(`  ${now.toDateString()}  ${now.toLocaleTimeString()}`, COLORS.cyan),
    out(""),
  ];
}

function cmdEcho(args: string[]): TerminalLine[] {
  return [
    out(""),
    out(`  ${args.join(" ")}`, COLORS.white),
    out(""),
  ];
}

export const ASCII_BANNER = [
  "",
  "  ██████╗ ██╗   ██╗███████╗██████╗  █████╗ ██╗  ██╗",
  "  ██╔══██╗██║   ██║██╔════╝██╔══██╗██╔══██╗██║ ██╔╝",
  "  ██████╔╝██║   ██║███████╗██████╔╝███████║█████╔╝",
  "  ██╔═══╝ ██║   ██║╚════██║██╔═══╝ ██╔══██║██╔═██╗",
  "  ██║     ╚██████╔╝███████║██║     ██║  ██║██║  ██╗",
  "  ╚═╝      ╚═════╝ ╚══════╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝",
  "",
  `  Welcome to ${personal.name}'s Interactive Terminal Portfolio`,
  `  ${personal.title}  ·  ${personal.location}`,
  "",
  "  Type 'help' to see available commands.",
  "  Type 'about' to get started.",
  "",
];

function cmdBanner(): TerminalLine[] {
  return ASCII_BANNER.map((line) => ({
    id: makeId(),
    type: "ascii" as const,
    content: line,
    color: COLORS.green,
  }));
}

// ─────────────────────────────────────────────
//  Main command router
// ─────────────────────────────────────────────

export function processCommand(
  input: string,
  history: string[]
): { lines: TerminalLine[]; shouldClear?: boolean } {
  const trimmed = input.trim();
  const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);

  switch (cmd) {
    case "help":
      return { lines: cmdHelp() };
    case "about":
      return { lines: cmdAbout() };
    case "whoami":
      return { lines: cmdWhoami() };
    case "skills":
      return { lines: cmdSkills() };
    case "experience":
      return { lines: cmdExperience() };
    case "projects":
      return { lines: cmdProjects() };
    case "education":
      return { lines: cmdEducation() };
    case "contact":
      return { lines: cmdContact() };
    case "social":
      return { lines: cmdSocial() };
    case "resume":
      return { lines: cmdResume() };
    case "ls":
      return { lines: cmdLs() };
    case "date":
      return { lines: cmdDate() };
    case "banner":
      return { lines: cmdBanner() };
    case "echo":
      return { lines: cmdEcho(args) };
    case "history":
      return {
        lines: [
          out(""),
          ...history.map((h, i) => out(`  ${String(i + 1).padStart(3)}  ${h}`, COLORS.gray)),
          out(""),
        ],
      };
    case "clear":
      return { lines: [], shouldClear: true };
    case "hacker":
      return {
        lines: [
          sys("Starting Matrix digital rain simulation..."),
          sys("Initializing system breach visual overlay..."),
        ]
      };
    case "":
      return { lines: [] };
    default:
      return {
        lines: [
          err(""),
          err(`  command not found: ${cmd}`),
          err("  Type 'help' to see available commands."),
          err(""),
        ],
      };
  }
}

export const COMMANDS = [
  "help", "about", "whoami", "skills", "experience",
  "projects", "education", "contact", "social", "resume",
  "ls", "date", "banner", "echo", "history", "clear", "hacker"
];
