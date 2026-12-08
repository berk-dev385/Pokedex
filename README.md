# BPG | Pokédex

**Obsidian Metallic Edition** — a responsive, API-driven Pokédex built with HTML, CSS, Bootstrap and vanilla JavaScript as part of the Developer Akademie frontend training.

Browse the Pokémon collection, search the complete PokéAPI catalogue by name, and open collector cards with base stats and a navigable evolution family.

*Intelligence is nothing without control.*

## Features

- **Collection:** loads 24 Pokémon first and 24 more with each click on **Load more**. A counter shows how many are loaded; loading stops when the catalogue is exhausted.
- **Global search:** type at least 3 letters. The search is case-insensitive, ignores surrounding whitespace and matches any part of a name (`char` finds Charmander and Charizard). It runs against the **complete** PokéAPI name list, not only the loaded Pokémon. In search mode **Load more** is hidden and **Go Back** returns to the collection. Outdated search requests are discarded.
- **Collector cards:** a native `<dialog>` with official artwork, Pokédex number, types and base stats. **Previous / Next** on the front cycles through the currently visible collection or search results and wraps around. Close with ×, a click on the backdrop or `Esc`.
- **Evolution family:** **Flip card** switches from base stats to a vertical evolution graph with artwork and the current species highlighted. The back has its own **Previous / Next** navigation through the available members of the evolution family, independent of the collection or search results. Even a single search result can open a multi-stage family. The original Pokémon form is preserved in the family list; other members use their default forms. Branching families and single-stage Pokémon are handled. The selected side stays visible when navigating.
- **Obsidian Metallic design:** dark surfaces, gold edges, type colours (all 18 types plus `stellar`) and an SVG collector surface whose lighting follows the pointer. Reduced-motion settings are respected.
- **Loading and error states:** Pokéball spinner, status and error messages, disabled controls during requests, and a local placeholder image if artwork fails.
- **Accessibility:** semantic HTML, native buttons and dialog, accessible labels, live status regions, visible focus styles, keyboard-operable scroll regions and focus restoration after closing a card.
- **Shared footer:** the BPG motto is styled in gold italic serif lettering on both pages, with a responsive layout and a page-specific navigation link.
- **Legal notice:** a German *Impressum* page (`impressum.html`) linked from the footer, with a return link to the collection.

## Getting started

```bash
git clone https://github.com/berk-dev385/Pokedex.git
cd Pokedex
```

Serve the folder that contains `index.html` with any static web server, for example:

- **VS Code:** *Live Server* extension → **Open with Live Server** on `index.html`
- **Python:** `python -m http.server 8000` → open `http://localhost:8000`

No build step, backend or API key is needed. Bootstrap CSS is included in `vendor/bootstrap/`, so `npm install` is **not** required to run the app. An internet connection is required for Pokémon data and artwork.

## Tech stack

| Technology | Used for |
| --- | --- |
| HTML5 | Page shell, native `<dialog>`, legal notice page |
| CSS3 | Layout, theme, type colours, metallic surfaces, focus and motion handling |
| Bootstrap 5.3.9 (CSS only) | Layout utilities, local copy, no Bootstrap JavaScript |
| Vanilla JavaScript | State, rendering, events, API requests, search, navigation |
| SVG | Decorative collector surface with pointer-responsive lighting |
| [PokéAPI](https://pokeapi.co/) | Pokémon, species and evolution-chain data |

## Project structure

```text
Pokedex/
├── index.html                  # Application shell (header, content, footer and dialog are filled by JS)
├── impressum.html              # Legal notice (German)
├── script.js                   # State, search, collection loading, dialog and navigation logic
├── style.css                   # Global layout, typography, theme
├── scripts/
│   ├── helpers.js              # Escaping, URL checks, markup and navigation helpers
│   ├── api.js                  # Requests, validation, response cache, name index, evolution data
│   ├── collector-material.js   # SVG collector surface and pointer lighting
│   ├── templates.js            # HTML templates, including the shared footer
│   └── impressum.js            # Renders the footer on the legal notice page
├── styles/
│   └── components.css          # Cards, spinner, dialog, evolution graph, type colours
├── assets/
│   ├── icons/                  # logo.webp, go_back.webp
│   └── images/placeholder.svg  # Local image fallback
├── vendor/bootstrap/           # Local Bootstrap CSS, source map and MIT licence
├── .tours/
│   └── pokedex-guide.tour      # Guided source-code walkthrough for VS Code
├── package.json
└── package-lock.json
```

## How it works

The scripts are classic (non-module) scripts that share the global scope, so the load order in `index.html` matters:

`helpers.js` → `api.js` → `collector-material.js` → `templates.js` → `script.js`

`init()` renders the header, collection and footer from templates and then loads the first page of Pokémon. The legal notice page only loads `templates.js` and `impressum.js`; it does not start the collection or make Pokémon API requests.

```mermaid
flowchart TD
    A["index.html"] --> B["init()"]
    B --> C["Header, collection and footer templates"]
    B --> D["loadPokemon()"]
    D --> E["fetchPokemonPage()"]
    E --> G["getPokemon() / getCachedJson()"]
    G --> F[("PokéAPI")]
    G --> K[("responseCache")]
    D --> H["applyPokemonPage() / renderPokemon()"]
    S["Search input"] --> T["updateSearchInput()"]
    T --> U["getPokemonNameIndex()"]
    U --> F
    T --> V["fetchPokemonMatches()"]
    V --> G
    V --> I["applyGlobalSearch() / renderPokemon()"]
    H --> W["openPokemon()"]
    I --> W
    W --> X["renderDialog()"]
    X --> Y["loadEvolution()"]
    Y --> O["fetchEvolution() / getEvolutionNodes()"]
    O --> G
    Y --> Z["Evolution graph"]
    Y --> L["syncEvolutionState()"]
    N["Previous / Next"] --> M["movePokemon()"]
    M --> Q{"Collector back visible?"}
    Q -->|No| R["visiblePokemon / selectedIndex"]
    Q -->|Yes| P["moveEvolution()"]
    P --> J["evolutionPokemon / evolutionIndex"]
    R --> X
    J --> X
    F1["Flip card"] --> F2["flipCollector()"]
    F2 --> F3["syncNavigationButtons()"]
    Y --> F3
```

**State:** `script.js` keeps the loaded Pokémon (`loadedPokemon`), the currently visible list (`visiblePokemon`), the search query, the search results and request/loading flags separately. `renderPokemon()` always renders whatever `getVisiblePokemon()` returns: search results while a query is active, otherwise the loaded collection.

**Evolution navigation:** `evolutionPokemon` stores the available Pokémon in the current evolution family and `evolutionIndex` identifies the displayed species. `movePokemon()` selects the navigation mode based on the visible card side. `getWrappedIndex()` provides wrap-around behaviour for both lists. `syncNavigationButtons()` disables the controls during detail requests or when the active list contains at most one entry. Evolution navigation does not change `selectedIndex`, the collection or the search results.

**Shared footer:** `footerTemplate(linkHref, linkText)` supplies the same brand name and motto to both pages. `init()` renders it with the Impressum link; `impressum.js` renders it with the return link. The layout and typography are defined in `style.css`.

**API usage:**

| Request | Purpose |
| --- | --- |
| `pokemon/?limit=24&offset=N` | One collection page |
| `pokemon/{id}` (via result URL) | Details; only the needed fields are cached |
| `pokemon/?limit=1`, then `pokemon/?limit={count}` | Complete name index for search, loaded once per visit |
| species and evolution-chain URLs | Evolution family, loaded when a collector card is rendered |
| species default variety Pokémon URLs | Artwork and detail objects for evolution navigation |

Successful responses are cached in memory by URL for the current visit (not persisted across reloads).

**Safeguards:** requests are only sent to the PokéAPI base URL, artwork is only accepted from the PokéAPI sprites repository (otherwise the local placeholder is used), and API text is HTML-escaped before rendering. These are application-level measures, not a security audit.

## Known limitations

- A broad search term can match many Pokémon. Their details are requested one after another the first time, so very short or common terms can take a while.
- Evolution data is not retried automatically; the message asks to reopen the card. Family members whose detail data cannot be retrieved are skipped in evolution navigation.
- Evolution navigation follows the available family list in breadth-first order, not an individual branch or evolution requirements. Front-side navigation resumes from the original collection or search index.
- Data and artwork depend on PokéAPI and its sprite hosting being reachable.
- There is no automated test suite yet (`npm test` is the default placeholder).

## CodeTour

Open the project root in VS Code with the **CodeTour** extension installed. Select *BPG | Pokédex – Code-Walkthrough* in the CodeTour view to follow the application from its HTML entry point through API requests, search, rendering, evolution navigation, styles and the shared footer. The tour file is stored in `.tours/pokedex-guide.tour`.

## Git workflow

Work is done on short-lived branches (`feature/…`, `fix/…`, `refactor/…`, `style/…`, `docs/…`, `test/…`, `chore/…`) with [Conventional Commits](https://www.conventionalcommits.org/) such as `feat: …` and `fix: …`.

## Deployment

The project is a static website. Publish the project root including `assets/`, `scripts/`, `styles/` and `vendor/bootstrap/` to any static host and keep the relative paths unchanged.

## Credits and licensing

- Developed by **BPG / [berk-dev385](https://github.com/berk-dev385)** as a Developer Akademie frontend learning project.
- Pokémon data: [PokéAPI](https://pokeapi.co/). Artwork: [PokéAPI sprites](https://github.com/PokeAPI/sprites).
- Pokémon and associated names and artwork belong to their respective rights holders. This is an unofficial educational project and is not affiliated with or endorsed by them.
- Bootstrap: [MIT licence](vendor/bootstrap/LICENSE).
- `package.json` declares ISC; there is no separate project-level `LICENSE` file yet. No licensing rights are asserted for third-party artwork.
