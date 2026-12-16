import Image from "next/image";
import PageDivider from "@/components/layout/PageDivider";
import SectionContainer from "@/components/layout/SectionContainer";
import Container from "@/components/layout/Container";
import HeroCarousel from "./_components/HeroCarousel";
import LatestProjects from "./_components/LatestProjects";
import HeroSocialLinks from "./_components/HeroSocialLinks";
import AnimatedSection from "@/components/ui/AnimatedSection";
import NowStatus from "./_components/NowStatus";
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
            <section className="relative z-10 flex flex-col items-start gap-7">
              <div className="comic relative h-33 w-33 select-none overflow-hidden rounded-full bg-white">
                <Image
                  src="https://portfolio-img.yizhe.dev/avatar.png"
                  alt="Liao Yizhe avatar"
                  fill
                  priority
                  sizes="132px"
                  className="object-cover"
                />
              </div>
              <NowStatus />

              <div className="space-y-3">
                <h1
                  className="font-comic text-[34px] font-bold tracking-tight text-ink sm:text-[42px]"
                >
                  Hey, I&apos;m Liao Yizhe
                  <br />
                  Full-Stack Developer
                </h1>
                <p className="max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
                  Building end-to-end products, from web platforms to speech AI.<br />
                  Focused on bringing LLM applications into real-world use.
                </p>
              </div>

              <HeroSocialLinks />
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

        <SectionContainer className="flex flex-col gap-10 sm:gap-12">
          <LatestProjects />
        </SectionContainer>
      </main>
    </div>
  );
}
