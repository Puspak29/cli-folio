"use client";

import { useState, useEffect, useRef, useCallback, KeyboardEvent } from "react";
import {
  processCommand,
  COMMANDS,
  ASCII_BANNER,
  type TerminalLine,
} from "@/lib/commands";
import MatrixRain from "@/components/MatrixRain";

const PROMPT_USER = "visitor";
const PROMPT_HOST = "portfolio";
const PROMPT_PATH = "~";

function Prompt() {
  return (
    <span className="select-none flex items-center gap-0 shrink-0">
      <span style={{ color: "var(--terminal-purple)" }}>{PROMPT_USER}</span>
      <span style={{ color: "var(--terminal-dim)" }}>@</span>
      <span style={{ color: "var(--terminal-cyan)" }}>{PROMPT_HOST}</span>
      <span style={{ color: "var(--terminal-dim)" }}>:</span>
      <span style={{ color: "var(--terminal-blue)" }}>{PROMPT_PATH}</span>
      <span style={{ color: "var(--terminal-dim)" }}>$&nbsp;</span>
    </span>
  );
}

function OutputLine({ line }: { line: TerminalLine }) {
  const lines = Array.isArray(line.content) ? line.content : [line.content];

  return (
    <>
      {lines.map((text, i) => (
        <div
          key={i}
          className="leading-relaxed whitespace-pre"
          style={{
            color: line.color || "var(--terminal-green)",
            fontFamily: "inherit",
            fontSize: "inherit",
          }}
        >
          {text || "\u00A0"}
        </div>
      ))}
    </>
  );
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [cursorPos, setCursorPos] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isBooting, setIsBooting] = useState(true);
  const [tabSuggestions, setTabSuggestions] = useState<string[]>([]);
  const [isHackerMode, setIsHackerMode] = useState(false);

  /** Read the real caret position from the DOM after browser processes the event */
  const syncCursor = useCallback(() => {
    requestAnimationFrame(() => {
      setCursorPos(inputRef.current?.selectionStart ?? 0);
    });
  }, []);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Boot sequence — staggered line reveal
  useEffect(() => {
    const bootLines = [
      "Initializing portfolio.sh v2.0.0 ...",
      "Loading modules: [about] [skills] [projects] [experience]",
      "Mounting filesystem ...",
      "All systems go. Welcome! ✓",
    ];

    // Each line appears with a different delay to feel like actual processing
    const delays = [0, 650, 1400, 2000];
    const ids: ReturnType<typeof setTimeout>[] = [];

    bootLines.forEach((msg, i) => {
      const t = setTimeout(() => {
        setLines((prev) => [
          ...prev,
          {
            id: `boot-${i}`,
            type: "system",
            content: msg,
            color: "var(--terminal-cyan)",
          },
        ]);
      }, delays[i]);
      ids.push(t);
    });

    // Show banner after last boot line settles
    const bannerT = setTimeout(() => {
      setLines((prev) => [
        ...prev,
        { id: "sep", type: "output", content: "", color: "var(--terminal-dim)" },
        ...ASCII_BANNER.map((line, i) => ({
          id: `banner-${i}`,
          type: "ascii" as const,
          content: line,
          color: "var(--terminal-green)",
        })),
      ]);
      setIsBooting(false);
    }, 2600);
    ids.push(bannerT);

    return () => ids.forEach(clearTimeout);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  // Focus input on any click inside terminal
  const handleContainerClick = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const submitCommand = useCallback(
    (cmd: string) => {
      const inputLine: TerminalLine = {
        id: `in-${Date.now()}`,
        type: "input",
        content: cmd,
        color: "var(--terminal-white)",
      };

      if (cmd.trim()) {
        setHistory((h) => [...h, cmd.trim()]);
      }
      setHistoryIndex(-1);
      setTabSuggestions([]);

      const { lines: outputLines, shouldClear } = processCommand(cmd, history);

      if (shouldClear) {
        setLines([]);
      } else {
        setLines((prev) => [...prev, inputLine, ...outputLines]);
      }

      if (cmd.trim().toLowerCase() === "hacker") {
        setTimeout(() => {
          setIsHackerMode(true);
        }, 700);
      }

      setInputValue("");
      setCursorPos(0);
    },
    [history]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitCommand(inputValue);
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        const newIndex =
          historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        const val = history[history.length - 1 - newIndex] ?? "";
        setInputValue(val);
        setCursorPos(val.length);
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex > 0) {
          const newIndex = historyIndex - 1;
          setHistoryIndex(newIndex);
          const val = history[history.length - 1 - newIndex] ?? "";
          setInputValue(val);
          setCursorPos(val.length);
        } else {
          setHistoryIndex(-1);
          setInputValue("");
          setCursorPos(0);
        }
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        const partial = inputValue.toLowerCase().trim();
        if (!partial) return;

        const matches = COMMANDS.filter((c) => c.startsWith(partial));
        if (matches.length === 1) {
          setInputValue(matches[0]);
          setCursorPos(matches[0].length);
          setTabSuggestions([]);
        } else if (matches.length > 1) {
          setTabSuggestions(matches);
        }
        return;
      }

      if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        submitCommand("clear");
        return;
      }

      setTabSuggestions([]);
    },
    [inputValue, historyIndex, history, submitCommand]
  );

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      className="h-full w-full flex flex-col cursor-text overflow-hidden relative"
      style={{ background: "var(--terminal-bg)" }}
    >
      {isHackerMode && (
        <MatrixRain onExit={() => setIsHackerMode(false)} />
      )}
      {/* Scrollable output area */}
      <div className="flex-1 overflow-y-auto p-4 pb-2">
        {lines.map((line) =>
          line.type === "input" ? (
            <div key={line.id} className="flex items-start gap-0 my-0.5 fade-in-up">
              <Prompt />
              <span
                className="whitespace-pre-wrap break-all"
                style={{ color: "var(--terminal-white)" }}
              >
                {line.content as string}
              </span>
            </div>
          ) : (
            <div key={line.id} className="my-0 fade-in-up">
              <OutputLine line={line} />
            </div>
          )
        )}

        {/* Tab suggestions */}
        {tabSuggestions.length > 0 && (
          <div
            className="flex flex-wrap gap-3 my-1 fade-in-up"
            style={{ color: "var(--terminal-amber)" }}
          >
            {tabSuggestions.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

        {/* Input row */}
        <div
          className="flex items-center gap-0 px-4 py-3 border-t"
          style={{ borderColor: "var(--terminal-dim)" }}
        >
          {!isBooting && <Prompt />}
          {isBooting && (
            <span style={{ color: "var(--terminal-cyan)" }} className="mr-2">
              ...
            </span>
          )}

          {/* Invisible real input — keyboard / clipboard trap */}
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              syncCursor();
            }}
            onKeyDown={handleKeyDown}
            onKeyUp={syncCursor}
            onClick={syncCursor}
            onSelect={syncCursor}
            disabled={isBooting || isHackerMode}
            autoFocus
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal input"
            id="terminal-input"
            className="absolute opacity-0 w-0 h-0 pointer-events-none"
            style={{ fontFamily: "inherit" }}
          />

          {/* Visual display: text split around the block cursor */}
          <div
            className="flex-1 flex items-center whitespace-pre overflow-hidden"
            style={{ color: "var(--terminal-white)", fontFamily: "inherit" }}
            onClick={() => inputRef.current?.focus()}
          >
            <span>{inputValue.slice(0, cursorPos)}</span>
            <span
              className="cursor-blink"
              style={{
                color: "var(--terminal-bg)",
                background: "var(--terminal-green)",
                display: "inline-block",
                minWidth: "0.6em",
                lineHeight: 1,
              }}
            >
              {inputValue[cursorPos] ?? " "}
            </span>
            <span>{inputValue.slice(cursorPos + 1)}</span>
          </div>
        </div>
      </div>
  );
}
