---
name: html-model
description: Embed and troubleshoot native HTML model elements. Use for GLB and USDZ sources, posters, spatial placement and motion, or HTMLModelElement APIs.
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
2. For spatial scenes, start with a sized `<model>` directly inside a `spatial: page` container. Set `spatial: page` and `position: relative` on the model. Apply motion to the model itself: translate in X/Y and vary a positive `inset-back` to move toward and away from the viewer. A fixed offset gives a fixed depth.
3. Add JavaScript only when the page needs to react to loading or use asset bounds. Check for `ready`, handle rejection, then read `currentSrc`, `boundingBoxCenter`, and `boundingBoxExtents`.
4. Verify loading and visibility separately. A resolved `ready` promise and nonzero bounds do not prove the mesh is visible. Hide any fallback during the visual check, identify a feature of the actual asset, and check the composed headset or emulator view. For depth motion, also compare computed `inset-back` at two points in the animation.

See [examples and API notes](references/usage.md) for markup, CSS, JavaScript, and source links.
