# BPG | Pokédex

**Obsidian Metallic Edition** — a responsive, API-driven Pokédex built with HTML, CSS, Bootstrap and vanilla JavaScript as part of the Developer Akademie frontend training program.

The application combines a searchable Pokémon collection with an interactive collector-card detail view, type-specific styling and a visual evolution-family graph.

## Features

- **Pokémon collection:** loads the first 24 Pokémon and requests up to 24 more with each click on **Load more**. The loaded count is displayed, and loading stops when the available collection is exhausted.
- **Search:** filters already-loaded Pokémon by name from three characters onwards, ignoring case and surrounding whitespace. Clearing the search or entering fewer than three characters restores the loaded collection. The search does not query the entire PokéAPI catalogue.
- **Collector cards:** display official artwork (when available), names, Pokédex numbers, types and base stats. The detail dialog supports Previous/Next navigation within the currently visible collection.
- **Obsidian Metallic design:** dark surfaces, metallic accents, type-specific colours and an SVG collector surface with pointer-responsive lighting. Motion effects are reduced where the user's motion preference requires it.
- **Evolution families:** retrieved on demand when a detail card opens. The Flip card button switches between base stats and a vertical evolution graph with artwork, parent–child connections and an indication of the current species. Branching families and species with no further evolution are supported.
- **Loading and error states:** Pokéball spinner, status messages, disabled controls during relevant requests, retry options and local image placeholders.
- **Responsive and accessible controls:** sticky header, scrollable collection, native dialog, keyboard navigation, visible focus, accessible labels and focus restoration.

## Getting started

1. Clone or download the repository from [GitHub](https://github.com/berk-dev385/Pokedex).
2. Open the project folder containing `index.html` in Visual Studio Code.
3. Start a local static web server, for example using the Live Server extension and **Open with Live Server** on `index.html`.
4. Open the resulting local URL in a modern browser.

No build step, backend, API key or Bootstrap JavaScript bundle is required. Bootstrap CSS is already included locally; an npm installation is not required to run the supplied files. An internet connection is required to retrieve Pokémon data and remote artwork.

## Technology stack

| Technology | Responsibility |
| --- | --- |
| HTML5 | Semantic application shell and native dialog |
| CSS3 | Layout, responsive styling, type colours, metallic surfaces and accessibility states |
| Bootstrap 5.3.9 (CSS only) | Local layout utilities and component styling foundation |
| Vanilla JavaScript | Initialization, state, rendering, event handlers, API requests and navigation |
| SVG | Decorative collector surface and lighting effects |
| PokéAPI | Pokémon, species and evolution-chain data |

## Project structure

```text
Pokedex/
├── index.html                   # Lightweight application shell
├── script.js                    # State, initialization and interaction logic
├── style.css                    # Global layout, typography and theme
├── scripts/
│   ├── api.js                    # API requests, validation and response cache
│   ├── templates.js              # Reusable HTML templates and rendering helpers
│   └── collector-material.js     # SVG surface and interactive lighting
├── styles/
│   └── components.css            # Cards, spinner, dialog and evolution graph
├── assets/
│   ├── icons/logo.webp            # BPG branding
│   └── images/placeholder.svg    # Local image fallback
├── vendor/bootstrap/
│   ├── bootstrap.min.css         # Local Bootstrap stylesheet
│   ├── bootstrap.min.css.map     # CSS source map
│   └── LICENSE                  # Bootstrap MIT license
├── package.json                  # Dependency metadata
├── package-lock.json             # Dependency version lock
├── .gitignore
└── README.md
```

## Application architecture

The `index.html` file contains the semantic shell, stylesheet references and JavaScript entry points. Static header and collection content is assembled from template functions rather than duplicated in the HTML document. In the reviewed implementation, the shell is 30 lines long.

```mermaid
flowchart TD
    A[index.html] --> B[script.js: init]
    B --> C[scripts/templates.js]
    C --> D[Header and collection DOM]
    B --> E[loadPokemon]
    E --> F[scripts/api.js]
    F --> G[PokéAPI]
    F --> H[In-memory response cache]
    E --> I[renderPokemon]
    I --> C
    D --> J[openPokemon / movePokemon]
    J --> K[renderDialog]
    K --> C
    K --> L[loadEvolution]
    L --> F
    L --> M[Evolution graph]
    C --> N[collector-material.js]
    N --> O[SVG surface and lighting]
```

`init()` renders the header and collection before the initial data request. The application stores loaded Pokémon separately from the visible search results. The API layer caches successful responses by URL in memory. Evolution artwork is resolved from the default Pokémon variety of each species. Evolution data is retrieved when a detail dialog is rendered, not when every collection card is created.

Templates include HTML escaping for displayed API text and an artwork URL prefix check. These measures are limited application-level safeguards, not a comprehensive security audit.

## Accessibility and responsive layout

The application uses native buttons and a native HTML dialog, accessible names, live status regions, visible focus styles and keyboard-operable scroll regions. Escape closes the detail view. Focus returns to the originating card when available; during an outstanding evolution request, restoration is deferred without intentionally overriding a separately selected focus target.

The collector surface is designed to preserve its layout while navigating between Pokémon. The evolution-family graph uses vertical layouts, enlarged artwork and indentation for branches on narrow screens as well as desktop screens.

## Quality assurance

The following checks were independently repeated against the archived implementation `Pokedex(20261205-040944).zip` on 5 December 2026:

| Check | Result |
| --- | --- |
| Archive CRC integrity | Passed (861 entries) |
| JavaScript syntax (`node --check`) | Passed (4/4 source files) |
| Required `data-id` selectors in HTML and templates | All 13 present in source |
| Additional loading-spinner selector | Present |
| Local Bootstrap stylesheet and license | Present; CSS version 5.3.9 |
| HTML application shell | 30 lines |

The project also has a documented earlier Chromium regression run with simulated API data, covering loading, filtering, navigation, collector flip, evolution rendering and focus restoration. That run was reported as 34/34 passed across test cases including viewports of 320 × 534, 375 × 667, 768 × 1024, 1440 × 900 and 1920 × 1080 pixels. The README review did not rerun or independently reproduce those browser results.

The project's npm test script is a placeholder, not an automated regression suite. Live API availability, actual deployed asset delivery, cross-browser behaviour and screen-reader compatibility still require separate verification. The decorative collector SVG is an explicitly accepted exception to the training project's usual short-function guideline.

## Deployment

This is a static website. Publish the contents of the project root (including `assets/`, `scripts/`, `styles/` and `vendor/bootstrap/`) to the approved static hosting destination. Keep the existing relative paths intact.

**Deployment status:** the implementation and documentation are prepared for handover. The public deployment URL and deployed commit have not yet been verified. This is not a claim that the website is already live.

## Credits and licensing

- Developed by **BPG / berk-dev385** as a Developer Akademie frontend learning project.
- Pokémon data: [PokéAPI](https://pokeapi.co/).
- Pokémon artwork and sprite sources: [PokéAPI sprites](https://github.com/PokeAPI/sprites). Pokémon and associated names and artwork belong to their respective rights holders. This is an unofficial educational project and is not affiliated with or endorsed by those rights holders.
- Bootstrap: [Bootstrap](https://getbootstrap.com/), distributed under the MIT license. The bundled license is retained at `vendor/bootstrap/LICENSE`.
- The package metadata declares ISC; the reviewed archive does not include a separate project-level license file. No additional licensing rights are asserted here for third-party artwork.
