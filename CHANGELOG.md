# Changelog

## 1.1.0

- Add user-ID-based profiles with inherited defaults and a visual profile editor.
- Display signed-in user names, entity states or attributes with optional prefix/suffix and fixed-text fallback.
- Add adjustable text size and outline width/color, including no outline.
- Add tap actions: navigation, HTTP(S) URL, entity more-info and Home Assistant service calls with optional confirmation.
- Add ten designs: carbon fiber, brushed aluminum, black and gold, neon blue, Danish mixed plate, vintage black plate, and four new solid colors (27 total).
- Update all five translations, live demo, YAML export, gallery and documentation. Demo users and entities are simulated; no real actions execute.
- Preserve prior variants and configuration aliases; local overrides are disabled when profiles or dynamic text are used.


## 1.0.3 — Bus upholstery designs

- Added five newly generated bus upholstery designs in red, blue, gray, yellow and green.
- Separate translated category in the card editor and local settings; available in the live demo and preview gallery.
- Same slim proportions and existing typography and color controls.
- New `busplys_*` keys preserve all `crystal_*` variants and legacy aliases.
- All 17 backgrounds are self-contained in the JavaScript module.

## 1.0.2 — Crystal design names

- Renamed crystal designs in all five languages, the live demo and documentation.
- New `crystal_*` variant keys; legacy `bus_*` and short color aliases remain supported.
- Artwork and existing card settings are unchanged.

## 1.0.1 — Text color

- Text color selector in the visual editor with automatic defaults, eight presets, native color picker and HEX input.
- Live preview, translated controls in all five languages and backward-compatible `text_color` configuration.
- Existing designs, proportions, fonts and local name/design overrides are unchanged.

## 1.0.0 — First public release candidate

- Self-contained JavaScript module for HACS and manual installation.
- Five original procedural crystal designs replace the private reference images for public distribution.
- Two Danish-style registration plates and five solid-color plates.
- Eight font presets, adjustable letter spacing, five languages and automatic locale selection.
- Visual editor and optional local settings menu; all designs share the same 821:176 aspect ratio.
- Existing variant aliases, explicit card IDs and local settings storage remain compatible.
- Unique default IDs for newly added cards, safer variant lookup and legacy storage reset.
- Documentation, MIT license, screenshots and HACS validation workflow.

Earlier 0.1.x builds were private development versions.
