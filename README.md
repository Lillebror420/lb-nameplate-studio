# LB Nameplate Studio

A customizable nameplate and Danish-style license plate card for Home Assistant.

**[Try the interactive Live Demo](https://lillebror420.github.io/lb-nameplate-studio/)** — design your plate, preview changes and copy ready-to-use YAML without Home Assistant.

![Gallery of all twelve plate designs](screenshots/gallery.png)

**12 designs · 8 fonts · 5 languages · no extra dependencies**

Create personal nameplates, vehicle labels, room signs or decorative dashboard headers. Each design has the same slim proportions and supports free text, including Nordic and German characters. The registration plate designs are decorative, not official vehicle plates.

## Installation

### HACS (custom repository)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Lillebror420&repository=lb-nameplate-studio&category=plugin)

1. Open HACS in Home Assistant and select **Custom repositories** from the three-dot menu.
2. Enter `https://github.com/Lillebror420/lb-nameplate-studio` and choose **Dashboard** (plugin).
3. Find **LB Nameplate Studio** and download it. Reload your browser.
4. Edit a dashboard, add a card and search for **LB Nameplate Studio**. If needed, add a manual card using the YAML below.

The project is intended for HACS custom repository installation first. It is not yet listed in the default catalog. HACS normally registers the resource automatically; if it does not, add `/hacsfiles/lb-nameplate-studio/lb-nameplate-studio.js` as a JavaScript module under dashboard resources.

### Manual installation

Download `lb-nameplate-studio.js` from the [latest release](https://github.com/Lillebror420/lb-nameplate-studio/releases/latest), or use the file in `dist/` on the default branch. Copy it to `/config/www/lb-nameplate-studio.js` and add `/local/lb-nameplate-studio.js?v=1.0.1` as a JavaScript module in dashboard resources. Reload your browser. No separate image files, custom integrations, API keys or external services are required.

## Configuration

Use the visual editor to select a design, font, text color, language and letter spacing. Changes in the editor appear in the preview and are stored in the dashboard when saved.

![Visual card editor in a standalone preview](screenshots/editor.png)

```yaml
type: custom:lb-nameplate-studio
name: YOUR NAME
variant: bus_green
font: classic
letter_spacing: 10
text_color: auto
language: auto
id: living-room-nameplate
show_settings: false
```

| Option | Default | Description |
| --- | --- | --- |
| `type` | Required | `custom:lb-nameplate-studio` |
| `name` | Localized placeholder | Free text, up to 32 Unicode code points |
| `variant` | `bus_red` | Plate design key, see below |
| `font` | `classic` | Font preset |
| `letter_spacing` | `10` | Spacing in SVG design units (0–30, UI step 0.5); scales with card width |
| `text_color` | `auto` | Automatic (dark on license plates, off-white otherwise), or a quoted HEX color such as `"#FF8800"`. Presets and a color picker are available in the visual editor. |
| `language` | `auto` | UI language, not the plate text |
| `id` | `navneskilt` if omitted in YAML | Unique ID per card for local storage; newly added visual cards receive a generated ID |
| `show_settings` | `true` | Show the small settings gear on the plate |

### Designs

| Patterned | Danish-style license plate | Solid color |
| --- | --- | --- |
| `bus_red` | `plate_white` | `solid_red` |
| `bus_blue` | `plate_yellow` | `solid_blue` |
| `bus_gray` | | `solid_gray` |
| `bus_yellow` | | `solid_yellow` |
| `bus_green` | | `solid_green` |

Legacy variants `red`, `blue`, `gray`, `yellow` and `green` still map to patterned designs. The public version uses newly generated crystal artwork, rather than the private reference images used in early builds.

### Fonts

`classic`, `modern`, `rounded`, `condensed`, `serif`, `mono`, `script`, `tech`.

Font presets use system fonts and fallbacks; their appearance can vary by operating system. No fonts are downloaded or distributed. Long text is fitted horizontally to the plate.

### Languages

| Value | Language |
| --- | --- |
| `auto` | Home Assistant language, English fallback for unsupported languages |
| `en` | English |
| `da` | Dansk |
| `nb` | Norsk (bokmål) |
| `sv` | Svenska |
| `de` | Deutsch |

Switching the UI language does not translate your nameplate text.

### Local settings and privacy

The optional gear menu changes the name and design in the current browser only. Font, spacing, text color and language are configured in the dashboard editor. Locally saved names and designs override the dashboard defaults for the same card ID. To clear an override, open the gear menu, select Reset and Save. Keep IDs unique if you use multiple cards. Disable the gear if you want a clean, decorative plate.

The card makes no external network requests and requires no entity access. It only stores optional local name/design overrides in browser local storage. All artwork is embedded in the module.

## Updating from a private 0.1.x build

Remove the old `/local/lb-nameplate.js?...` dashboard resource before installing the new module. Do not load both versions together: they register the same custom element. Your existing YAML type, variants and explicit IDs are supported. Existing locally saved preferences remain in the browser; public patterned artwork differs from the original private images.

## Compatibility and support

The module was tested in a standalone Chromium preview with mocked Home Assistant frontend data. Installation through a live Home Assistant/HACS instance is still to be verified for this first public release. Please report issues with your Home Assistant version, browser, card configuration and a screenshot with personal details removed.

[Report an issue](https://github.com/Lillebror420/lb-nameplate-studio/issues) · [Changelog](CHANGELOG.md)

## Live Demo hosting

The repository root contains a standalone static site (`index.html` and `demo.js`) that uses the same module as Home Assistant. To publish it on GitHub Pages, select **Settings → Pages → Deploy from a branch → main → /(root) → Save**. The site uses relative paths and does not need a build step.

## Development

The readable, dependency-free source is `dist/lb-nameplate-studio.js`. No build step is required. Run `node --check dist/lb-nameplate-studio.js` and `node tests/smoke.cjs` to check the module and its registration. Open `tests/preview.html` through a local HTTP server (e.g. `python -m http.server 8000` from the repository root) for a standalone gallery and editor. The preview is not a real Home Assistant instance.

## License

MIT. See [LICENSE](LICENSE). The public artwork is generated by this project; the original private bus-light reference images are not distributed. System fonts are not included. Not affiliated with Home Assistant or any vehicle registration authority.
