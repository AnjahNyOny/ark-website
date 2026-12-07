import { notFound } from "next/navigation";
import { KineticIconHeader } from "@/components/KineticIconHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteSettings, getSocialLinks } from "@/lib/content";
import { isLang, LANGS } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const [settings, socials] = await Promise.all([getSiteSettings(), getSocialLinks()]);

  return (
    <>
      <KineticIconHeader lang={lang} />
      <main>{children}</main>
      <SiteFooter lang={lang} settings={settings} socials={socials} />
    </>
  );
}
