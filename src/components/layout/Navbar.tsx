"use client";

import { House } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { useNavbarScroll } from "@/hooks/use-navbar-scroll";
import { sitePages } from "@/lib/pages";
import CommandMenu from "@/components/layout/CommandMenu";

const navLinks = sitePages.filter((page) => page.href !== "/");

export default function Navbar() {
  const pathname = usePathname();
  const { yVal, opacityVal } = useNavbarScroll();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <MotionConfig reducedMotion="user">
      <motion.nav
        aria-label="Main navigation"
        style={{ y: yVal, opacity: opacityVal }}
        className="flex w-[min(23.125rem,100%_-_1.25rem)] sm:w-[26rem] mx-auto items-center h-18 comic rounded-card px-4 sm:px-5 py-4 bg-white/95"
      >
        <div className="flex w-full items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              aria-current={isActive("/") ? "page" : undefined}
              className={cn(
                "relative flex h-11 w-11 items-center justify-center translate-x-0.5 transition-colors",
                isActive("/") ? "text-ink" : "text-zinc-600 hover:text-ink"
              )}
            >
              <House size={20} strokeWidth={2.5} />
              {isActive("/") && (
                <motion.span
                  layoutId="underline-active"
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-red"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
            <Separator orientation="vertical" className="h-6" />
          </div>

          <div className="relative flex flex-1 items-center justify-center font-medium">
            <div className="relative grid w-full max-w-sm grid-cols-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative flex items-center justify-center px-2 py-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-ink",
                    isActive(link.href) && "text-ink"
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="underline-active"
                      className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-red"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Separator orientation="vertical" className="h-6" />
            <CommandMenu />
          </div>
        </div>
      </motion.nav>
    </MotionConfig>
  );
}
