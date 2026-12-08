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

function getImageUrl(pokemon) {
    const artwork = pokemon.sprites.other['official-artwork'];
    const url = artwork && artwork.front_default ? artwork.front_default : pokemon.sprites.front_default;
    const prefix = 'https://raw.githubusercontent.com/PokeAPI/sprites/';
    if (hasPrefix(url, prefix)) {
        return escapeHtml(url);
    }
    return 'assets/images/placeholder.svg';
}

function getTypeBadges(pokemon) {
    let html = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        const type = pokemon.types[i].type.name;
        html += typeBadgeTemplate(getTypeClass(type), escapeHtml(type));
    }
    return html;
}

function getStatRows(pokemon) {
    let html = '';
    for (let i = 0; i < pokemon.stats.length; i++) {
        const stat = pokemon.stats[i];
        html += statRowTemplate(escapeHtml(stat.stat.name), escapeHtml(stat.base_stat));
    }
    return html;
}

function evolutionGraphTemplate(nodes, pokemon) {
    const branches = [];
    let linear = true;
    for (let i = nodes.length - 1; i >= 0; i--) {
        const record = nodes[i];
        if (record.node.evolves_to.length > 1) linear = false;
        const html = getEvolutionNodeMarkup(record, pokemon, branches[i] || '');
        const parent = record.parentIndex;
        if (parent < 0) return evolutionListTemplate(linear ? 'is-linear' : 'is-branched', html);
        branches[parent] = html + (branches[parent] || '');
    }
    return '';
}

function getCardMarkup(pokemon, index) {
    return cardTemplate(
        escapeHtml(pokemon.name),
        getTypeClass(pokemon.types[0].type.name),
        escapeHtml(pokemon.id),
        getImageUrl(pokemon),
        getTypeBadges(pokemon),
        index
    );
}

function getCollectorFrontMarkup(pokemon) {
    return collectorFrontTemplate(
        escapeHtml(pokemon.name),
        getImageUrl(pokemon),
        getTypeBadges(pokemon),
        getStatRows(pokemon)
    );
}

function getDialogMarkup(pokemon) {
    return dialogTemplate(
        escapeHtml(pokemon.name),
        getTypeClass(pokemon.types[0].type.name),
        escapeHtml(pokemon.id),
        getCollectorFrontMarkup(pokemon),
        getNavigationMarkup()
    );
}

function getNavigationMarkup() {
    const prevDisabled = visiblePokemon.length <= 1 ? 'disabled' : '';
    const nextDisabled = visiblePokemon.length <= 1 ? 'disabled' : '';
    return navigationTemplate(prevDisabled, nextDisabled);
}

function getEvolutionNodeMarkup(record, pokemon, children) {
    const name = escapeHtml(record.node.species.name.toUpperCase());
    const current = record.node.species.url === pokemon.species.url ? ' aria-current="true"' : '';
    return evolutionNodeTemplate(name, current, record.artwork, children ? evolutionChildrenTemplate(children) : '');
}

function getEvolutionPokemonList(nodes, pokemon) {
    const list = [];
    for (let i = 0; i < nodes.length; i++) {
        const record = nodes[i];
        if (record.node.species.url === pokemon.species.url) {
            list.push(pokemon);
        } else if (record.pokemon) {
            list.push(record.pokemon);
        }
    }
    return list;
}

function getEvolutionIndex(list, pokemon) {
    for (let i = 0; i < list.length; i++) {
        if (list[i].species.url === pokemon.species.url) return i;
    }
    return -1;
}

function getWrappedIndex(index, direction, length) {
    const nextIndex = index + direction;
    if (nextIndex < 0) return length - 1;
    if (nextIndex >= length) return 0;
    return nextIndex;
}