# LB Nameplate Studio

**Version 1.2.1** · [Changelog](CHANGELOG.md) · [Releases](https://github.com/Lillebror420/lb-nameplate-studio/releases)

A customizable nameplate and international license plate-style card for Home Assistant.

![Gallery of all thirty-seven plate designs](screenshots/gallery.png)

**37 designs · 8 fonts · 5 languages · no extra dependencies**

Create personal nameplates, vehicle labels, room signs or decorative dashboard headers. Each design has the same slim proportions and supports free text, including Nordic and German characters. The registration plate designs are decorative, not official vehicle plates.

[Try the live demo](https://lillebror420.github.io/lb-nameplate-studio/) to design your plate and copy its YAML before installing.

## Installation

### HACS (custom repository)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Lillebror420&repository=lb-nameplate-studio&category=plugin)

1. Open HACS in Home Assistant and select **Custom repositories** from the three-dot menu.
2. Enter `https://github.com/Lillebror420/lb-nameplate-studio` and choose **Dashboard** (plugin).
3. Find **LB Nameplate Studio** and download it. Reload your browser.
4. Edit a dashboard, add a card and search for **LB Nameplate Studio**. If needed, add a manual card using the YAML below.

The project is intended for HACS custom repository installation first. It is not yet listed in the default catalog. HACS normally registers the resource automatically; if it does not, add `/hacsfiles/lb-nameplate-studio/lb-nameplate-studio.js` as a JavaScript module under dashboard resources.

### Manual installation

Download `lb-nameplate-studio.js` from the [latest release](https://github.com/Lillebror420/lb-nameplate-studio/releases/latest), or use the file in `dist/` on the default branch. Copy it to `/config/www/lb-nameplate-studio.js` and add `/local/lb-nameplate-studio.js?v=1.2.1` as a JavaScript module in dashboard resources. Reload your browser. No separate image files, custom integrations, API keys or external services are required.

## Configuration

Use the visual editor to select a design, font, text color, language, letter spacing, text size, outline, user profiles, dynamic text, subtitle, icon, backlighting, conditional designs, animation and tap actions. Changes in the editor appear in the preview and are stored in the dashboard when saved.

![Visual card editor in a standalone preview](screenshots/editor.png)

```yaml
type: custom:lb-nameplate-studio
name: YOUR NAME
variant: crystal_green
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
| `variant` | `crystal_red` | Plate design key, see below |
| `font` | `classic` | Font preset |
| `letter_spacing` | `10` | Spacing in SVG design units (0–30, UI step 0.5); scales with card width |
| `text_color` | `auto` | Automatic (dark on license plates, off-white otherwise), or a quoted HEX color such as `"#FF8800"`. Presets and a color picker are available in the visual editor. |
| `language` | `auto` | UI language, not the plate text |
| `id` | `navneskilt` if omitted in YAML | Unique ID per card for local storage; newly added visual cards receive a generated ID |
| `show_settings` | `true` | Show the local settings gear on ordinary fixed-text plates |
| `text_size` | Automatic (118 or 120) | Text size in SVG units, 30–145; long or tall text is fitted |
| `outline_width` | Automatic (0 on EU plates, 7 elsewhere) | Outline width, 0–14; 0 disables the outline |
| `outline_color` | `auto` | Automatic contrasting outline or quoted HEX color |
| `text_source` | `fixed` | `fixed`, `user` (signed-in user's name), or `entity` |
| `entity` | — | Entity ID for dynamic text |
| `attribute` | — | Optional state attribute instead of the entity state |
| `prefix`, `suffix` | Empty | Text before/after a dynamic value |
| `user_profiles` | `[]` | Per-user overrides, matched by Home Assistant user ID |
| `tap_action` | `action: none` | Optional tap/click action |
| `subtitle` | Empty | Optional second line (up to 32 Unicode code points) |
| `subtitle_source` | `fixed` | `fixed` or `entity` for live subtitle text |
| `subtitle_entity` | Empty | Entity for the subtitle; defaults to `entity` |
| `subtitle_attribute` | Empty | Optional attribute instead of the entity state |
| `subtitle_size` | `26` | Subtitle size, 12–48 SVG units |
| `subtitle_color` | `auto` | Main text color or quoted HEX color |
| `icon` | Empty | Optional MDI icon, e.g. `mdi:home` |
| `icon_position` | `left` | `left` or `right` |
| `icon_size` | `66` | Icon size, 24–110 SVG units |
| `icon_color` | `auto` | Main text color or quoted HEX color |
| `glow_mode` | `none` | `none`, `fixed` or `entity` |
| `glow_color` | `"#36d477"` | Fixed glow color or fallback for a light without RGB data |
| `glow_strength` | `65` | Glow strength, 0–100 percent |
| `glow_entity` | Empty | Light entity for synchronized glow |
| `animation` | `none` | `none`, `rainbow`, `pulse`, `shine`, `scroll` |
| `animation_speed` | `6` | Seconds per animation cycle, 2–30 |
| `design_rules` | `[]` | Ordered list of conditional design overrides |

### Designs

| Bus upholstery | Crystal | Danish-style license plate | Solid color |
| --- | --- | --- | --- |
| `busplys_red` | `crystal_red` | `plate_white` | `solid_red` |
| `busplys_blue` | `crystal_blue` | `plate_yellow` | `solid_blue` |
| `busplys_gray` | `crystal_gray` | | `solid_gray` |
| `busplys_yellow` | `crystal_yellow` | | `solid_yellow` |
| `busplys_green` | `crystal_green` | | `solid_green` |
| | | `plate_parrot` | `solid_black` |
| | | `plate_vintage` | `solid_white` |
| | | | `solid_purple` |
| | | | `solid_orange` |

Special designs: `carbon`, `aluminum`, `gold`, `neon`.

International designs (decorative interpretations fitted to the same 821:176 card proportions):

| Country | Variant |
| --- | --- |
| Germany | `plate_de` |
| Sweden | `plate_se` |
| Norway | `plate_no` |
| United Kingdom (front / rear) | `plate_uk_front`, `plate_uk_rear` |
| France | `plate_fr` |
| Netherlands | `plate_nl` |
| Italy | `plate_it` |
| Finland | `plate_fi` |
| United States (California) | `plate_us_ca` |


Legacy variants `bus_red`, `bus_blue`, `bus_gray`, `bus_yellow`, `bus_green` and the short aliases `red`, `blue`, `gray`, `yellow`, `green` still select the corresponding crystal designs. Existing configurations do not need to be changed.

### Personalization by Home Assistant user

The card matches the signed-in user's `hass.user.id` against `user_profiles`. In the visual editor, use **Personalization** to choose a known user (the full user list requires an administrator), or enter a user ID, then select **Add user**. Choose the profile to edit its name, design, font, text color, spacing, text size, outline and text source. Other properties are inherited from the default plate. Select **Default plate** to edit the fallback. The profiles are part of the dashboard configuration, not browser-specific settings.

```yaml
type: custom:lb-nameplate-studio
name: Welcome
variant: crystal_green
show_settings: false
user_profiles:
  - user_id: REPLACE_WITH_REAL_USER_ID
    name: Alex
    variant: busplys_blue
    font: serif
    text_size: 100
    outline_width: 4
    outline_color: "#101010"
  - user_id: REPLACE_WITH_ANOTHER_USER_ID
    text_source: user
    variant: gold
```

A profile can be removed in the editor. Users without a matching profile see the default. The real HA preview shows the signed-in user's plate; the standalone demo lets you switch sample users. Profiles are presentation preferences, not access control, and dashboard visibility or backend permissions remain unchanged.

### Dynamic text

Use the signed-in user's name, or display an entity state or attribute. Entity changes update the plate automatically. The configured `name` is the fallback if the entity is missing, unknown or unavailable, or its attribute is missing or not a scalar value. Add a prefix or suffix if desired. Entity values are displayed as text, not templates or HTML. The existing 32-character limit applies.

```yaml
type: custom:lb-nameplate-studio
name: Temperature
variant: aluminum
text_source: entity
entity: sensor.living_room_temperature
suffix: " °C"
text_size: 95
outline_width: 0
```

### Subtitle, icons, lighting and animation

Open the corresponding expandable sections in the visual editor. The main text and subtitle have separate sizes and colors; text is fitted to the space left by the optional icon and any registration plate bands. Home Assistant renders the selected MDI icon. The standalone demo renders eight representative icons (`mdi:home`, `mdi:car`, `mdi:star`, `mdi:heart`, `mdi:music`, `mdi:lightbulb`, `mdi:thermometer`, `mdi:account`); other valid icon names can be configured but show a placeholder in the demo.

```yaml
type: custom:lb-nameplate-studio
name: Living room
variant: busplys_green
subtitle: Home Assistant
subtitle_size: 26
icon: mdi:home
icon_position: left
glow_mode: entity
glow_entity: light.living_room
glow_color: "#36d477"
glow_strength: 65
animation: shine
animation_speed: 8
show_settings: false
```

Backlighting is a visual effect only. It never changes the light. In entity mode the glow follows the light's on/off state, RGB color (if available) and brightness. An unavailable or off light disables the glow. Fixed mode uses the configured color and strength. All animation modes respect the browser's reduced-motion preference.

### Conditional designs

Create rules in the visual editor or YAML. Rules are evaluated from top to bottom; the first matching rule overrides the relevant user profile or default plate. A rule can change the name (which switches that rule to fixed text), variant, text color, glow color, glow strength and/or subtitle. A non-empty rule subtitle overrides the dynamic subtitle for that rule. Unspecified fields are inherited. Use `eq` (equals), `ne` (not equal), `gt` (numeric greater than) or `lt` (numeric less than). Optional `attribute` selects an entity attribute instead of its state. State comparisons (`eq`, `ne`) include `unknown` and `unavailable`. A configured entity that is missing from the state registry is treated as `unavailable`. Empty entity IDs and missing attributes do not match; numeric comparisons ignore unknown/unavailable states. If no rules match, the usual profile or default design is displayed. The optional local gear is disabled for conditional plates.

```yaml
type: custom:lb-nameplate-studio
name: Away
variant: solid_gray
show_settings: false
design_rules:
  - entity: person.alex
    operator: eq
    value: home
    name: Welcome home
    variant: busplys_green
    text_color: "#FFFFFF"
    glow_color: "#35D477"
    glow_strength: 65
  - entity: sensor.living_room_temperature
    operator: gt
    value: 25
    name: Warm room
    variant: solid_red
```

### Live presence subtitle and design

Choose **Entity state** under **Subtitle source** in the subtitle and icon section. Set a subtitle entity, or leave it empty to reuse `entity`. Person and device tracker states `home`, `not_home` and `away` are localized in the selected card language. Unknown and unavailable states are also localized; zone names remain unchanged. The fixed subtitle is used if no entity is configured or a requested attribute is missing. A non-empty subtitle override in a matching design rule takes precedence.

```yaml
type: custom:lb-nameplate-studio
name: Alex
variant: busplys_green
show_settings: false
entity: person.alex
subtitle_source: entity
glow_mode: fixed
glow_color: "#36d477"
glow_strength: 44
design_rules:
  - entity: person.alex
    operator: ne
    value: home
    variant: busplys_red
    glow_color: "#ff3030"
```

Only `home` is green; every other state, including named zones and missing entities, is red. This does not require another custom card or integration.

The Live Demo includes sample presence, temperature, RGB light state and color controls. Replace demo entity IDs with real entities in Home Assistant. Lighting and rule changes in the demo are simulated.

### Tap actions

Actions apply to the whole card, independently of profiles. Choose **None**, **Navigate**, **Open URL**, **More info**, or **Perform action** in the visual editor. Navigation accepts a dashboard path beginning with `/`, URLs must use HTTP or HTTPS, and More info opens the selected entity (or the dynamic text entity). For service calls, the editor supports a service name, optional target entity, and confirmation. Advanced service data and target objects can be set using YAML.

```yaml
tap_action:
  action: navigate
  navigation_path: /dashboard-home/living-room
```

```yaml
tap_action:
  action: perform-action
  perform_action: light.toggle
  target:
    entity_id: light.living_room
  confirmation: true
```

A service action is confirmation-enabled by default when configured in the visual editor. Actions run using the current user's Home Assistant permissions. The demo never executes real actions; replace example user IDs and entity IDs with your own when copying its YAML.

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

For personalized, dynamic or conditional plates, the local gear and old browser overrides are disabled so that the dashboard configuration takes precedence. Ordinary fixed-text cards keep the legacy gear behavior. All artwork is embedded in the module. The card reads only Home Assistant frontend data for configured entities and current users; the editor may request the HA user list as an admin. It makes no external requests unless the user explicitly triggers an external URL action.

## Updating from a private 0.1.x build

Remove the old `/local/lb-nameplate.js?...` dashboard resource before installing the new module. Do not load both versions together: they register the same custom element. Your existing YAML type, variants and explicit IDs are supported. Existing locally saved preferences remain in the browser; the public artwork differs from the original private images. For the new upholstery designs, select a `busplys_*` variant.

## Compatibility and support

The module was tested in a standalone Chromium preview with mocked Home Assistant frontend data. The earlier 1.0.3 release was installed successfully via the Home Assistant marketplace. Version 1.2.1 includes automated tests for dynamic subtitles and unavailable-state rules; live Home Assistant installation, native icon rendering and action execution remain to be verified. Please report issues with your Home Assistant version, browser, card configuration and a screenshot with personal details removed.

[Report an issue](https://github.com/Lillebror420/lb-nameplate-studio/issues) · [Changelog](CHANGELOG.md)

## Development

The readable, dependency-free source is `dist/lb-nameplate-studio.js`. No build step is required. Run `node --check dist/lb-nameplate-studio.js` and `node tests/smoke.cjs` to check the module and its registration. Open `tests/preview.html` through a local HTTP server (e.g. `python -m http.server 8000` from the repository root) for a standalone gallery and editor. The preview is not a real Home Assistant instance.

## License

MIT. See [LICENSE](LICENSE). The crystal artwork is procedural; the five bus upholstery designs are newly generated, bus-upholstery-inspired illustrations. No third-party product photographs or reference images are distributed. System fonts are not included. Not affiliated with Home Assistant or any vehicle registration authority.

## Maintainer release checklist

1. Update `VERSION` and the header in `dist/lb-nameplate-studio.js`, the version display and script URLs in `index.html`, this README and the top entry in `CHANGELOG.md`.
2. Run `node tests/smoke.cjs` and commit the files.
3. Push a matching tag (for example `v1.2.1`). The Release workflow creates a GitHub release with the matching changelog entry and the JavaScript asset. For an existing tag, run the workflow manually using that tag; it reads the files from the tagged commit, not the current branch.
