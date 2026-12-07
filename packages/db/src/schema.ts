import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { SiteCopyData } from "./site-copy";

export const status = pgEnum("status", ["draft", "building", "live", "archived"]);

/** Comment une démo est servie : intégrée au site, ou app externe (sous-domaine / conteneur). */
export const demoKind = pgEnum("demo_kind", ["embedded", "external"]);

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  year: text("year").notNull().default("2026"),
  mark: text("mark").notNull().default("alarobia"),
  iconSvg: text("icon_svg"),
  categoryEn: text("category_en").notNull().default("Project"),
  categoryFr: text("category_fr").notNull().default("Projet"),
  summaryEn: text("summary_en").notNull().default(""),
  summaryFr: text("summary_fr").notNull().default(""),
  ideaEn: text("idea_en").notNull().default(""),
  ideaFr: text("idea_fr").notNull().default(""),
  craftEn: text("craft_en").notNull().default(""),
  craftFr: text("craft_fr").notNull().default(""),
  stack: text("stack").array().notNull().default([]),
  status: status("status").notNull().default("draft"),
  coverUrl: text("cover_url"),
  repoUrl: text("repo_url"),
  liveUrl: text("live_url"),
  featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const demos = pgTable("demos", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  mark: text("mark").notNull().default("madapoly"),
  iconSvg: text("icon_svg"),
  runtime: text("runtime").notNull().default(""),
  summaryEn: text("summary_en").notNull().default(""),
  summaryFr: text("summary_fr").notNull().default(""),
  kind: demoKind("kind").notNull().default("external"),
  /** Pour kind = external : URL de l'app (ex. https://madapoly.com) */
  url: text("url"),
  stack: text("stack").array().notNull().default([]),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "set null" }),
  status: status("status").notNull().default("draft"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const notes = pgTable("notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  dateLabel: text("date_label").notNull().default("2026.12"),
  readTime: text("read_time").notNull().default("3 min"),
  titleEn: text("title_en").notNull().default(""),
  titleFr: text("title_fr").notNull().default(""),
  excerptEn: text("excerpt_en").notNull().default(""),
  excerptFr: text("excerpt_fr").notNull().default(""),
  bodyEn: text("body_en").notNull().default(""),
  bodyFr: text("body_fr").notNull().default(""),
  status: status("status").notNull().default("live"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const nowEntries = pgTable("now_entries", {
  id: uuid("id").primaryKey().defaultRandom(),
  dateLabel: text("date_label").notNull().default("2026.12"),
  textEn: text("text_en").notNull().default(""),
  textFr: text("text_fr").notNull().default(""),
  visible: boolean("visible").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: text("code").notNull().default("S-01"),
  titleEn: text("title_en").notNull().default(""),
  titleFr: text("title_fr").notNull().default(""),
  detailEn: text("detail_en").notNull().default(""),
  detailFr: text("detail_fr").notNull().default(""),
  deliverableEn: text("deliverable_en").notNull().default(""),
  deliverableFr: text("deliverable_fr").notNull().default(""),
  visible: boolean("visible").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const socialLinks = pgTable("social_links", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  label: text("label").notNull(),
  href: text("href").notNull(),
  iconKey: text("icon_key").notNull().default("custom"),
  iconSvg: text("icon_svg"),
  visible: boolean("visible").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  id: text("id").primaryKey().default("default"),
  data: jsonb("data").$type<SiteCopyData>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const adminSessions = pgTable("admin_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  tokenHash: text("token_hash").notNull().unique(),
  email: text("email").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Project = typeof projects.$inferSelect;
export type Demo = typeof demos.$inferSelect;
export type Note = typeof notes.$inferSelect;
export type NowEntry = typeof nowEntries.$inferSelect;
export type Service = typeof services.$inferSelect;
export type SocialLink = typeof socialLinks.$inferSelect;
export type SiteSettingsRow = typeof siteSettings.$inferSelect;
export type AdminSession = typeof adminSessions.$inferSelect;
