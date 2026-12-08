import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_navigation_items_path" AS ENUM('/', '#services', '#contact', '/products', '/fodder', '/cop17', '/news', '/about', '/about#advisors', '/contact');
  CREATE TYPE "public"."enum_navigation_footer_items_path" AS ENUM('/', '#services', '#contact', '/products', '/fodder', '/cop17', '/news', '/about', '/about#advisors', '/contact');
  ALTER TABLE "products" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "navigation_items" ALTER COLUMN "path" SET DATA TYPE "public"."enum_navigation_items_path" USING "path"::"public"."enum_navigation_items_path";
  ALTER TABLE "navigation_footer_items" ALTER COLUMN "path" SET DATA TYPE "public"."enum_navigation_footer_items_path" USING "path"::"public"."enum_navigation_footer_items_path";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "navigation_items" ALTER COLUMN "path" SET DATA TYPE varchar;
  ALTER TABLE "navigation_footer_items" ALTER COLUMN "path" SET DATA TYPE varchar;
  DROP TYPE "public"."enum_navigation_items_path";
  DROP TYPE "public"."enum_navigation_footer_items_path";`)
}
