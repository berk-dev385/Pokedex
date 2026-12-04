let loadedPokemon = [];
let visiblePokemon = [];
const limit = 24;
let offset = 0;
let hasMore = true;
let available = 0;

function getPageUrl(size) {
    return apiBase + 'pokemon/?limit=' + size + '&offset=' + offset;
}

function renderPokemon() {
    visiblePokemon = loadedPokemon;
    let html = '';
    for (let i = 0; i < visiblePokemon.length; i++) {
        html += cardTemplate(visiblePokemon[i], i);
    }
    document.getElementById('pokemonList').innerHTML = html;
    document.getElementById('countLabel').textContent = offset + ' Pokémon';
}

function showLoadError(message) {
    const status = document.getElementById('errorStatus');
    status.textContent = message;
    status.hidden = !message;
}

function applyPokemonPage(page) {
    for (let i = 0; i < page.pokemon.length; i++) {
        loadedPokemon.push(page.pokemon[i]);
    }
    offset += page.pokemon.length;

    available = page.count;
    hasMore = offset < available && page.pokemon.length > 0;
}

async function loadPokemon() {
    if (!hasMore) return;
    try {
        const page = await fetchPokemonPage(getPageUrl(limit));
        if (!page) return showLoadError('Could not load Pokémon. Please try again.');
        applyPokemonPage(page);
        renderPokemon();
    } catch (error) {
        showLoadError('Could not load Pokémon. Please try again.');
    }
}

function usePlaceholder(image) {
    image.onerror = null;
    image.src = 'assets/images/placeholder.svg';
}

loadPokemon();