# Flux Solar

A Home Assistant dashboard card for live solar production, household demand and two-way grid power. Add a battery and one separately measured appliance if needed.

The illustrated house shows live paths between the rooftop panels, inverter, grid and household. The optional battery changes direction when it discharges. Inactive paths stop moving. The illustration is embedded in the card and loads locally.

![Power flow schematic, simulated values](flow.svg)

## Install with HACS

In HACS, open the three-dot menu and select **Custom repositories**. Add this repository's GitHub URL as **Dashboard**. Find **Flux Solar**, download it and refresh Home Assistant. Remove any older manual resource for the same card to avoid loading two copies.

## Appearance / Aspect

Choose **Theme** in the visual editor. The default `appearance: auto` follows the Home Assistant light/dark setting and recognizes Noctis by name. Use `appearance: noctis` to force the Noctis palette, including when a dashboard overrides the profile theme. Other options are `light` and `dark`. The outer corners follow the native Home Assistant card style.

În editor alege **Temă**. Poți selecta Automat, Luminoasă, Întunecată sau Noctis. Pentru Noctis poți adăuga `appearance: noctis` la configurația existentă. Colțurile exterioare urmează tema Home Assistant.

## Configuration

Add **Flux Solar** to a dashboard. The visual editor starts with no sensors selected. To start from a manual card, enter the following and switch to the visual editor.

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

În HACS, adaugă adresa proiectului la **Custom repositories**, categoria **Dashboard**. Descarcă **Flux Solar** și reîncarcă pagina. În editorul vizual alege senzorii pentru producția totală, consumul total, import și export. Folosește senzori de putere în W sau kW. Bateria și consumatorul suplimentar sunt opționale. Activează inversarea semnului dacă bateria raportează valori pozitive la descărcare.

The card and editor follow the Home Assistant interface language. Romanian is used for Romanian profiles and English for all others. Custom appliance names are displayed as entered.

## Testing

Run `node check.cjs` for simulated state and editor tests. Live Home Assistant testing is pending.
