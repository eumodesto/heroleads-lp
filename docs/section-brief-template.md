# Section brief template

Copy this file or duplicate the sections below when briefing a new landing-page section. Fill every block before implementation.

---

## Section: [Name]

**Owner:**  
**Status:** draft | ready | in progress | done  
**Route / anchor:** `#section-id`

---

### 1. Goals

What should this section achieve for the visitor and the business?

- Primary goal:
- Secondary goal:
- Success signal (metric or behavior):

---

### 2. Content

| Element | Copy (PT-BR) | Notes |
|---------|--------------|-------|
| Eyebrow | | `SectionEyebrow` — mono, subtle |
| Title | | `SectionTitle` — display; note `highlight` word if any |
| Description | | `SectionDescription` — max prose width |
| CTA label | | `PrimaryButton` if needed |
| CTA link / action | | |
| Metrics / labels | | `MetricCard`, `SystemLabel` |

Additional body content, lists, or media:

-

---

### 3. Layout & alignment

- Container width: `default` | `narrow` | `wide`
- Text alignment: `left` | `center`
- Background: `white` | `surface` (`--hl-color-surface`) | other (specify token)
- Grid / columns (desktop):
- Stack order (mobile):

---

### 4. Motion (if any)

> Hero motion is separate and locked. Section motion must not depend on GSAP unless explicitly approved.

- Entrance: none | fade | slide (specify)
- Scroll trigger: yes / no
- Duration token: `--hl-duration-*`
- Easing token: `--hl-ease-*`
- `prefers-reduced-motion` behavior:

---

### 5. Mobile

- Breakpoint concerns:
- Typography adjustments:
- Spacing adjustments:
- Touch targets (buttons, links):

---

### 6. Tokens to use

List explicit tokens — do not use one-off values.

**Colors:**

-

**Typography:**

- display / body / mono roles

**Spacing:**

-

**Radius / shadow:**

-

**Motion:**

-

---

### 7. Components

Check all that apply:

- [ ] `SectionContainer`
- [ ] `SectionEyebrow`
- [ ] `SectionTitle`
- [ ] `SectionDescription`
- [ ] `PrimaryButton`
- [ ] `SystemLabel`
- [ ] `MetricCard`
- [ ] New component needed (requires approval):

---

### 8. Out of scope / constraints

- Do not modify Hero section or hero-layout
- Do not load new fonts without approval
- Other:

---

### 9. References

- Figma / screenshot links:
- Competitor or internal references:

---

### 10. Test plan

- [ ] Desktop layout matches brief
- [ ] Mobile layout matches brief
- [ ] Tokens only (no magic hex/spacing)
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
