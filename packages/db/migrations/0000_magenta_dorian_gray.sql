CREATE TYPE "public"."demo_kind" AS ENUM('embedded', 'external');--> statement-breakpoint
CREATE TYPE "public"."status" AS ENUM('draft', 'building', 'live', 'archived');--> statement-breakpoint
CREATE TABLE "demos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"mark" text DEFAULT 'madapoly' NOT NULL,
	"runtime" text DEFAULT '' NOT NULL,
	"summary_en" text DEFAULT '' NOT NULL,
	"summary_fr" text DEFAULT '' NOT NULL,
	"kind" "demo_kind" DEFAULT 'external' NOT NULL,
	"url" text,
	"stack" text[] DEFAULT '{}' NOT NULL,
	"project_id" uuid,
	"status" "status" DEFAULT 'draft' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "demos_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"year" text DEFAULT '2026' NOT NULL,
	"mark" text DEFAULT 'alarobia' NOT NULL,
	"category_en" text DEFAULT 'Project' NOT NULL,
	"category_fr" text DEFAULT 'Projet' NOT NULL,
	"summary_en" text DEFAULT '' NOT NULL,
	"summary_fr" text DEFAULT '' NOT NULL,
	"idea_en" text DEFAULT '' NOT NULL,
	"idea_fr" text DEFAULT '' NOT NULL,
	"craft_en" text DEFAULT '' NOT NULL,
	"craft_fr" text DEFAULT '' NOT NULL,
	"stack" text[] DEFAULT '{}' NOT NULL,
	"status" "status" DEFAULT 'draft' NOT NULL,
	"cover_url" text,
	"repo_url" text,
	"live_url" text,
	"featured" boolean DEFAULT false NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "projects_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "demos" ADD CONSTRAINT "demos_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;