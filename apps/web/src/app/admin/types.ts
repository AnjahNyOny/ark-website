import type { SiteCopyData } from "@ark/db";

export type ContentStatus = "draft" | "building" | "live" | "archived";
export type DemoKind = "external" | "embedded";

export interface AdminProject {
  id: string;
  slug: string;
  title: string;
  year: string;
  mark: string;
  iconSvg: string | null;
  categoryEn: string;
  categoryFr: string;
  summaryEn: string;
  summaryFr: string;
  ideaEn: string;
  ideaFr: string;
  craftEn: string;
  craftFr: string;
  stack: string[];
  status: ContentStatus;
  coverUrl: string | null;
  repoUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  sortOrder: number;
}

export interface AdminDemo {
  id: string;
  slug: string;
  title: string;
  mark: string;
  iconSvg: string | null;
  runtime: string;
  summaryEn: string;
  summaryFr: string;
  kind: DemoKind;
  url: string | null;
  stack: string[];
  projectId: string | null;
  status: ContentStatus;
  sortOrder: number;
}

export interface AdminNote {
  id: string;
  slug: string;
  dateLabel: string;
  readTime: string;
  titleEn: string;
  titleFr: string;
  excerptEn: string;
  excerptFr: string;
  bodyEn: string;
  bodyFr: string;
  status: ContentStatus;
  sortOrder: number;
}

export interface AdminNowEntry {
  id: string;
  dateLabel: string;
  textEn: string;
  textFr: string;
  visible: boolean;
  sortOrder: number;
}

export interface AdminService {
  id: string;
  code: string;
  titleEn: string;
  titleFr: string;
  detailEn: string;
  detailFr: string;
  deliverableEn: string;
  deliverableFr: string;
  visible: boolean;
  sortOrder: number;
}

export interface AdminSocialLink {
  id: string;
  slug: string;
  label: string;
  href: string;
  iconKey: string;
  iconSvg: string | null;
  visible: boolean;
  sortOrder: number;
}

export interface AdminInitialData {
  adminEmail: string;
  projects: AdminProject[];
  demos: AdminDemo[];
  notes: AdminNote[];
  nowEntries: AdminNowEntry[];
  services: AdminService[];
  socialLinks: AdminSocialLink[];
  siteSettings: SiteCopyData;
}

export type ActionResult<T = undefined> =
  | { ok: true; data?: T; message?: string }
  | { ok: false; error: string };
