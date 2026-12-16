"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { usePathname, useRouter } from "next/navigation";

import { ScrollArea } from "@/components/ui/scroll-area";
import { resumeProfile } from "@/data/resume";
import { sitePages } from "@/lib/pages";
import { cn } from "@/lib/utils";

type Tone = "ink" | "dim" | "red";
type Line = { id: number; text: string; tone: Tone };

type TerminalProps = {
  code: "404" | "500";
  retry?: () => void;
};

const homeAliases = ["~", "/", ".."];

function findPage(target: string) {
  const slug = homeAliases.includes(target) ? "home" : target;
  return sitePages.find((page) => page.slug === slug);
}
const maxLines = 60;

const toneClass: Record<Tone, string> = {
  ink: "text-ink",
  dim: "text-zinc-500",
  red: "text-red",
};

function introLines(code: TerminalProps["code"], path: string): Line[] {
  const lines: [string, Tone][] =
    code === "404"
      ? [
          [`❯ cd ${path}`, "ink"],
          [`cd: no such page: ${path}`, "red"],
          ["Type help to find your way.", "dim"],
        ]
      : [
          [`❯ render ${path}`, "ink"],
          ["segmentation fault (core dumped)", "red"],
          ["Something broke on my side. Type retry to try again.", "dim"],
        ];
  return lines.map(([text, tone], id) => ({ id, text, tone }));
}

export default function Terminal({ code, retry }: TerminalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [recall, setRecall] = useState<number | null>(null);
  const [input, setInput] = useState("");

  const [lines, setLines] = useState(() => introLines(code, pathname));
  const nextId = useRef(lines.length);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (viewport) viewport.scrollTop = viewport.scrollHeight;
  }, [lines]);

  const line = (text: string, tone: Tone): Line => ({ id: nextId.current++, text, tone });

  const respond = (command: string): Line[] | null => {
    const [name = "", ...args] = command.split(/\s+/);
    const target = args.join(" ").replace(/\/$/, "").toLowerCase();

    switch (name) {
      case "help":
        return [
          line("ls          list pages", "dim"),
          line("cd <page>   go to a page", "dim"),
          line("whoami      who built this", "dim"),
          line("retry       try loading again", "dim"),
          line("clear       clear the screen", "dim"),
        ];
      case "ls":
        return [line(sitePages.map((page) => `${page.slug}/`).join("  "), "ink")];
      case "cd": {
        const page = findPage(target);
        if (!page) return [line(`cd: no such page: ${target || "(empty)"}`, "red")];
        if (page.external) {
          window.open(page.href, "_blank", "noopener,noreferrer");
          return [line(`→ opening ${page.href}`, "red")];
        }
        router.push(page.href);
        return [line(`→ going to ${page.href}`, "red")];
      }
      case "whoami":
        return [line(`${resumeProfile.name}, ${resumeProfile.title}`, "ink")];
      case "sudo":
        return [line("403 Forbidden: nice try.", "red")];
      case "retry":
        if (!retry) return [line("Nothing to retry, this page doesn't exist.", "dim")];
        retry();
        return [line("Retrying…", "red")];
      case "clear":
        return null;
      default:
        return [line(`command not found: ${name}`, "red")];
    }
  };

  const run = (raw: string) => {
    const command = raw.trim();
    if (!command) return;
    const output = respond(command);
    setLines((prev) =>
      output === null ? [] : [...prev, line(`❯ ${command}`, "ink"), ...output].slice(-maxLines)
    );
    setHistory((prev) => [...prev, command]);
    setRecall(null);
    setInput("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    if (history.length === 0) return;
    event.preventDefault();
    const from = recall ?? history.length;
    const next = event.key === "ArrowUp" ? Math.max(0, from - 1) : from + 1;
    if (next >= history.length) {
      setRecall(null);
      setInput("");
    } else {
      setRecall(next);
      setInput(history[next]);
    }
  };

  const shortcuts = ["help", "ls", "cd about", "cd project", "whoami", ...(retry ? ["retry"] : [])];

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="comic overflow-hidden rounded-card bg-white">
        <div className="flex items-center gap-2 border-b-2 border-ink px-4 py-2.5">
          <span className="h-3 w-3 rounded-full border-2 border-ink bg-red" />
          <span className="h-3 w-3 rounded-full border-2 border-ink" />
          <span className="h-3 w-3 rounded-full border-2 border-ink" />
          <span className="ml-2 select-none text-xs text-zinc-500">yizhe@portfolio: ~</span>
        </div>

        <ScrollArea viewportRef={viewportRef} className="h-72" viewportClassName="h-full">
          <div
            onPointerUp={() => {
              if (!window.getSelection()?.toString()) inputRef.current?.focus();
            }}
            className="min-h-72 cursor-text px-4 py-3 font-mono text-[13px] leading-6 sm:px-5 sm:text-sm"
          >
            <div role="log" aria-live="polite" aria-label="Terminal output">
              {lines.map((item) => (
                <p key={item.id} className={cn("whitespace-pre-wrap break-words", toneClass[item.tone])}>
                  {item.text}
                </p>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <span aria-hidden="true" className="font-bold text-red">
                ❯
              </span>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Command"
                placeholder="type help"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="go"
                className="min-w-0 flex-1 bg-transparent text-ink caret-red outline-none placeholder:text-zinc-400"
              />
            </form>
          </div>
        </ScrollArea>
      </div>

      <div className="flex flex-wrap gap-2">
        {shortcuts.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => run(command)}
            className="comic comic-lift select-none rounded-box bg-white px-3 py-1.5 font-mono text-xs text-ink"
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
