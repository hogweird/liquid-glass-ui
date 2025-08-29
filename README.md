# liquid-glass-ui

messing around with the "liquid glass" look that is suddenly everywhere since june. refraction, rgb split,
frosted blur and a highlight that follows the pointer, drawn with webgl2 under plain react components.

![player](docs/player.png)

not a real ui kit. more a sketchbook that happens to have components.

## run

```
npm install
npm run dev
```

screens: `#player`, `#dashboard`, `#lock`, `#sandbox`

url flags:

- `?nogl` - force the css `backdrop-filter` fallback
- `?debug=normals` / `?debug=sdf` - show the normals / distance field instead of glass

## how it works

- one fullscreen canvas behind the page. the backdrop (blobs, grid, aurora) is drawn procedurally into a 2d
  canvas at half res and uploaded as a texture
- every glass thing is a normal dom element. it registers itself and the renderer reads its
  `getBoundingClientRect()` every frame and draws a quad there. text, buttons etc stay real dom on top
- fragment shader: rounded-rect sdf -> bevel on the rim -> normals from the sdf gradient. the backdrop gets
  sampled with an offset along the normal (refraction), r/g/b with slightly different offsets (aberration),
  mixed with a pre-blurred copy (frost)
- blur: quarter res, separable gaussian, 3 passes
- light sits a bit above the pointer, blinn-phong on the bevel normals
- no webgl2 (or the context gets lost) -> `backdrop-filter: blur()` and the backdrop canvas shown as is
- `prefers-reduced-motion` freezes the backdrop, parks the light, no dock magnification

## components

- `GlassProvider` - canvas + renderer, takes a backdrop
- `GlassCard` - basic panel. radius, bevel, refraction, aberration, frost
- `Dock` - magnifies on hover, tooltips
- `Toolbar` - segmented thing at the top, sliding pill
- `Modal` - kind of works, see below

## limitations / todo

- the glass only sees the procedural backdrop. capturing arbitrary dom into a texture is out of scope, so text
  and other glass behind a panel are not refracted
- modal: text of the cards behind it is not dimmed (only their glass). focus trap is half done, shift+tab
  gets out, focus doesn't go back to the button that opened it
- one blur radius for everything, `frost` only mixes between sharp and blurred
- glass lags a frame behind the dom when scrolling fast (rects are read in rAF)
- nested glass (glass on glass) just draws on top, no refraction of the panel below
- tests: `npm test` (only the math), shots: `npm run shots` (playwright, needs a browser)

![dashboard](docs/dashboard.png)
![lock](docs/lock.png)
