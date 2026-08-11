# Security Policy — Buddha Audio

## Reporting Security Issues

The Buddha Audio team takes security and user privacy seriously. If you discover a security vulnerability or credential exposure risk, please report it responsibly.

### Disclosure Process

- **Private Contact**: Email security concerns directly to the repository maintainers rather than opening a public issue.
- **Response Timeline**: A maintainer will acknowledge receipt within 48 hours and provide status updates as investigation and remediation progress.

## Security Practices & Rules

1. **Zero Secret Commits**: Private keys, database credentials (`SUPABASE_SERVICE_ROLE_KEY`), and Cloudflare R2 secrets MUST NEVER be committed to Git or exposed to client-side bundles (`NEXT_PUBLIC_*`).
2. **Row Level Security (RLS)**: Database access is strictly governed by Supabase Row Level Security policies at the PostgreSQL layer.
3. **Input Sanitization**: User and CMS inputs are validated with Zod schemas; article content rendering uses DOMPurify sanitization.
