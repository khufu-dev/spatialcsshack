---
name: spatial-css
description: Build and troubleshoot Spatial CSS on PICO Browser. Use for spatial pages, raising HTML with inset-back, and testing depth and 2D fallbacks.
---

# Spatial CSS

## Author and verify

1. Start with semantic HTML and a usable 2D layout. Use normal CSS layout for placement in 2D and use the allowed spatial declarations only to add depth.
2. Use the [CSSWG Editor’s Draft](https://drafts.csswg.org/css-spatial-1/) for syntax and the [WebKit explainer](https://webkit.github.io/explainers/css-spatial/explainer.html) for rationale. Use the `html-model` skill for native `<model>` embeds.
3. Verify rendering and interaction on the target PICO Browser build. `@supports` and `CSS.supports()` can check whether declarations are accepted; they cannot verify rendering or hit testing. Say when you could only check the flat layout or source.

See the [authoring example and on-device checks](./references/usage.md).

## PICO Browser compatibility

Use only these Spatial CSS features when generating or editing code for this project:

- `spatial: page` on a containing ancestor to establish a spatial context.
- A small positive `inset-back` on a descendant with `position: relative` to raise it toward the viewer while keeping its place in normal flow.

These draft features are reported as not working on the target build:

| Draft feature | Fallback |
| --- | --- |
| [`front-limit` property](https://drafts.csswg.org/css-spatial-1/#front-limit-property) and [media query](https://drafts.csswg.org/css-spatial-1/#front-limit-query) | Use modest offsets and keep controls usable at zero depth. |
| [`spatial: portal`](https://drafts.csswg.org/css-spatial-1/#spatial-context-full) | Keep content at or above the page plane and use a flat preview for a scene behind it. |
| [`position: spatial-absolute`](https://drafts.csswg.org/css-spatial-1/#position-spatial-absolute) | Use Grid or ordinary `position: absolute` for 2D placement. |

Leave other draft Spatial CSS features and the legacy `--xr-back` alias out of new code.
