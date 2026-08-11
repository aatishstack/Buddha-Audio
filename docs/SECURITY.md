# Buddha Audio — Security Architecture & Guidelines

## 1. Overview

Buddha Audio handles public spiritual content as well as private user listening history, bookmarks, and admin CMS management. Security must be strictly built into every layer.

---

## 2. Row Level Security (RLS) Strategy

All PostgreSQL tables in Supabase operate under mandatory Row Level Security policies:

- **Public Read Access**: `books`, `chapters`, `audio_sources`, `authors`, `narrators`, `categories`, `articles`, `quotes`, `content_licenses` are readable by anyone (guests & authenticated users) where `is_published = true`.
- **User Data Isolation**: `listening_progress`, `listening_history`, `bookmarks`, `favorites`, `downloads` can only be viewed, inserted, updated, or deleted by the record owner (`auth.uid() = user_id`).
- **Admin Role Enforcement**: CMS editing, file uploads, and entity modifications require `profiles.role = 'admin'` verified via server-side session checks and Supabase JWT claim verification.

---

## 3. Data & API Protection Guidelines

1. **Zero Secret Leaks**: `SUPABASE_SERVICE_ROLE_KEY` and `R2_SECRET_ACCESS_KEY` MUST NEVER be exposed in client bundles or public environment variables (`NEXT_PUBLIC_*`).
2. **Input Validation**: All API routes and server actions use **Zod** schema validation to parse body payloads, query params, and headers.
3. **XSS Prevention**: HTML/Markdown rendering for articles uses `DOMPurify` to sanitize untrusted input before rendering.
4. **Storage Security**: Cloudflare R2 file uploads utilize short-lived signed S3 upload URLs generated strictly on the server by authenticated admin users.
5. **Content Security Policy (CSP)**: Strict headers configured in `next.config.js` to restrict script execution and media frame loading to trusted origins.
