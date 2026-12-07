import { notFound } from "next/navigation";
import { KineticIconHeader } from "@/components/KineticIconHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { isLang, LANGS } from "@/lib/i18n";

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

  return (
    <>
      <KineticIconHeader lang={lang} />
      <main>{children}</main>
      <SiteFooter lang={lang} />
    </>
  );
}
