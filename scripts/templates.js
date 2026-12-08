function typeBadgeTemplate(typeClass, typeName) {
    return `<span class="type-badge ${typeClass}">
        ${typeName}
    </span>`;
}

function cardTemplate(name, type, id, imageUrl, badges, index) {
    return `<li>
        <button class="card pokemon-card ${type}" data-id="card" type="button" aria-label="Open ${name}" onclick="openPokemon(${index})">
            <span class="card-heading d-flex flex-wrap justify-content-between">
                <span class="pokemon-name">${name}</span>
                <span class="pokemon-number">#${id}</span>
            </span>
            <span class="image-slot d-flex justify-content-center">
                <img loading="lazy" data-id="card-image" src="${imageUrl}" onerror="usePlaceholder(this)" alt="${name}">
            </span>
            <span class="type-list d-flex flex-wrap">${badges}</span>
        </button>
    </li>`;
}

function notFoundTemplate() {
    return '<p data-id="not-found">No match found.</p>';
}

function statRowTemplate(name, value) {
    return `<div class="stat-row">
        <dt>${name}</dt>
        <dd>${value}</dd>
    </div>`;
}

function statsTemplate(rows) {
    return `<dl class="stats-list">${rows}</dl>`;
}

function collectorFrontTemplate(name, imageUrl, badges, rows) {
    return `<section id="collectorFront">
        <div class="image-slot d-flex justify-content-center">
            <img data-id="dialog-image" src="${imageUrl}" onerror="usePlaceholder(this)" alt="${name}">
        </div>
        <div class="type-list d-flex flex-wrap">
            ${badges}
        </div>
        <h3>Base stats</h3>
        ${statsTemplate(rows)}
    </section>`;
}

function collectorBackTemplate() {
    return `<section id="collectorBack" hidden>
        <h3>Evolution family</h3>
        <div id="evolutionStatus" role="status" aria-live="polite">Loading evolution…</div>
    </section>`;
}

function dialogHeadingTemplate(name, id) {
    return `<div class="dialog-heading">
        <div>
            <p class="collector-edition">BPG · COLLECTOR / #${id}</p>
            <h2 id="pokemonDialogTitle" class="pokemon-name">${name}</h2>
        </div>
        <button data-id="close-dialog-button" aria-label="Close details" type="button" onclick="closePokemon()">×</button>
    </div>`;
}

function dialogTemplate(name, type, id, frontMarkup, navigationMarkup) {
    return `<div class="dialog-panel ${type}">
        ${collectorSurfaceTemplate()}
        ${dialogHeadingTemplate(name, id)}
        <div class="detail-body" tabindex="0">
            <button class="collector-flip" id="collectorFlip" type="button" aria-pressed="false" onclick="flipCollector()">Flip card</button>
            ${frontMarkup}
            ${collectorBackTemplate()}
        </div>
        ${navigationMarkup}
    </div>`;
}

function navigationTemplate(prevDisabled, nextDisabled) {
    return `<div class="dialog-navigation d-flex flex-wrap justify-content-between">
        <button id="previousPokemon" data-id="prev-button" type="button" aria-label="Previous Pokémon" onclick="movePokemon(-1)" ${prevDisabled}>‹ Previous</button>
        <button id="nextPokemon" data-id="next-button" type="button" aria-label="Next Pokémon" onclick="movePokemon(1)" ${nextDisabled}>Next ›</button>
    </div>`;
}

function evolutionErrorTemplate() {
    return '<p>Evolution data unavailable. Reopen to retry.</p>';
}

function evolutionNodeTemplate(name, current, artwork, children) {
    return `<li class="evolution-node">
        <div class="evolution-entry"${current}>
            <span class="evolution-dot" aria-hidden="true"></span>
            <img src="${artwork}" onerror="usePlaceholder(this)" alt="">
            <span class="evolution-name">${name}</span>
        </div>
        ${children}
    </li>`;
}

function evolutionChildrenTemplate(children) {
    return `<ul class="evolution-children">
        ${children}
    </ul>`;
}

function evolutionListTemplate(graphClass, html) {
    return `<ul class="evolution-graph ${graphClass}">
        ${html}
    </ul>`;
}

function brandTemplate() {
    return `<div class="brand d-flex flex-wrap align-items-center gap-2">
        <img src="assets/icons/logo.webp" alt="" width="48" height="48" />
        <div>
            <p class="eyebrow">EXCLUSIVE EDITION</p>
            <h1>BPG|Pokédex</h1>
        </div>
    </div>`;
}

function searchBarTemplate() {
    return `<div class="search-bar">
        <label for="searchInput">Search Pokémon</label>
        <div class="search-controls d-flex align-items-center">
            <input id="searchInput" data-id="search-input" type="search"
                placeholder="At least 3 letters" oninput="updateSearchInput()" />
            <button id="searchButton" data-id="search-button" type="button"
                aria-label="Search Pokémon" onclick="searchPokemon()" disabled>Search</button>
        </div>
    </div>`;
}

function headerTemplate() {
    return `<div class="header-inner d-flex flex-wrap justify-content-between">
        ${brandTemplate()}
        ${searchBarTemplate()}
    </div>`;
}

function loadingTemplate() {
    return `<div id="loadingStatus" data-id="loading-spinner" role="status" aria-live="polite" hidden>
        <span class="pokeball" aria-hidden="true">
            <span class="pokeball-top"></span>
            <span class="pokeball-bottom"></span>
            <span class="pokeball-seam"></span>
            <span class="pokeball-core"></span>
        </span>
        <span class="loading-label" id="progress">Loading Pokémon…</span>
    </div>`;
}

function loadMoreTemplate() {
    return `<div class="load-area d-flex justify-content-center">
        <button id="loadMoreButton" data-id="load-more-button" type="button" aria-label="Load more Pokémon" onclick="loadPokemon()" disabled>
        Load more
        </button>
        <button id="goBackButton" type="button" class="go-back-button" aria-label="Go back to collection" onclick="goBackToCollection()" hidden>
            <img src="assets/icons/go_back.webp" alt="">
            <span>Go Back</span>
        </button>
    </div>`;
}

function collectionTemplate() {
    return `<div class="section-heading d-flex flex-wrap align-items-center justify-content-between">
        <h2 id="collectionHeading">Pokémon Obsidian Collection</h2>
        <p id="countLabel">0 Pokémon</p>
    </div>
    ${loadingTemplate()}
    <p id="errorStatus" role="alert" hidden></p>
    <p id="detailWait" role="status" hidden>Finishing detail request…</p>
    <div id="searchStatus" role="status" aria-live="polite"></div>
    <ul id="pokemonList" class="pokemon-list d-flex flex-wrap gap-3 list-unstyled" aria-label="Pokémon collection"></ul>
    ${loadMoreTemplate()}`;
}

function footerTemplate(linkHref, linkText) {
    return `<p>BPG | Pokédex</p>
        <p class="footer-motto">Intelligence is nothing without control</p>
        <a href="${linkHref}">${linkText}</a>`;
}