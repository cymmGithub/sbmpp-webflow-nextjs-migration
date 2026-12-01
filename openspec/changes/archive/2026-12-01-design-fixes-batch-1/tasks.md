Owner: worker `fixes` (herdr worktree, branch `change/design-fixes-batch-1`). See design.md for file ownership.

## 1. Baseline

- [x] 1.1 `next start` on your port. Capture before-screenshots: `/ogloszenia/jubileusz`, `/ogloszenia`, `/dokumenty` at 1440, and `/schemat-organizacyjny` at 1440, 390 and 360. Read live's computed colours for the same text elements

## 2. Fixes

- [x] 2.1 D1: article paragraph and list colour → `--color-text-primary` (only elements live renders dark)
- [x] 2.2 D2: tan-surface descriptions on `/dokumenty` and the `/ogloszenia` featured card → `--color-text-primary`
- [x] 2.3 D3: org chart box titles wrap or scale so there's no horizontal overflow at 360/390; desktop unchanged
- [x] 2.4 D5: the three "+81" values in `contact.ts` → "81 532 84 43", "81 534 29 93", "81 744 23 45"; grep `src/` for any other "+81"
- [x] 2.5 Follow-up: D2 extended to the `/dokumenty` list view and the `/ogloszenia` archive rows; `/strefa-mieszkanca` "+ 81 532 84 43" → "81 532 84 43"
- [x] 2.6 D12: footer `.text` colour → live's #49494b; every footer text element ≥ 4.5:1 on tan; 1440 layout pixel-identical apart from colour

## 3. Verify and hand back

- [x] 3.1 Every spec scenario checked in the browser (computed colours and contrast, scrollWidth at 360/390, tel: hrefs unchanged); before/after screenshots saved under `openspec/changes/design-fixes-batch-1/evidence/`
- [x] 3.2 `rm -rf .next && npm run build` passes
- [x] 3.3 Commit on the change branch and report to the coordinator. Do not merge, push or deploy
