# Vantis Solar Flow Card

În HACS, deschide meniul ⋮ → **Custom repositories** și adaugă `https://github.com/andreidima11/flux-solar` la categoria **Dashboard**. Descarcă **Vantis Solar Flow Card**, reîncarcă pagina și adaugă acest card în tablou. Dacă e deja instalat, actualizează-l din HACS.

## Nu am senzor de consum

Pentru o instalație fără baterie, alege **Entități → Mod de calcul → Calculat**. Completează trei senzori de putere în W sau kW.

| Câmp | Ce măsoară |
| --- | --- |
| Din panouri spre casă | Puterea solară folosită direct în casă, fără export |
| Din rețea | Puterea preluată din rețea |
| Livrat în rețea | Puterea trimisă în rețea |

Cardul adună puterea din panouri spre casă cu importul pentru a afla consumul și cu exportul pentru a afla producția. Un consumator separat, cum ar fi magazia, este deja inclus în consum.

În modul **Direct** alegi senzorii pentru producția și consumul totale, import și export. Poți adăuga puterea bateriei și nivelul în procente. Dacă senzorul raportează o putere pozitivă la descărcare, activează opțiunea cu acest nume.

## Aspect

Cardurile noi pornesc cu tema Vantis. Cele existente își păstrează tema. Pentru a folosi noul aspect, deschide **Aspect** și alege **Vantis**. Poți selecta dimensiunea, limba și titlul compact. Limba automată urmează Home Assistant și folosește engleza când limba nu este româna.

Pentru afișare compactă, activează **Vedere compactă** și lasă înălțimea automată. Apasă cardul pentru a vedea casa, apoi săgeata în sus sau Escape pentru a reveni. În YAML poți adăuga aceste opțiuni la senzorii existenți.

```yaml
appearance: vantis
compact: true
size: medium
```

## Invertor și istoric

În fila **Invertor**, alege doar entitățile disponibile. Apasă invertorul desenat pe casă pentru valorile live. **Istoric** afișează ziua curentă și permite alegerea altei date. Datele vin din tabloul Energie și nu includ gazul. Apasă un total și apoi o bară pentru a vedea valoarea pe oră.
