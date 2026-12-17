import PageDivider from "@/components/layout/PageDivider";
import SectionContainer from "@/components/layout/SectionContainer";
import Container from "@/components/layout/Container";
import SocialLinks from "@/components/layout/SocialLinks";
import HeroCarousel from "./_components/HeroCarousel";
import LatestProjects from "./_components/LatestProjects";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { socialIconButtonVariants } from "@/components/ui/SocialIconButton";
import NowStatus from "./_components/NowStatus";
import TalkingAvatar from "./_components/TalkingAvatar";
import { socialLinks } from "@/lib/social-links";
import { siteConfig } from "@/lib/site";
import { resumeProfile } from "@/data/resume";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: resumeProfile.name,
  url: siteConfig.url,
  jobTitle: resumeProfile.title,
  description: siteConfig.description,
  email: resumeProfile.email,
  image: new URL(siteConfig.ogImage, siteConfig.url).toString(),
  sameAs: socialLinks
    .map((link) => link.href)
    .filter((href) => href.startsWith("http")),
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <main className="relative pt-28">
        <PageDivider />

        <SectionContainer className="flex flex-col">
          <AnimatedSection>
            <section className="relative z-10 flex flex-col gap-7 lg:flex-row-reverse lg:items-center lg:justify-between">
              <TalkingAvatar />

              <div className="flex flex-col items-start gap-7">
                <NowStatus />

                <div className="space-y-3">
                  <h1
                    className="font-comic text-[34px] font-bold tracking-tight text-ink sm:text-[42px]"
                  >
                    {siteConfig.headline[0]}
                    <br />
                    {siteConfig.headline[1]}
                  </h1>
                  <p className="max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
                    Building end-to-end products, from web platforms to speech AI.<br />
                    Focused on bringing LLM applications into real-world use.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <SocialLinks
                    linkClassName={socialIconButtonVariants()}
                    iconSize={18}
                    strokeWidth={1.75}
                  />
                </div>
              </div>
            </section>
          </AnimatedSection>
        </SectionContainer>

        <AnimatedSection className="motion-safe:delay-100">
          <Container noPadding>
            <section className="relative">
              <HeroCarousel />
            </section>
          </Container>
        </AnimatedSection>

        <PageDivider />

        <SectionContainer>
          <LatestProjects />
        </SectionContainer>
      </main>
    </div>
  );
}
