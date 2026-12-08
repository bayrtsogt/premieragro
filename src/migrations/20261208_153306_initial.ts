import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('mn', 'en', 'zh');
  CREATE TYPE "public"."enum_news_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_v_published_locale" AS ENUM('mn', 'en', 'zh');
  CREATE TYPE "public"."enum_products_category" AS ENUM('feed', 'seed');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('mn', 'en', 'zh');
  CREATE TYPE "public"."enum_products_page_package_items_icon" AS ENUM('award', 'book-open', 'clipboard-list', 'user-check', 'shield-check', 'calendar-days', 'sprout', 'droplets', 'leaf', 'truck');
  CREATE TYPE "public"."enum_fodder_watch_items_icon" AS ENUM('award', 'book-open', 'clipboard-list', 'user-check', 'shield-check', 'calendar-days', 'sprout', 'droplets', 'leaf', 'truck');
  CREATE TYPE "public"."enum_navigation_items_type" AS ENUM('path', 'page', 'external');
  CREATE TYPE "public"."enum_navigation_footer_items_type" AS ENUM('path', 'page', 'external');
  CREATE TABLE "news" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"cover_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_news_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "news_locales" (
  	"title" varchar,
  	"category" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_news_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_cover_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__news_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__news_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_news_v_locales" (
  	"version_title" varchar,
  	"version_category" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"category" "enum_products_category" DEFAULT 'feed' NOT NULL,
  	"image_id" integer NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_locales" (
  	"title" varchar NOT NULL,
  	"badge" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"cover_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"eyebrow" varchar,
  	"lede" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_cover_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_eyebrow" varchar,
  	"version_lede" varchar,
  	"version_content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"source_path" varchar,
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
  	"focal_y" numeric,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"message" varchar NOT NULL,
  	"locale" varchar,
  	"handled" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"news_id" integer,
  	"products_id" integer,
  	"pages_id" integer,
  	"media_id" integer,
  	"messages_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric NOT NULL,
  	"suffix" varchar
  );
  
  CREATE TABLE "home_hero_stats_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_statement_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "home_statement_lines_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_statement_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "home_statement_cards_locales" (
  	"category" varchar,
  	"heading" varchar,
  	"desc" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "home_services_locales" (
  	"heading" varchar NOT NULL,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_consultants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "home_consultants_locales" (
  	"name" varchar NOT NULL,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_cta_href" varchar DEFAULT '#contact',
  	"hero_video_id" integer,
  	"director_photo_id" integer,
  	"show_news" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_locales" (
  	"hero_kicker" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_sub" varchar,
  	"hero_cta" varchar,
  	"clients_caption" varchar,
  	"statement_lede" varchar,
  	"services_heading" varchar,
  	"services_intro" varchar,
  	"team_heading" varchar,
  	"team_intro" varchar,
  	"director_name" varchar,
  	"director_role" varchar,
  	"director_bio" varchar,
  	"team_highlight" varchar,
  	"consultants_heading" varchar,
  	"news_heading" varchar,
  	"news_intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "products_page_package_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_products_page_package_items_icon" DEFAULT 'award'
  );
  
  CREATE TABLE "products_page_package_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"package_cta_href" varchar DEFAULT '/fodder',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "products_page_locales" (
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lede" varchar,
  	"package_heading" varchar,
  	"package_lead" varchar,
  	"package_cta" varchar,
  	"chip_all" varchar,
  	"chip_feed" varchar,
  	"chip_seed" varchar,
  	"back_label" varchar,
  	"quote_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "fodder_stat_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "fodder_stat_row_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "fodder_about_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "fodder_about_paragraphs_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "fodder_crops" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "fodder_crops_locales" (
  	"name" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "fodder_watch_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_fodder_watch_items_icon" DEFAULT 'award'
  );
  
  CREATE TABLE "fodder_watch_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "fodder_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "fodder_steps_locales" (
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "fodder_videos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"youtube_id" varchar NOT NULL
  );
  
  CREATE TABLE "fodder_videos_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "fodder" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"channel_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "fodder_locales" (
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lede" varchar,
  	"stat_figure" varchar,
  	"stat_label" varchar,
  	"stat_supporting" varchar,
  	"about_heading" varchar,
  	"quote" varchar,
  	"crops_heading" varchar,
  	"crops_intro" varchar,
  	"watch_heading" varchar,
  	"steps_heading" varchar,
  	"videos_heading" varchar,
  	"videos_intro" varchar,
  	"channel_label" varchar,
  	"contact_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "cop17_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cop17_facts_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cop17_prose_a_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cop17_prose_a_paragraphs_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cop17_videos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"facebook_url" varchar,
  	"youtube_id" varchar
  );
  
  CREATE TABLE "cop17_prose_b_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cop17_prose_b_paragraphs_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cop17" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "cop17_locales" (
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lede" varchar,
  	"facts_heading" varchar,
  	"prose_a_heading" varchar,
  	"videos_heading" varchar,
  	"videos_intro" varchar,
  	"coming_soon" varchar,
  	"prose_b_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "about_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_stats_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_director_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_director_message_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_advisors_credentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_advisors_credentials_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_advisors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_advisors_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_fodder_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_fodder_paragraphs_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_fodder_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_fodder_stats_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_client_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_client_groups_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_client_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_client_groups_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_partnerships" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_partnerships_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"director_photo_id" integer,
  	"fodder_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_locales" (
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lede" varchar,
  	"intro_heading" varchar,
  	"intro_body" varchar,
  	"director_name" varchar,
  	"director_role" varchar,
  	"advisors_heading" varchar,
  	"fodder_heading" varchar,
  	"clients_heading" varchar,
  	"clients_intro" varchar,
  	"partnerships_heading" varchar,
  	"cta_heading" varchar,
  	"cta_lede" varchar,
  	"cta_button" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_page_locales" (
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lede" varchar,
  	"info_heading" varchar,
  	"form_heading" varchar,
  	"form_intro" varchar,
  	"label_name" varchar,
  	"label_email" varchar,
  	"label_phone" varchar,
  	"label_message" varchar,
  	"submit" varchar,
  	"quote_prefill" varchar,
  	"success_message" varchar,
  	"error_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "news_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "news_page_locales" (
  	"hero_eyebrow" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_lede" varchar,
  	"read_more" varchar,
  	"back_label" varchar,
  	"empty_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_items_type" DEFAULT 'path',
  	"path" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "navigation_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_footer_items_type" DEFAULT 'path',
  	"path" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "navigation_footer_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_light_id" integer,
  	"logo_colour_id" integer
  );
  
  CREATE TABLE "settings_clients_locales" (
  	"name" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_mark_id" integer,
  	"phone" varchar,
  	"phone_href" varchar,
  	"email" varchar,
  	"facebook_url" varchar,
  	"messenger_url" varchar,
  	"facebook_page_id" varchar,
  	"membership_logo_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_locales" (
  	"logo_id" integer,
  	"brand_sub" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"address" varchar,
  	"address_label" varchar,
  	"phone_label" varchar,
  	"email_label" varchar,
  	"facebook_label" varchar,
  	"messenger_label" varchar,
  	"contact_heading" varchar,
  	"contact_lede" varchar,
  	"email_button" varchar,
  	"membership_label" varchar,
  	"membership_text" varchar,
  	"copyright" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "news" ADD CONSTRAINT "news_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_locales" ADD CONSTRAINT "news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_parent_id_news_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v_locales" ADD CONSTRAINT "_news_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_locales" ADD CONSTRAINT "products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_messages_fk" FOREIGN KEY ("messages_id") REFERENCES "public"."messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_hero_stats" ADD CONSTRAINT "home_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_hero_stats_locales" ADD CONSTRAINT "home_hero_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_hero_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_statement_lines" ADD CONSTRAINT "home_statement_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_statement_lines_locales" ADD CONSTRAINT "home_statement_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_statement_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_statement_cards" ADD CONSTRAINT "home_statement_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_statement_cards" ADD CONSTRAINT "home_statement_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_statement_cards_locales" ADD CONSTRAINT "home_statement_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_statement_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_services" ADD CONSTRAINT "home_services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_services" ADD CONSTRAINT "home_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_services_locales" ADD CONSTRAINT "home_services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_consultants" ADD CONSTRAINT "home_consultants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_consultants_locales" ADD CONSTRAINT "home_consultants_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_consultants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_video_id_media_id_fk" FOREIGN KEY ("hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_director_photo_id_media_id_fk" FOREIGN KEY ("director_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_locales" ADD CONSTRAINT "home_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_page_package_items" ADD CONSTRAINT "products_page_package_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_page_package_items_locales" ADD CONSTRAINT "products_page_package_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_page_package_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_page_locales" ADD CONSTRAINT "products_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_stat_row" ADD CONSTRAINT "fodder_stat_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_stat_row_locales" ADD CONSTRAINT "fodder_stat_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder_stat_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_about_paragraphs" ADD CONSTRAINT "fodder_about_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_about_paragraphs_locales" ADD CONSTRAINT "fodder_about_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder_about_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_crops" ADD CONSTRAINT "fodder_crops_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fodder_crops" ADD CONSTRAINT "fodder_crops_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_crops_locales" ADD CONSTRAINT "fodder_crops_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder_crops"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_watch_items" ADD CONSTRAINT "fodder_watch_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_watch_items_locales" ADD CONSTRAINT "fodder_watch_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder_watch_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_steps" ADD CONSTRAINT "fodder_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fodder_steps" ADD CONSTRAINT "fodder_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_steps_locales" ADD CONSTRAINT "fodder_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_videos" ADD CONSTRAINT "fodder_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_videos_locales" ADD CONSTRAINT "fodder_videos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder_videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fodder_locales" ADD CONSTRAINT "fodder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fodder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_facts" ADD CONSTRAINT "cop17_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_facts_locales" ADD CONSTRAINT "cop17_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_prose_a_paragraphs" ADD CONSTRAINT "cop17_prose_a_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_prose_a_paragraphs_locales" ADD CONSTRAINT "cop17_prose_a_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17_prose_a_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_videos" ADD CONSTRAINT "cop17_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_prose_b_paragraphs" ADD CONSTRAINT "cop17_prose_b_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_prose_b_paragraphs_locales" ADD CONSTRAINT "cop17_prose_b_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17_prose_b_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cop17_locales" ADD CONSTRAINT "cop17_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cop17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_stats" ADD CONSTRAINT "about_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_stats_locales" ADD CONSTRAINT "about_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_director_message" ADD CONSTRAINT "about_director_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_director_message_locales" ADD CONSTRAINT "about_director_message_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_director_message"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_advisors_credentials" ADD CONSTRAINT "about_advisors_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_advisors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_advisors_credentials_locales" ADD CONSTRAINT "about_advisors_credentials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_advisors_credentials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_advisors" ADD CONSTRAINT "about_advisors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_advisors_locales" ADD CONSTRAINT "about_advisors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_advisors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_fodder_paragraphs" ADD CONSTRAINT "about_fodder_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_fodder_paragraphs_locales" ADD CONSTRAINT "about_fodder_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_fodder_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_fodder_stats" ADD CONSTRAINT "about_fodder_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_fodder_stats_locales" ADD CONSTRAINT "about_fodder_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_fodder_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_client_groups_items" ADD CONSTRAINT "about_client_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_client_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_client_groups_items_locales" ADD CONSTRAINT "about_client_groups_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_client_groups_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_client_groups" ADD CONSTRAINT "about_client_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_client_groups_locales" ADD CONSTRAINT "about_client_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_client_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_partnerships" ADD CONSTRAINT "about_partnerships_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_partnerships_locales" ADD CONSTRAINT "about_partnerships_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_partnerships"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_director_photo_id_media_id_fk" FOREIGN KEY ("director_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_fodder_image_id_media_id_fk" FOREIGN KEY ("fodder_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_locales" ADD CONSTRAINT "about_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_locales" ADD CONSTRAINT "contact_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_page_locales" ADD CONSTRAINT "news_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_locales" ADD CONSTRAINT "navigation_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_items" ADD CONSTRAINT "navigation_footer_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_footer_items" ADD CONSTRAINT "navigation_footer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_items_locales" ADD CONSTRAINT "navigation_footer_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_clients" ADD CONSTRAINT "settings_clients_logo_light_id_media_id_fk" FOREIGN KEY ("logo_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_clients" ADD CONSTRAINT "settings_clients_logo_colour_id_media_id_fk" FOREIGN KEY ("logo_colour_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_clients" ADD CONSTRAINT "settings_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_clients_locales" ADD CONSTRAINT "settings_clients_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings_clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_logo_mark_id_media_id_fk" FOREIGN KEY ("logo_mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_membership_logo_id_media_id_fk" FOREIGN KEY ("membership_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_locales" ADD CONSTRAINT "settings_locales_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_locales" ADD CONSTRAINT "settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "news_slug_idx" ON "news" USING btree ("slug");
  CREATE INDEX "news_cover_idx" ON "news" USING btree ("cover_id");
  CREATE INDEX "news_updated_at_idx" ON "news" USING btree ("updated_at");
  CREATE INDEX "news_created_at_idx" ON "news" USING btree ("created_at");
  CREATE INDEX "news__status_idx" ON "news" USING btree ("_status");
  CREATE UNIQUE INDEX "news_locales_locale_parent_id_unique" ON "news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "news_locales_parent_id_idx" ON "news_locales" USING btree ("_parent_id");
  CREATE INDEX "_news_v_parent_idx" ON "_news_v" USING btree ("parent_id");
  CREATE INDEX "_news_v_version_version_slug_idx" ON "_news_v" USING btree ("version_slug");
  CREATE INDEX "_news_v_version_version_cover_idx" ON "_news_v" USING btree ("version_cover_id");
  CREATE INDEX "_news_v_version_version_updated_at_idx" ON "_news_v" USING btree ("version_updated_at");
  CREATE INDEX "_news_v_version_version_created_at_idx" ON "_news_v" USING btree ("version_created_at");
  CREATE INDEX "_news_v_version_version__status_idx" ON "_news_v" USING btree ("version__status");
  CREATE INDEX "_news_v_created_at_idx" ON "_news_v" USING btree ("created_at");
  CREATE INDEX "_news_v_updated_at_idx" ON "_news_v" USING btree ("updated_at");
  CREATE INDEX "_news_v_snapshot_idx" ON "_news_v" USING btree ("snapshot");
  CREATE INDEX "_news_v_published_locale_idx" ON "_news_v" USING btree ("published_locale");
  CREATE INDEX "_news_v_latest_idx" ON "_news_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_news_v_locales_locale_parent_id_unique" ON "_news_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_news_v_locales_parent_id_idx" ON "_news_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE INDEX "products_image_idx" ON "products" USING btree ("image_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE UNIQUE INDEX "products_locales_locale_parent_id_unique" ON "products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_locales_parent_id_idx" ON "products_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_cover_idx" ON "pages" USING btree ("cover_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_cover_idx" ON "_pages_v" USING btree ("version_cover_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "media_source_path_idx" ON "media" USING btree ("source_path");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "messages_updated_at_idx" ON "messages" USING btree ("updated_at");
  CREATE INDEX "messages_created_at_idx" ON "messages" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_news_id_idx" ON "payload_locked_documents_rels" USING btree ("news_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("messages_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_hero_stats_order_idx" ON "home_hero_stats" USING btree ("_order");
  CREATE INDEX "home_hero_stats_parent_id_idx" ON "home_hero_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_hero_stats_locales_locale_parent_id_unique" ON "home_hero_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_hero_stats_locales_parent_id_idx" ON "home_hero_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "home_statement_lines_order_idx" ON "home_statement_lines" USING btree ("_order");
  CREATE INDEX "home_statement_lines_parent_id_idx" ON "home_statement_lines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_statement_lines_locales_locale_parent_id_unique" ON "home_statement_lines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_statement_lines_locales_parent_id_idx" ON "home_statement_lines_locales" USING btree ("_parent_id");
  CREATE INDEX "home_statement_cards_order_idx" ON "home_statement_cards" USING btree ("_order");
  CREATE INDEX "home_statement_cards_parent_id_idx" ON "home_statement_cards" USING btree ("_parent_id");
  CREATE INDEX "home_statement_cards_image_idx" ON "home_statement_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "home_statement_cards_locales_locale_parent_id_unique" ON "home_statement_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_statement_cards_locales_parent_id_idx" ON "home_statement_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "home_services_order_idx" ON "home_services" USING btree ("_order");
  CREATE INDEX "home_services_parent_id_idx" ON "home_services" USING btree ("_parent_id");
  CREATE INDEX "home_services_image_idx" ON "home_services" USING btree ("image_id");
  CREATE UNIQUE INDEX "home_services_locales_locale_parent_id_unique" ON "home_services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_services_locales_parent_id_idx" ON "home_services_locales" USING btree ("_parent_id");
  CREATE INDEX "home_consultants_order_idx" ON "home_consultants" USING btree ("_order");
  CREATE INDEX "home_consultants_parent_id_idx" ON "home_consultants" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_consultants_locales_locale_parent_id_unique" ON "home_consultants_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_consultants_locales_parent_id_idx" ON "home_consultants_locales" USING btree ("_parent_id");
  CREATE INDEX "home_hero_video_idx" ON "home" USING btree ("hero_video_id");
  CREATE INDEX "home_director_director_photo_idx" ON "home" USING btree ("director_photo_id");
  CREATE UNIQUE INDEX "home_locales_locale_parent_id_unique" ON "home_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_locales_parent_id_idx" ON "home_locales" USING btree ("_parent_id");
  CREATE INDEX "products_page_package_items_order_idx" ON "products_page_package_items" USING btree ("_order");
  CREATE INDEX "products_page_package_items_parent_id_idx" ON "products_page_package_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_page_package_items_locales_locale_parent_id_unique" ON "products_page_package_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_page_package_items_locales_parent_id_idx" ON "products_page_package_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_page_locales_locale_parent_id_unique" ON "products_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_page_locales_parent_id_idx" ON "products_page_locales" USING btree ("_parent_id");
  CREATE INDEX "fodder_stat_row_order_idx" ON "fodder_stat_row" USING btree ("_order");
  CREATE INDEX "fodder_stat_row_parent_id_idx" ON "fodder_stat_row" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "fodder_stat_row_locales_locale_parent_id_unique" ON "fodder_stat_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fodder_stat_row_locales_parent_id_idx" ON "fodder_stat_row_locales" USING btree ("_parent_id");
  CREATE INDEX "fodder_about_paragraphs_order_idx" ON "fodder_about_paragraphs" USING btree ("_order");
  CREATE INDEX "fodder_about_paragraphs_parent_id_idx" ON "fodder_about_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "fodder_about_paragraphs_locales_locale_parent_id_unique" ON "fodder_about_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fodder_about_paragraphs_locales_parent_id_idx" ON "fodder_about_paragraphs_locales" USING btree ("_parent_id");
  CREATE INDEX "fodder_crops_order_idx" ON "fodder_crops" USING btree ("_order");
  CREATE INDEX "fodder_crops_parent_id_idx" ON "fodder_crops" USING btree ("_parent_id");
  CREATE INDEX "fodder_crops_image_idx" ON "fodder_crops" USING btree ("image_id");
  CREATE UNIQUE INDEX "fodder_crops_locales_locale_parent_id_unique" ON "fodder_crops_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fodder_crops_locales_parent_id_idx" ON "fodder_crops_locales" USING btree ("_parent_id");
  CREATE INDEX "fodder_watch_items_order_idx" ON "fodder_watch_items" USING btree ("_order");
  CREATE INDEX "fodder_watch_items_parent_id_idx" ON "fodder_watch_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "fodder_watch_items_locales_locale_parent_id_unique" ON "fodder_watch_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fodder_watch_items_locales_parent_id_idx" ON "fodder_watch_items_locales" USING btree ("_parent_id");
  CREATE INDEX "fodder_steps_order_idx" ON "fodder_steps" USING btree ("_order");
  CREATE INDEX "fodder_steps_parent_id_idx" ON "fodder_steps" USING btree ("_parent_id");
  CREATE INDEX "fodder_steps_image_idx" ON "fodder_steps" USING btree ("image_id");
  CREATE UNIQUE INDEX "fodder_steps_locales_locale_parent_id_unique" ON "fodder_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fodder_steps_locales_parent_id_idx" ON "fodder_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "fodder_videos_order_idx" ON "fodder_videos" USING btree ("_order");
  CREATE INDEX "fodder_videos_parent_id_idx" ON "fodder_videos" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "fodder_videos_locales_locale_parent_id_unique" ON "fodder_videos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fodder_videos_locales_parent_id_idx" ON "fodder_videos_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "fodder_locales_locale_parent_id_unique" ON "fodder_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fodder_locales_parent_id_idx" ON "fodder_locales" USING btree ("_parent_id");
  CREATE INDEX "cop17_facts_order_idx" ON "cop17_facts" USING btree ("_order");
  CREATE INDEX "cop17_facts_parent_id_idx" ON "cop17_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cop17_facts_locales_locale_parent_id_unique" ON "cop17_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cop17_facts_locales_parent_id_idx" ON "cop17_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "cop17_prose_a_paragraphs_order_idx" ON "cop17_prose_a_paragraphs" USING btree ("_order");
  CREATE INDEX "cop17_prose_a_paragraphs_parent_id_idx" ON "cop17_prose_a_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cop17_prose_a_paragraphs_locales_locale_parent_id_unique" ON "cop17_prose_a_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cop17_prose_a_paragraphs_locales_parent_id_idx" ON "cop17_prose_a_paragraphs_locales" USING btree ("_parent_id");
  CREATE INDEX "cop17_videos_order_idx" ON "cop17_videos" USING btree ("_order");
  CREATE INDEX "cop17_videos_parent_id_idx" ON "cop17_videos" USING btree ("_parent_id");
  CREATE INDEX "cop17_prose_b_paragraphs_order_idx" ON "cop17_prose_b_paragraphs" USING btree ("_order");
  CREATE INDEX "cop17_prose_b_paragraphs_parent_id_idx" ON "cop17_prose_b_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cop17_prose_b_paragraphs_locales_locale_parent_id_unique" ON "cop17_prose_b_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cop17_prose_b_paragraphs_locales_parent_id_idx" ON "cop17_prose_b_paragraphs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cop17_locales_locale_parent_id_unique" ON "cop17_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cop17_locales_parent_id_idx" ON "cop17_locales" USING btree ("_parent_id");
  CREATE INDEX "about_stats_order_idx" ON "about_stats" USING btree ("_order");
  CREATE INDEX "about_stats_parent_id_idx" ON "about_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_stats_locales_locale_parent_id_unique" ON "about_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_stats_locales_parent_id_idx" ON "about_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "about_director_message_order_idx" ON "about_director_message" USING btree ("_order");
  CREATE INDEX "about_director_message_parent_id_idx" ON "about_director_message" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_director_message_locales_locale_parent_id_unique" ON "about_director_message_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_director_message_locales_parent_id_idx" ON "about_director_message_locales" USING btree ("_parent_id");
  CREATE INDEX "about_advisors_credentials_order_idx" ON "about_advisors_credentials" USING btree ("_order");
  CREATE INDEX "about_advisors_credentials_parent_id_idx" ON "about_advisors_credentials" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_advisors_credentials_locales_locale_parent_id_unique" ON "about_advisors_credentials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_advisors_credentials_locales_parent_id_idx" ON "about_advisors_credentials_locales" USING btree ("_parent_id");
  CREATE INDEX "about_advisors_order_idx" ON "about_advisors" USING btree ("_order");
  CREATE INDEX "about_advisors_parent_id_idx" ON "about_advisors" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_advisors_locales_locale_parent_id_unique" ON "about_advisors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_advisors_locales_parent_id_idx" ON "about_advisors_locales" USING btree ("_parent_id");
  CREATE INDEX "about_fodder_paragraphs_order_idx" ON "about_fodder_paragraphs" USING btree ("_order");
  CREATE INDEX "about_fodder_paragraphs_parent_id_idx" ON "about_fodder_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_fodder_paragraphs_locales_locale_parent_id_unique" ON "about_fodder_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_fodder_paragraphs_locales_parent_id_idx" ON "about_fodder_paragraphs_locales" USING btree ("_parent_id");
  CREATE INDEX "about_fodder_stats_order_idx" ON "about_fodder_stats" USING btree ("_order");
  CREATE INDEX "about_fodder_stats_parent_id_idx" ON "about_fodder_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_fodder_stats_locales_locale_parent_id_unique" ON "about_fodder_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_fodder_stats_locales_parent_id_idx" ON "about_fodder_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "about_client_groups_items_order_idx" ON "about_client_groups_items" USING btree ("_order");
  CREATE INDEX "about_client_groups_items_parent_id_idx" ON "about_client_groups_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_client_groups_items_locales_locale_parent_id_unique" ON "about_client_groups_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_client_groups_items_locales_parent_id_idx" ON "about_client_groups_items_locales" USING btree ("_parent_id");
  CREATE INDEX "about_client_groups_order_idx" ON "about_client_groups" USING btree ("_order");
  CREATE INDEX "about_client_groups_parent_id_idx" ON "about_client_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_client_groups_locales_locale_parent_id_unique" ON "about_client_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_client_groups_locales_parent_id_idx" ON "about_client_groups_locales" USING btree ("_parent_id");
  CREATE INDEX "about_partnerships_order_idx" ON "about_partnerships" USING btree ("_order");
  CREATE INDEX "about_partnerships_parent_id_idx" ON "about_partnerships" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_partnerships_locales_locale_parent_id_unique" ON "about_partnerships_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_partnerships_locales_parent_id_idx" ON "about_partnerships_locales" USING btree ("_parent_id");
  CREATE INDEX "about_director_photo_idx" ON "about" USING btree ("director_photo_id");
  CREATE INDEX "about_fodder_image_idx" ON "about" USING btree ("fodder_image_id");
  CREATE UNIQUE INDEX "about_locales_locale_parent_id_unique" ON "about_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_locales_parent_id_idx" ON "about_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contact_page_locales_locale_parent_id_unique" ON "contact_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contact_page_locales_parent_id_idx" ON "contact_page_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "news_page_locales_locale_parent_id_unique" ON "news_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "news_page_locales_parent_id_idx" ON "news_page_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_page_idx" ON "navigation_items" USING btree ("page_id");
  CREATE UNIQUE INDEX "navigation_items_locales_locale_parent_id_unique" ON "navigation_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_items_locales_parent_id_idx" ON "navigation_items_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_items_order_idx" ON "navigation_footer_items" USING btree ("_order");
  CREATE INDEX "navigation_footer_items_parent_id_idx" ON "navigation_footer_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_items_page_idx" ON "navigation_footer_items" USING btree ("page_id");
  CREATE UNIQUE INDEX "navigation_footer_items_locales_locale_parent_id_unique" ON "navigation_footer_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_footer_items_locales_parent_id_idx" ON "navigation_footer_items_locales" USING btree ("_parent_id");
  CREATE INDEX "settings_clients_order_idx" ON "settings_clients" USING btree ("_order");
  CREATE INDEX "settings_clients_parent_id_idx" ON "settings_clients" USING btree ("_parent_id");
  CREATE INDEX "settings_clients_logo_light_idx" ON "settings_clients" USING btree ("logo_light_id");
  CREATE INDEX "settings_clients_logo_colour_idx" ON "settings_clients" USING btree ("logo_colour_id");
  CREATE UNIQUE INDEX "settings_clients_locales_locale_parent_id_unique" ON "settings_clients_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "settings_clients_locales_parent_id_idx" ON "settings_clients_locales" USING btree ("_parent_id");
  CREATE INDEX "settings_logo_mark_idx" ON "settings" USING btree ("logo_mark_id");
  CREATE INDEX "settings_membership_logo_idx" ON "settings" USING btree ("membership_logo_id");
  CREATE INDEX "settings_logo_idx" ON "settings_locales" USING btree ("logo_id","_locale");
  CREATE UNIQUE INDEX "settings_locales_locale_parent_id_unique" ON "settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "settings_locales_parent_id_idx" ON "settings_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "news" CASCADE;
  DROP TABLE "news_locales" CASCADE;
  DROP TABLE "_news_v" CASCADE;
  DROP TABLE "_news_v_locales" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_locales" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "messages" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_hero_stats" CASCADE;
  DROP TABLE "home_hero_stats_locales" CASCADE;
  DROP TABLE "home_statement_lines" CASCADE;
  DROP TABLE "home_statement_lines_locales" CASCADE;
  DROP TABLE "home_statement_cards" CASCADE;
  DROP TABLE "home_statement_cards_locales" CASCADE;
  DROP TABLE "home_services" CASCADE;
  DROP TABLE "home_services_locales" CASCADE;
  DROP TABLE "home_consultants" CASCADE;
  DROP TABLE "home_consultants_locales" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_locales" CASCADE;
  DROP TABLE "products_page_package_items" CASCADE;
  DROP TABLE "products_page_package_items_locales" CASCADE;
  DROP TABLE "products_page" CASCADE;
  DROP TABLE "products_page_locales" CASCADE;
  DROP TABLE "fodder_stat_row" CASCADE;
  DROP TABLE "fodder_stat_row_locales" CASCADE;
  DROP TABLE "fodder_about_paragraphs" CASCADE;
  DROP TABLE "fodder_about_paragraphs_locales" CASCADE;
  DROP TABLE "fodder_crops" CASCADE;
  DROP TABLE "fodder_crops_locales" CASCADE;
  DROP TABLE "fodder_watch_items" CASCADE;
  DROP TABLE "fodder_watch_items_locales" CASCADE;
  DROP TABLE "fodder_steps" CASCADE;
  DROP TABLE "fodder_steps_locales" CASCADE;
  DROP TABLE "fodder_videos" CASCADE;
  DROP TABLE "fodder_videos_locales" CASCADE;
  DROP TABLE "fodder" CASCADE;
  DROP TABLE "fodder_locales" CASCADE;
  DROP TABLE "cop17_facts" CASCADE;
  DROP TABLE "cop17_facts_locales" CASCADE;
  DROP TABLE "cop17_prose_a_paragraphs" CASCADE;
  DROP TABLE "cop17_prose_a_paragraphs_locales" CASCADE;
  DROP TABLE "cop17_videos" CASCADE;
  DROP TABLE "cop17_prose_b_paragraphs" CASCADE;
  DROP TABLE "cop17_prose_b_paragraphs_locales" CASCADE;
  DROP TABLE "cop17" CASCADE;
  DROP TABLE "cop17_locales" CASCADE;
  DROP TABLE "about_stats" CASCADE;
  DROP TABLE "about_stats_locales" CASCADE;
  DROP TABLE "about_director_message" CASCADE;
  DROP TABLE "about_director_message_locales" CASCADE;
  DROP TABLE "about_advisors_credentials" CASCADE;
  DROP TABLE "about_advisors_credentials_locales" CASCADE;
  DROP TABLE "about_advisors" CASCADE;
  DROP TABLE "about_advisors_locales" CASCADE;
  DROP TABLE "about_fodder_paragraphs" CASCADE;
  DROP TABLE "about_fodder_paragraphs_locales" CASCADE;
  DROP TABLE "about_fodder_stats" CASCADE;
  DROP TABLE "about_fodder_stats_locales" CASCADE;
  DROP TABLE "about_client_groups_items" CASCADE;
  DROP TABLE "about_client_groups_items_locales" CASCADE;
  DROP TABLE "about_client_groups" CASCADE;
  DROP TABLE "about_client_groups_locales" CASCADE;
  DROP TABLE "about_partnerships" CASCADE;
  DROP TABLE "about_partnerships_locales" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "about_locales" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "contact_page_locales" CASCADE;
  DROP TABLE "news_page" CASCADE;
  DROP TABLE "news_page_locales" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation_items_locales" CASCADE;
  DROP TABLE "navigation_footer_items" CASCADE;
  DROP TABLE "navigation_footer_items_locales" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "settings_clients" CASCADE;
  DROP TABLE "settings_clients_locales" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TABLE "settings_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_news_status";
  DROP TYPE "public"."enum__news_v_version_status";
  DROP TYPE "public"."enum__news_v_published_locale";
  DROP TYPE "public"."enum_products_category";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_products_page_package_items_icon";
  DROP TYPE "public"."enum_fodder_watch_items_icon";
  DROP TYPE "public"."enum_navigation_items_type";
  DROP TYPE "public"."enum_navigation_footer_items_type";`)
}
