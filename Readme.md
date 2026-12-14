# SpatialCSS Hackathon

[Spatial CSS Hackathon Production](https://spatialcsshack.vercel.app)

A Spatial CSS Hackathon application for Pico OS 6.

## Getting Started

```bash
# Start development server
npx http-server .  -c-1
```

Open [http://localhost:8080](http://localhost:8080) on local machine or [http://10.0.2.2:8080/](http://10.0.2.2:8080/) on PICO Browser in the Swan emulator

## Coding Guidelines

Use modern web standards and prefer the simplest native solution: HTML for structure and built-in interactions, CSS for layout and motion, and JavaScript when behavior needs it. Check new features in the target PICO Browser and progressively enhance a usable baseline when support varies.

### HTML

- Keep markup concise and semantic. Use native controls, links for navigation, and buttons for actions.
- Label controls, give informative and images alt text.

### CSS

- Use modern CSS where it simplifies the code. Keep selectors simple and add classes only where they help.
- Keep styling simple. Reuse the existing palette and typography, default to system fonts, and skip decorative effects unless they serve a clear purpose.
- Prefer CSS transitions and animations over JavaScript.

### JavaScript

- Use JavaScript for behavior HTML and CSS can’t handle. Prefer modern language features and browser APIs when they make the code clearer.
- Give functions clear names and keep each focused on one task.
