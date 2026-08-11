# Buddha Audio — GitHub Collaboration Workflow

## 1. Repository Structure & Branching Strategy

To enable seamless multi-developer collaboration, Buddha Audio uses a modified Git Flow strategy:

- `main`: Production-ready releases only. Direct commits strictly prohibited.
- `develop`: Integration branch for active development and staging testing.
- `feature/<feature-name>`: Short-lived feature branches created from `develop`.
- `fix/<bug-description>`: Bugfix branches.
- `chore/<task-name>`: Maintenance, setup, or documentation tasks.

---

## 2. Pull Request Guidelines & Quality Gates

Before any PR is merged into `develop` or `main`:

1. **Automated CI Check**: All automated linters, TypeScript verification, and build scripts must pass cleanly.
2. **Peer Code Review**: At least 1 developer review approval required.
3. **No Direct Secret Commit**: `.env` files are ignored via `.gitignore`; only `.env.example` is committed.
4. **Clean Commit Messages**: Conventional Commits standard (`feat: ...`, `fix: ...`, `docs: ...`, `refactor: ...`).
