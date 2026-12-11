# Authoring and verifying Spatial CSS on PICO Browser

## Raise a control

Use a nearby control with no depth offset as a visual reference. Both links remain visible and usable in normal 2D layout if the spatial declarations are ignored.

```html
<nav aria-label="Page sections" class="section-links">
  <a href="#overview">Overview</a>
  <a class="raised" href="#details">Details</a>
</nav>

<section id="overview"><h2>Overview</h2></section>
<section id="details"><h2>Details</h2></section>
```

```css
.section-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  spatial: page;
}

.section-links > a {
  padding: 0.5rem 1rem;
}

.section-links > .raised {
  position: relative;
  inset-back: 24px;
}
```

A positive `inset-back` moves the positioned element toward the viewer. `z-index` controls stacking order. For syntax and behavior, see the draft’s [`spatial` property](https://drafts.csswg.org/css-spatial-1/#portals), [relative spatial positioning](https://drafts.csswg.org/css-spatial-1/#position-spatial-relative), and [Z-axis insets](https://drafts.csswg.org/css-spatial-1/#front-back).

## Verify rendering and interaction

1. Open the example on the target PICO Browser build. When you change your viewing angle, the raised link should appear in front of the flat link. Activate both links and check focus, scrolling, and overlap in the actual layout.
2. If the result is flat, confirm the target browser and build. Check the container’s `spatial` value and the child’s computed `position` and `inset-back`. Remove transforms, animation, and extra wrappers until only the basic example remains. Check the flat fallback separately.
3. If needed, run `CSS.supports("spatial", "page")` and `CSS.supports("inset-back", "24px")` to diagnose parsing. A `true` result does not verify rendering.
