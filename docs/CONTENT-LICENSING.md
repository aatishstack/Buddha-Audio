# Buddha Audio — Content & Open Source Licensing Strategy

## 1. Codebase License vs. Content Licensing

It is critical to distinguish between the **Application Source Code** and the **Educational Content (Audio, Texts, Translations, Artwork)** hosted or linked by Buddha Audio.

- **Software Codebase**: Open-source MIT License (allows global community contribution, self-hosting, and development).
- **Content Engine**: Multi-License Engine attached explicitly to each `audio_source`, `book`, and `article`.

---

## 2. Supported Content License Types

| License Type                            | Code                 | Streaming Permitted | Download Permitted  | Attribution Required |
| :-------------------------------------- | :------------------- | :-----------------: | :-----------------: | :------------------: |
| **Public Domain / CC0**                 | `public-domain`      |         ✅          |         ✅          |   ❌ (Recommended)   |
| **Creative Commons BY 4.0**             | `cc-by-4.0`          |         ✅          |         ✅          |          ✅          |
| **Creative Commons BY-NC 4.0**          | `cc-by-nc-4.0`       |         ✅          | ✅ (Non-commercial) |          ✅          |
| **Creative Commons BY-NC-ND 4.0**       | `cc-by-nc-nd-4.0`    |         ✅          | ✅ (No derivatives) |          ✅          |
| **Permission Granted by Rights Holder** | `permission-granted` |         ✅          | Based on agreement  |          ✅          |

---

## 3. License Enforcement Rules

1. **Source Attribution Badge**: Player UI and book detail page display explicit copyright holder and narrator attribution.
2. **Download Button Guard**: The "Download for Offline Listening" button is disabled/hidden if `allow_download` is `false` for the resolved audio source.
3. **No Web Scraping Policy**: Buddha Audio streams exclusively from authorized public repositories or directly permissioned URLs. We never scrape or bypass paywalls or access controls.
