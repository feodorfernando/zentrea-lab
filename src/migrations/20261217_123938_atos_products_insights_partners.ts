import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_solutions_benefits_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum_solutions_features_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum__solutions_v_version_benefits_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum__solutions_v_version_features_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum_products_features_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum_products_benefits_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum__products_v_version_features_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum__products_v_version_benefits_icon" AS ENUM('automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt', 'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings');
  CREATE TYPE "public"."enum_insights_type" AS ENUM('white-paper', 'infographic', 'report');
  CREATE TYPE "public"."enum_insights_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__insights_v_version_type" AS ENUM('white-paper', 'infographic', 'report');
  CREATE TYPE "public"."enum__insights_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_partners_category" AS ENUM('technology', 'cloud', 'data-ai', 'consulting');
  CREATE TABLE "products_overview_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_products_v_version_overview_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "insights" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"type" "enum_insights_type" DEFAULT 'white-paper',
  	"published_at" timestamp(3) with time zone,
  	"read_time" varchar,
  	"summary" varchar,
  	"cover_id" integer,
  	"file_id" integer,
  	"external_url" varchar,
  	"slug" varchar,
  	"featured" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_insights_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "insights_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"solutions_id" integer
  );
  
  CREATE TABLE "_insights_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_type" "enum__insights_v_version_type" DEFAULT 'white-paper',
  	"version_published_at" timestamp(3) with time zone,
  	"version_read_time" varchar,
  	"version_summary" varchar,
  	"version_cover_id" integer,
  	"version_file_id" integer,
  	"version_external_url" varchar,
  	"version_slug" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__insights_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_insights_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"solutions_id" integer
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"category" "enum_partners_category" DEFAULT 'technology' NOT NULL,
  	"logo_id" integer,
  	"description" varchar,
  	"url" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "products_challenge_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_challenge_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_approach_steps" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_challenge_points" CASCADE;
  DROP TABLE "products_approach_steps" CASCADE;
  DROP TABLE "_products_v_version_challenge_points" CASCADE;
  DROP TABLE "_products_v_version_approach_steps" CASCADE;
  ALTER TABLE "solutions_benefits" ADD COLUMN "icon" "enum_solutions_benefits_icon" DEFAULT 'sparkles';
  ALTER TABLE "solutions_features" ADD COLUMN "icon" "enum_solutions_features_icon" DEFAULT 'sparkles';
  ALTER TABLE "_solutions_v_version_benefits" ADD COLUMN "icon" "enum__solutions_v_version_benefits_icon" DEFAULT 'sparkles';
  ALTER TABLE "_solutions_v_version_features" ADD COLUMN "icon" "enum__solutions_v_version_features_icon" DEFAULT 'sparkles';
  ALTER TABLE "products_benefits" ADD COLUMN "icon" "enum_products_benefits_icon" DEFAULT 'sparkles';
  ALTER TABLE "products_features" ADD COLUMN "icon" "enum_products_features_icon" DEFAULT 'sparkles';
  ALTER TABLE "products" ADD COLUMN "overview_intro" varchar;
  ALTER TABLE "products" ADD COLUMN "product_sheet_title" varchar DEFAULT 'Product Sheet';
  ALTER TABLE "products" ADD COLUMN "product_sheet_description" varchar;
  ALTER TABLE "products" ADD COLUMN "product_sheet_file_id" integer;
  ALTER TABLE "_products_v_version_benefits" ADD COLUMN "icon" "enum__products_v_version_benefits_icon" DEFAULT 'sparkles';
  ALTER TABLE "_products_v_version_features" ADD COLUMN "icon" "enum__products_v_version_features_icon" DEFAULT 'sparkles';
  ALTER TABLE "_products_v" ADD COLUMN "version_overview_intro" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_product_sheet_title" varchar DEFAULT 'Product Sheet';
  ALTER TABLE "_products_v" ADD COLUMN "version_product_sheet_description" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_product_sheet_file_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "insights_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "documents_id" integer;
  ALTER TABLE "products_overview_highlights" ADD CONSTRAINT "products_overview_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_overview_highlights" ADD CONSTRAINT "_products_v_version_overview_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_file_id_documents_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights_rels" ADD CONSTRAINT "insights_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_rels" ADD CONSTRAINT "insights_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_rels" ADD CONSTRAINT "insights_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_parent_id_insights_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."insights"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_file_id_documents_id_fk" FOREIGN KEY ("version_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v_rels" ADD CONSTRAINT "_insights_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_rels" ADD CONSTRAINT "_insights_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_rels" ADD CONSTRAINT "_insights_v_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "products_overview_highlights_order_idx" ON "products_overview_highlights" USING btree ("_order");
  CREATE INDEX "products_overview_highlights_parent_id_idx" ON "products_overview_highlights" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_overview_highlights_order_idx" ON "_products_v_version_overview_highlights" USING btree ("_order");
  CREATE INDEX "_products_v_version_overview_highlights_parent_id_idx" ON "_products_v_version_overview_highlights" USING btree ("_parent_id");
  CREATE INDEX "insights_cover_idx" ON "insights" USING btree ("cover_id");
  CREATE INDEX "insights_file_idx" ON "insights" USING btree ("file_id");
  CREATE UNIQUE INDEX "insights_slug_idx" ON "insights" USING btree ("slug");
  CREATE INDEX "insights_updated_at_idx" ON "insights" USING btree ("updated_at");
  CREATE INDEX "insights_created_at_idx" ON "insights" USING btree ("created_at");
  CREATE INDEX "insights__status_idx" ON "insights" USING btree ("_status");
  CREATE INDEX "insights_rels_order_idx" ON "insights_rels" USING btree ("order");
  CREATE INDEX "insights_rels_parent_idx" ON "insights_rels" USING btree ("parent_id");
  CREATE INDEX "insights_rels_path_idx" ON "insights_rels" USING btree ("path");
  CREATE INDEX "insights_rels_products_id_idx" ON "insights_rels" USING btree ("products_id");
  CREATE INDEX "insights_rels_solutions_id_idx" ON "insights_rels" USING btree ("solutions_id");
  CREATE INDEX "_insights_v_parent_idx" ON "_insights_v" USING btree ("parent_id");
  CREATE INDEX "_insights_v_version_version_cover_idx" ON "_insights_v" USING btree ("version_cover_id");
  CREATE INDEX "_insights_v_version_version_file_idx" ON "_insights_v" USING btree ("version_file_id");
  CREATE INDEX "_insights_v_version_version_slug_idx" ON "_insights_v" USING btree ("version_slug");
  CREATE INDEX "_insights_v_version_version_updated_at_idx" ON "_insights_v" USING btree ("version_updated_at");
  CREATE INDEX "_insights_v_version_version_created_at_idx" ON "_insights_v" USING btree ("version_created_at");
  CREATE INDEX "_insights_v_version_version__status_idx" ON "_insights_v" USING btree ("version__status");
  CREATE INDEX "_insights_v_created_at_idx" ON "_insights_v" USING btree ("created_at");
  CREATE INDEX "_insights_v_updated_at_idx" ON "_insights_v" USING btree ("updated_at");
  CREATE INDEX "_insights_v_latest_idx" ON "_insights_v" USING btree ("latest");
  CREATE INDEX "_insights_v_rels_order_idx" ON "_insights_v_rels" USING btree ("order");
  CREATE INDEX "_insights_v_rels_parent_idx" ON "_insights_v_rels" USING btree ("parent_id");
  CREATE INDEX "_insights_v_rels_path_idx" ON "_insights_v_rels" USING btree ("path");
  CREATE INDEX "_insights_v_rels_products_id_idx" ON "_insights_v_rels" USING btree ("products_id");
  CREATE INDEX "_insights_v_rels_solutions_id_idx" ON "_insights_v_rels" USING btree ("solutions_id");
  CREATE INDEX "partners_logo_idx" ON "partners" USING btree ("logo_id");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  ALTER TABLE "products" ADD CONSTRAINT "products_product_sheet_file_id_documents_id_fk" FOREIGN KEY ("product_sheet_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_product_sheet_file_id_documents_id_fk" FOREIGN KEY ("version_product_sheet_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_insights_fk" FOREIGN KEY ("insights_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_product_sheet_product_sheet_file_idx" ON "products" USING btree ("product_sheet_file_id");
  CREATE INDEX "_products_v_version_product_sheet_version_product_sheet__idx" ON "_products_v" USING btree ("version_product_sheet_file_id");
  CREATE INDEX "payload_locked_documents_rels_insights_id_idx" ON "payload_locked_documents_rels" USING btree ("insights_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");
  ALTER TABLE "products" DROP COLUMN "challenge_intro";
  ALTER TABLE "products" DROP COLUMN "approach_intro";
  ALTER TABLE "_products_v" DROP COLUMN "version_challenge_intro";
  ALTER TABLE "_products_v" DROP COLUMN "version_approach_intro";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "products_challenge_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "products_approach_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "_products_v_version_challenge_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_approach_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "products_overview_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_overview_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "partners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "documents" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_overview_highlights" CASCADE;
  DROP TABLE "_products_v_version_overview_highlights" CASCADE;
  DROP TABLE "insights" CASCADE;
  DROP TABLE "insights_rels" CASCADE;
  DROP TABLE "_insights_v" CASCADE;
  DROP TABLE "_insights_v_rels" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "documents" CASCADE;
  ALTER TABLE "products" DROP CONSTRAINT "products_product_sheet_file_id_documents_id_fk";
  
  ALTER TABLE "_products_v" DROP CONSTRAINT "_products_v_version_product_sheet_file_id_documents_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_insights_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_partners_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_documents_fk";
  
  DROP INDEX "products_product_sheet_product_sheet_file_idx";
  DROP INDEX "_products_v_version_product_sheet_version_product_sheet__idx";
  DROP INDEX "payload_locked_documents_rels_insights_id_idx";
  DROP INDEX "payload_locked_documents_rels_partners_id_idx";
  DROP INDEX "payload_locked_documents_rels_documents_id_idx";
  ALTER TABLE "products" ADD COLUMN "challenge_intro" varchar;
  ALTER TABLE "products" ADD COLUMN "approach_intro" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_challenge_intro" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_approach_intro" varchar;
  ALTER TABLE "products_challenge_points" ADD CONSTRAINT "products_challenge_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_approach_steps" ADD CONSTRAINT "products_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_challenge_points" ADD CONSTRAINT "_products_v_version_challenge_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_approach_steps" ADD CONSTRAINT "_products_v_version_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_challenge_points_order_idx" ON "products_challenge_points" USING btree ("_order");
  CREATE INDEX "products_challenge_points_parent_id_idx" ON "products_challenge_points" USING btree ("_parent_id");
  CREATE INDEX "products_approach_steps_order_idx" ON "products_approach_steps" USING btree ("_order");
  CREATE INDEX "products_approach_steps_parent_id_idx" ON "products_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_challenge_points_order_idx" ON "_products_v_version_challenge_points" USING btree ("_order");
  CREATE INDEX "_products_v_version_challenge_points_parent_id_idx" ON "_products_v_version_challenge_points" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_approach_steps_order_idx" ON "_products_v_version_approach_steps" USING btree ("_order");
  CREATE INDEX "_products_v_version_approach_steps_parent_id_idx" ON "_products_v_version_approach_steps" USING btree ("_parent_id");
  ALTER TABLE "solutions_benefits" DROP COLUMN "icon";
  ALTER TABLE "solutions_features" DROP COLUMN "icon";
  ALTER TABLE "_solutions_v_version_benefits" DROP COLUMN "icon";
  ALTER TABLE "_solutions_v_version_features" DROP COLUMN "icon";
  ALTER TABLE "products_features" DROP COLUMN "icon";
  ALTER TABLE "products_benefits" DROP COLUMN "icon";
  ALTER TABLE "products" DROP COLUMN "overview_intro";
  ALTER TABLE "products" DROP COLUMN "product_sheet_title";
  ALTER TABLE "products" DROP COLUMN "product_sheet_description";
  ALTER TABLE "products" DROP COLUMN "product_sheet_file_id";
  ALTER TABLE "_products_v_version_features" DROP COLUMN "icon";
  ALTER TABLE "_products_v_version_benefits" DROP COLUMN "icon";
  ALTER TABLE "_products_v" DROP COLUMN "version_overview_intro";
  ALTER TABLE "_products_v" DROP COLUMN "version_product_sheet_title";
  ALTER TABLE "_products_v" DROP COLUMN "version_product_sheet_description";
  ALTER TABLE "_products_v" DROP COLUMN "version_product_sheet_file_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "insights_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "partners_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "documents_id";
  DROP TYPE "public"."enum_solutions_benefits_icon";
  DROP TYPE "public"."enum_solutions_features_icon";
  DROP TYPE "public"."enum__solutions_v_version_benefits_icon";
  DROP TYPE "public"."enum__solutions_v_version_features_icon";
  DROP TYPE "public"."enum_products_features_icon";
  DROP TYPE "public"."enum_products_benefits_icon";
  DROP TYPE "public"."enum__products_v_version_features_icon";
  DROP TYPE "public"."enum__products_v_version_benefits_icon";
  DROP TYPE "public"."enum_insights_type";
  DROP TYPE "public"."enum_insights_status";
  DROP TYPE "public"."enum__insights_v_version_type";
  DROP TYPE "public"."enum__insights_v_version_status";
  DROP TYPE "public"."enum_partners_category";`)
}
