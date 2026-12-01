## Context

Measured on 2026-12-01 (design audit, local vs live at 1440 and 390):
- Article body text is `--color-text-medium` #6f6c67 on white (5.23:1); live uses #302f2d (13.37:1).
- Descriptions on tan #ebe9d2 use #6f6c67 (4.26:1, fails AA); live uses dark text.
- `/schemat-organizacyjny` is 405 px wide at a 390 px viewport (live: 390). The "RADA NADZORCZA SBMPP" box title runs past its box.
- `contact.ts` shows "+81 532 84 43", "+81 534 29 93" and "+81 744 23 45"; their `tel:` hrefs are correct (+48 81 …). Live shows the same "+81" text.

## Goals / Non-Goals

**Goals:** fix exactly D1, D2, D3, D5 and D12 (added later), matching live wherever live is right.
**Non-Goals:** other grey text (meta labels are D10), accent colours (D8), the blog structure (D6), and any other route.

## Decisions

1. **Colour by token, not by new hex values.** Switch the affected rules from `--color-text-medium` to `--color-text-primary`. Leave the token values in `globals.css` alone, because other surfaces use them. Before changing a rule, check live's computed colour for the same element, so only text that live renders dark becomes dark. Meta lines and dates stay medium; they belong to D10.
2. **Org chart overflow: let text wrap before shrinking it.** Allow the title to wrap (`overflow-wrap: anywhere` is a last resort; prefer normal wrapping with `min-width: 0` on flex/grid children), then use `clamp()` on the box title size only if wrapping alone isn't enough. Verify at 360 and 390 px that `document.documentElement.scrollWidth === innerWidth`, and that desktop (1440) is pixel-unchanged.
3. **Phone format: local "81 532 84 43".** Polish residents dial landlines in this form. Only the three "+81" values change; mobile numbers already read "+48 …" and stay as they are. *Alternative:* "+48 81 532 84 43". Kept as a one-line swap if the cooperative prefers it.
4. **Downstream:** `ContactForm.tsx` (owned by the `contact-form-email` change) strips a leading "+" from the phone value. After this change that's a harmless no-op, and the coordinator tells that worker to remove it. Don't touch `ContactForm.*`.

## Risks / Trade-offs

- [Darker text changes the page's tone] → it's the colour live already uses, so this is a parity restore.
- [The overflow fix shifts the desktop layout] → screenshot-compare 1440 before and after; the CSS change applies only under the mobile breakpoint where possible.

## File ownership

May edit: `src/app/ogloszenia/[slug]/page.module.css` (text/list colour rules only), `src/app/ogloszenia/page.module.css` (featured description and `.rowDescription` colour only), `src/app/dokumenty/page.module.css`, `src/app/schemat-organizacyjny/page.module.css`, `src/app/schemat-organizacyjny/page.tsx` (only if needed), `src/lib/data/contact.ts` (the three values).
Granted by the coordinator during implementation: `src/app/strefa-mieszkanca/page.tsx` (line 49 only, the hardcoded "+ 81" number) and `src/components/layout/Footer.module.css` (text colour rules only, D12).
Must not edit: the rest of `src/components/**` (Lightbox and ContactForm are owned by other changes), `next.config.ts`, `package.json`, image classes, and every other file.
