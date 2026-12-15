# QR-code menukaart & betaalsysteem – Frontend

**Schoolproject 37** – Software Developer, mbo niveau 4 – Alfa-college Groningen

Dit is de **frontend**: de schermen voor gasten, keuken en personeel, gemaakt met **React**.
De gegevens komen uit de **backend** (Laravel REST API):
[qr-code-betaalsysteem-Backend-](https://github.com/Sachhh-star/qr-code-betaalsysteem-Backend-)

```
React (deze app)  ──vraagt gegevens──▶  Laravel API (backend)  ──▶  MySQL
localhost:5173    ◀──────── JSON ──────  127.0.0.1:8000
```

---

## Team

| Naam | Rol |
|---|---|
| **Safa** | Frontend (React), planning, mockups website |
| **Beam** | Projectleider, backend, Git-beheer, mockups mobiel |
| **Luoxi** | ERD / database-ontwerp |
| **Marouf** | Tester |

---

## Technieken

| Onderdeel | Techniek |
|---|---|
| Framework | React 19 |
| Build-tool | Vite 7 |
| Code controleren | ESLint |
| Taal | JavaScript |

---

## Installatie

### Wat heb je nodig?
- Node.js en npm
- De **backend** moet draaien (zie de README van de backend)

### Stappen
1. Haal de code op:
   ```bash
   git clone https://github.com/Sachhh-star/qr-code-betaalsysteem-Frontend.git
   cd qr-code-betaalsysteem-Frontend
   ```
2. Installeer de pakketten:
   ```bash
   npm install
   ```
3. Start de dev-server:
   ```bash
   npm run dev
   ```
   Open daarna `http://localhost:5173` in je browser.

> `node_modules` staat **niet** in Git. Iedereen maakt die map zelf met `npm install`.

---

## Waarom Vite 7 en Rollup als WebAssembly?

Op de laptop van Beam blokkeert Windows (**Smart App Control**) sommige programma's die npm downloadt:
- **Vite 8** gebruikt *Rolldown*. Dat bestand werd geblokkeerd.
- De gewone versie van *Rollup* (gebruikt door Vite 7) werd ook geblokkeerd.

**Oplossing:**
- We gebruiken **Vite 7** met `@vitejs/plugin-react` versie 5.
- In `package.json` staat een **override**, zodat npm de **WebAssembly-versie** van Rollup installeert:
  ```json
  "overrides": {
    "rollup": "npm:@rollup/wasm-node@^4.40.0"
  }
  ```
  WebAssembly is geen los programma, dus Windows blokkeert het niet.

Voor het bouwen van de schermen maakt dit **geen verschil**. Met deze instelling werkt het project op **alle** laptops in het team.

---

## Samenwerken met Git

1. **Altijd eerst** `git pull` voordat je begint met werken.
2. Werk aan een eigen onderdeel. Niet tegelijk met iemand anders in hetzelfde bestand.
3. Na elk stuk dat werkt: `git add .`, `git commit -m "..."` en `git push`.
4. Werk je op een eigen branch? Maak dan op GitHub een **Pull Request** naar `main`. Beam (Git-beheer) controleert de code en merget hem.

---

## Logboek

### Stap 1 – React-project gemaakt (30 november)
**Gedaan**
- Project gemaakt met `npm create vite@latest frontend -- --template react` (JavaScript, ESLint).
- Overgestapt naar Vite 7 en Rollup als WebAssembly (zie hierboven).
- Repository op GitHub gemaakt en de code gepusht.

**Getest**
- `npm run dev` → `VITE v7.3.8 ready`. ✅
- `http://localhost:5173` toont de startpagina van React + Vite. ✅

### Stap 2 – Categorieën ophalen uit de API (4 december)
**Gedaan**
- De voorbeeldcode van Vite uit `src/App.jsx` gehaald en een eigen pagina gemaakt met `<main>` en `<h1>Menukaart</h1>`.
- Met `useState([])` een **geheugen** voor de categorieën gemaakt.
- Met `useEffect` + `fetch("http://127.0.0.1:8000/api/menu")` de data opgehaald, en met `.then(...)` in het geheugen gezet (`setCategories(json.data)`).
- Met `categories.map(...)` voor elke categorie een kop getoond.

**Getest**
- De pagina toont: Voorgerecht, Hoofdgerecht, Nagerecht, Drinken. ✅

**Fouten onderweg (en wat ik ervan leerde)**
- `useState` stond **buiten** het component → hooks moeten **binnen** de functie staan.
- `json.categories` bestond niet → de API zet alles in **`data`**.
- Zonder `[]` aan het eind van `useEffect` wordt de data **eindeloos** opnieuw opgehaald.
- `categories.id` (de hele lijst) in plaats van `category.id` (één item).

---

### Stap 3 – Gerechten en allergenen tonen (5 december)
**Gedaan**
- Een `map` **binnen** een `map`: per categorie een `<section>`, en daarin per gerecht een `<article>` met naam, beschrijving, prijs en allergenen.
- Allergenen getoond met `dish.allergens.join(", ")`.
- Semantische HTML (`<main>`, `<section>`, `<article>`, `<h1>`–`<h3>`) voor betere toegankelijkheid.

**Getest**
- Alle 9 gerechten staan onder de goede categorie, met prijs. ✅
- Allergenen zijn zichtbaar, bijvoorbeeld Chocoladetaart → *Eieren, Gluten, Melk, Noten*. ✅ (US-02)
- Fruitsalade en Cola tonen nu alleen *"Allergenen:"* zonder tekst. ⚠️ Dit verbeteren we in de volgende stap.

**Fouten onderweg (en wat ik ervan leerde)**
- De tweede `map` stond **naast** de eerste in plaats van **erin** → `category is not defined`. Een variabele bestaat alleen **binnen** zijn eigen `map`.
- Als de pagina leeg blijft: kijk met **F12 → Console** naar fouten. Vaak staat MySQL (MAMP) of `php artisan serve` uit.

---

### Stap 4 – "geen" tonen als er geen allergenen zijn (5 december)
**Gedaan**
- In plaats van altijd de lijst te tonen, een voorwaarde met `? :` (ternary operator):
  `{dish.allergens.length > 0 ? dish.allergens.join(", ") : "geen"}`
- `.length` geeft het **aantal** items in een lijst.

**Getest**
- Chocoladetaart → *Allergenen: Eieren, Gluten, Melk, Noten*. ✅
- Fruitsalade en Cola → *Allergenen: geen*. ✅
- Alle andere gerechten tonen nog steeds hun allergenen. ✅

**Fouten onderweg (en wat ik ervan leerde)**
- Eerst stond er `? 0 :`. Dan zou de Chocoladetaart *"Allergenen: 0"* tonen, en weet een gast met een notenallergie niet dat er noten in zitten. Het deel tussen `?` en `:` is wat je toont als de voorwaarde **waar** is.

**Waarom zo?**
- Een lege plek is verwarrend: een gast weet dan niet of er geen allergenen zijn of dat er iets mis is. *"geen"* is duidelijk. Dit hoort bij US-02 en de eis *"allergeneninformatie moet kloppen"*.

---

### Stap 5 – "+"-knop en een bestelling bijhouden (5 december)
**Gedaan**
- Een tweede geheugen voor de bestelling: `const [order, setOrder] = useState([])`.
- Een functie `addToOrder(dish)` die een **nieuwe** lijst maakt met alles wat er al in zat, plus het nieuwe gerecht: `setOrder([...order, dish])`.
- Bij elk gerecht een knop: `<button onClick={() => addToOrder(dish)}>+</button>`.
- Onderaan: `In je bestelling: {order.length} gerechten`.

**Getest**
- Bij alle 9 gerechten staat een "+"-knop. ✅
- Bij het openen: *In je bestelling: 0 gerechten*. ✅
- 1× Pizza → **1**, nog 1× Pizza → **2**, 1× Cola → **3**. ✅

**Fouten onderweg (en wat ik ervan leerde)**
- `useState(categories)` werkte toevallig, maar betekent "de bestelling begint met het hele menu". Een nieuwe bestelling begint **leeg**: `useState([])`.
- `order.map` in plaats van `order.length`: `.map` doet iets met elk item, `.length` **telt** de items.

**Waarom `setOrder` en niet `order.push(dish)`?**
- `push` verandert de lijst stilletjes; React merkt het niet en het scherm blijft hetzelfde.
- `setOrder` geeft een **nieuwe** lijst aan React. Dan weet React dat er iets veranderd is en tekent het scherm opnieuw.
- De **keuken** krijgt de bestelling pas als de gast op "Bestellen" drukt (later: `POST /api/orders`).

---

### Stap 6 – Totaalbedrag en toegankelijke knoppen (5 december)
**Gedaan**
- Totaal uitgerekend met `.reduce()`:
  `const total = order.reduce((sum, dish) => sum + Number(dish.price), 0);`
- Totaal getoond met 2 decimalen: `Totaal: € {total.toFixed(2)}`.
- Elke "+"-knop kreeg een `aria-label`, zodat een schermlezer zegt welk gerecht het is:
  `` aria-label={`${dish.name} toevoegen`} ``

**Getest**
- Bij het openen: *Totaal: € 0.00*. ✅
- 2× Pizza Margherita (€ 12,50) + 1× Cola (€ 3,00) → *3 gerechten* en *Totaal: € 28.00*. ✅
- Elk gerecht heeft precies **één** knop. ✅
- De schermlezer-namen kloppen, bijvoorbeeld *"Pizza Margherita toevoegen"*. ✅

**Fouten onderweg (en wat ik ervan leerde)**
- `dish.addToOrder` gaf `NaN` (*Not a Number*): `addToOrder` is een functie, geen veld. Het veld heet `price`.
- Een tweede knop gemaakt in plaats van de bestaande knop aan te passen.
- `aria-label="{...}"` met aanhalingstekens wordt **gewone tekst**. Met `{ }` is het JavaScript.

**Waarom zo?**
- De prijs komt uit de API als **tekst** (`"12.50"`). Tekst + tekst wordt aan elkaar geplakt (`"12.50" + "3.00"` = `"12.503.00"`). Met `Number()` wordt het een getal.
- Toegankelijkheid is een eis uit de Quick Scan. Zonder `aria-label` hoort iemand met een schermlezer negen keer alleen *"plus"*.

---

### Stap 7 – Overzicht "Je bestelling" met aantal per gerecht (5 december)
**Gedaan**
- Functie `countInOrder(dish)`: telt met `.filter()` hoe vaak een gerecht in de bestelling zit.
  `return order.filter((item) => item.id === dish.id).length;`
- `allDishes`: alle gerechten in één lijst met `categories.flatMap((category) => category.dishes)`.
- `orderedDishes`: alleen de gerechten die minstens één keer besteld zijn (`countInOrder(dish) > 0`).
- Een `<section>` met `<h2>Je bestelling</h2>` en een `<ul>` met per gerecht: aantal, naam en subtotaal.

**Getest**
- Bij het openen is de lijst leeg. ✅
- 2× Pizza Margherita + 1× Cola → *2x Pizza Margherita € 25.00* en *1x Cola € 3.00*. ✅
- Pizza staat maar **één keer** in de lijst, met *2x* ervoor. ✅
- Totaal blijft *€ 28.00*. ✅

**Fouten onderweg (en wat ik ervan leerde)**
- `dish.order` bestaat niet: we vergelijken **id met id** (`dish.id`).
- `countInOrder(dish) > orderedDishes` gebruikte de lijst in zijn eigen definitie. Dat geeft *"Cannot access 'orderedDishes' before initialization"* en een wit scherm. Het moest `> 0` zijn.
- In de regel stond eerst de prijs waar de **naam** hoorde.

**Waarom vergelijken we op `id` en niet op `name`?**
- Het `id` is in de database altijd **uniek**. Een naam kan in de toekomst veranderen of twee keer voorkomen.

---

### Stap 8 – "–" en "+" in het overzicht (6 december)
**Gedaan**
- Functie `removeFromOrder(dish)` die **één** exemplaar van een gerecht weghaalt:
  ```jsx
  const index = order.findIndex((item) => item.id === dish.id);
  setOrder(order.filter((item, i) => i !== index));
  ```
- In elke regel van *Je bestelling* een **–**-knop (`removeFromOrder`) en een **+**-knop (`addToOrder`), allebei met een `aria-label` (*"Eén Pizza Margherita minder/meer"*).

**Getest**
| Actie | Overzicht | Totaal |
|---|---|---|
| 2× Pizza + 1× Cola | 2x Pizza, 1x Cola | € 28.00 ✅ |
| – bij Pizza | 1x Pizza, 1x Cola | € 15.50 ✅ |
| nog een keer – bij Pizza | alleen 1x Cola (Pizza verdwenen) | € 3.00 ✅ |
| + bij Cola | 2x Cola | € 6.00 ✅ |

**Fouten onderweg (en wat ik ervan leerde)**
- `item.id === dish.name` vergelijkt een getal met een tekst en is nooit waar. `findIndex` geeft dan `-1` (*niet gevonden*) en er wordt niets weggehaald.
- `onClick={() => order(dish)}` gaf *"order is not a function"*: `order` is de **lijst**, geen functie.

**Waarom `findIndex` en niet alleen `filter` op id?**
- `order.filter((item) => item.id !== dish.id)` haalt **alle** Pizza's weg (`[Pizza, Pizza, Cola]` → `[Cola]`).
- Met `findIndex` zoek je eerst de **plek** van de eerste Pizza en haal je alleen **die** weg (`[Pizza, Cola]`).

---

### Stap 9 – De tafel uit de QR-code (9 december)
**Gedaan**
- `npm install react-router`
- In `main.jsx` een router: `/tafel/:qrToken` toont de menukaart (`App`), elke andere URL toont *"Scan de QR-code op je tafel"*.
- In `App.jsx`: `useParams()` haalt de `qrToken` uit de URL. Een tweede `useEffect` vraagt `GET /api/tables/{qrToken}` op en toont **"Tafel 1"**.
- Bij een onbekende code (404) een foutmelding met `role="alert"`, zodat een schermlezer hem meteen voorleest.

**Getest**
| URL | Resultaat |
|---|---|
| `/tafel/N5p7...` (tafel 1) | ✅ "Tafel 1" + menu |
| `/tafel/nep123` | ✅ "Deze QR-code is niet geldig. Vraag de bediening om hulp." |
| `/` | ✅ "Scan de QR-code op je tafel" |

**Fouten onderweg (en wat ik ervan leerde)**
- De router stond eerst **in** `App.jsx`. Hij moet **boven** `App` staan (in `main.jsx`), want de router kiest welke component getoond wordt.
- De imports stonden twee keer in `App.jsx` → *"Identifier 'useState' has already been declared"* en een witte pagina. Na het plakken altijd kijken of het er al stond.

**Waarom zo?**
- `fetch` geeft **geen** fout bij een 404. Daarom controleren we `response.ok` en gooien we zelf een fout (`throw`), zodat `.catch` hem opvangt.
- `[qrToken]` in `useEffect`: de tafel wordt opnieuw opgehaald als de code in de URL verandert. Het menu (`[]`) is voor iedereen hetzelfde, dat hoeft maar één keer.

---

### Stap 10 – Ongeldige QR-code en uitverkochte gerechten (10 december)
**Gedaan**
- **Vroege return:** bij een ongeldige QR-code (`tableError`) toont `App` alleen de foutmelding, zonder menu.
- **Uitverkocht** (US-10): een gerecht met `is_available: false` krijgt de klasse `uitverkocht` (`opacity: 0.5` in `index.css`), de tekst **"Uitverkocht"** en **geen** +-knop.
- Gebruikt (W3Schools → *React Conditional Rendering* en *React CSS Styling*): `if` + `return`, ternary `? :` in `className`, en `&&` met `!`.

**Getest**
| Test | Resultaat |
|---|---|
| `/tafel/nep123` | ✅ alleen de foutmelding, geen menu |
| Cola op `is_available: false` gezet | ✅ alleen Cola grijs, met "Uitverkocht", zonder + |
| Alle andere gerechten | ✅ normaal, met + |

**Fouten onderweg (en wat ik ervan leerde)**
- `className="uitverkocht"` (vaste tekst) maakt **elk** gerecht grijs. Er moet een **keuze** in: `className={dish.is_available ? "" : "uitverkocht"}`.
- `className={() => addToOrder(dish)}`: een `className` is een **tekst** (naam van een CSS-klasse), geen functie.
- Bij het weghalen van een marker ging `<h3>{dish.name}</h3>` per ongeluk mee → de naam van het gerecht was weg.
- `App.css` wordt nergens geladen; de stijl staat daarom in `index.css`.
- Een ternary over meerdere regels is lastig. Twee regels met `&&` (`{dish.is_available && ...}` en `{!dish.is_available && ...}`) is makkelijker te lezen.

**Waarom zo?**
- Een vroege `return` mag pas **na** alle `useState`/`useEffect` (regel van React).
- Niet alleen grijs, maar ook de **tekst** "Uitverkocht": iemand die kleuren slecht ziet of een schermlezer gebruikt, weet het dan ook (toegankelijkheid).
- De backend weigert een uitverkocht gerecht ook nog (422). De frontend is alleen gemak voor de gast; de echte controle zit in de backend.

---

### Stap 11 – De bestelling versturen (10 december)
**Gedaan**
- 2 nieuwe states: `placedOrder` (de verstuurde bestelling) en `orderError` (de foutmelding).
- Functie `sendOrder`: maakt van het mandje een lijst `items` met `{ dish_id, quantity }` en stuurt die met `fetch` (`method: "POST"`, `JSON.stringify`) naar `POST /api/orders`, samen met de `qr_token` uit de URL.
- Gelukt (`json.data`) → bevestiging met bestelnummer en totaal, mandje leeg. Mislukt → de melding van de backend (`json.message`).
- Knop **Bestellen** met `onClick={sendOrder}` en `disabled` als het mandje leeg is.
- W3Schools: *React Events* (`onClick`) en *JS Fetch API* (`POST`).

**Getest**
| Test | Resultaat |
|---|---|
| Leeg mandje | ✅ knop Bestellen is uit |
| 1x Cola + 1x Witte wijn → Bestellen | ✅ bestelling 7 in de database, status `nieuw`, € 8.50 |
| Cola in het mandje, daarna Cola op uitverkocht gezet, dan Bestellen | ✅ "Cola is uitverkocht." en geen nieuwe bestelling |

**Fouten onderweg (en wat ik ervan leerde)**
- `const item = ...` maar `items: items` in de body → *"'items' is not defined"*. Eén letter verschil is een andere variabele.
- Bij de test zette ik de Cola te vroeg terug op beschikbaar. De volgorde van een test is belangrijk: eerst de situatie maken, dan klikken, dan pas terugzetten.

**Waarom zo?**
- `onClick={sendOrder}` zonder `()`: je geeft de functie aan de knop. Met `()` zou hij meteen bij het laden draaien.
- We sturen **geen prijs** mee: de backend haalt de prijs zelf uit de database.
- De pagina kan oud zijn (gerecht net op). De backend controleert het opnieuw, dus de gast kan nooit iets bestellen wat op is.

---

### Stap 12 – Betalen met Stripe (10 december)
**Gedaan**
- Functie `payOrder`: `POST /api/orders/{id}/checkout` met de `qr_token`. De backend geeft een Stripe-link terug en `window.location.href` stuurt de gast naar de betaalpagina van Stripe (testmodus / Sandbox).
- Knop **Betalen** verschijnt pas als de bestelling verstuurd is (`placedOrder && ...`).
- Nieuwe component `PaidPage.jsx` op de route `/betaald`: leest `session_id` met `useSearchParams` en vraagt `GET /api/payments/verify` of er echt betaald is.
- In `main.jsx` de route `/betaald`; de route `*` staat als laatste.
- W3Schools: *JS Window Location* en *React Components* (component in een eigen bestand, `export default` / `import`).

**Getest**
| Test | Resultaat |
|---|---|
| Bestellen → Betalen → Stripe → testkaart `4242 4242 4242 4242` → Pay | ✅ terug op `/betaald`: "Bedankt! Je hebt betaald" (bestelling 15, € 5.50, in de database `betaald`) |
| Oude betaalde sessie openen op `/betaald` | ✅ "Bedankt! Je hebt betaald", bestelnummer 6, € 6.50 |
| Zelf `/betaald?session_id=nep` openen | ✅ geen "Bedankt" (de backend geeft 404) |

**Waarom zo?**
- **`useParams`** leest een stuk **in het pad** (`/tafel/:qrToken`). **`useSearchParams`** leest wat **na het `?`** staat (`?session_id=...`, gemaakt door Stripe).
- Iedereen kan zelf `/betaald` typen. Daarom vraagt de pagina het aan de backend, en de backend vraagt het aan Stripe.
- De route `*` ("alle andere pagina's") zet je als laatste, net als `else` aan het eind van een `if`.

---

### Stap 13 – Inloggen voor personeel (10 december)
**Gedaan**
- Nieuwe component `LoginPage.jsx` op de route `/login`.
- Formulier met `value` + `onChange` (W3Schools: *React Forms*), `onSubmit` met `event.preventDefault()`.
- `POST /api/login` → gelukt: `token` en `role` bewaren met `localStorage.setItem` (W3Schools: *Web Storage API*) en met `useNavigate` naar `/keuken`. Fout: de melding van de backend tonen.
- Toegankelijk: elk vakje heeft een `<label htmlFor>`; Nederlandse teksten; foutmelding met `role="alert"`.
- Geen link *"Don't have an account?"* (staat wel in de mockup): personeel maakt zelf geen account, dat doet de beheerder (US-13).

**Getest**
| Test | Resultaat |
|---|---|
| `keuken@example.com` + `password` | ✅ doorgestuurd naar `/keuken` (die pagina komt in stap 14) |
| Fout wachtwoord | ✅ "Onjuiste inloggegevens." |

**Waarom zo?**
- Het **token** is het toegangspasje voor de beveiligde API-routes (`auth:sanctum`). Het keukenscherm stuurt het mee als `Authorization: Bearer ...`.
- `event.preventDefault()`: zonder dit herlaadt de browser de pagina bij het versturen van een formulier, en dan is alles weg.
- De backend laat maar 5 pogingen per minuut toe (`throttle:5,1`), tegen het raden van wachtwoorden.
- Let op: `localStorage` kan door JavaScript op de pagina gelezen worden. Daarom is bescherming tegen **XSS** belangrijk (React zet tekst altijd veilig op het scherm).

---

### Stap 14 – Keukenscherm (10 december)
**Gedaan**
- Nieuwe component `KitchenPage.jsx` op de route `/keuken`.
- `GET /api/orders` met het token uit `localStorage` in de header `Authorization: Bearer ...`.
- Per bestelling: tafel, bestelnummer, status, gerechten met aantal, opmerking en **allergenen**.
- Knop om de status een stap verder te zetten met `PATCH /api/orders/{id}`. Twee objecten als "woordenboek" (W3Schools: *JS Objects*): `nextStatus` (huidige → volgende status) en `buttonText` (tekst op de knop).
- Na het aanpassen wordt `refresh` + 1 gedaan; de `useEffect` heeft `[token, refresh]` en haalt dan een verse lijst op.
- Geen token of verlopen token → de melding van de backend met een link naar `/login`.

**Getest**
| Test | Resultaat |
|---|---|
| Inloggen als keuken → `/keuken` | ✅ alle open bestellingen met allergenen |
| Bestelling 6: Start bereiding | ✅ status `in_bereiding`, knop wordt "Klaar" |
| Bestelling 4: Klaar → Uitgeserveerd | ✅ verdwijnt van het scherm (backend stuurt geen uitgeserveerde bestellingen) |

**Waarom zo?**
- `nextStatus["in_bereiding"]` geeft `"klaar"`: je zoekt de sleutel links op en krijgt de waarde rechts, net als in een woordenboek.
- Een `refresh`-teller in de `[ ]` van `useEffect` is een simpele manier om opnieuw te laden, zonder een extra functie.
- De kok moet de allergenen zien: dat is een eis van de opdracht.

---

### Stap 15 – Keukenscherm realtime met Reverb (10 december)
**Gedaan**
- `npm install laravel-echo pusher-js`
- `.env` met `VITE_REVERB_APP_KEY`, `VITE_REVERB_HOST` en `VITE_REVERB_PORT` (de key komt uit `backend/.env`). `.env.example` met een lege key; `.env` staat in `.gitignore`.
- `src/echo.js`: één verbinding met Reverb (`new Echo({ broadcaster: "reverb", ... })`).
- In `KitchenPage.jsx` een tweede `useEffect`: luistert op kanaal `kitchen` naar `.order.changed` en doet dan `setRefresh((oud) => oud + 1)`. Bij het verlaten van de pagina: `echo.leave("kitchen")` (W3Schools: *React useEffect → Effect Cleanup*).

**Getest**
| Test | Resultaat |
|---|---|
| Keukenscherm open, in een ander tabblad een bestelling geplaatst | ✅ de nieuwe bestelling (18) verschijnt **zonder F5** |

**Fouten onderweg (en wat ik ervan leerde)**
- De marker in `.gitignore` begon met `#`: dat is een opmerking, dus `.env` werd niet genegeerd. Er moet echt `.env` staan.
- `echo.leave("kichen")`: typfout. Een kanaalnaam moet precies kloppen.
- Na het maken van `.env` moet `npm run dev` opnieuw gestart worden; Vite leest `.env` alleen bij het starten.

**Waarom zo?**
- Een **WebSocket** houdt de verbinding open, zodat de **server zelf** een bericht kan sturen. Een gewone `fetch` moet steeds opnieuw vragen.
- Alleen variabelen die met `VITE_` beginnen kan React lezen. De `REVERB_APP_SECRET` blijft alleen in de backend.
- `(oud) => oud + 1`: de luisteraar wordt één keer gemaakt. Met `refresh + 1` zou hij altijd de oude waarde (0) onthouden.
- Het event stuurt alleen `id` en `status` (geen gegevens van de gast); de keuken haalt de details zelf op met het token.

---

### Stap 16 – Beheer: uitverkocht aan/uit (10 december)
**Gedaan**
- Nieuwe component `AdminPage.jsx` op de route `/beheer`.
- Haalt het menu op (`GET /api/menu`) en toont per gerecht "beschikbaar" of "uitverkocht" met een knop.
- De knop stuurt `PATCH /api/dishes/{id}` met het token en `is_available: !dish.is_available` (W3Schools: *JS Logical Operators → NOT*). Daarna `refresh` + 1 → verse lijst.
- `LoginPage.jsx`: na het inloggen gaat de **beheerder** naar `/beheer`, de rest naar `/keuken` (`if / else` op `json.user.role`).

**Getest**
| Test | Resultaat |
|---|---|
| Inloggen als beheerder | ✅ naar `/beheer` |
| Cola: "Zet op uitverkocht" | ✅ "Cola: uitverkocht", knop wordt "Weer beschikbaar" |
| Gastmenu na F5 | ✅ Cola grijs met "Uitverkocht" |

**Waarom zo?**
- `!` draait een waarde om, net als een lichtknop: `!true` is `false`. Zo werkt één knop voor aan én uit.
- Het menu is openbaar (geen token nodig), maar iets **aanpassen** mag alleen ingelogd personeel (anders 401).
- Nu hoeft het personeel geen PowerShell meer te gebruiken.

---

### Stap 17 – Beheer: QR-codes van de tafels (10 december)
**Gedaan**
- In `AdminPage.jsx`: de tafels ophalen met `GET /api/tables` (nieuw endpoint in de backend, alleen voor de beheerder).
- Per tafel een knop **Toon QR-code**. De functie `showQr` haalt `GET /api/tables/{id}/qr` op met het token, leest het antwoord als **blob** en maakt er met `URL.createObjectURL` een tijdelijk adres van.
- De QR-code wordt getoond met `<img alt="QR-code van tafel 1">` en kan gedownload worden met `<a download="tafel-1.svg">` (W3Schools: *HTML a download Attribute*).

**Getest**
| Test | Resultaat |
|---|---|
| Ingelogd als beheerder op `/beheer` | ✅ 10 knoppen "Toon QR-code" |
| Tafel 1 → Toon QR-code | ✅ afbeelding geladen, link "Download QR-code tafel 1" (`tafel-1.svg`) |
| Ingelogd als keuken op `/beheer` | ✅ geen tafels (de backend geeft 403) |

**Fouten onderweg (en wat ik ervan leerde)**
- `const [qr, serQr]` in plaats van `setQr` → *"'setQr' is not defined"*. De set-functie heet altijd `set` + de naam van de state.
- Zolang F6-G (het tonen) nog niet geschreven was, zei ESLint *"never used"* bij `tables`, `qr` en `showQr`.

**Waarom zo?**
- Een gewone `<img src="...">` kan geen token meesturen. Daarom eerst `fetch` met het token, dan `blob()` en `URL.createObjectURL`.
- De lijst met tafels bevat geen `qr_token`: die staat alleen in de QR-afbeelding zelf.
- `alt`-tekst bij de afbeelding: een schermlezer kan zo zeggen wat er te zien is (toegankelijkheid).

---

### Stap 18 – Eén plek voor het API-adres (15 december)
**Gedaan**
- `VITE_API_URL` in `.env` (en in `.env.example` met `http://127.0.0.1:8000`).
- `src/api.js`: `export const API_URL = import.meta.env.VITE_API_URL;` (W3Schools: *JS Modules → Named Exports*).
- De 12 vaste adressen `http://127.0.0.1:8000` vervangen met **Zoeken en vervangen** (Ctrl+Shift+H) door `API_URL + "/api/..."` of `` `${API_URL}/api/...` ``, en in 5 bestanden `import { API_URL } from "./api.js";`.

**Getest**
- Via `http://10.112.65.248:5173` (IP van de laptop) laden menu en beheer ✅. De QR-code bevat nu het IP-adres ✅.
- Op de telefoon: ❌ nog niet gelukt. Op **eduroam** mogen apparaten niet met elkaar praten (*client isolation*) en Windows zet eduroam op "Openbaar netwerk" (firewall). Dit testen we later met de hotspot van de telefoon (zie "Demo op de telefoon").

**Fouten onderweg (en wat ik ervan leerde)**
- `JOUW_IP` letterlijk overgenomen: dat was een plekhouder.
- Het verkeerde IP gekozen (`192.168.56.1` = virtueel netwerk). Het goede IP staat in `ipconfig` bij **"Wireless LAN adapter Wi-Fi"**.
- Bij zoeken en vervangen bleef het oude adres staan (`API_URL + "http://127.0.0.1:8000/api/menu"`).
- `npm run dev` ook in de **backend**-map gestart → foutmelding op `127.0.0.1:8000`. De backend heeft geen `npm run dev` nodig.
- `0.0.0.0` is geen adres om te openen in de browser; het betekent "luister op alle netwerken".
- `localStorage` hoort bij één adres: op `10.112.65.248:5173` moest ik opnieuw inloggen.

**Waarom zo?**
- Het adres van de API staat op **één plek**. Ander wifi? Alleen `.env` aanpassen, niet 12 regels code (configuratie gescheiden van code).
- `API_URL + "/api/menu"`: de `+` plakt twee teksten aan elkaar: het begin (welke computer) + het einde (welk endpoint).

---

### Stap 19 – Styling: basisstijl en gerechten (15 december)
**Gedaan**
- `index.css`: de voorbeeld-CSS van Vite vervangen door een eigen stijl (letters van 18px, maximaal 600px breed).
- `App.jsx`: elk gerecht heeft `className="kaart"`, uitverkocht is `"kaart uitverkocht"` (2 classes). Allergenen hebben de class `allergenen`.
- Volgens de mockup: witte pagina, zwarte kop met ronde hoeken (`kop`), rode "Tafel 1" (`tafel`), prijs in een zwart vakje (`prijs`) en een lijn tussen de gerechten.

**Getest**
- Gastpagina op telefoonformaat (390px) naast de mockup gelegd ✅

**Fouten onderweg (en wat ik ervan leerde)**
- De eerste versie had een zwarte achtergrond en leek niet op de mockup (wit, met een zwarte kop). Leg de mockup naast de pagina voordat je gaat stylen.

**Waarom zo?**
- Kleurcodes staan direct in de CSS (geen variabelen), omdat dat voor mij makkelijker te lezen is.

---

### Stap 20 – Logo, categorieknoppen en "Je bestelling" (15 december)
**Gedaan**
- Logo in `src/assets/logo.png`, geïmporteerd in `App.jsx` en rond gemaakt met `border-radius: 50%`.
- Categorieknoppen: de state `activeCategory` bewaart de id van de gekozen categorie. Met `filter` en `map` toon ik alleen die categorie. De gekozen knop heeft de class `actief` (oranje).
- "Je bestelling" staat in een vak met ronde hoeken (`bestelling`), met het totaal eronder (`totaal`) en een brede knop (`breed`).

**Getest**
- Alle 4 de knoppen aangeklikt: elke knop toont alleen de gerechten van die categorie ✅
- 2x Tomatensoep toegevoegd: totaal € 13.00. Bij een lege bestelling is de knop Bestellen grijs ✅

**Waarom zo?**
- De knoppen komen uit de API. Verandert de database, dan veranderen de knoppen vanzelf mee.

---

### Stap 21 – Extra keuze: betaal bij de kassa (15 december)
**Gedaan**
- Na het bestellen ziet de gast 2 knoppen: **Nu betalen** (Stripe, testmodus) en **Betaal bij de kassa**.
- De state `payAtCashier` onthoudt of de gast de kassa koos. Alleen dan verschijnt de melding.

**Getest**
- Lege bestelling: geen betaalknoppen ✅
- Na Bestellen: 2 knoppen, nog geen melding ✅
- Na klik op Betaal bij de kassa: de melding verschijnt ✅

**Fouten onderweg (en wat ik ervan leerde)**
- Witte pagina: `placedOrder.total_price` gelezen terwijl `placedOrder` nog `null` was. Oplossing: eerst `placedOrder &&`.
- `setPayAtCashier &&` in plaats van `payAtCashier &&`: de functie bestaat altijd, dus de melding stond er altijd.

**Waarom zo?**
- Stripe blijft, want de opdracht vraagt om Mollie of Stripe.
- `payAtCashier` is de waarde (lezen), `setPayAtCashier` is de functie (veranderen).

---

## Demo op de telefoon (checklist)
1. Telefoon: **persoonlijke hotspot** aan. Laptop: verbinden met die hotspot (niet met eduroam).
2. Windows: dit netwerk op **Privénetwerk** zetten.
3. `ipconfig` → IPv4 bij **Wi-Fi** opzoeken.
4. `frontend/.env`: `VITE_API_URL=http://IP:8000` en `VITE_REVERB_HOST=IP`. `backend/.env`: `FRONTEND_URL=http://IP:5173`.
5. Backend: `php artisan config:clear`, `php artisan serve --host 0.0.0.0`, `php artisan reverb:start --debug`. Frontend: `npm run dev -- --host`.
6. Firewall-venster: toegang toestaan voor **privénetwerken**.
7. Inloggen als beheerder op `http://IP:5173/login` → QR-code tonen → scannen met de telefoon.

---

## Opstarten (elke keer)
1. **MAMP** → MySQL starten (groen)
2. Backend: `php artisan serve`
3. Reverb (in de backend-map): `php artisan reverb:start --debug`
4. Frontend: `npm run dev`

---

## Nog te doen
- [ ] Safa toevoegen als collaborator op GitHub
- [ ] Mockups website (Safa) en mobiel (Beam)
- [x] Menukaart tonen met gegevens uit `GET /api/menu`
- [x] "geen" tonen als een gerecht geen allergenen heeft
- [x] Knop "+" om een gerecht aan de bestelling toe te voegen (US-03)
- [x] Totaalbedrag van de bestelling
- [x] Toegankelijke knoppen (schermlezer zegt welk gerecht)
- [x] Overzicht van de bestelling met aantal per gerecht (bijv. 2x Pizza)
- [x] Knop "–" om een gerecht weer uit de bestelling te halen
- [x] Tafel uit de QR-code halen (`/tafel/:qrToken`)
- [x] Bestelling versturen naar de backend (`POST /api/orders`)
- [x] Uitverkochte gerechten grijs tonen zonder "+"-knop (US-10)
- [x] Geen menu bij een ongeldige QR-code
- [x] Betalen met Stripe (testmodus) en pagina `/betaald`
- [x] Inloggen voor personeel (`/login`)
- [x] Keukenscherm: bestellingen en status aanpassen
- [x] Keukenscherm realtime (Reverb)
- [x] Beheer: uitverkocht aan/uit (`/beheer`)
- [x] Beheer: QR-codes van de tafels bekijken en downloaden
- [ ] Testen op de telefoon via hotspot (zie "Demo op de telefoon")
- [ ] Styling volgens de mockups (mobile-first, toegankelijk)
