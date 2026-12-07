"use server";

import { redirect } from "next/navigation";
import {
  demos as demosTable,
  eq,
  getDb,
  mergeSiteCopy,
  notes as notesTable,
  nowEntries as nowEntriesTable,
  projects as projectsTable,
  services as servicesTable,
  siteSettings as siteSettingsTable,
  socialLinks as socialLinksTable,
  type SiteCopyData,
} from "@ark/db";
import { destroyAdminSession, requireAdminAction } from "@/lib/admin-auth";
import { revalidateSite } from "@/lib/content";
import { validateOptionalSvg } from "@/lib/svg";
import type {
  ActionResult,
  AdminDemo,
  AdminNote,
  AdminNowEntry,
  AdminProject,
  AdminService,
  AdminSocialLink,
  ContentStatus,
  DemoKind,
} from "./types";

function slugify(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanUrl(raw: string | null | undefined): string | null {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") || /^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function cleanStatus(raw: string): ContentStatus {
  if (raw === "draft" || raw === "building" || raw === "live" || raw === "archived") return raw;
  return "draft";
}

function cleanDemoKind(raw: string): DemoKind {
  return raw === "embedded" ? "embedded" : "external";
}

function formatDbError(err: unknown): string {
  if (err && typeof err === "object") {
    const code = "code" in err ? String(err.code) : "";
    if (code === "23505") return "Ce slug existe déjà. Choisissez un identifiant unique.";
    if ("message" in err && typeof err.message === "string") return err.message;
  }
  return "Erreur lors de l'enregistrement en base de données.";
}

export async function logoutAction(): Promise<void> {
  await destroyAdminSession();
  redirect("/admin/login");
}

/* ============================ PROJETS ============================ */

export interface SaveProjectInput {
  id?: string;
  slug: string;
  title: string;
  year: string;
  mark: string;
  iconSvg?: string | null;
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
  coverUrl?: string | null;
  repoUrl?: string | null;
  liveUrl?: string | null;
  featured: boolean;
  sortOrder: number;
}

export async function saveProjectAction(input: SaveProjectInput): Promise<ActionResult<AdminProject>> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };

    const title = input.title.trim();
    const slug = slugify(input.slug || title);
    if (!title || !slug) return { ok: false, error: "Le titre et le slug sont requis." };

    const svgCheck = validateOptionalSvg(input.iconSvg);
    if (!svgCheck.ok) return { ok: false, error: svgCheck.error };

    const values = {
      slug,
      title,
      year: input.year.trim() || String(new Date().getFullYear()),
      mark: input.mark.trim() || "alarobia",
      iconSvg: svgCheck.svg,
      categoryEn: input.categoryEn.trim(),
      categoryFr: input.categoryFr.trim(),
      summaryEn: input.summaryEn.trim(),
      summaryFr: input.summaryFr.trim(),
      ideaEn: input.ideaEn.trim(),
      ideaFr: input.ideaFr.trim(),
      craftEn: input.craftEn.trim(),
      craftFr: input.craftFr.trim(),
      stack: input.stack.map((s) => s.trim()).filter(Boolean),
      status: cleanStatus(input.status),
      coverUrl: cleanUrl(input.coverUrl),
      repoUrl: cleanUrl(input.repoUrl),
      liveUrl: cleanUrl(input.liveUrl),
      featured: Boolean(input.featured),
      sortOrder: Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0,
      updatedAt: new Date(),
    };

    const [saved] = input.id
      ? await db
          .update(projectsTable)
          .set(values)
          .where(eq(projectsTable.id, input.id))
          .returning()
      : await db.insert(projectsTable).values(values).returning();

    if (!saved) return { ok: false, error: "Projet introuvable." };

    revalidateSite();
    return {
      ok: true,
      message: "Projet sauvegardé · Site mis à jour.",
      data: {
        id: saved.id,
        slug: saved.slug,
        title: saved.title,
        year: saved.year,
        mark: saved.mark,
        iconSvg: saved.iconSvg,
        categoryEn: saved.categoryEn,
        categoryFr: saved.categoryFr,
        summaryEn: saved.summaryEn,
        summaryFr: saved.summaryFr,
        ideaEn: saved.ideaEn,
        ideaFr: saved.ideaFr,
        craftEn: saved.craftEn,
        craftFr: saved.craftFr,
        stack: saved.stack,
        status: saved.status,
        coverUrl: saved.coverUrl,
        repoUrl: saved.repoUrl,
        liveUrl: saved.liveUrl,
        featured: saved.featured,
        sortOrder: saved.sortOrder,
      },
    };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await db.delete(projectsTable).where(eq(projectsTable.id, id));
    revalidateSite();
    return { ok: true, message: "Projet supprimé · Site mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function reorderProjectsAction(orderedIds: string[]): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await Promise.all(
      orderedIds.map((id, idx) =>
        db
          .update(projectsTable)
          .set({ sortOrder: idx + 1, updatedAt: new Date() })
          .where(eq(projectsTable.id, id)),
      ),
    );
    revalidateSite();
    return { ok: true, message: "Ordre des projets mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

/* ============================ DÉMOS ============================ */

export interface SaveDemoInput {
  id?: string;
  slug: string;
  title: string;
  mark: string;
  iconSvg?: string | null;
  runtime: string;
  summaryEn: string;
  summaryFr: string;
  kind: DemoKind;
  url?: string | null;
  stack: string[];
  projectId?: string | null;
  status: ContentStatus;
  sortOrder: number;
}

export async function saveDemoAction(input: SaveDemoInput): Promise<ActionResult<AdminDemo>> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };

    const title = input.title.trim();
    const slug = slugify(input.slug || title);
    if (!title || !slug) return { ok: false, error: "Le titre et le slug sont requis." };

    const svgCheck = validateOptionalSvg(input.iconSvg);
    if (!svgCheck.ok) return { ok: false, error: svgCheck.error };

    const values = {
      slug,
      title,
      mark: input.mark.trim() || "madapoly",
      iconSvg: svgCheck.svg,
      runtime: input.runtime.trim(),
      summaryEn: input.summaryEn.trim(),
      summaryFr: input.summaryFr.trim(),
      kind: cleanDemoKind(input.kind),
      url: cleanUrl(input.url),
      stack: input.stack.map((s) => s.trim()).filter(Boolean),
      projectId: input.projectId ? input.projectId : null,
      status: cleanStatus(input.status),
      sortOrder: Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0,
      updatedAt: new Date(),
    };

    const [saved] = input.id
      ? await db.update(demosTable).set(values).where(eq(demosTable.id, input.id)).returning()
      : await db.insert(demosTable).values(values).returning();

    if (!saved) return { ok: false, error: "Démo introuvable." };

    revalidateSite();
    return {
      ok: true,
      message: "Démo sauvegardée · Site mis à jour.",
      data: {
        id: saved.id,
        slug: saved.slug,
        title: saved.title,
        mark: saved.mark,
        iconSvg: saved.iconSvg,
        runtime: saved.runtime,
        summaryEn: saved.summaryEn,
        summaryFr: saved.summaryFr,
        kind: saved.kind,
        url: saved.url,
        stack: saved.stack,
        projectId: saved.projectId,
        status: saved.status,
        sortOrder: saved.sortOrder,
      },
    };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function deleteDemoAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await db.delete(demosTable).where(eq(demosTable.id, id));
    revalidateSite();
    return { ok: true, message: "Démo supprimée · Site mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function reorderDemosAction(orderedIds: string[]): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await Promise.all(
      orderedIds.map((id, idx) =>
        db
          .update(demosTable)
          .set({ sortOrder: idx + 1, updatedAt: new Date() })
          .where(eq(demosTable.id, id)),
      ),
    );
    revalidateSite();
    return { ok: true, message: "Ordre des démos mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

/* ============================ NOTES / JOURNAL ============================ */

export interface SaveNoteInput {
  id?: string;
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

export async function saveNoteAction(input: SaveNoteInput): Promise<ActionResult<AdminNote>> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };

    const titleEn = input.titleEn.trim();
    const titleFr = input.titleFr.trim();
    const slug = slugify(input.slug || titleEn || titleFr);
    if (!slug || (!titleEn && !titleFr)) {
      return { ok: false, error: "Un titre (EN ou FR) et un slug sont requis." };
    }

    const values = {
      slug,
      dateLabel: input.dateLabel.trim() || "2026.12",
      readTime: input.readTime.trim() || "3 min",
      titleEn: titleEn || titleFr,
      titleFr: titleFr || titleEn,
      excerptEn: input.excerptEn.trim(),
      excerptFr: input.excerptFr.trim(),
      bodyEn: input.bodyEn.trim(),
      bodyFr: input.bodyFr.trim(),
      status: cleanStatus(input.status),
      sortOrder: Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0,
      updatedAt: new Date(),
    };

    const [saved] = input.id
      ? await db.update(notesTable).set(values).where(eq(notesTable.id, input.id)).returning()
      : await db.insert(notesTable).values(values).returning();

    if (!saved) return { ok: false, error: "Note introuvable." };

    revalidateSite();
    return {
      ok: true,
      message: "Note sauvegardée · Site mis à jour.",
      data: {
        id: saved.id,
        slug: saved.slug,
        dateLabel: saved.dateLabel,
        readTime: saved.readTime,
        titleEn: saved.titleEn,
        titleFr: saved.titleFr,
        excerptEn: saved.excerptEn,
        excerptFr: saved.excerptFr,
        bodyEn: saved.bodyEn,
        bodyFr: saved.bodyFr,
        status: saved.status,
        sortOrder: saved.sortOrder,
      },
    };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function deleteNoteAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await db.delete(notesTable).where(eq(notesTable.id, id));
    revalidateSite();
    return { ok: true, message: "Note supprimée · Site mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function reorderNotesAction(orderedIds: string[]): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await Promise.all(
      orderedIds.map((id, idx) =>
        db
          .update(notesTable)
          .set({ sortOrder: idx + 1, updatedAt: new Date() })
          .where(eq(notesTable.id, id)),
      ),
    );
    revalidateSite();
    return { ok: true, message: "Ordre des notes mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

/* ============================ NOW ============================ */

export interface SaveNowEntryInput {
  id?: string;
  dateLabel: string;
  textEn: string;
  textFr: string;
  visible: boolean;
  sortOrder: number;
}

export async function saveNowEntryAction(input: SaveNowEntryInput): Promise<ActionResult<AdminNowEntry>> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };

    const textEn = input.textEn.trim();
    const textFr = input.textFr.trim();
    if (!textEn && !textFr) return { ok: false, error: "Le texte de l'entrée est requis." };

    const values = {
      dateLabel: input.dateLabel.trim() || "2026.12",
      textEn: textEn || textFr,
      textFr: textFr || textEn,
      visible: Boolean(input.visible),
      sortOrder: Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0,
      updatedAt: new Date(),
    };

    const [saved] = input.id
      ? await db
          .update(nowEntriesTable)
          .set(values)
          .where(eq(nowEntriesTable.id, input.id))
          .returning()
      : await db.insert(nowEntriesTable).values(values).returning();

    if (!saved) return { ok: false, error: "Entrée introuvable." };

    revalidateSite();
    return {
      ok: true,
      message: "Entrée Now sauvegardée · Site mis à jour.",
      data: {
        id: saved.id,
        dateLabel: saved.dateLabel,
        textEn: saved.textEn,
        textFr: saved.textFr,
        visible: saved.visible,
        sortOrder: saved.sortOrder,
      },
    };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function deleteNowEntryAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await db.delete(nowEntriesTable).where(eq(nowEntriesTable.id, id));
    revalidateSite();
    return { ok: true, message: "Entrée Now supprimée · Site mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function reorderNowEntriesAction(orderedIds: string[]): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await Promise.all(
      orderedIds.map((id, idx) =>
        db
          .update(nowEntriesTable)
          .set({ sortOrder: idx + 1, updatedAt: new Date() })
          .where(eq(nowEntriesTable.id, id)),
      ),
    );
    revalidateSite();
    return { ok: true, message: "Ordre Now mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

/* ============================ SERVICES ============================ */

export interface SaveServiceInput {
  id?: string;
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

export async function saveServiceAction(input: SaveServiceInput): Promise<ActionResult<AdminService>> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };

    const titleEn = input.titleEn.trim();
    const titleFr = input.titleFr.trim();
    if (!titleEn && !titleFr) return { ok: false, error: "Le titre du service est requis." };

    const values = {
      code: input.code.trim() || "S-01",
      titleEn: titleEn || titleFr,
      titleFr: titleFr || titleEn,
      detailEn: input.detailEn.trim(),
      detailFr: input.detailFr.trim(),
      deliverableEn: input.deliverableEn.trim(),
      deliverableFr: input.deliverableFr.trim(),
      visible: Boolean(input.visible),
      sortOrder: Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0,
      updatedAt: new Date(),
    };

    const [saved] = input.id
      ? await db.update(servicesTable).set(values).where(eq(servicesTable.id, input.id)).returning()
      : await db.insert(servicesTable).values(values).returning();

    if (!saved) return { ok: false, error: "Service introuvable." };

    revalidateSite();
    return {
      ok: true,
      message: "Service sauvegardé · Site mis à jour.",
      data: {
        id: saved.id,
        code: saved.code,
        titleEn: saved.titleEn,
        titleFr: saved.titleFr,
        detailEn: saved.detailEn,
        detailFr: saved.detailFr,
        deliverableEn: saved.deliverableEn,
        deliverableFr: saved.deliverableFr,
        visible: saved.visible,
        sortOrder: saved.sortOrder,
      },
    };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await db.delete(servicesTable).where(eq(servicesTable.id, id));
    revalidateSite();
    return { ok: true, message: "Service supprimé · Site mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function reorderServicesAction(orderedIds: string[]): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await Promise.all(
      orderedIds.map((id, idx) =>
        db
          .update(servicesTable)
          .set({ sortOrder: idx + 1, updatedAt: new Date() })
          .where(eq(servicesTable.id, id)),
      ),
    );
    revalidateSite();
    return { ok: true, message: "Ordre des services mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

/* ============================ RÉSEAUX SOCIAUX ============================ */

export interface SaveSocialLinkInput {
  id?: string;
  slug: string;
  label: string;
  href: string;
  iconKey: string;
  iconSvg?: string | null;
  visible: boolean;
  sortOrder: number;
}

export async function saveSocialLinkAction(input: SaveSocialLinkInput): Promise<ActionResult<AdminSocialLink>> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };

    const label = input.label.trim();
    const slug = slugify(input.slug || label);
    const href = cleanUrl(input.href);
    if (!label || !slug || !href) {
      return { ok: false, error: "Le nom, le slug et l'URL sont requis." };
    }

    const svgCheck = validateOptionalSvg(input.iconSvg);
    if (!svgCheck.ok) return { ok: false, error: svgCheck.error };

    const values = {
      slug,
      label,
      href,
      iconKey: input.iconKey.trim() || "custom",
      iconSvg: svgCheck.svg,
      visible: Boolean(input.visible),
      sortOrder: Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0,
      updatedAt: new Date(),
    };

    const [saved] = input.id
      ? await db
          .update(socialLinksTable)
          .set(values)
          .where(eq(socialLinksTable.id, input.id))
          .returning()
      : await db.insert(socialLinksTable).values(values).returning();

    if (!saved) return { ok: false, error: "Lien social introuvable." };

    revalidateSite();
    return {
      ok: true,
      message: "Réseau social sauvegardé · Site mis à jour.",
      data: {
        id: saved.id,
        slug: saved.slug,
        label: saved.label,
        href: saved.href,
        iconKey: saved.iconKey,
        iconSvg: saved.iconSvg,
        visible: saved.visible,
        sortOrder: saved.sortOrder,
      },
    };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function deleteSocialLinkAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await db.delete(socialLinksTable).where(eq(socialLinksTable.id, id));
    revalidateSite();
    return { ok: true, message: "Réseau supprimé · Site mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

export async function reorderSocialLinksAction(orderedIds: string[]): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };
    await Promise.all(
      orderedIds.map((id, idx) =>
        db
          .update(socialLinksTable)
          .set({ sortOrder: idx + 1, updatedAt: new Date() })
          .where(eq(socialLinksTable.id, id)),
      ),
    );
    revalidateSite();
    return { ok: true, message: "Ordre des réseaux mis à jour." };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}

/* ============================ TEXTES GLOBAUX ============================ */

export async function saveSiteSettingsAction(data: SiteCopyData): Promise<ActionResult<SiteCopyData>> {
  try {
    await requireAdminAction();
    const db = getDb();
    if (!db) return { ok: false, error: "DATABASE_URL non configuré." };

    const normalized = mergeSiteCopy(data);

    await db
      .insert(siteSettingsTable)
      .values({ id: "default", data: normalized, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteSettingsTable.id,
        set: { data: normalized, updatedAt: new Date() },
      });

    revalidateSite();
    return {
      ok: true,
      message: "Textes globaux sauvegardés · Site mis à jour.",
      data: normalized,
    };
  } catch (err) {
    return { ok: false, error: formatDbError(err) };
  }
}
