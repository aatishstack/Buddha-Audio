# Buddha Audio — Database Design Document

## Schema Overview

The database uses **PostgreSQL** (hosted on Supabase) accessed via **Drizzle ORM**. It is fully normalized, enforces referential integrity, supports multilingual content metadata, content licensing, multi-source audio resolving, and fine-grained Row Level Security (RLS).

---

## Entity Relationship Diagram (Mermaid)

```mermaid
erDiagram
    users ||--o| profiles : "has"
    profiles ||--o{ listening_progress : "tracks"
    profiles ||--o{ listening_history : "logs"
    profiles ||--o{ bookmarks : "saves"
    profiles ||--o{ favorites : "likes"
    profiles ||--o{ downloads : "stores"

    authors ||--o{ books : "writes"
    narrators ||--o{ books : "narrates"
    content_licenses ||--o{ audio_sources : "governs"
    content_licenses ||--o{ books : "governs"

    books ||--o{ chapters : "contains"
    books ||--o{ book_categories : "categorized by"
    categories ||--o{ book_categories : "categorizes"

    chapters ||--o{ audio_sources : "has sources"
    chapters ||--o{ listening_progress : "progress on"

    articles ||--o{ article_categories : "categorized by"
    categories ||--o{ article_categories : "categorizes"
```

---

## Table Specifications

### 1. `profiles`

Extends Supabase `auth.users`.

- `id` (uuid, PK, references `auth.users.id`)
- `email` (text, unique)
- `full_name` (text)
- `avatar_url` (text)
- `role` (enum: 'user', 'editor', 'admin', default 'user')
- `preferred_language` (varchar(10), default 'en')
- `created_at` (timestamp with tz)
- `updated_at` (timestamp with tz)

### 2. `authors`

- `id` (uuid, PK, default gen_random_uuid())
- `name` (text, not null)
- `slug` (text, unique, not null)
- `bio` (text)
- `avatar_url` (text)
- `created_at` (timestamp with tz)

### 3. `narrators`

- `id` (uuid, PK, default gen_random_uuid())
- `name` (text, not null)
- `slug` (text, unique, not null)
- `bio` (text)
- `avatar_url` (text)
- `created_at` (timestamp with tz)

### 4. `content_licenses`

- `id` (uuid, PK, default gen_random_uuid())
- `name` (text, not null) -- e.g., 'Public Domain', 'CC BY 4.0', 'Permission Granted'
- `code` (varchar(50), unique, not null) -- e.g., 'public-domain', 'cc-by-4.0'
- `description` (text)
- `allow_streaming` (boolean, default true)
- `allow_download` (boolean, default true)
- `attribution_required` (boolean, default false)
- `license_url` (text)

### 5. `categories`

- `id` (uuid, PK, default gen_random_uuid())
- `name` (text, not null)
- `slug` (text, unique, not null)
- `description` (text)
- `icon_name` (text)
- `color_hex` (varchar(10))
- `created_at` (timestamp with tz)

### 6. `books`

- `id` (uuid, PK, default gen_random_uuid())
- `title` (text, not null)
- `slug` (text, unique, not null)
- `subtitle` (text)
- `description` (text)
- `cover_image_url` (text)
- `author_id` (uuid, FK -> `authors.id`)
- `narrator_id` (uuid, FK -> `narrators.id`)
- `license_id` (uuid, FK -> `content_licenses.id`)
- `language` (varchar(10), default 'en')
- `total_chapters` (integer, default 0)
- `total_duration_seconds` (integer, default 0)
- `is_featured` (boolean, default false)
- `is_published` (boolean, default true)
- `created_at` (timestamp with tz)
- `updated_at` (timestamp with tz)

### 7. `chapters`

- `id` (uuid, PK, default gen_random_uuid())
- `book_id` (uuid, FK -> `books.id`, on delete cascade)
- `chapter_number` (integer, not null)
- `title` (text, not null)
- `description` (text)
- `duration_seconds` (integer, default 0)
- `transcript` (text)
- `created_at` (timestamp with tz)

### 8. `audio_sources`

- `id` (uuid, PK, default gen_random_uuid())
- `chapter_id` (uuid, FK -> `chapters.id`, on delete cascade)
- `provider` (varchar(50), not null) -- 'external_direct', 'cloudflare_r2', 'archive_org'
- `url` (text, not null)
- `fallback_url` (text)
- `file_format` (varchar(20), default 'mp3')
- `bitrate_kbps` (integer, default 128)
- `file_size_bytes` (bigint)
- `license_id` (uuid, FK -> `content_licenses.id`)
- `attribution_text` (text)
- `is_primary` (boolean, default true)
- `created_at` (timestamp with tz)

### 9. `book_categories`

- `book_id` (uuid, FK -> `books.id`, PK component)
- `category_id` (uuid, FK -> `categories.id`, PK component)

### 10. `articles`

- `id` (uuid, PK, default gen_random_uuid())
- `title` (text, not null)
- `slug` (text, unique, not null)
- `summary` (text)
- `content_markdown` (text, not null)
- `cover_image_url` (text)
- `author_id` (uuid, FK -> `authors.id`)
- `license_id` (uuid, FK -> `content_licenses.id`)
- `is_featured` (boolean, default false)
- `is_published` (boolean, default true)
- `published_at` (timestamp with tz)
- `created_at` (timestamp with tz)

### 11. `quotes`

- `id` (uuid, PK, default gen_random_uuid())
- `quote_text` (text, not null)
- `source_text` (text) -- e.g. "Dhammapada Verse 5"
- `author_id` (uuid, FK -> `authors.id`)
- `category_id` (uuid, FK -> `categories.id`)
- `is_featured` (boolean, default false)

### 12. `listening_progress`

- `id` (uuid, PK, default gen_random_uuid())
- `user_id` (uuid, FK -> `profiles.id`, on delete cascade)
- `book_id` (uuid, FK -> `books.id`, on delete cascade)
- `chapter_id` (uuid, FK -> `chapters.id`, on delete cascade)
- `position_seconds` (integer, default 0)
- `completed` (boolean, default false)
- `last_listened_at` (timestamp with tz, default now())

### 13. `bookmarks` & `favorites` & `downloads`

- User relation tables mapping `user_id` to `book_id` / `chapter_id` with timestamps.

---

## Indexing Strategy

- **Full-Text Search**: GIN index on `books.title`, `books.description`, `chapters.title`, `articles.title`, `articles.content_markdown`.
- **Foreign Keys**: B-Tree indexes on all FK relationships (`book_id`, `author_id`, `chapter_id`, `user_id`).
- **Slugs**: Unique indexes on all `slug` columns for rapid O(1) route lookups.
