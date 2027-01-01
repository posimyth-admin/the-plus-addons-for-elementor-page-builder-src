# TPAE dashboard on the Nexter design system

The TPAE dashboard is built from the same design system and page shell as the
Nexter dashboard (`Nexter-Extension`, branch `UIUX`). Only the brand colour
differs: Nexter's `#1717cc` ramp is re-expressed around TPAE's `#6660ef`.

## Where things come from

| File | Source | Edit? |
|---|---|---|
| `design-system/*` | Nexter `dashboard/design-system/` | No - re-pull |
| `src/style/nexter-shell.generated.scss` | Nexter `src/style/global.scss` (sidebar down) | No - re-pull |
| `src/style/nexter-blocks.generated.scss` | Nexter `src/dashboard/blocks/blocks.scss` | No - re-pull |
| `src/style/nexter-templates.generated.scss` | Nexter `src/dashboard/templates/templates.scss` | No - re-pull |
| `src/style/design-system.generated.css` | `design-system/` scoped to `.tpae-ds` | No - `npm run build` |
| `src/style/shell.scss` | TPAE-only: shell containers, package tokens, Home, Listing, White Label, pagination, upgrade notice | Yes |
| `src/components/nx-*.jsx` | Nexter `src/components/` (text domain `tpebl`) | Yes, keep in step |

To pick up Nexter changes:

```bash
node scripts/pull-design-system.mjs   # copies + re-brands, regenerates the *.generated.scss
npm run build
```

The brand ramp is computed, not typed: each Nexter step keeps its relative
lightness, chroma and hue offset around the anchor, so the 500 -> 600 button
gradient reads like Nexter's. Current ramp: 400 `#949bfe`, 500 `#7c7dfd`,
600 `#6660ef`, 700 `#564ed2`.

Nexter also hard-codes brand blues outside the ramp (the switch chip's
`#2c3ee8 -> #1900b9`, focus glows in `rgba()`). The script finds every colour
in the brand's hue band - hex or rgb/rgba - and moves it through the same
transform, so the chip becomes `#7a73fe -> #5b50d7`. Blues that belong to
other brands in legacy files (Nexter's own install pop-up, WDesignKit,
Facebook) are not in the pulled files and are left as they are.

## Screen map

| TPAE | Nexter reference |
|---|---|
| Dashboard | Home (layout measured; drawn with design-system parts) |
| Widgets, Extensions | Blocks |
| Elementor Templates | WordPress Templates |
| Settings | Settings (sections kept; cards are `NxFeatureCard`, forms open in the side panel) |
| Performance | Asset Delivery |
| Custom CSS & JS, Roll Back, More Products, Activate PRO, White Label | same names |
| Listing, Upgrade Now | no Nexter twin - built from the same parts |

## Deliberate differences from Nexter

- Category switches on Widgets/Extensions (a TPAE feature Nexter's Blocks lacks).
- Category tabs filter, as on Nexter, instead of TPAE's old scroll-to anchors.
- Extensions show an initial letter: the icon font has no extension glyphs.
- The floating support button is commented out, as Nexter did (it covers the panel's Save).
- What's New opens in the shell's side panel rather than a drawer.
- The free upgrade banner sits at the foot of Home.

Legacy page stylesheets that are no longer imported (`performance.scss`,
`settings.scss`, `navbox.scss`, ...) are left in place; `widgets.scss`,
`extension.scss` and `main.scss` are still imported for the WDesignKit and
Nexter install dialogs and onboarding.
