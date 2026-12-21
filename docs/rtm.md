# Ma trận truy vết yêu cầu (RTM)

| REQ | Lát cắt (plan) | Code / module | Kiểm thử tự động | Kiểm thử tay | ADR |
|---|---|---|---|---|---|
| REQ-01 | 3 | `assets/js/pages/home.js` | `tests/e2e.html` | TC-M01 | — |
| REQ-02 | 3 | `assets/js/pages/library.js`, `data/songs.js` | `tests/validate-data.mjs`, `tests/e2e.html` | — | ADR-003 |
| REQ-03 | 3, 9 | `assets/js/player.js`, `tools/dong-bo-loi.html` | `tests/unit.mjs`, `tests/e2e.html` | TC-M02, TC-M03, TC-M04 | — |
| REQ-04 | 4 | `assets/js/pages/dictionary.js`, `data/dictionary.js` | `tests/unit.mjs`, `tests/e2e.html` | — | ADR-003 |
| REQ-05 | 5 | `assets/js/pages/quiz.js`, `data/quiz.js` | `tests/unit.mjs`, `tests/e2e.html` | — | — |
| REQ-06 | 6 | `assets/js/pages/map.js`, `data/places.js` | `tests/validate-data.mjs`, `tests/e2e.html` | TC-M05 | ADR-003 |
| REQ-07 | 7 | `assets/js/assistant.js`, `data/knowledge.js` | `tests/unit.mjs`, `tests/e2e.html` | — | ADR-002 |
| REQ-08 | 8 | `assets/js/pages/contribute.js`, `data/config.js` | `tests/unit.mjs`, `tests/e2e.html` | — | — |
| REQ-09 | 8 | `assets/js/pages/resources.js`, `print.html` | `tests/e2e.html` | TC-M06 | — |
| REQ-10 | 1 | `assets/css/style.css`, `assets/js/app.js` | `tests/e2e.html` | TC-M01 | — |
| REQ-11 | 2 | `data/sources.js`, `assets/js/pages/sources.js` | `tests/validate-data.mjs`, `tests/e2e.html` | — | ADR-003 |
| REQ-12 | 1, 11 | `index.html`, `assets/js/core.js` | `tests/unit.mjs`, `tests/e2e.html` | TC-M07 | ADR-001 |
| REQ-13 | 0 | `tests/check-docs.mjs`, `CLAUDE.md` | `tests/check-docs.mjs` | — | — |
