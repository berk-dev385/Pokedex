function hasPrefix(text, prefix) {
    if (typeof text !== 'string' || text.length < prefix.length) return false;
    for (let i = 0; i < prefix.length; i++) {
        if (text[i] !== prefix[i]) return false;
    }
    return true;
}

function escapeHtml(value) {
    let result = '';
    const text = '' + value;
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    for (let i = 0; i < text.length; i++) {
        result += entities[text[i]] || text[i];
    }
    return result;
}

function getTypeClass(type) {
    const types = ['normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy', 'stellar'];
    for (let i = 0; i < types.length; i++) {
        if (types[i] === type) return 'type-' + type;
    }
    return 'type-unknown';
}

function getTypeBadges(pokemon) {
    let html = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        html += `<span class="type-badge ${getTypeClass(pokemon.types[i].type.name)}">${escapeHtml(pokemon.types[i].type.name)}</span>`;
    }
    return html;
}

function getImageUrl(pokemon) {
    const artwork = pokemon.sprites.other['official-artwork'];
    const url = artwork && artwork.front_default ? artwork.front_default : pokemon.sprites.front_default;
    const prefix = 'https://raw.githubusercontent.com/PokeAPI/sprites/';
    if (hasPrefix(url, prefix)) {
        return escapeHtml(url);
    }
    return 'assets/images/placeholder.svg';
}

function cardTemplate(pokemon, index) {
    const name = escapeHtml(pokemon.name);
    const type = getTypeClass(pokemon.types[0].type.name);
    return `<li><button class="card pokemon-card ${type}" data-id="card" type="button" aria-label="Open ${name}" onclick="openPokemon(${index})">
    <span class="card-heading d-flex flex-wrap justify-content-between"><span class="pokemon-name">${name}</span><span class="pokemon-number">#${escapeHtml(pokemon.id)}</span></span>
    <span class="image-slot d-flex justify-content-center"><img loading="lazy" data-id="card-image" src="${getImageUrl(pokemon)}" onerror="usePlaceholder(this)" alt="${name}"></span>
    <span class="type-list d-flex flex-wrap">${getTypeBadges(pokemon)}</span>
  </button></li>`;
}

function notFoundTemplate() {
    return '<p data-id="not-found">No match found.</p>';
}

function statsTemplate(pokemon) {
    let html = '';
    for (let i = 0; i < pokemon.stats.length; i++) {
        const stat = pokemon.stats[i];
        html += `<div class="stat-row"><dt>${escapeHtml(stat.stat.name)}</dt><dd>${escapeHtml(stat.base_stat)}</dd></div>`;
    }
    return `<dl class="stats-list">${html}</dl>`;
}

function dialogTemplate(pokemon) {
    const name = escapeHtml(pokemon.name);
    const type = getTypeClass(pokemon.types[0].type.name);
    return `<div class="dialog-panel ${type}">
        ${collectorSurfaceTemplate()}
        <div class="dialog-heading"><div><p class="collector-edition">BPG · COLLECTOR / #${escapeHtml(pokemon.id)}</p><h2 class="pokemon-name">${name}</h2></div><button data-id="close-dialog-button" aria-label="Close details" type="button" onclick="closePokemon()">×</button></div>
        <div class="detail-body" tabindex="0">
            <div class="image-slot d-flex justify-content-center"><img data-id="dialog-image" src="${getImageUrl(pokemon)}" onerror="usePlaceholder(this)" alt="${name}"></div>
            <div class="type-list d-flex flex-wrap">${getTypeBadges(pokemon)}</div>
            <h3>Base stats</h3>${statsTemplate(pokemon)}
                </div>${navigationTemplate()}
    </div>`;
}

function navigationTemplate() {
    const prevDisabled = selectedIndex <= 0 ? 'disabled' : '';
    const nextDisabled = selectedIndex >= visiblePokemon.length - 1 ? 'disabled' : '';
    return `<div class="dialog-navigation d-flex flex-wrap justify-content-between">
        <button id="previousPokemon" data-id="prev-button" type="button" aria-label="Previous Pokémon" onclick="movePokemon(-1)" ${prevDisabled}>‹ Previous</button>
        <button id="nextPokemon" data-id="next-button" type="button" aria-label="Next Pokémon" onclick="movePokemon(1)" ${nextDisabled}>Next ›</button>
    </div>`;
}
