"use client";

import { motion } from "framer-motion";
import { ExternalLink, FileText, Play } from "lucide-react";
import Image from "next/image";
import type { TechInfoContent } from "@/content/schema/site";
import type { CmsMediaMap } from "@/lib/cms/types";
import { getPdfViewerHref } from "@/lib/cloudinary-pdf";
import { ExpandableCollection } from "@/components/ExpandableCollection";
import { useState } from "react";

type Props = {
  content: TechInfoContent;
  locale: string;
  media: CmsMediaMap;
  partnerVideoGroups: {
    fft: { label: string; type: "video"; featured?: boolean; src?: string }[];
    cu: { label: string; type: "video"; featured?: boolean; src?: string }[];
  };
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function hasText(value?: string | null) {
  return Boolean(value?.trim());
}

function SectionKicker({ children, prominent = false }: { children: React.ReactNode; prominent?: boolean }) {
  if (typeof children === "string" && !hasText(children)) return null;
  return (
    <div className="mb-5 inline-flex flex-col gap-3">
      <p className={prominent ? "border-s-2 border-[#008ED3] ps-3 text-xs font-extrabold uppercase tracking-[0.3em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-sm" : "text-xs font-black uppercase tracking-[0.24em] text-[#008ED3]"}>
        {children}
      </p>
      {!prominent && <span className="h-px w-16 bg-[#008ED3]" />}
    </div>
  );
}

function isPdfUrl(value?: string) {
  return Boolean(value && /\.pdf(?:$|[?#])/i.test(value));
}

function isImageUrl(value?: string) {
  return Boolean(value && (/\.(?:avif|gif|jpe?g|png|webp)(?:$|[?#])/i.test(value) || /\/image\/upload\//i.test(value)));
}

function fileNameFromUrl(value: string) {
  try {
    return decodeURIComponent(new URL(value).pathname.split("/").at(-1) || "document.pdf");
  } catch {
    return value.split("/").at(-1) || "document.pdf";
  }
}

export default function TechInfoPage({ content, locale, media, partnerVideoGroups }: Props) {
  const isAr = locale === "ar";
  const [heroAspectRatio, setHeroAspectRatio] = useState(16 / 9);
  const managedItems = content.videoSection.items.filter((item) => item.src);
  const heroTitle = content.hero.title?.trim() ?? "";
  const titleWords = heroTitle.split(/\s+/).filter(Boolean);
  const heroTitleLines = Array.from(
    { length: Math.ceil(titleWords.length / 2) },
    (_, index) => titleWords.slice(index * 2, index * 2 + 2).join(" "),
  );
  const heroDescription = content.hero.description?.trim() ?? "";

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen bg-[#0a0f29] pt-24 text-white selection:bg-[#008ED3] selection:text-black"
    >
      <section
        style={{ "--hero-aspect": String(heroAspectRatio) } as React.CSSProperties}
        className="relative flex aspect-[var(--hero-aspect)] min-h-0 items-center overflow-visible border-b border-white/10 md:aspect-auto md:min-h-[calc(100svh-6rem)] md:overflow-hidden"
      >
        <video
          className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full object-contain md:inset-0 md:h-full md:object-cover md:object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onLoadedMetadata={(event) => {
            const { videoWidth, videoHeight } = event.currentTarget;
            if (videoWidth && videoHeight) setHeroAspectRatio(videoWidth / videoHeight);
          }}
        >
          <source src={String(media.backgroundVideo)} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#0a0f29]/16" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,15,41,0.52),rgba(10,15,41,0.18)_55%,rgba(10,15,41,0.4))]" />
        <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:58px_58px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#008ED3] to-transparent" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-2 px-4 py-2 sm:gap-5 sm:px-6 sm:py-6 md:gap-9 md:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[78rem]"
          >
            <SectionKicker prominent>{content.hero.kicker}</SectionKicker>
            {heroTitle && <h1 className="max-w-[48rem] text-[clamp(1rem,4.5vw,1.8rem)] font-black uppercase leading-[1.04] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] md:text-[clamp(1.8rem,4.5vw,4rem)]">
              {heroTitleLines.map((line, index) => <span key={`${index}-${line}`} className="block">{line}</span>)}
            </h1>}
          </motion.div>

          {heroDescription && <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-2xl border-s-2 border-[#008ED3] ps-5 sm:ps-6"
          >
            <p className="text-xs font-medium leading-snug text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-sm md:text-lg md:leading-relaxed">
              {content.hero.description}
            </p>
          </motion.div>}
        </div>
      </section>

      <section className="relative border-b border-white/10 bg-[#080d20] px-5 py-16 sm:px-6 md:px-12 md:py-20 lg:px-20">
        <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:58px_58px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-9 max-w-3xl">
            <SectionKicker>{content.videoSection.kicker}</SectionKicker>
            <h2 className={content.videoSection.title === "Selected Technical References" ? "whitespace-nowrap text-[clamp(0.9rem,4.6vw,1.875rem)] font-black uppercase leading-tight tracking-tight text-white md:text-5xl" : "text-3xl font-black uppercase leading-tight tracking-tight text-white md:text-5xl"}>
              {content.videoSection.title}
            </h2>
          </div>

          <ExpandableCollection className="grid gap-5 lg:grid-cols-2" locale={locale}>
            {managedItems.map((item, index) => {
              const source = item.src!;
              const pdf = isPdfUrl(source);
              const image = !pdf && isImageUrl(source);

              return (
              <motion.article
                key={`${item.title}-${index}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group overflow-hidden border border-white/10 bg-[#121b43]"
              >
                <div className="relative aspect-video bg-black">
                  {pdf ? (
                    <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#0c1430] px-6 text-center">
                      <span className="flex h-20 w-20 items-center justify-center rounded-md border border-[#008ED3]/35 bg-[#008ED3]/10 text-[#008ED3]">
                        <FileText size={42} strokeWidth={1.7} />
                      </span>
                      <div>
                        <p className="text-xs font-black uppercase text-[#008ED3]">
                          {isAr ? "ملف PDF" : "PDF document"}
                        </p>
                        <p className="mt-2 max-w-md truncate text-sm font-semibold text-white" dir="ltr">
                          {fileNameFromUrl(source)}
                        </p>
                      </div>
                    </div>
                  ) : image ? (
                    <Image src={source} alt={item.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain" />
                  ) : (
                    <>
                      <video
                        className="h-full w-full object-contain"
                        controls
                        playsInline
                        preload="metadata"
                      >
                        <source src={source} type="video/mp4" />
                      </video>
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-100 transition group-hover:opacity-0">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-sm">
                          <Play size={25} fill="currentColor" className="translate-x-0.5" />
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <div className="p-6 md:p-7">
                  <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#008ED3]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-black uppercase leading-tight tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white md:text-base">
                    {item.description}
                  </p>
                  {pdf ? (
                    <a
                      href={getPdfViewerHref(source)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 border border-[#008ED3] bg-[#008ED3] px-5 py-3 text-xs font-black uppercase text-white transition hover:bg-transparent"
                    >
                      {isAr ? "فتح ملف PDF" : "Open PDF"}
                      <ExternalLink size={16} />
                    </a>
                  ) : null}
                </div>
              </motion.article>
              );
            })}
          </ExpandableCollection>
          {([
            { id: "fft", label: "FFT", items: partnerVideoGroups.fft },
            { id: "cu", label: "Composites United", items: partnerVideoGroups.cu },
          ] as const).map((group) => group.items.length > 0 ? (
            <div key={group.id} className="mt-14">
              <h3 className="mb-5 border-s-2 border-[#008ED3] ps-4 text-xl font-black uppercase tracking-wide text-white md:text-2xl">{group.label}</h3>
              <ExpandableCollection className="grid gap-5 lg:grid-cols-2" locale={locale}>
                {group.items.map((item, index) => item.src ? (
                  <motion.article
                    key={`${group.id}-${item.label}-${item.src}`}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: index * 0.07 }}
                    className="group overflow-hidden border border-white/10 bg-[#121b43]"
                  >
                    <div className="relative aspect-video bg-black">
                      <video className="h-full w-full object-contain" controls playsInline preload="metadata">
                        <source src={item.src} type="video/mp4" />
                      </video>
                    </div>
                    <div className="p-6 md:p-7">
                      <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#008ED3]">{group.label}</p>
                      <h4 className="mt-3 text-xl font-black uppercase leading-tight tracking-tight text-white">{item.label}</h4>
                      {item.featured && <span className="mt-4 inline-flex border border-[#008ED3]/40 bg-[#008ED3]/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-[#008ED3]">{isAr ? "مميز" : "Featured"}</span>}
                    </div>
                  </motion.article>
                ) : null)}
              </ExpandableCollection>
            </div>
          ) : null)}
        </div>
      </section>

    </main>
  );
}
