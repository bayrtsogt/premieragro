import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_statement_cards_href" AS ENUM('/', '#services', '#contact', '/products', '/fodder', '/cop17', '/news', '/about', '/about#advisors', '/contact');
  CREATE TYPE "public"."enum_home_hero_cta_href" AS ENUM('/', '#services', '#contact', '/products', '/fodder', '/cop17', '/news', '/about', '/about#advisors', '/contact');
  CREATE TYPE "public"."enum_products_page_package_cta_href" AS ENUM('/', '#services', '#contact', '/products', '/fodder', '/cop17', '/news', '/about', '/about#advisors', '/contact');
  ALTER TABLE "home_statement_cards" ALTER COLUMN "href" SET DEFAULT '/products'::"public"."enum_home_statement_cards_href";
  ALTER TABLE "home_statement_cards" ALTER COLUMN "href" SET DATA TYPE "public"."enum_home_statement_cards_href" USING "href"::"public"."enum_home_statement_cards_href";
  ALTER TABLE "home" ALTER COLUMN "hero_cta_href" SET DEFAULT '#contact'::"public"."enum_home_hero_cta_href";
  ALTER TABLE "home" ALTER COLUMN "hero_cta_href" SET DATA TYPE "public"."enum_home_hero_cta_href" USING "hero_cta_href"::"public"."enum_home_hero_cta_href";
  ALTER TABLE "products_page" ALTER COLUMN "package_cta_href" SET DEFAULT '/fodder'::"public"."enum_products_page_package_cta_href";
  ALTER TABLE "products_page" ALTER COLUMN "package_cta_href" SET DATA TYPE "public"."enum_products_page_package_cta_href" USING "package_cta_href"::"public"."enum_products_page_package_cta_href";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_statement_cards" ALTER COLUMN "href" SET DATA TYPE varchar;
  ALTER TABLE "home_statement_cards" ALTER COLUMN "href" DROP DEFAULT;
  ALTER TABLE "home" ALTER COLUMN "hero_cta_href" SET DATA TYPE varchar;
  ALTER TABLE "home" ALTER COLUMN "hero_cta_href" SET DEFAULT '#contact';
  ALTER TABLE "products_page" ALTER COLUMN "package_cta_href" SET DATA TYPE varchar;
  ALTER TABLE "products_page" ALTER COLUMN "package_cta_href" SET DEFAULT '/fodder';
  DROP TYPE "public"."enum_home_statement_cards_href";
  DROP TYPE "public"."enum_home_hero_cta_href";
  DROP TYPE "public"."enum_products_page_package_cta_href";`)
}
