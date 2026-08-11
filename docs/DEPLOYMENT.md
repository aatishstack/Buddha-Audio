# Buddha Audio — Deployment & Infrastructure Strategy

## 1. Dual Deployment Pipelines

```mermaid
graph TD
    subgraph Repository & CI
        Git[GitHub Repository main / develop] --> CI[GitHub Actions CI Pipeline]
    end

    subgraph Web Production Deployment (Vercel)
        CI --> |npm run build| Vercel[Vercel Serverless & Edge CDN]
        Vercel --> WebApp["Primary Web App (SSR / ISR / SEO - Next.js 16.2.11 LTS)"]
    end

    subgraph Mobile Release Pipeline (Capacitor)
        CI --> |BUILD_TARGET=mobile npm run build| StaticOut[Next.js Static Export /out]
        StaticOut --> |npx cap sync| CapBridge[Capacitor v8.4.2 Native WebViews]
        CapBridge --> AndroidAPK[Android Studio APK / AAB]
        CapBridge --> iOSBinary[Xcode iOS App Store Package]
    end
```

---

## 2. Environment & Build Commands

- **Web Production Build (Vercel)**:
  `npm run build`
  Runs default Next.js v16.2.11 build with full SSR, ISR (`revalidate`), dynamic OpenGraph, and server components.
- **Mobile Capacitor Build**:
  `npm run build:mobile`
  Sets `BUILD_TARGET=mobile`, enabling `output: 'export'` conditionally in `next.config.ts`, exporting static HTML/JS assets to `/out` for `npx cap sync`.

---

## 3. Infrastructure Cost & Scaling Triggers

The application starts within free tiers but has documented upgrade paths:

- **Supabase**: 500MB DB free $\rightarrow$ **Supabase Pro** ($25/mo) upon exceeding database storage or requiring automated backups.
- **Vercel**: 100GB bandwidth free $\rightarrow$ **Vercel Pro** ($20/mo) upon team scale or >100GB traffic.
- **Cloudflare R2**: 10GB storage free $\rightarrow$ **$0.015/GB/mo** with **$0 Egress fees**.
