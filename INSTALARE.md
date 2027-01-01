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

Pentru afișare compactă, activează **Vedere compactă** și lasă înălțimea automată. În stânga apare casa în miniatură, iar în dreapta vezi producția și consumul. Sub ele apare **Import** sau **Export** și puterea indicată de senzorul corespunzător, în W sau kW. Animația meteo rămâne vizibilă în modul compact. Temperatura apare în vederea extinsă. Apasă cardul pentru a extinde imaginea, apoi săgeata de sub casă sau Escape pentru a reveni.

![Exemple de zi și de noapte cu date simulate](compact.png)

În YAML poți adăuga aceste opțiuni la senzorii existenți.

```yaml
appearance: vantis
compact: true
size: medium
```

## Invertor și istoric

În fila **Invertor**, alege doar entitățile disponibile. Apasă invertorul desenat pe casă pentru valorile live. **Istoric** afișează ziua curentă și permite alegerea altei date. Datele vin din tabloul Energie și nu includ gazul. Apasă un total și apoi o bară pentru a vedea valoarea pe oră.

## Vreme și poziția soarelui

În **Entități**, selectează **Vreme** pentru condițiile meteo și temperatura actuală și **Soare** pentru poziția soarelui. Ambele câmpuri sunt opționale. Pentru YAML, adaugă doar liniile dorite lângă senzorii de putere și înlocuiește identificatorii cu cei din Home Assistant.

```yaml
weather: weather.home
sun: sun.sun
```

În ambele moduri, estul este în stânga și vestul în dreapta. Cardul proiectează azimutul și elevația pe cerul desenat, independent de orientarea acoperișului. După apus, soarele dispare. Luna și stelele sunt decorative. Dacă alegi doar vremea, soarele are o poziție ilustrativă. Dacă ai ales o entitate Soare și îi lipsesc coordonatele, cardul ascunde soarele.

Apasă pe vreme lângă **Istoric** pentru detalii. Dacă ai configurat doar Soare, aici apar azimutul și elevația, în această ordine. Animațiile respectă opțiunea de reducere a mișcării din sistem.

## Aspectul cerului

Cerul rămâne liber în partea de sus. Producția apare deasupra panourilor, iar consumul deasupra casei. Liniile subțiri leagă valorile de acoperiș. Importul și exportul apar doar sub casă în vederea extinsă. Pentru nori și ploaie folosește entitatea **Vreme** deja selectată. Nu ai nevoie de un senzor de vânt separat.

Norii trec prin fața soarelui în două straturi. Viteza animației depinde de vânt. La calm, norii stau pe loc. Când viteza lipsește, se deplasează încet. Cardul interpretează viteza fără unitate ca km/h. Direcția est–vest a vântului schimbă sensul de deplasare și înclinarea ploii. Pozițiile norilor sunt ilustrative.
