let loadedPokemon = [];
let visiblePokemon = [];
const limit = 24;
let offset = 0;
let hasMore = true;
let available = 0;

function getPageUrl(size) {
    return apiBase + 'pokemon/?limit=' + size + '&offset=' + offset;
}

let isLoading = false;

function setLoading(value) {
    isLoading = value;
    document.getElementById('loadingStatus').hidden = !value;
    document.getElementById('loadMoreButton').disabled = value || !hasMore;
    document.getElementById('pokemonList').setAttribute('aria-busy', '' + value);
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
    if (isLoading || !hasMore) return;
    setLoading(true);
    showLoadError('');
    try {
        const page = await fetchPokemonPage(getPageUrl(limit));
        if (page) applyPokemonPage(page);
        else showLoadError('Could not load Pokémon. Please try again.');
    } catch (error) {
        showLoadError('Could not load Pokémon. Please try again.');
    }
    renderPokemon();
    setLoading(false);
}


function usePlaceholder(image) {
    image.onerror = null;
    image.src = 'assets/images/placeholder.svg';
}

loadPokemon();