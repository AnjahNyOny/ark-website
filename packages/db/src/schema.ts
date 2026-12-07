import { pgEnum, pgTable, text, timestamp, integer, boolean, uuid } from "drizzle-orm/pg-core";

export const status = pgEnum("status", ["draft", "building", "live", "archived"]);

/** Comment une démo est servie : intégrée au site, ou app externe (sous-domaine / conteneur). */
export const demoKind = pgEnum("demo_kind", ["embedded", "external"]);

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary"),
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
  summary: text("summary"),
  kind: demoKind("kind").notNull().default("embedded"),
  /** Pour kind = external : URL de l'app (ex. https://xxx.4rk.app) */
  url: text("url"),
  stack: text("stack").array().notNull().default([]),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "set null" }),
  status: status("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Project = typeof projects.$inferSelect;
export type Demo = typeof demos.$inferSelect;
