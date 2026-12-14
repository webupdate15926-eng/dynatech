"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import { ExpandableCollection } from "@/components/ExpandableCollection";
import type { CmsMediaMap } from "@/lib/cms/types";
import type { TechnologyPartnersContent } from "@/content/schema/site";

type Props = {
  content: TechnologyPartnersContent;
  locale: string;
  media: CmsMediaMap;
};

function PartnerLogo({ id, name, src }: { id: string; name: string; src: string }) {
  if (!src) return <span className="text-center text-lg font-black text-[#111936]">{name}</span>;
  return (
    <Image
      src={src}
      alt={`${name} logo`}
      width={id === "fft" ? 952 : 959}
      height={id === "fft" ? 376 : 729}
      className={id === "fft" ? "h-14 w-auto" : "h-[5.25rem] w-auto object-contain"}
    />
  );
}

function SectionKicker({
  children,
  tone = "cyan",
}: {
  children: React.ReactNode;
  tone?: "cyan" | "blue";
}) {
  const color = tone === "cyan" ? "text-[#008ED3]" : "text-[#008ED3]";

  return (
    <div className="mb-5 inline-flex flex-col gap-3">
      <p className={`text-xs font-black uppercase tracking-[0.32em] ${color}`}>
        {children}
      </p>
      <span className="h-px w-16 bg-[#008ED3]" />
    </div>
  );
}

export default function TechnologyPartnersPage({ content, locale, media }: Props) {
  const isAr = locale === "ar";
  const titleEndsWithPeriod = content.hero.title.trim().endsWith(".");
  const heroTitleLines = content.hero.title
    .split(/\.\s*/)
    .filter(Boolean)
    .map((line, index, lines) => index === lines.length - 1 && titleEndsWithPeriod ? `${line}.` : line);
  const mobileTitleLines = heroTitleLines.map((line) => {
    const words = line.trim().split(/\s+/);
    if (words.length < 4) return [line];
    const splitAt = Math.ceil(words.length / 2);
    return [words.slice(0, splitAt).join(" "), words.slice(splitAt).join(" ")];
  });
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
  const revealTransition = { duration: 0.75, ease: "easeOut" as const };

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen bg-[#080d20] text-white"
    >
      <section className="relative overflow-hidden border-b border-[#008ED3] bg-[#080d20] px-5 pb-14 pt-28 sm:px-7 md:px-12 md:pb-20 md:pt-40 lg:px-16 lg:pb-24 lg:pt-44">
        <video className="absolute inset-0 h-full w-full object-cover opacity-15" src={String(media.backgroundVideo)} autoPlay muted loop playsInline preload="auto" />
        <div className="absolute inset-0 bg-[#080d20]/94" />

        <div dir="ltr" className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-8 md:gap-10">
            <motion.div initial={false} animate="show" variants={reveal} transition={revealTransition} dir={isAr ? "rtl" : "ltr"} className="mx-auto w-full max-w-4xl text-center">
              {content.hero.kicker ? <SectionKicker>{content.hero.kicker}</SectionKicker> : null}
              <h1 className="mx-auto max-w-[900px] text-[1.35rem] font-black uppercase leading-[1.08] tracking-normal sm:text-[2.5rem] md:text-[clamp(2rem,3.15vw,3rem)]">
                {heroTitleLines.map((line, index) => (
                  <span key={line} className={`block ${index > 0 ? "mt-3 text-[#008ED3]" : "text-white"}`}>
                    <span className="md:hidden">
                      {mobileTitleLines[index].map((mobileLine) => <span key={mobileLine} className="block whitespace-nowrap">{mobileLine}</span>)}
                    </span>
                    <span className="hidden md:block">{line}</span>
                  </span>
                ))}
              </h1>
            </motion.div>
            <motion.div
              initial={false}
              animate="show"
              variants={reveal}
              transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.24 }}
              dir={isAr ? "rtl" : "ltr"}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="text-sm font-medium leading-relaxed text-white sm:text-base">{content.hero.intro}</p>
              <p className="mt-1 text-sm leading-relaxed text-white sm:text-base">{content.hero.supporting}</p>
            </motion.div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            <motion.div initial={false} animate="show" variants={reveal} transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.12 }} className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[#008ED3] bg-[#080d20]">
              <Image src={String(media.fftSigningImage)} alt={isAr ? "توقيع اتفاقية الشراكة مع FFT" : "FFT partnership agreement signing"} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
            </motion.div>
            <motion.div initial={false} animate="show" variants={reveal} transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.18 }} className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[#008ED3] bg-[#080d20]">
              <Image src={String(media.cuSigningImage)} alt={isAr ? "توقيع اتفاقية الشراكة مع CU" : "CU partnership agreement signing"} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/10 bg-[#080d20] px-5 py-16 sm:px-6 md:px-12 md:py-20 lg:px-20">
        <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="relative mx-auto max-w-7xl">
          <ExpandableCollection className="grid gap-5 lg:grid-cols-2" locale={locale}>
            {content.technologyPartners.partners.map((partner, index) => {
              const logoId = partner.id;
              const logo = partner.logo || (logoId === "fft" ? String(media.fftLogo) : logoId === "cu" ? String(media.cuLogo) : "");
              const background = partner.image || (logoId === "fft" ? String(media.fftCardImage) : logoId === "cu" ? String(media.cuLogo) : "");

              return (
                <motion.div
                  key={partner.id}
                  className="h-full"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.22 }}
                  variants={reveal}
                  transition={{ ...revealTransition, delay: reduceMotion ? 0 : index * 0.08 }}
                >
                  <article className="group relative block h-full min-h-[500px] overflow-hidden border border-white/10 bg-[#111936] p-5 transition duration-500 hover:-translate-y-1 hover:border-[#008ED3]/55 sm:p-7 md:p-9">
                    {background && logoId !== "cu" ? (
                      <Image
                        src={background}
                        alt={`${partner.name} partnership background`}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-contain object-center transition duration-700 group-hover:scale-[1.02]"
                      />
                    ) : logoId === "cu" ? (
                      <div className="absolute inset-0 bg-[#111936] [background-image:linear-gradient(#008ED312_1px,transparent_1px),linear-gradient(90deg,#008ED312_1px,transparent_1px)] [background-size:48px_48px]">
                        <Image
                          src={background}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-contain object-center p-16 opacity-30 sm:p-20"
                        />
                      </div>
                    ) : null}
                    <div className={`absolute inset-0 ${logoId === "cu" ? "bg-[linear-gradient(180deg,rgba(8,13,32,0.18),rgba(8,13,32,0.96))]" : "bg-[linear-gradient(180deg,rgba(8,13,32,0.24),rgba(8,13,32,0.9))]"}`} />
                    <div className="relative z-10 flex h-full flex-col items-center text-center">
                      <div className="flex justify-center">
                        <div className="relative z-20 flex h-24 w-36 shrink-0 items-center justify-center bg-white px-4 py-3 shadow-[0_12px_34px_rgba(0,0,0,0.22)]">
                          <PartnerLogo id={logoId} name={partner.name} src={logo} />
                        </div>
                      </div>

                      <p className="mt-6 text-xl font-black leading-snug text-white">
                        {partner.heading}
                      </p>
                      <p className="mt-4 flex-1 text-sm leading-relaxed text-white md:text-base">
                        {partner.paragraphs.join(" ")}
                      </p>

                      <div className="mt-7 flex w-full flex-wrap justify-center gap-3 border-t border-white/10 pt-6">
                        <a href={partner.youtubeHref || undefined} aria-disabled={!partner.youtubeHref} onClick={(event) => { if (!partner.youtubeHref) event.preventDefault(); }} target={partner.youtubeHref ? "_blank" : undefined} rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-wide ${partner.youtubeHref ? "bg-white text-[#c4302b] hover:brightness-110" : "cursor-not-allowed bg-white/15 text-white/45"}`}><FaYoutube size={17} />YouTube</a>
                        <a href={partner.ctaHref || undefined} aria-disabled={!partner.ctaHref} onClick={(event) => { if (!partner.ctaHref) event.preventDefault(); }} target={partner.ctaHref ? "_blank" : undefined} rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#008ED3] px-5 py-3 text-xs font-black uppercase tracking-wide text-white hover:brightness-110">Know more<ArrowUpRight size={16} />
                        </a>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </ExpandableCollection>
        </div>
      </section>
    </main>
  );
}
