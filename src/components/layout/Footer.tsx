import Link from "next/link";

import SocialLinks from "@/components/layout/SocialLinks";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center text-center w-full pb-[env(safe-area-inset-bottom)]">
        <nav aria-label="Social links" className="flex items-center justify-center gap-1 py-3.5">
          <SocialLinks
            linkClassName="flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-red"
            iconSize={24}
            strokeWidth={2.25}
          />
        </nav>
        <p className="p-3 text-base text-zinc-500">
          © {new Date().getFullYear()} Liao Yizhe ·{" "}
          <Link href="/privacy" className="transition-colors hover:text-ink">
            Privacy
          </Link>
        </p>
    </footer>
  );
}
