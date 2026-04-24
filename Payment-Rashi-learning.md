# Payment Rashi Learning

This file captures the recurring fixes we had to make to match the final Figma outputs across the payment flows in this repo.

Primary screens this came from:

- `ActivationDoubleChecker`
- `RequestDoubleChecker`
- `TrustedContact`
- `PaymentFlow`

## 1. Asset Rules

### Prefer real Figma exports over CSS approximations

When the visual is distinctive, do not redraw it in CSS.

Use exported Figma assets for:

- hero illustrations
- helper figures
- avatars
- timeline icons and connector lines
- waiting-state art
- header/banner art
- PP footer art when the shared version does not match the target screen

Keep those files local inside the screen folder under `story-assets/`.

### Keep both light and dark assets ready

If a flow has theming:

- store both light and dark assets even if only light is used in Storybook initially
- switch assets through `themeMode`
- do not create extra dark-only stories unless explicitly requested

### For exact raster sections, use one image instead of reassembling in JSX

If a screen section is effectively one designed image:

- prefer a single PNG/JPG over many positioned layers
- especially true for top hero sections, header glows, and footer treatments

### Timeline fidelity matters

For progress timelines:

- export the exact icon states
- export the exact connector/line treatment
- do not approximate ring, stroke, or gradient connectors when called out

## 2. Layout and Spacing Rules

### `24px` is the default correction distance

Rashi repeatedly asked for `24px` gaps.

Use it for:

- adjacent section spacing near the top
- gap between primary content blocks
- minimum gap between upper content and bottom clusters

### Bottom cluster pattern

When a banner image and PP footer must stay at the bottom:

- group them in one bottom wrapper
- use `margin-top: auto`
- make `padding-top: 24px` the default on that wrapper so the gap above the footer never collapses below `24px`
- let the remaining gap grow automatically with screen height
- keep the footer as the last child

This pattern worked well in `TrustedContact`.

### Footer spacing rule for all screens

For screens with a bottom PP footer or footer artwork:

- keep the footer wrapper as the last layout child
- use `margin-top: auto`
- use `padding-top: 24px`
- do not hardcode a larger fixed spacer unless Figma clearly requires it

This keeps the minimum footer gap at `24px` while allowing the extra space to expand naturally on taller screens.

### Overlay vertical math should follow the frame

For overlay screens:

- match the top offset of the modal exactly from Figma
- match the modal-to-footer gap exactly
- make the footer end at the bottom edge of the screen
- do not rely on a generic footer component if the overlay footer has a different height/art treatment

### Card illustration overflow rules

When art should break out of a card:

- allow it to pop above the top if Figma does
- do not let it leak below the bottom edge
- keep right-side inset if the rounded corner must remain visible
- use an outer visible wrapper plus inner crop wrapper when needed

### Separate layout responsiveness from art responsiveness

When reviewing whether a screen is responsive:

- check the structural layout separately from the decorative art
- a screen can be responsive at the container, card, and spacing level while still having fixed-size hero art or cropped illustrations
- call out fixed-dimension artwork explicitly instead of assuming the entire screen is fully responsive
- if the layout is already adaptive, only refactor the art responsiveness when the design or device support actually requires it

## 3. Token and Component Rules

### Replace hardcoded colors with PODS tokens

Before finalizing a screen:

- check every SCSS module for raw hex values
- map those values to the closest semantic token
- any single solid color used in screen UI should come from PODS tokens
- leave gradients and exported asset-internal colors alone unless the asset itself needs to be rebuilt

Frequent token categories used:

- `--surface-level-*`
- `--background-primary-*`
- `--background-neutral-*`
- `--text-neutral-*`
- `--text-primary-*`
- `--icon-neutral-*`
- `--overlay-*`

### Reuse PODS components where they map directly

Use PODS components first when they do not break fidelity.

Common wins:

- `Button`
- `Avatar`
- `Badge`
- shared `PpFooterArt` when the art actually matches

Do not force reuse if it breaks Figma:

- custom cards
- one-off hero sections
- unusual request layouts

### Use PODS header patterns consistently across the flow

For multi-screen flows:

- use PODS header components consistently screen to screen
- prefer `HeaderLogo` or `HeaderDefault` over custom-built header markup
- only fall back to a custom header if the required Figma layout cannot be achieved with PODS patterns
- if a header needs custom screen-level structure, keep the customization around placement, not around rebuilding the full header from scratch

### List and card pairing rule

If PODS `ListItem` is used inside a PODS `Card`:

- remove extra card stroke unless Figma explicitly shows one
- remove card padding unless Figma explicitly shows inner padding around the list
- let the list rows sit directly inside the card shell by default
- treat any added stroke or padding as an exception that should be justified by the design

### Do not add extra custom CSS on top of PODS components unless it is truly required

When a PODS component is already being used:

- first exhaust the component API such as `type`, `size`, `context`, `muted`, `LeadingIcon`, `TrailingIcon`, and existing layout props
- prefer wrapper-level layout CSS for spacing, width, and positioning
- avoid overriding internal PODS visuals like background, label color, icon color, border, radius, or height through `customClass` unless the Figma requirement cannot be achieved through the public API
- if an override is unavoidable, keep it minimal and document why it exists
- remove exploratory or duplicate overrides before finalizing the screen

Optimization rule:

- after the screen matches Figma, do one cleanup pass to check whether any `customClass` on PODS components is only restyling what PODS already provides
- keep only the overrides that are necessary for exact Figma fidelity or screen-specific layout behavior

### Good example from Trusted Contact

The green `Double Check Activated` pill should use PODS `Badge` instead of a custom badge.

## 4. Screen-Specific Lessons

### Activation Double Checker / Request Double Checker

- use exact waiting hero art from Figma
- use exact awaiting-row figure art
- fix the figure so it can rise above the card but not leak below it
- keep `24px` right padding so the card radius stays visible
- use exact timeline icons and connector line styling
- after step 4, transitions should be instant and not slide from the right

### Trusted Contact

- remove the fake status bar if the frame does not include it
- request card to help section gap may need to be corrected to `24px`
- keep help banner plus PP footer pinned to the bottom
- accepted screen and shareable header art should use proper exported assets, not broken or mislabeled files
- use stored dark assets for theme switching, but only add dark stories if asked

### Payment Flow

- verified badge dimensions must follow the actual asset ratio, not forced square sizing
- amount label and add-message chip spacing must follow the Figma gap
- payment protection overlay needs exact footer positioning
- overlay merchant art is safer as a single raster source than a stitched runtime composition

## 5. Interaction Rules

- post-step-4 screens in the double-check flow should switch instantly
- accepted screens may auto-advance after a timed delay if the Figma flow requires it
- when implementing click-through flows in Storybook, wire them into the story state so the screen sequence is reviewable end to end

## 6. Storybook and Validation Habits

After meaningful screen work:

- run `npm run build-storybook` from `paytm-common-storybook`
- if the UI still looks stale, suspect an old server on `6006`
- restart Storybook cleanly when needed

Useful checks before calling a screen done:

- asset loads correctly
- spacing matches the screenshot
- footer sits correctly at bottom
- no hardcoded semantic colors remain
- PODS components are reused where appropriate
- no extra chrome exists that Figma did not show

## 7. Practical Build Order For Future Payment Screens

1. Pull `get_design_context` and `get_screenshot` from Figma.
2. Identify whether the screen needs exact raster exports.
3. Reuse PODS `Button`, `Avatar`, `Badge`, and shared footer pieces where they fit.
4. Build layout and spacing first.
5. Replace hardcoded colors with tokens.
6. Validate footer behavior and bottom alignment.
7. Run `build-storybook`.

## 8. Short Version

If a payment screen is not matching Figma, the fix is usually one of these:

- wrong asset
- wrong `24px` spacing
- wrong footer bottom behavior
- hardcoded colors instead of tokens
- card art overflow not clipped correctly
- reused component where a one-off Figma asset was actually needed
