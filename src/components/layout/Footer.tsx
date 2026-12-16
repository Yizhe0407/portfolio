import Link from "next/link";

import { socialLinks } from "@/lib/social-links";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center text-center w-full pb-[env(safe-area-inset-bottom)]">
        <nav aria-label="Social links" className="flex items-center justify-center gap-1 py-3.5">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-red"
            >
              <Icon size={24} strokeWidth={2.25} />
            </a>
          ))}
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
