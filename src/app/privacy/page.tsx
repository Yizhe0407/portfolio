import type { Metadata } from "next";

import PageDivider from "@/components/layout/PageDivider";
import SectionContainer from "@/components/layout/SectionContainer";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { buildShareMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

const description =
  "How yizhe.dev and blog.yizhe.dev handle analytics, email, and Google API data.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  ...buildShareMetadata(`Privacy Policy | ${siteConfig.name}`, description, "/privacy"),
};

const sections = [
  {
    title: "Analytics",
    body: "I use a self-hosted instance of Umami to count visits on both sites. It does not use cookies and does not store your IP address, name, or email. It only records anonymous data: the pages you view, the site that linked you here, your browser, device type, operating system, and country. The data stays on my own server and is never shared or sold.",
  },
  {
    title: "Email",
    body: "If you email me, I only use your address to reply to you.",
  },
  {
    title: "Google API",
    body: "I use a Google API integration only for my own file storage. It can only access files it creates itself, and it never accesses any data from visitors to either site.",
  },
];

const linkClassName =
  "text-ink underline underline-offset-4 transition-colors hover:text-red";

export default function Privacy() {
  return (
    <main className="relative min-h-screen pt-28">
      <PageDivider />

      <SectionContainer className="flex flex-col gap-10 sm:gap-12">
        <AnimatedSection>
          <section className="space-y-4 sm:space-y-5">
            <h1 className="font-comic text-3xl font-bold text-ink sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="text-sm leading-7 text-zinc-500 sm:text-base">
              This policy covers my portfolio (yizhe.dev) and my blog
              (blog.yizhe.dev). Neither site has accounts, forms, or cookies.
              Last updated: December 14, 2026.
            </p>
          </section>
        </AnimatedSection>

        <AnimatedSection className="flex flex-col gap-8 motion-safe:delay-60">
          {sections.map(({ title, body }) => (
            <section key={title} className="space-y-2">
              <h2 className="font-comic text-xl font-bold text-ink sm:text-2xl">
                {title}
              </h2>
              <p className="text-sm leading-7 text-zinc-600 sm:text-base">
                {body}
              </p>
            </section>
          ))}

          <p className="text-sm leading-7 text-zinc-600 sm:text-base">
            Use of information received from Google APIs adheres to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noreferrer"
              className={linkClassName}
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>

          <p className="text-sm leading-7 text-zinc-600 sm:text-base">
            Questions? Email{" "}
            <a href="mailto:liaoyizhe75@gmail.com" className={linkClassName}>
              liaoyizhe75@gmail.com
            </a>
            .
          </p>
        </AnimatedSection>
      </SectionContainer>
    </main>
  );
}
