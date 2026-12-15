# Black and neon theme

The site uses pitch black backgrounds and #D8FF00 accents. Original logo colours are preserved.

## Supplied hero

`UI FOR HERO.txt` contains a compiled application, including React, a WebGL botanical valley renderer and unrelated site UI. `scripts/prepare-hero.mjs` extracts the supplied renderer with its existing licence notices and excludes the unrelated interface. Run `node scripts/prepare-hero.mjs` after replacing the source file.

The generated files live in `public/hero/`. The scene runs inside a sandboxed iframe with network connections blocked by its content security policy. It receives only relative pointer coordinates. It does not run the supplied contact forms or navigation. HydBuilders content and links remain native HTML above the visual.

Visitors can pause the scene. Off-screen scenes are unmounted. Reduced-motion users receive a static background. If WebGL is unavailable, the headline and navigation remain usable. Audio is not enabled.

## Verification

Production build completed with 171 generated pages. Chromium confirmed that the hero iframe creates a canvas, the pause button removes it, and the homepage has no horizontal overflow at 390px. Desktop and mobile screenshots were inspected. The supplied renderer emits a non-blocking THREE.Clock deprecation warning; its bundled library has not been upgraded.
