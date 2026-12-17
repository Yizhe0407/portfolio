"use client";

import CopyIcon from "@/components/ui/CopyIcon";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { socialLinks } from "@/lib/social-links";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  linkClassName: string;
  iconSize: number;
  strokeWidth: number;
};

export default function SocialLinks({ linkClassName, iconSize, strokeWidth }: SocialLinksProps) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <>
      {socialLinks.map(({ label, href, icon: Icon }) => {
        if (href.startsWith("mailto:")) {
          const email = href.replace("mailto:", "");
          return (
            <button
              key={label}
              type="button"
              onClick={() => copy(email)}
              aria-label={copied ? "Email copied!" : `Copy ${label}`}
              title={copied ? "Copied!" : label}
              className={cn(linkClassName, "relative")}
            >
              <CopyIcon copied={copied} size={iconSize} strokeWidth={strokeWidth}>
                <Icon size={iconSize} strokeWidth={strokeWidth} />
              </CopyIcon>
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-box bg-ink px-2 py-1 text-xs text-white transition duration-200 motion-reduce:transition-none",
                  !copied && "translate-y-2 opacity-0"
                )}
              >
                Copied!
              </span>
            </button>
          );
        }
        return (
          <a
            key={label}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noreferrer"
            className={linkClassName}
          >
            <Icon size={iconSize} strokeWidth={strokeWidth} />
          </a>
        );
      })}
    </>
  );
}
