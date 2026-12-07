import Link from "next/link";
import { Wordmark } from "@ark/ui";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="nav">
        <Link href="/" className="home" aria-label="Ark — home">
          <Wordmark height={18} />
        </Link>
        <nav className="links" aria-label="Main">
          <Link href="/projects">Projects</Link>
          <Link href="/demos">Demos</Link>
          <Link href="/lab">Design Lab</Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  );
}
