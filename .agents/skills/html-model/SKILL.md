---
name: html-model
description: Embed and troubleshoot native HTML model elements on PICO Browser. Use for GLB and USDZ sources, posters, Spatial CSS placement, or HTMLModelElement APIs.
---

# HTML `<model>`

Use the following features for native `<model>` embeds on PICO Browser:

| Layer | Currently supported |
| --- | --- |
| HTML | `src`, child `<source>` for GLB and USDZ assets, `poster` |
| CSS layout | `spatial: page`, `inset-back`, `width`, `height` |
| CSS translation | `translate()`, `translateX()`, `translateY()`, `translateZ()`, `translate3d()` |
| CSS rotation | `rotate()`, `rotateX()`, `rotateY()`, `rotateZ()`, `rotate3d()` |
| CSS scaling | `scale()`, `scaleX()`, `scaleY()`, `scaleZ()`, `scale3d()` |
| JavaScript | `ready`, `currentSrc`, `boundingBoxCenter`, `boundingBoxExtents` |

1. Use `<model src="…">` for one asset or ordered `<source>` children for alternate formats. Use `poster` for a loading preview. Keep essential information and a 2D alternative available outside the model.
2. Set `spatial: page` on the model and size it with CSS `width` and `height`. Use `inset-back` for depth placement and static CSS transforms as needed.
3. Add JavaScript only when the page needs to react to loading or use asset bounds. Check for `ready`, handle rejection, then read `currentSrc`, `boundingBoxCenter`, and `boundingBoxExtents`.
4. Verify asset loading, rendering, and placement on the target PICO Browser build. Feature detection alone does not verify rendering.

See [examples and API notes](references/usage.md) for markup, CSS, JavaScript, and source links.
