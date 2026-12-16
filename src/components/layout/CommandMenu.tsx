"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { projects } from "@/data/projects";
import { resumeProfile } from "@/data/resume";
import { sitePages } from "@/lib/pages";
import { useProjectDialog } from "@/hooks/use-project-dialog";
import { cn } from "@/lib/utils";

const ProjectDialog = dynamic(() => import("@/components/project/ProjectDialog"), { ssr: false });

type Item = { label: string; group: string; run: () => void };

const subscribe = () => () => {};
const getModKey = () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl ");

export default function CommandMenu() {
  const router = useRouter();
  const listId = useId();
  const project = useProjectDialog();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const modKey = useSyncExternalStore(subscribe, getModKey, () => "⌘");

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) {
      setQuery("");
      setActive(0);
      setNote(null);
    }
  };

  const go = (href: string) => () => {
    handleOpenChange(false);
    router.push(href);
  };

  const openNewTab = (href: string) => () => {
    handleOpenChange(false);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const items: Item[] = [
    ...sitePages.map((page) => ({
      label: page.external ? `${page.label} ↗` : page.label,
      group: "頁面",
      run: page.external ? openNewTab(page.href) : go(page.href),
    })),
    ...projects.map((item) => ({
      label: item.title,
      group: "專案",
      run: () => {
        handleOpenChange(false);
        project.openProject(item);
      },
    })),
    {
      label: "複製 Email",
      group: "動作",
      run: () => {
        navigator.clipboard.writeText(resumeProfile.email).then(
          () => setNote("已複製 Email"),
          () => setNote("無法複製，請手動複製")
        );
      },
    },
    { label: "開啟 CV", group: "動作", run: openNewTab("/cv.pdf") },
  ];

  const q = query.trim().toLowerCase();
  const shown = q
    ? items.filter((item) => `${item.label} ${item.group}`.toLowerCase().includes(q))
    : items;
  const optionId = (index: number) => `${listId}-${index}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (shown.length === 0) return;
      const next = (active + (event.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length;
      setActive(next);
      document.getElementById(optionId(next))?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      shown[active]?.run();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="快速前往"
        title={`快速前往（${modKey}K）`}
        className="flex h-11 w-11 items-center justify-center text-zinc-600 transition-colors hover:text-ink"
      >
        <Search size={20} strokeWidth={2.5} />
      </button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="comic top-[20%] translate-y-0 gap-0 overflow-hidden rounded-card p-0 shadow-none sm:max-w-md"
        >
          <DialogTitle className="sr-only">快速前往</DialogTitle>
          <DialogDescription className="sr-only">
            搜尋頁面、專案或動作，用上下鍵選擇，Enter 開啟
          </DialogDescription>
          <div className="flex items-center gap-2.5 border-b-2 border-ink px-4">
            <Search size={18} aria-hidden="true" className="text-zinc-500" />
            <input
              autoFocus
              role="combobox"
              aria-label="搜尋"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={shown.length > 0 ? optionId(active) : undefined}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="搜尋專案、頁面、動作…"
              className="h-13 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-zinc-500"
            />
          </div>

          <ScrollArea viewportClassName="max-h-80">
            <ul id={listId} role="listbox" aria-label="結果" className="p-2">
              {shown.map((item, index) => (
                <li
                  key={`${item.group}-${item.label}`}
                  id={optionId(index)}
                  role="option"
                  aria-selected={index === active}
                  onMouseMove={() => setActive(index)}
                  onClick={item.run}
                  className={cn(
                    "flex cursor-pointer select-none items-center justify-between gap-3 rounded-box px-3 py-2.5 text-sm text-ink",
                    index === active && "bg-zinc-100"
                  )}
                >
                  <span className="truncate">{item.label}</span>
                  <span className="shrink-0 text-xs text-zinc-500">{item.group}</span>
                </li>
              ))}
            </ul>
          </ScrollArea>
          {shown.length === 0 ? (
            <p className="px-3 pb-8 pt-6 text-center text-sm text-zinc-500">找不到「{query}」</p>
          ) : null}

          <p
            aria-live="polite"
            className="flex gap-4 border-t-2 border-zinc-200 px-4 py-2.5 text-xs text-zinc-500"
          >
            {note ?? (
              <>
                <span>↑↓ 選擇</span>
                <span>↵ 開啟</span>
                <span>esc 關閉</span>
                <span className="ml-auto pointer-coarse:hidden">{modKey}K 隨時叫出</span>
              </>
            )}
          </p>
        </DialogContent>
      </Dialog>

      <ProjectDialog open={project.open} project={project.activeProject} onClose={project.closeProject} />
    </>
  );
}
