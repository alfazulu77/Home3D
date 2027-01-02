# Home3D card

![Home3D](images/icon.png)

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
![Versione](https://img.shields.io/badge/versione-1.10.1-orange)
![License](https://img.shields.io/badge/license-MIT-green)

**🇮🇹 [Italiano](#-italiano) · 🇬🇧 [English](#-english)**

**🎨 [Scarica i temi / Get the themes](https://github.com/alfazulu77/Home3D-Theme)**

![Home3D](images/evening.png)

## 🇮🇹 Italiano

La tua casa in 3D dentro **Home Assistant**: la giri, la ingrandisci e tocchi luci e dispositivi. Si apre con una casa di esempio inventata, che trasformi nella tua **direttamente dalla card**, senza scrivere YAML.

- 📐 **Disegni la casa**: misure delle stanze in metri, nomi, porte, finestre, passaggi. I muri si creano da soli.
- 🏠 **Piani**: aggiungi, copia, rinomina, ordina o togli i piani.
- 🧭 **Viste come nei CAD**: Sopra, Angolo, Fronte, Retro, Sinistra, Destra e **pianta 2D** con mobili, porte, quote e metri quadri.
- 🌳 **Esterni**: giardino, terrazza, balcone, cortile, vialetto, piscina, garage e casetta con il tetto.
- 🛋️ **Mobili**: catalogo da cui aggiungere, spostare, girare, colorare, alzare e collegare a un dispositivo. Oltre 60 oggetti nuovi, dal pianoforte al banco da lavoro alla piscina.
- 🚶 **Personaggi**: persone, bambini, robot e animali creati da te che girano per casa, passando dalle porte e attorno ai mobili.
- 💡 **Luci vere**: colore e luminosità come in casa, con ombre; giorno e notte seguono il sole.
- 🎃 **Feste**: Natale, Halloween, Carnevale, Compleanno o nessuna, a mano o in automatico secondo la data.
- 🏰 **Temi**: cambi aspetto a tutta la casa installando il pacchetto [Home3D – Temi](https://github.com/alfazulu77/Home3D-Theme).
- 📱 Telefono e tablet, italiano e inglese.

![Disegna la casa](images/plan.png)
![Viste e pianta 2D](images/views.png)
![Personaggi](images/characters.png)
![Mobili, oggetti e attrezzi](images/furniture.png)
![Feste](images/parties.png)

### 🎨 Temi

Cambiano l'aspetto di tutta la casa, comandi compresi: Castello delle Lanterne, Isola Gommosa, Scheda Madre, Officina a Vapore e Mattoncini. Si installano una volta sola dal pacchetto **[Home3D – Temi](https://github.com/alfazulu77/Home3D-Theme)** e i nuovi arrivano con gli aggiornamenti.

[![Home3D – Temi / Themes](https://raw.githubusercontent.com/alfazulu77/Home3D-Theme/main/images/officina-a-vapore.png)](https://github.com/alfazulu77/Home3D-Theme)

### Installazione con HACS

1. **HACS** → **⋮** → **Repository personalizzati**.
2. Incolla `https://github.com/alfazulu77/Home3D`, categoria **Dashboard**, **Aggiungi**.
3. Cerca **Home3D card**, premi **Scarica** e ricarica la pagina.

### Installazione manuale

1. Copia `home3d-card.js` in `/config/www/`.
2. **Impostazioni → Plance → ⋮ → Risorse → Aggiungi risorsa**: `/local/home3d-card.js?v=1.10.1`, tipo **Modulo JavaScript**.
3. Ricarica la pagina. Quando aggiorni il file cambia il numero dopo `?v=`.

Usa **un solo** metodo, altrimenti la card viene caricata due volte.

### Primo avvio

Aggiungi la card **Home3D** alla plancia (una vista a **pannello** è l'ideale):

```yaml
type: custom:home3d-card
floors_at: top
```

I tasti in alto (li vedono solo gli amministratori):

| Tasto | Cosa fa |
|---|---|
| 🎉 **Feste** | sceglie gli addobbi di tutta la casa |
| 📐 **Disegna la casa** | stanze, misure, porte, luci, sensori, piani, esterni |
| 🛋️ **Modifica mobili** | aggiunge, sposta e collega i mobili |

### 📖 Istruzioni d'uso

**Guardare la casa**

- Un dito gira, due dita ingrandiscono e spostano. Con il mouse: tasto sinistro gira, rotella ingrandisce, tasto destro sposta.
- Tocca il nome di una stanza per entrarci, **Tutta la casa** per uscire. I tasti in alto (o a destra) cambiano piano.
- Tocca una luce o una presa per accenderla e spegnerla. Gli altri dispositivi aprono la loro scheda.
- In basso: **Casa** mostra tutto, **Luci** solo le luci, **Caldo** le temperature, **Aria** l'umidità.

**Viste e pianta 2D**

- All'apertura la casa si vede da sopra. Il cubo a destra apre le **Viste**; toccando più volte **Angolo** la casa gira di un quarto.
- **2D** passa alla planimetria: un dito sposta, due ingrandiscono, e luci e dispositivi si comandano come nel 3D. Le luci accese si vedono anche lì.
- **Disegna la casa** e **Modifica mobili** riportano da soli alla vista 3D da sopra.

**1. Le stanze** (tasto 📐)

1. Tocca una stanza: scrivi il nome e, in metri, larghezza e lunghezza **interne**. Le stanze attaccate a destra e sotto si spostano insieme.
2. Toccata la stanza, trascinala per spostarla: si aggancia alle altre.
3. **Aggiungi una stanza o un esterno** per crearne di nuove; i tasti accanto al nome le duplicano o le tolgono.
4. Per una stanza a L metti due stanze vicine e uniscile con un **Passaggio**.
5. Premi **Salva**. **Annulla** lascia tutto com'era, la freccia torna indietro di un passo.

Per partire da zero: **Piani → Casa vuota**. Per riavere l'esempio: **Piani → Ricomincia dal modello base**.

**Casa scritta a mano nella configurazione** (`floors` con `walls`): 📐 permette di aggiungere stanze, esterni e piani attorno a quella. Le stanze originali restano bloccate, di loro cambi solo luci, sensori e pavimento. Una porta messa dalla stanza nuova attraversa anche il muro esistente.

Dopo il primo **Salva** vale la casa salvata e le modifiche a `floors` non si vedono più. Per farne entrare una, scrivi `rev: 1` nel piano o nell'oggetto cambiato, poi un numero più alto ogni volta: entra solo quello, il resto resta com'è. `replaces: Nome del piano` mette il piano nuovo al posto di un altro. Scrivi il lato nord tra virgolette: `side: 'n'`.

**2. Porte e finestre:** tocca la stanza → **Aperture**. Scegli tipo, lato, distanza dal bordo (da sinistra o dall'alto) e larghezza. Basta metterle in una delle due stanze confinanti.

**3. Luci e sensori:** tocca la stanza → **Luci**. Scegli il dispositivo e il tipo di lampada, poi temperatura e umidità. Per spostare una lampada toccala nel disegno e trascinala. Finché non è collegata, una luce si accende solo nel disegno, per prova.

**4. Pavimento ed esterni:** tocca la stanza → **Pavimento** per materiale e colore; negli esterni anche ringhiera, muretto o siepe, in garage e casetta il tetto.

**5. Piani:** tocca **Piani** per aggiungerne uno con lo stesso perimetro, copiare quello attuale o creare un'area esterna a parte. L'occhio sceglie quale disegnare, le frecce cambiano l'ordine.

**Copiare e incollare un piano:** 📐 → **Piani** → **Incolla o copia un piano**.

- **Copia il codice di questo piano** dà un testo da conservare o da usare in un'altra casa. Contiene anche i nomi dei dispositivi collegati: toglili prima di darlo ad altri.
- Incolla il testo nel riquadro, poi scegli **Aggiungi come piano nuovo** oppure **Sostituisci questo piano** (due tocchi per conferma). Gli altri piani restano come sono.
- Premi **Salva** per tenerlo; la freccia torna indietro. Incolla solo codici di cui ti fidi.

**6. Mobili** (tasto 🛋️): **Aggiungi** apre il catalogo. Tocca un mobile per girarlo, ingrandirlo, alzarlo, colorarlo, collegarlo a un dispositivo o toglierlo; trascinalo per spostarlo. Per una **luce** apri 🛋️ → **Aggiungi** → **Luci**, scegli la lampada, trascinala e collegala: vale anche se la casa è scritta in YAML. Le frecce **Sposta** muovono il mobile di 5 cm, come lo vedi sullo schermo.

**Cercare un mobile:** in **Aggiungi** scrivi il nome accanto alla lente: l'elenco si restringe mentre scrivi.

**Finestre, porte e scaffali:** 🛋️ → **Aggiungi** → **Finestre e porte** oppure **Scaffali**. Finestre e porte si agganciano da sole al muro più vicino e ne seguono lo spessore: trascinale lungo il muro. Sono disegnate sul muro; per aprire un varco vero usa 📐 → stanza → **Aperture**.

**Mobili su misura:** 🛋️ → **Aggiungi** → **Su misura, a pezzi**, poi **Costruisci a pezzi**. Aggiungi pannelli, blocchi, gambe, cassetti, ante, vetri, cuscini, cilindri, sfere e strisce luminose; per ogni pezzo scegli misure in cm, altezza da terra, colore e posizione. Il mobile finito resta in **I miei mobili**, su tutti i piani.

**Tapparelle:** 🛋️ → **Aggiungi** → **Finestre e porte**. La tapparella va da sola sulla prima finestra libera della stanza; collegala alla sua `cover`. Le modifiche valgono per il piano che stai guardando.

**7. Feste** (tasto 🎉): scegli la festa e gli addobbi cambiano in tutta la casa. Con **Cambia da sola secondo la data** ci pensa la card, anche per i compleanni che scrivi (giorno/mese). Per aggiungere addobbi scegli prima la festa, poi 🛋️ → **Aggiungi**. In ogni mobile, **Si vede** decide se appare sempre o solo in una festa.

**8. Temi:** installa il pacchetto [Home3D – Temi](https://github.com/alfazulu77/Home3D-Theme) e ricarica la pagina. Tocca il cubo e, sotto **Tema**, scegli quello da usare: vale per tutti i dispositivi. **Originale** riporta la casa com'era. La sezione compare solo agli amministratori e solo se c'è almeno un tema installato.

**Timer delle luci:** se una luce accesa si spegnerà da sola, il suo pulsante mostra nome e tempo che resta; in alto trovi quelle degli altri piani. Il tempo si ricava dalle automazioni, dalle entità `timer` e dal conto alla rovescia del dispositivo. I minuti scritti a mano in [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) valgono anche qui.

**Vista completa:** cubo → **Vista completa** mostra tutta la casa, con i piani uno sull'altro, i muri interi e il tetto. Di sera si illuminano le finestre delle stanze con la luce accesa. Tocca un piano per entrare, tocca di nuovo **Vista completa** per girare la casa, e il pulsante con i tre strati separa i piani per vedere dentro. L'ordine lo ricava dai nomi e dall'elenco dei piani: cantina e interrato vanno sotto, i piani esterni a terra. Se non è giusto, scrivi `level` sul piano (`-1` sotto terra, `0` terra, `1`, `2`…). Il tetto è ricostruito dalla forma della casa. I temi qui cambiano solo i colori.

**Ora di spegnimento:** se una luce accesa verrà spenta da un'automazione a orario, all'alba o al tramonto, il pulsante mostra a che ora (es. «Abete 06:00»). Si mostra o si nasconde dal pulsante col cubo: **Viste → Automazioni → Mostra l'ora**, oppure con `programs: false`. Le automazioni le legge un amministratore; gli altri usano il riassunto `home3d_programs`, che resta in Home Assistant.

**9. Personaggi** (solo amministratori): tocca il cubo e scorri fino a **Personaggi**.

1. **Nuovo personaggio**: la casa si avvicina e lo vedi cambiare mentre lo crei. Il dado ne prepara uno a caso.
2. Scegli tipo (persona, bambino, robot, cane, gatto, dinosauro), stile (normale o a mattoncini), altezza e colori; per le persone anche capelli, barba, occhiali e abito. Poi cappello, oggetto in mano e **Dove gira**: tutta la casa o una sola stanza.
3. **Salva personaggio**. Per cambiarlo tocca il suo nome nell'elenco: lì trovi anche **Duplica** e **Togli** (due tocchi per conferma). Il massimo è 10.
4. **Mostra i personaggi** li fa apparire o sparire su tutti i dispositivi, senza cancellarli. Con un tema nasconde anche le sue figure.

I personaggi evitano muri e mobili e aprono le porte quando passano; quelle porte si muovono solo nel disegno. Toccane uno e ti saluta. Stanno fermi se sul dispositivo è attivo «riduci animazioni». Con i personaggi visibili il disegno si aggiorna di continuo: su un tablet lento o a batteria conviene nasconderli.

### Problemi comuni

- **«Custom element doesn't exist»**: manca la risorsa, oppure va ricaricata la pagina (nell'app chiudila e riaprila).
- **Dopo un aggiornamento vedo la versione vecchia**: controlla il numero in basso a destra; con l'installazione manuale cambia `?v=`.
- **Non vedo i tasti di modifica**: servono i permessi di amministratore.

### Opzioni

| Opzione | Predefinito | Descrizione |
|---|---|---|
| `name` | `Home3D` | titolo |
| `floors_at` | `right` | scelta dei piani: `top` in alto, `right` a destra |
| `start` | `top` | vista all'apertura: `top`, `iso` (angolo), `front`, `back`, `left`, `right`, `2d`, `tutta` (vista completa) |
| `roof_color` | `#8a4b3a` | colore del tetto nella vista completa |
| `height` | automatica | in una vista a **pannello** riempie lo schermo; altrove `min(78vh,760px)`. `full` = fino in fondo allo schermo, oppure una misura (`600px`, `80vh`) |
| `north` | `0` | gradi: gira il sole rispetto alla casa |
| `cut` | `1.45` | altezza dei muri nel disegno, in metri |
| `house` | – | codice della casa, se ne vuoi più di una (es. `mare`) |
| `editor` | `true` | `false` nasconde i tasti di modifica |
| `cards` | `true` | `false`: non aprire Stove+, Tenda+, Tapparella+ e Stampa3D+ |
| `style` | – | tema iniziale, es. `castello`; la scelta fatta dallo schermo ha la precedenza |

### Dove finiscono i dati

La casa disegnata resta **nel tuo Home Assistant** ed è uguale su tutti i dispositivi. La card non invia nulla all'esterno. Se la versione di Home Assistant non permette di salvarla lì, resta sul singolo dispositivo e la card lo dice.

Per mostrare i timer anche a chi non è amministratore, la card tiene nei dati di Home Assistant (`home3d_timers`) un riassunto delle automazioni che spengono luci: nomi delle entità e durate. Non esce da Home Assistant.

---

## 🇬🇧 English

Your house in 3D inside **Home Assistant**: turn it, zoom in, tap lights and devices. It opens with a made-up sample house that you turn into yours **right in the card**, no YAML needed.

- 📐 **Draw the house**: room sizes in metres, names, doors, windows, openings. Walls are created for you.
- 🏠 **Floors**: add, copy, rename, reorder or remove them.
- 🧭 **CAD-like views**: Top, Corner, Front, Back, Left, Right and a **2D floor plan** with furniture, doors, dimensions and square metres.
- 🌳 **Outdoors**: garden, terrace, balcony, courtyard, driveway, pool, garage and shed with a roof.
- 🛋️ **Furniture**: a catalogue to add from; move, turn, colour, raise and link items to a device. Over 60 new items, from the piano to the workbench to the pool.
- 🚶 **Characters**: people, children, robots and pets you create, walking around the house through the doors and around the furniture.
- 💡 **Real lights**: colour and brightness as at home, with shadows; day and night follow the sun.
- 🎃 **Parties**: Christmas, Halloween, Carnival, Birthday or none, by hand or automatically by date.
- 🏰 **Themes**: change the look of the whole house by installing the [Home3D – Themes](https://github.com/alfazulu77/Home3D-Theme) pack.
- 📱 Phone and tablet, Italian and English.

### 🎨 Themes

They change the look of the whole house, controls included: Lantern Castle, Gummy Island, Motherboard, Steamworks and Toy Bricks. Install the **[Home3D – Themes](https://github.com/alfazulu77/Home3D-Theme)** pack once and new ones come with updates.

### Install with HACS

1. **HACS** → **⋮** → **Custom repositories**.
2. Paste `https://github.com/alfazulu77/Home3D`, category **Dashboard**, **Add**.
3. Search **Home3D card**, press **Download** and reload the page.

### Manual install

1. Copy `home3d-card.js` to `/config/www/`.
2. **Settings → Dashboards → ⋮ → Resources → Add resource**: `/local/home3d-card.js?v=1.10.1`, type **JavaScript module**.
3. Reload the page. After updating the file, change the number after `?v=`.

Use **one** method only, otherwise the card is loaded twice.

### Getting started

Add the **Home3D** card to a dashboard (a **panel** view works best):

```yaml
type: custom:home3d-card
floors_at: top
```

The buttons at the top (administrators only): 🎉 **Parties** picks the decorations, 📐 **Draw the house** edits rooms, sizes, doors, lights, sensors, floors and outdoor areas, 🛋️ **Edit furniture** adds, moves and links items.

### 📖 How to use it

**Looking around**

- One finger turns, two fingers zoom and move. With a mouse: left button turns, wheel zooms, right button moves.
- Tap a room name to go in, **Whole house** to go out. The buttons at the top (or right) change floor.
- Tap a light or socket to switch it. Other devices open their own dialog.
- At the bottom: **Home** shows everything, **Lights** only the lights, **Heat** temperatures, **Air** humidity.

**Views and 2D plan**

- The house opens seen from above. The cube on the right opens the **Views**; tapping **Corner** again turns the house a quarter.
- **2D** switches to the floor plan: one finger moves, two zoom, and lights and devices work as in 3D. Lit lights show there too.
- **Draw the house** and **Edit furniture** go back to the 3D top view by themselves.

**1. Rooms** (📐 button)

1. Tap a room: type its name and its **inner** width and length in metres. Rooms attached on the right and below move along.
2. Once tapped, drag the room to move it: it snaps to the others.
3. **Add a room or outdoor area** creates new ones; the buttons next to the name duplicate or remove them.
4. For an L-shaped room, place two rooms side by side and join them with an **Opening**.
5. Press **Save**. **Cancel** leaves everything as it was, the arrow undoes one step.

To start from scratch: **Floors → Empty house**. To get the sample back: **Floors → Start again from the sample house**.

**House hand-written in the configuration** (`floors` with `walls`): 📐 lets you add rooms, outdoor areas and floors around it. The original rooms stay locked; for those you only change lights, sensors and flooring. A door placed from the new room also goes through the existing wall.

After the first **Save** the stored house is used and changes to `floors` no longer show. To bring one in, add `rev: 1` to the changed floor or item, then a higher number each time: only that part comes in, the rest stays. `replaces: Floor name` puts the new floor in place of another. Write the north side in quotes: `side: 'n'`.

**2. Doors and windows:** tap the room → **Openings**. Pick type, side, distance from the corner (from the left or top) and width. Adding them to one of the two adjoining rooms is enough.

**3. Lights and sensors:** tap the room → **Lights**. Pick the device and lamp type, then temperature and humidity. To move a lamp, tap it in the drawing and drag it. Until linked, a light only turns on in the drawing, as a sample.

**4. Floor and outdoors:** tap the room → **Floor** for material and colour; outdoor areas also have a railing, low wall or hedge, garage and shed have a roof.

**5. Floors:** tap **Floors** to add one with the same outline, copy the current one or create a separate outdoor area. The eye picks the one to draw, the arrows change the order.

**Copying and pasting a floor:** 📐 → **Floors** → **Paste or copy a floor**.

- **Copy the code of this floor** gives you a text to keep or to use in another house. It also holds the names of linked devices: remove them before sharing it.
- Paste the text in the box, then pick **Add as a new floor** or **Replace this floor** (two taps to confirm). The other floors stay as they are.
- Press **Save** to keep it; the arrow undoes it. Only paste code you trust.

**6. Furniture** (🛋️ button): **Add** opens the catalogue. Tap an item to turn, resize, raise, colour, link or remove it; drag to move it. For a **light** open 🛋️ → **Add** → **Lights**, pick a lamp, drag it and link it: it works even when the house is written in YAML. The **Move** arrows shift an item by 5 cm, as seen on screen.

**Finding an item:** in **Add**, type its name next to the magnifying glass: the list narrows as you type.

**Windows, doors and shelves:** 🛋️ → **Add** → **Windows and doors** or **Shelves**. Windows and doors snap to the nearest wall and follow its thickness: drag them along it. They are drawn on the wall; to cut a real opening use 📐 → room → **Openings**.

**Custom furniture:** 🛋️ → **Add** → **Custom, piece by piece**, then **Build from pieces**. Add panels, blocks, legs, drawers, doors, glass, cushions, cylinders, spheres and light strips, each with its size in cm, height, colour and position. Finished items stay under **My furniture** on every floor.

**Shutters:** 🛋️ → **Add** → **Windows and doors**. The shutter goes to the first free window of the room; link it to its `cover`. Changes apply to the floor you are looking at.

**7. Parties** (🎉 button): pick a party and the decorations change in the whole house. With **Change automatically by date** the card does it for you, including the birthdays you type (day/month). To add decorations, pick the party first, then 🛋️ → **Add**. On each item, **Shown** decides whether it appears always or only at one party.

**8. Themes:** install the [Home3D – Themes](https://github.com/alfazulu77/Home3D-Theme) pack and reload the page. Tap the cube and pick one under **Theme**: it applies to every device. **Original** brings the house back as it was. The section is shown to administrators only, and only when a theme is installed.

**Light timers:** if a lit light will switch itself off, its button shows its name and the time left; those on other floors are listed at the top. The time comes from automations, `timer` entities and the device's own countdown. Minutes typed in [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) apply here too.

**Full view:** cube → **Full view** shows the whole house, floors on top of each other, with full walls and a roof. In the evening the windows of lit rooms glow. Tap a floor to go in, tap **Full view** again to turn the house, and the three-layers button pulls the floors apart to look inside. The order comes from the names and the list of floors: cellar and basement go below, outdoor floors at ground level. If it is wrong, set `level` on the floor (`-1` below ground, `0` ground, `1`, `2`…). The roof is rebuilt from the outline of the house. Themes only change the colours here.

**Switch-off time:** if an automation will turn off a lit light at a set time, sunrise or sunset, its button shows when (e.g. “Tree 06:00”). Show or hide it from the cube button: **Views → Automations → Show the time**, or with `programs: false`. An administrator reads the automations; others use the `home3d_programs` summary, which stays in Home Assistant.

**9. Characters** (administrators only): tap the cube and scroll to **Characters**.

1. **New character**: the view moves closer and you see it change as you make it. The dice prepares a random one.
2. Pick kind (person, child, robot, dog, cat, dinosaur), style (normal or toy bricks), height and colours; people also have hair, beard, glasses and clothes. Then hat, carried item and **Where it walks**: the whole house or a single room.
3. **Save character**. To change one, tap its name in the list: **Duplicate** and **Remove** (tap twice to confirm) are there too. The maximum is 10.
4. **Show the characters** shows or hides them on every device without deleting them. With a theme it also hides the theme's own figures.

Characters avoid walls and furniture and open doors as they pass; those doors only move in the drawing. Tap one and it waves. They stand still when “reduce motion” is on. While characters are visible the drawing updates all the time: on a slow or battery-powered tablet it is better to hide them.

### Troubleshooting

- **“Custom element doesn't exist”**: the resource is missing, or the page needs reloading (close and reopen the app).
- **Still the old version after an update**: check the number at the bottom right; with a manual install change `?v=`.
- **No editing buttons**: you need administrator rights.

### Options

| Option | Default | Description |
|---|---|---|
| `name` | `Home3D` | title |
| `floors_at` | `right` | floor buttons: `top` or `right` |
| `start` | `top` | view when opened: `top`, `iso` (corner), `front`, `back`, `left`, `right`, `2d`, `tutta` (full view) |
| `roof_color` | `#8a4b3a` | roof colour in the full view |
| `height` | automatic | in a **panel** view it fills the screen; elsewhere `min(78vh,760px)`. `full` = down to the bottom of the screen, or a size (`600px`, `80vh`) |
| `north` | `0` | degrees: turns the sun around the house |
| `cut` | `1.45` | wall height in the drawing, in metres |
| `house` | – | house code, if you want more than one (e.g. `beach`) |
| `editor` | `true` | `false` hides the editing buttons |
| `cards` | `true` | `false`: do not open Stove+, Awning+ and Printer3D+ |
| `style` | – | starting theme, e.g. `castello`; a theme picked on screen wins |

### Where your data goes

The house you draw stays **in your Home Assistant** and is the same on every device. The card sends nothing outside. If your Home Assistant version cannot store it there, it stays on that single device and the card tells you.

To show timers to non-administrators too, the card keeps a summary of the automations that turn lights off in Home Assistant's own data (`home3d_timers`): entity names and durations. It never leaves Home Assistant.

---

## Funziona con / Works with

**Italiano.** Queste card si integrano tra loro. Ognuna funziona anche da sola.

| Card | Cosa aggiunge |
|---|---|
| [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) | la casa in una schermata: apre la stanza in 3D e le card di stufa, tende e stampanti |
| [Home3D – Temi](https://github.com/alfazulu77/Home3D-Theme) | i temi per la casa in 3D: Castello delle Lanterne, Isola Gommosa, Scheda Madre e Officina a Vapore |
| [Stove+](https://github.com/alfazulu77/stove-plus-card) | la stufa disegnata, con comandi e orari |
| [Tenda+ / Awning+](https://github.com/alfazulu77/awning-plus-card) | la tenda da sole, con meteo e automazioni |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | la tapparella elettrica, con automazioni e comandi per tutte |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | le stampanti Bambu Lab con AMS e accessori |

Quando una di queste card è installata, toccando il mobile collegato si apre lei al posto della finestra di Home Assistant. Per non usarle: `cards: false`. La Dashboard può importare stanze e dispositivi da qui.

**English.** These cards work together. Each one also works on its own.

| Card | What it adds |
|---|---|
| [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) | your house on one screen: opens rooms in 3D and the stove, awning and printer cards |
| [Home3D – Themes](https://github.com/alfazulu77/Home3D-Theme) | themes for the 3D house: Lantern Castle, Gummy Island, Motherboard and Steamworks |
| [Stove+](https://github.com/alfazulu77/stove-plus-card) | your stove, drawn, with controls and schedules |
| [Tenda+ / Awning+](https://github.com/alfazulu77/awning-plus-card) | your awning, with weather and automations |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | your roller shutters, with automations and group controls |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | Bambu Lab printers with AMS and accessories |

When one of these cards is installed, tapping the linked item opens it instead of the Home Assistant dialog. To turn this off: `cards: false`. The Dashboard can import rooms and devices from here.

### Versioni / Changelog

- **1.14.0** – «Vista completa»: tutta la casa con i piani montati e il tetto; timer letti anche da `choose` e `if` / full view of the whole house with floors and roof; timers also read from `choose` and `if`
- **1.13.1** – il timer si vede anche se l'automazione ha una condizione tra l'attesa e lo spegnimento / timers also show when an automation has a condition between the wait and the switch-off
- **1.13.0** – ora di spegnimento delle automazioni sulle luci (`programs`) / switch-off time from automations on lights
- **1.12.0** – ricerca per nome nel catalogo; finestre, porte, bocca di lupo e scaffali; `rev` e `replaces` per aggiornare dalla configurazione una casa già salvata / search by name in the catalogue; windows, doors, light well and shelves; `rev` and `replaces` update an already stored house from the config
- **1.11.0** – incolla o copia un piano come testo; le copie dei piani scritti a mano si possono togliere e rinominare; corretto «Disegna la casa», che dalla 1.9.0 poteva non aprirsi / paste or copy a floor as text; copies of hand-written floors can be removed and renamed; fixed “Draw the house”, which could fail to open since 1.9.0
- **1.10.1** – il tempo che resta vale anche per gli script / the time left works for scripts too
- **1.10.0** – le luci con il timer mostrano nome e tempo che resta / lights with a timer show their name and the time left
- **1.9.0** – **Personaggi** da creare, che girano per casa evitando muri e mobili e aprendo le porte, con tasto per mostrarli o nasconderli; 68 nuovi mobili, oggetti e attrezzi nel catalogo, anche nella pianta 2D / **Characters** you can create, walking around walls and furniture and opening doors, with a button to show or hide them; 68 new furniture items, objects and tools in the catalogue, in the 2D plan too
- **1.8.0** – «Disegna la casa» funziona anche con le case scritte a mano nella configurazione: aggiungi stanze, esterni e piani senza toccare i muri originali / “Draw the house” also works with houses hand-written in the configuration: add rooms, outdoor areas and floors without touching the original walls
- **1.7.0** – all'apertura la casa è più grande possibile: riempie lo spazio lasciato libero da titolo e pulsanti; in una vista a pannello la card arriva fino in fondo allo schermo; sugli schermi larghi la barra sta nell'angolo / the house opens as large as possible, filling the space left by title and buttons; in a panel view the card reaches the bottom of the screen; on wide screens the bar sits in the corner
- **1.6.0** – catalogo **Garage e attrezzi**: sacchi di pellet, pallet, cassetta attrezzi, biciclette; gli addobbi della festa sono in fondo / **Garage and tools** catalogue: pellet sacks, pallets, toolbox, bicycles; party decorations are now last
- **1.5.0** – frecce per spostare i mobili; mobili su misura costruiti a pezzi; tapparelle che seguono la posizione vera e aprono Tapparella+ / arrows to move furniture; custom furniture built from pieces; shutters that follow the real position and open Shutter+
- **1.4.0** – le luci si aggiungono anche da 🛋️ **Modifica mobili**: catalogo **Luci**, si trascinano e si collegano / lights can also be added from 🛋️ **Edit furniture**: **Lights** catalogue, drag and link them
- **1.3.3** – corretto il blocco «reading 'material'» dopo un cambio di tema, festa o casa / fixed the “reading 'material'” failure after changing theme, party or house
- **1.3.2** – se un file non arriva o la card si blocca, si riprende da sola e scrive il motivo / recovers by itself from a missing file or a failure, and shows why
- **1.3.1** – su telefono e tablet la card non sparisce più con «Errore di configurazione» / no more “Configuration error” on phones and tablets
- **1.3.0** – temi installabili a parte, scelti dal tasto col cubo / separately installed themes, picked from the cube button
- **1.2.0** – toccando stufa, tenda o stampante si apre la loro card (Stove+, Tenda+, Stampa3D+) / tapping the stove, awning or printer opens its card
- **1.1.2** – `import_from`: con una casa scritta in `floors`, riprende mobili e festa salvati da un'altra card, senza modificarli / with a house given in `floors`, picks up furniture and party stored by another card, read-only
- **1.1.1** – i tasti dei piani non coprono più il titolo / floor buttons no longer cover the title
- **1.1.0** – viste predefinite e pianta 2D; si apre da sopra / preset views and 2D plan; opens from above
- **1.0.0** – prima versione / first release

Build: `npm install && npm run build`. 3D by [three.js](https://threejs.org) (MIT). Not affiliated with Home Assistant or Nabu Casa.
