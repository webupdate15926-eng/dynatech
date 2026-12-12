import TechInfoPage from "@/components/tech-info/TechInfoPage";
import type { TechInfoContent } from "@/content/schema/site";
import type { Locale } from "@/i18n/config";
import { getPageDocument } from "@/lib/cms/page-document";
import type { TechnologyPartnerPageContent } from "@/content/schema/site";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await Promise.resolve(params);
  const document = await getPageDocument<TechInfoContent>("tech-info", locale);
  const [fft, cu] = await Promise.all([
    getPageDocument<TechnologyPartnerPageContent>("partner-fft", locale),
    getPageDocument<TechnologyPartnerPageContent>("partner-cu", locale),
  ]);
  const partnerVideoGroups = {
    fft: fft.content.copy.gallery.filter((item): item is typeof item & { type: "video"; src: string } => item.type === "video" && Boolean(item.src)),
    cu: cu.content.copy.gallery.filter((item): item is typeof item & { type: "video"; src: string } => item.type === "video" && Boolean(item.src)),
  };
  return <TechInfoPage content={document.content} media={document.media} locale={locale} partnerVideoGroups={partnerVideoGroups} />;
}
