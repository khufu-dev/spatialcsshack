# HTML `<model>` on PICO Browser

## Embed a model

Use `src` for a single asset and replace the example paths with real project assets. A `poster` is a loading preview. Keep a separate 2D alternative available even if the model fails to load.

```html
<figure>
  <model id="teapot" src="./teapot.glb" poster="./teapot.png"></model>
  <figcaption><a href="./teapot.png">View the 2D image of the teapot</a></figcaption>
</figure>
```

```css
#teapot {
  display: block;
  spatial: page;
  width: 320px;
  max-width: 100%;
  height: 240px;
}
```

For alternate formats, replace only the `<model>` block with the following. Omit the parent `src` so the browser can select from the ordered `<source>` candidates. A valid, non-empty parent `src` takes precedence.

```html
<model id="teapot" poster="./teapot.png">
  <source src="./teapot.glb" type="model/gltf-binary">
  <source src="./teapot.usdz" type="model/vnd.usdz+zip">
</model>
```

To raise the model, add `position: relative` and a positive `inset-back`, such as `24px`. Use `transform` with `translate()`, `rotate()`, `scale()`, or their axis-specific and 3D forms for static placement, orientation, or scale.

## Move a native model in space

```html
<div class="scene">
  <model src="./models/saturn.glb" aria-label="Saturn"></model>
</div>
```

```css
.scene { display: grid; place-items: center; spatial: page; }
.scene > model {
  spatial: page;
  position: relative;
  width: 96px;
  height: 96px;
  inset-back: 12px;
}
@media (prefers-reduced-motion: no-preference) {
  .scene > model { animation: approach 3s ease-in-out infinite alternate; }
}
@keyframes approach {
  from { transform: translateX(-40px); inset-back: 12px; }
  to   { transform: translateX(40px);  inset-back: 72px; }
}
```

## Inspect the loaded resource

Run this in a module after the markup is present. The model can render without the script.

```js
const model = document.querySelector("#teapot");
const ready = model?.ready;

if (typeof ready?.then === "function") {
  try {
    await ready;
    console.log({
      source: model.currentSrc,
      center: model.boundingBoxCenter,
      size: model.boundingBoxExtents,
    });
  } catch (error) {
    console.warn("Could not load the 3D model.", error);
  }
}
```

| API | Meaning |
| --- | --- |
| `ready` | Promise for the selected resource. Resolves when a valid model is loaded and processed; rejects if it cannot be used. |
| `currentSrc` | Absolute URL of the selected resource; empty when none is selected. A selected URL does not confirm a successful load. |
| `boundingBoxCenter` | Read-only `DOMPointReadOnly` with the center of the asset's axis-aligned bounds. |
| `boundingBoxExtents` | Read-only `DOMPointReadOnly` with the full size of those bounds along X, Y, and Z, in model coordinates. |

If the model does not appear, check the asset URL, its served MIME type, and CORS for cross-origin assets. Check `ready` for rejection, then confirm `spatial: page`, visible dimensions, and placement on PICO Browser.

## Compatibility notes

Portal mode, orbit mode, explicit `depth`, embedded model animations and playback APIs, `loading` modes, environment maps, custom `entityTransform`, drag and drop, and legacy SDK callbacks are currently not supported.

## Sources

- [Model WebCore](https://bytedance.us.larkoffice.com/docx/GQOcdYPRKoQGaCx7vusuXKC6sId) — PICO Browser compatibility.
- [`<model>` HTML Model element](https://bytedance.my.larkoffice.com/docx/TbBCdtuEloN06qxCSL7uVoTLsKg) — markup and spatial presentation.
- [`HTMLModelElement` Web API](https://bytedance.us.larkoffice.com/docx/UttlddU65ocmHPxtnK0uuFtjsZc) — property and promise behavior.
