import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "solutions_challenge_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "solutions_approach_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "solutions_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "_solutions_v_version_challenge_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solutions_v_version_approach_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solutions_v_version_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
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
  
  CREATE TABLE "products_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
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
  
  CREATE TABLE "_products_v_version_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "site_settings" ALTER COLUMN "hero_subtitle" SET DEFAULT 'Zenovant Technologies builds the platforms, pipelines and intelligence that turn scattered data into decisions — at any scale.';
  ALTER TABLE "site_settings" ALTER COLUMN "email" SET DEFAULT 'hello@zenovant.com';
  ALTER TABLE "solutions" ADD COLUMN "challenge_intro" varchar;
  ALTER TABLE "solutions" ADD COLUMN "approach_intro" varchar;
  ALTER TABLE "_solutions_v" ADD COLUMN "version_challenge_intro" varchar;
  ALTER TABLE "_solutions_v" ADD COLUMN "version_approach_intro" varchar;
  ALTER TABLE "products" ADD COLUMN "challenge_intro" varchar;
  ALTER TABLE "products" ADD COLUMN "approach_intro" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_challenge_intro" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_approach_intro" varchar;
  ALTER TABLE "solutions_challenge_points" ADD CONSTRAINT "solutions_challenge_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_approach_steps" ADD CONSTRAINT "solutions_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_benefits" ADD CONSTRAINT "solutions_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_version_challenge_points" ADD CONSTRAINT "_solutions_v_version_challenge_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_version_approach_steps" ADD CONSTRAINT "_solutions_v_version_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_version_benefits" ADD CONSTRAINT "_solutions_v_version_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_challenge_points" ADD CONSTRAINT "products_challenge_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_approach_steps" ADD CONSTRAINT "products_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_benefits" ADD CONSTRAINT "products_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_challenge_points" ADD CONSTRAINT "_products_v_version_challenge_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_approach_steps" ADD CONSTRAINT "_products_v_version_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_benefits" ADD CONSTRAINT "_products_v_version_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "solutions_challenge_points_order_idx" ON "solutions_challenge_points" USING btree ("_order");
  CREATE INDEX "solutions_challenge_points_parent_id_idx" ON "solutions_challenge_points" USING btree ("_parent_id");
  CREATE INDEX "solutions_approach_steps_order_idx" ON "solutions_approach_steps" USING btree ("_order");
  CREATE INDEX "solutions_approach_steps_parent_id_idx" ON "solutions_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "solutions_benefits_order_idx" ON "solutions_benefits" USING btree ("_order");
  CREATE INDEX "solutions_benefits_parent_id_idx" ON "solutions_benefits" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_version_challenge_points_order_idx" ON "_solutions_v_version_challenge_points" USING btree ("_order");
  CREATE INDEX "_solutions_v_version_challenge_points_parent_id_idx" ON "_solutions_v_version_challenge_points" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_version_approach_steps_order_idx" ON "_solutions_v_version_approach_steps" USING btree ("_order");
  CREATE INDEX "_solutions_v_version_approach_steps_parent_id_idx" ON "_solutions_v_version_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_version_benefits_order_idx" ON "_solutions_v_version_benefits" USING btree ("_order");
  CREATE INDEX "_solutions_v_version_benefits_parent_id_idx" ON "_solutions_v_version_benefits" USING btree ("_parent_id");
  CREATE INDEX "products_challenge_points_order_idx" ON "products_challenge_points" USING btree ("_order");
  CREATE INDEX "products_challenge_points_parent_id_idx" ON "products_challenge_points" USING btree ("_parent_id");
  CREATE INDEX "products_approach_steps_order_idx" ON "products_approach_steps" USING btree ("_order");
  CREATE INDEX "products_approach_steps_parent_id_idx" ON "products_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "products_benefits_order_idx" ON "products_benefits" USING btree ("_order");
  CREATE INDEX "products_benefits_parent_id_idx" ON "products_benefits" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_challenge_points_order_idx" ON "_products_v_version_challenge_points" USING btree ("_order");
  CREATE INDEX "_products_v_version_challenge_points_parent_id_idx" ON "_products_v_version_challenge_points" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_approach_steps_order_idx" ON "_products_v_version_approach_steps" USING btree ("_order");
  CREATE INDEX "_products_v_version_approach_steps_parent_id_idx" ON "_products_v_version_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_benefits_order_idx" ON "_products_v_version_benefits" USING btree ("_order");
  CREATE INDEX "_products_v_version_benefits_parent_id_idx" ON "_products_v_version_benefits" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "solutions_challenge_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_solutions_v_version_challenge_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_solutions_v_version_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_solutions_v_version_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_challenge_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_challenge_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_benefits" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "solutions_challenge_points" CASCADE;
  DROP TABLE "solutions_approach_steps" CASCADE;
  DROP TABLE "solutions_benefits" CASCADE;
  DROP TABLE "_solutions_v_version_challenge_points" CASCADE;
  DROP TABLE "_solutions_v_version_approach_steps" CASCADE;
  DROP TABLE "_solutions_v_version_benefits" CASCADE;
  DROP TABLE "products_challenge_points" CASCADE;
  DROP TABLE "products_approach_steps" CASCADE;
  DROP TABLE "products_benefits" CASCADE;
  DROP TABLE "_products_v_version_challenge_points" CASCADE;
  DROP TABLE "_products_v_version_approach_steps" CASCADE;
  DROP TABLE "_products_v_version_benefits" CASCADE;
  ALTER TABLE "site_settings" ALTER COLUMN "hero_subtitle" SET DEFAULT 'Zentrea Lab builds the platforms, pipelines and intelligence that turn scattered data into decisions — at any scale.';
  ALTER TABLE "site_settings" ALTER COLUMN "email" SET DEFAULT 'hello@zentrealab.com';
  ALTER TABLE "solutions" DROP COLUMN "challenge_intro";
  ALTER TABLE "solutions" DROP COLUMN "approach_intro";
  ALTER TABLE "_solutions_v" DROP COLUMN "version_challenge_intro";
  ALTER TABLE "_solutions_v" DROP COLUMN "version_approach_intro";
  ALTER TABLE "products" DROP COLUMN "challenge_intro";
  ALTER TABLE "products" DROP COLUMN "approach_intro";
  ALTER TABLE "_products_v" DROP COLUMN "version_challenge_intro";
  ALTER TABLE "_products_v" DROP COLUMN "version_approach_intro";`)
}
