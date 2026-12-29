# Ma trận truy vết yêu cầu (RTM)

| REQ | Lát cắt (plan) | Code / module | Kiểm thử tự động | Kiểm thử tay | ADR |
|---|---|---|---|---|---|
| REQ-01 | 3, 2.2 | `scripts/pages/home.mjs` | `tests/check-site.mjs`, `tests/e2e.html` | TC-M01 | ADR-004 |
| REQ-02 | 3, 2.3 | `scripts/pages/library.mjs`, `data/songs.js` | `tests/validate-data.mjs`, `tests/e2e.html` | — | ADR-003 |
| REQ-03 | 3, 9, 2.3 | `assets/js/player.js`, `scripts/pages/parts.mjs`, `tools/dong-bo-loi.html` | `tests/unit.mjs`, `tests/validate-data.mjs`, `tests/e2e.html` | TC-M02, TC-M03, TC-M04 | ADR-006, ADR-012 |
| REQ-04 | 4, 2.5 | `assets/js/pages/dictionary.js`, `scripts/pages/dictionary.mjs`, `data/dictionary.js` | `tests/unit.mjs`, `tests/e2e.html` | — | ADR-003 |
| REQ-05 | 5, 2.5 | `assets/js/pages/quiz.js`, `scripts/pages/quiz.mjs`, `data/quiz.js` | `tests/unit.mjs`, `tests/e2e.html` | — | — |
| REQ-06 | 6, 2.5 | `assets/js/pages/map.js`, `scripts/pages/map.mjs`, `data/places.js`, `scripts/make-basemap.py` | `tests/validate-data.mjs`, `tests/e2e.html` | TC-M05 | ADR-003, ADR-005 |
| REQ-07 | 7, 2.5 | `assets/js/assistant.js`, `scripts/pages/faq.mjs`, `data/knowledge.js` | `tests/unit.mjs`, `tests/e2e.html` | — | ADR-002 |
| REQ-08 | 8, 2.5 | `assets/js/pages/contribute.js`, `scripts/pages/misc.mjs`, `scripts/pages/parts.mjs`, `data/config.js` | `tests/unit.mjs`, `tests/validate-data.mjs`, `tests/e2e.html` | — | — |
| REQ-09 | 8, 2.5 | `assets/js/pages/resources.js`, `scripts/pages/misc.mjs`, `print.html` | `tests/e2e.html` | TC-M06 | — |
| REQ-10 | 1, 2.1 | `assets/css/site.css`, `assets/js/app.js`, `scripts/lib/site.mjs` | `tests/e2e.html` | TC-M01 | — |
| REQ-11 | 2, 2.5 | `data/sources.js`, `scripts/pages/misc.mjs` | `tests/validate-data.mjs`, `tests/e2e.html` | — | ADR-003 |
| REQ-12 | 1, 11, 2.9 | `scripts/build.mjs`, `scripts/serve.mjs`, `assets/js/core.js`, `.github/workflows/pages.yml` | `tests/check-site.mjs`, `tests/e2e.html` | TC-M07 | ADR-001, ADR-004 |
| REQ-13 | 0 | `tests/check-docs.mjs`, `CLAUDE.md` | `tests/check-docs.mjs` | — | — |
| REQ-14 | 2.7 | `scripts/lib/site.mjs`, `scripts/build.mjs` | `tests/check-site.mjs` | TC-M08 | ADR-004 |
| REQ-15 | 2.1–2.5 | `assets/css/site.css`, `scripts/lib/site.mjs`, `assets/vendor/lucide/` | `tests/check-site.mjs`, `tests/e2e.html` | TC-M09 | ADR-005 |
| REQ-16 | 2.6 | `data/media.js`, `assets/js/video.js`, `scripts/pages/recordings.mjs`, `media/video/` | `tests/validate-data.mjs`, `tests/check-site.mjs` | TC-M10 | ADR-005, ADR-007 |
| REQ-17 | 2.4 | `scripts/pages/recordings.mjs`, `scripts/pages/artisans.mjs`, `data/artisans.js` | `tests/validate-data.mjs`, `tests/e2e.html` | — | ADR-005, ADR-010 |
| REQ-18 | 2.5.0 | `scripts/pages/posts.mjs`, `assets/js/cloud.js`, `assets/js/pages/posts.js`, `assets/js/pages/admin.js`, `assets/js/pages/library-videos.js`, `firebase/firestore.rules` | `tests/unit.mjs`, `tests/firebase-rules.mjs`, `tests/e2e.html` | — | ADR-009, ADR-013 |
| REQ-19 | 2.8.0 | `assets/js/pay.js`, `assets/js/cloud.js`, `assets/js/pages/account.js`, `assets/js/pages/admin.js`, `scripts/pages/account.mjs`, `firebase/firestore.rules` | `tests/unit.mjs`, `tests/firebase-rules.mjs`, `tests/e2e.html` | TC-M11 | ADR-011, ADR-013 |
| REQ-20 | 2.10.0 | `assets/js/song-view.js`, `assets/js/pages/library-songs.js`, `assets/js/pages/admin-songs.js`, `assets/js/cloud.js`, `scripts/pages/library.mjs`, `scripts/pages/posts.mjs`, `firebase/firestore.rules` | `tests/unit.mjs`, `tests/firebase-rules.mjs`, `tests/e2e.html` | TC-M12 | ADR-013 |
| REQ-21 | 2.12.0 | `assets/js/pages/tour360.js`, `scripts/pages/map.mjs`, `data/places.js` | `tests/unit.mjs`, `tests/validate-data.mjs`, `tests/e2e.html` | TC-M13 | ADR-014 |
| REQ-22 | 2.14.0 | `assets/js/core.js`, `assets/js/app.js`, `scripts/lib/site.mjs`, `data/config.js` | `tests/unit.mjs`, `tests/validate-data.mjs`, `tests/e2e.html` | TC-M14 | ADR-015 |
