# Vantis Solar Flow Card

A Home Assistant dashboard card for live solar production, household demand and two-way grid power. Add a battery and one separately measured appliance if needed.

The illustrated house shows live paths between the rooftop panels, inverter, grid and household. The optional battery changes direction when it discharges. Inactive paths stop moving. The illustration is embedded in the card and loads locally.

![Illustrated daytime solar export and night-time grid import in rain, using sample data](https://raw.githubusercontent.com/andreidima11/flux-solar/main/preview.png)

**[Instalare și configurare în română](INSTALARE.md)** · **[Download v1.9.4](https://github.com/andreidima11/flux-solar/releases/tag/v1.9.4)**

## Animated weather and sun

Production sits directly above the panels and consumption above the house. Thin guide lines connect each reading to the roof. Grid import and export appear below the house. The upper sky stays free of controls and readings. The card draws the house and clouds with inline SVG in every theme.

<img src="https://raw.githubusercontent.com/andreidima11/flux-solar/main/weather.svg" alt="Animated solar flow with a partly cloudy sky above the roof" width="400">

The illustration uses example readings. In **Entities**, select **Weather** and **Sun** independently. Both fields start empty. In YAML, add these lines to your existing power sensors and substitute your own entity IDs.

```yaml
weather: weather.home
sun: sun.sun
```

- **Weather** supplies the current condition and temperature. Tap the weather reading beside History for entity details. Clouds, rain, snow, hail, fog, wind and lightning respond to the reported condition. With weather alone, sunny and partly cloudy skies use a decorative sun.
- Cloud layers cross in front of the sun at different speeds. The selected weather entity supplies `wind_speed`, `wind_speed_unit` and `wind_bearing`. Zero speed pauses the clouds. Missing speed gives a gentle drift. Speed without a unit is interpreted as km/h. The animation uses a bounded visual scale, with the east–west component of wind direction controlling travel and rain tilt. Cloud positions are illustrative.
- **Sun** uses azimuth and elevation, with east on the left and west on the right. Height follows elevation. This is a compressed sky projection independent of the illustrated roof direction. The sun disappears below the horizon. The moon and stars are decorative. When a selected Sun entity lacks coordinates, the card does not invent a position.
- With Sun alone, the reading next to History shows azimuth followed by elevation in degrees. The sky works in both views and respects reduced motion. Leaving both fields empty keeps the previous layout.

## Compact dashboard

<img src="https://raw.githubusercontent.com/andreidima11/flux-solar/main/compact.svg" width="400" alt="Compact card with animated solar flow, production, consumption and grid export">

The miniature uses the same roof, panels and inverter as the expanded view. Production and consumption appear side by side, with **Import** or **Export** and the current power in W or kW below. Blue pulses travel from the grid to the inverter during import. Green pulses travel from the inverter to the grid during export. The animated sky stays visible in compact view. Expand the card to see the temperature. [Preview day and night](compact.png).

Under **Appearance**, enable **Compact view**. Tap the small house or anywhere on the card to expand it. The up arrow below the house or Escape returns to the summary. In the full view, tap the inverter for diagnostics or History for daily energy totals. The illustrations above use sample data.

To update an existing dashboard, keep your sensor IDs and add these lines to the card:

```yaml
appearance: vantis
compact: true
size: medium
```

## Inverter / Invertor

Tap the small square inverter on the wall under the solar panels. The **Inverter** tab in the card editor has 13 optional entity selectors. Tap any reading to see its Home Assistant details. **Live** returns to the house. The page shows configured readings only, with a dash for unavailable data. Values use the units and display precision of Home Assistant.

În editorul cardului deschide fila **Invertor** și alege entitățile disponibile. Apasă invertorul desenat sub panouri pentru datele în timp real. Pentru detalii apasă o valoare, iar pentru revenire apasă **Acum**. Configurarea este independentă de modul Direct sau Calculat.

Optional YAML block to add alongside the existing card fields. Replace these examples with your own entity IDs.

```yaml
inverter:
  status: sensor.inverter_status
  temperature: sensor.inverter_temperature
  efficiency: sensor.inverter_efficiency
  frequency: sensor.inverter_frequency
  voltage_a: sensor.voltage_a
  voltage_b: sensor.voltage_b
  voltage_c: sensor.voltage_c
  voltage_ab: sensor.voltage_ab
  voltage_bc: sensor.voltage_bc
  voltage_ca: sensor.voltage_ca
  current_a: sensor.current_a
  current_b: sensor.current_b
  current_c: sensor.current_c
```

## History / Istoric

Tap **History** to open today in Home Assistant’s time zone. Choose a date, step through days with the arrows or tap **Today**. Select a daily total to chart it, then tap a bar for the hourly reading. Refresh updates the selected day. **Live** returns to the house.

The card reads the Energy dashboard configuration and Recorder hourly statistics on demand. No additional YAML is needed. It shows electricity production, consumption, imports, exports, battery charge and discharge, configured costs, earnings and devices where recorded. Configured water and heat meters are listed separately. Gas meters, gas devices and gas costs are excluded. Changing dates keeps the chart and totals area in place while the new day loads. Consumption comes from the home meter when available. Otherwise it is estimated from solar + imports + discharge − exports − charging. Devices are never added twice.

**Istoric** se deschide pe ziua de azi. Alege data, apoi apasă un total și o bară pentru a vedea valoarea pe oră. Apasă **Acum** pentru a reveni la casă. Cardul citește statisticile din tabloul Energie. Gazul și costurile lui sunt excluse. La schimbarea datei, cardul păstrează spațiul graficului și al valorilor până la încărcarea noilor date. Datele zilei curente pot întârzia. Un consumator apare aici dacă are statistici în Energie. Senzorii instantanei în W sau kW nu generează automat istoric în kWh.

Missing readings are shown as dashes or gaps. Incomplete totals include only recorded hours. The dashboard can report new readings with a delay. Costs use configured statistics, not an estimate from the current tariff.

## Install with HACS

In HACS, open the three-dot menu and select **Custom repositories**. Add this repository's GitHub URL as **Dashboard**. Find **Vantis Solar Flow Card**, download it and refresh Home Assistant. Remove any older manual resource for the same card to avoid loading two copies.

## Appearance / Aspect

New cards from the picker use **Vantis**. Existing cards without a theme keep automatic theme selection. Card corners still follow Home Assistant.

| Option | Values |
| --- | --- |
| `appearance` | `vantis`, `classic` (Home Assistant colors), `noctis`, `auto`, `light`, `dark` |
| `size` | `small`, `medium` (default), `large` |
| `compact` | `false` by default. Allow automatic dashboard height for expansion. |
| `name` | Optional compact heading |
| `language` | `auto` follows Home Assistant, with English fallback. Use `ro` or `en` to override. |

Choose **Entities** to configure live power, **Appearance** for presentation or **Inverter** for diagnostics. Power is in W or kW. The compact view compares import and export to choose the direction, then displays the corresponding sensor reading. When both readings are zero it shows **Import 0 W**. Missing readings are never counted as zero.

## Configuration

Add **Vantis Solar Flow Card** to a dashboard. The visual editor starts with no sensors selected. To start from a manual card, enter the following and switch to the visual editor.

```yaml
type: custom:flux-solar
```

### Calculated mode / Mod calculat (v1.1.0)

For systems without a battery, select **Calculated** and choose three power sensors. Supplying `solar_to_load` in YAML selects this mode automatically. Use the solar power consumed directly by the home, excluding exports. The card adds export to this reading for production and import for consumption. It never adds the optional appliance again. Missing inputs leave affected totals blank. Choose **Direct** for a battery. Switching modes clears input fields that no longer apply.

În editor alege **Calculat** pentru instalații fără baterie. La **Din panouri spre casă** selectează doar puterea consumată direct din panouri. Cardul adaugă exportul pentru a calcula producția și importul pentru a calcula consumul. Consumatorul opțional este afișat separat. Schimbarea modului șterge câmpurile care nu se mai aplică.

```yaml
type: custom:flux-solar
solar_to_load: sensor.solar_to_home
grid_import: sensor.grid_import
grid_export: sensor.grid_export
```

### Direct mode / Mod direct

Choose instantaneous power sensors in W or kW. Energy totals in kWh are unsupported. A dash means no valid reading. Tap a tile for the entity details.

| Field | Sensor or setting |
| --- | --- |
| solar | Total solar production including exported power |
| load | Total household consumption |
| grid_import | Power drawn from the grid |
| grid_export | Power sent to the grid |
| battery | Optional signed battery power, positive when charging |
| invert_battery | Enable for batteries reporting positive discharge |
| battery_soc | Optional percentage displayed with battery power |
| extra | Optional appliance power, already included in the household total |
| extra_name | Optional custom label |
| extra_icon | Optional MDI icon |

Use separate import and export sensors. The card displays their magnitudes. Only battery power uses the sign to determine direction.

## Configurare în română

În HACS, adaugă adresa proiectului la **Custom repositories**, categoria **Dashboard**. Descarcă **Vantis Solar Flow Card** și reîncarcă pagina. În editorul vizual alege senzorii pentru producția totală, consumul total, import și export. Folosește senzori de putere în W sau kW. Bateria și consumatorul suplimentar sunt opționale. Activează inversarea semnului dacă bateria raportează valori pozitive la descărcare.

The card and editor follow the Home Assistant interface language. Romanian is used for Romanian profiles and English for all others. Custom appliance names are displayed as entered.

## Testing

Run `node check.cjs` for simulated state and editor tests. Live Home Assistant testing is pending.
