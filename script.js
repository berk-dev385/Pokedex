let loadedPokemon = [];
let visiblePokemon = [];
const limit = 24;
let offset = 0;
let hasMore = true;
let available = 0;
let isLoading = false;
let searchQuery = '';
let globalSearchResults = [];
let searchRequestId = 0;
let searchState = 'idle';
let isDetailLoading = false;
let selectedIndex = -1;
let openedIndex = -1;
let evolutionPokemon = [];
let evolutionIndex = -1;


function getPageUrl(size) {
    return apiBase + 'pokemon/?limit=' + size + '&offset=' + offset;
}

function syncCardButtons() {
    const cards = document.querySelectorAll('[data-id="card"]');
    for (let i = 0; i < cards.length; i++) {
        cards[i].disabled = isLoading || isDetailLoading;
    }
}

function setLoading(value) {
    isLoading = value;
    document.getElementById('loadingStatus').hidden = !value;
    document.getElementById('loadMoreButton').disabled = value || !hasMore || !!searchQuery;
    document.getElementById('pokemonList').setAttribute('aria-busy', '' + value);
    syncCardButtons();
}

function matchesAt(text, query, start) {
    for (let i = 0; i < query.length; i++) {
        if (text[start + i] !== query[i]) return false;
    }
    return true;
}

function containsText(text, query) {
    for (let i = 0; i <= text.length - query.length; i++) {
        if (matchesAt(text, query, i)) return true;
    }
    return false;
}

function getPokemonNameMatches(index, query) {
    const matches = [];
    for (let i = 0; i < index.length; i++) {
        if (containsText(index[i].name.toLowerCase(), query)) {
            matches.push(index[i]);
        }
    }
    return matches;
}

async function fetchGlobalSearch(query, requestId) {
    const index = await getPokemonNameIndex();
    if (requestId !== searchRequestId || !index) return null;
    const matches = getPokemonNameMatches(index, query);
    return await fetchPokemonMatches(matches);
}

async function runGlobalSearch(query, requestId) {
    try {
        const results = await fetchGlobalSearch(query, requestId);
        applyGlobalSearch(results, requestId);
    } catch (error) {
        applyGlobalSearch(null, requestId);
    }
}

function applyGlobalSearch(results, requestId) {
    if (requestId !== searchRequestId) return;
    globalSearchResults = results || [];
    searchState = results ? 'success' : 'error';
    renderPokemon();
}

function getVisiblePokemon() {
    return searchQuery ? globalSearchResults : loadedPokemon;
}

function renderSearchStatus() {
    const status = document.getElementById('searchStatus');
    if (searchState === 'loading') {
        status.textContent = 'Searching Pokémon...';
    } else if (searchState === 'error') {
        status.textContent = 'Search failed. Please try again.';
    } else {
        status.innerHTML = searchQuery && !visiblePokemon.length ? notFoundTemplate() : '';
    }
}

function syncCollectionButtons() {
    document.getElementById('loadMoreButton').hidden = !!searchQuery;
    document.getElementById('goBackButton').hidden = !searchQuery;
    document.getElementById('loadMoreButton').disabled = isLoading || !hasMore || !!searchQuery;
}

function renderPokemon() {
    visiblePokemon = getVisiblePokemon();
    let html = '';
    for (let i = 0; i < visiblePokemon.length; i++) {
        html += getCardMarkup(visiblePokemon[i], i);
    }
    document.getElementById('pokemonList').innerHTML = html;
    document.getElementById('pokemonList').classList.toggle('search-mode', !!searchQuery);
    syncCardButtons();
    renderSearchStatus();
    const countText = searchQuery ? visiblePokemon.length + ' Pokémon found' : offset + ' Pokémon';
    document.getElementById('countLabel').textContent = searchState === 'loading' || searchState === 'error' ? '' : countText;
    syncCollectionButtons();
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
    if (isLoading || !hasMore || searchQuery) return;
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

function readSearchInput() {
    return document.getElementById('searchInput').value.trim().toLowerCase();
}

function updateSearchInput() {
    const value = readSearchInput();
    document.getElementById('searchButton').disabled = value.length < 3;
    const query = value.length >= 3 ? value : '';
    if (query === searchQuery && searchState !== 'error') return;
    searchRequestId += 1;
    searchQuery = query;
    globalSearchResults = [];
    searchState = searchQuery ? 'loading' : 'idle';
    renderPokemon();
    if (searchQuery) runGlobalSearch(searchQuery, searchRequestId);
}

function searchPokemon() {
    updateSearchInput();
}

function goBackToCollection() {
    document.getElementById('searchInput').value = '';
    updateSearchInput();
    document.getElementById('searchInput').focus();
}

function openPokemon(index) {
    if (isLoading || isDetailLoading || index < 0 || index >= visiblePokemon.length) return;
    selectedIndex = index;
    openedIndex = index;
    renderDialog();
    document.body.classList.add('dialog-open');
    document.getElementById('pokemonDialog').showModal();
}

function syncNavigationButtons() {
    const back = document.getElementById('collectorBack');
    const count = back && !back.hidden ? evolutionPokemon.length : visiblePokemon.length;
    const disabled = isDetailLoading || count <= 1;
    document.getElementById('previousPokemon').disabled = disabled;
    document.getElementById('nextPokemon').disabled = disabled;
}

function setDetailLoading(value) {
    isDetailLoading = value;
    syncNavigationButtons();
    syncCardButtons();
    document.getElementById('detailWait').hidden = !value;
    if (!value && selectedIndex === -1 && openedIndex >= 0) {
        if (document.activeElement === document.querySelector('.collection-scroll')) restoreCardFocus();
        openedIndex = -1;
    }
}

function showEvolution(html) {
    if (document.getElementById('pokemonDialog').open) {
        document.getElementById('evolutionStatus').innerHTML = html;
    }
}

function syncEvolutionState(nodes, pokemon) {
    if (selectedIndex < 0 || !document.getElementById('pokemonDialog').open) return;
    evolutionPokemon = getEvolutionPokemonList(nodes, visiblePokemon[selectedIndex]);
    evolutionIndex = getEvolutionIndex(evolutionPokemon, pokemon);
}

async function loadEvolution(pokemon) {
    setDetailLoading(true);
    try {
        const evolution = await fetchEvolution(pokemon);
        if (!evolution || !evolution.chain) return showEvolution(evolutionErrorTemplate());
        const nodes = await getEvolutionNodes(evolution.chain);
        syncEvolutionState(nodes, pokemon);
        showEvolution(evolutionGraphTemplate(nodes, pokemon) + (nodes.length === 1 ? '<p>No further evolution.</p>' : ''));
    } catch (error) {
        showEvolution(evolutionErrorTemplate());
    } finally {
        setDetailLoading(false);
    }
}

function renderDialog(evolution) {
    const pokemon = evolution || visiblePokemon[selectedIndex];
    const content = document.getElementById('dialogContent');
    const oldPanel = content.querySelector('.dialog-panel');
    const transform = oldPanel && document.getElementById('pokemonDialog').open ? oldPanel.style.transform : '';
    const oldBack = document.getElementById('collectorBack');
    const keepBack = document.getElementById('pokemonDialog').open && oldBack && !oldBack.hidden;
    evolutionPokemon = [];
    evolutionIndex = -1;
    content.innerHTML = getDialogMarkup(pokemon);
    content.querySelector('.dialog-panel').style.transform = transform;
    if (keepBack) flipCollector();
    return loadEvolution(pokemon);
}

function closePokemon() {
    document.getElementById('pokemonDialog').close();
}

function resetDialog() {
    document.body.classList.remove('dialog-open');
    selectedIndex = -1;
    renderPokemon();
    if (isDetailLoading) {
        document.querySelector('.collection-scroll').focus();
    } else {
        restoreCardFocus();
        openedIndex = -1;
    }
}

function restoreCardFocus() {
    const cards = document.querySelectorAll('[data-id="card"]');
    if (cards[openedIndex] && !cards[openedIndex].disabled) cards[openedIndex].focus();
    else document.getElementById('searchInput').focus();
}

function handleDialogClick(event) {
    if (event.target === document.getElementById('pokemonDialog')) {
        closePokemon();
    }
}

function focusNavigation(direction) {
    const id = direction < 0 ? 'prev-button' : 'next-button';
    const button = document.querySelector('[data-id="' + id + '"]');
    if (button && !button.disabled) {
        button.focus();
    }
    else {
        document.querySelector('[data-id="close-dialog-button"]').focus();
    }
}

async function moveEvolution(direction) {
    if (isDetailLoading || evolutionPokemon.length <= 1) return;
    if (evolutionIndex < 0) return;
    evolutionIndex = getWrappedIndex(evolutionIndex, direction, evolutionPokemon.length);
    await renderDialog(evolutionPokemon[evolutionIndex]);
    if (document.getElementById('pokemonDialog').open) focusNavigation(direction);
}

async function movePokemon(direction) {
    if (isDetailLoading) return;
    if (!document.getElementById('collectorBack').hidden) {
        return moveEvolution(direction);
    }
    if (visiblePokemon.length <= 1) return;
    selectedIndex = getWrappedIndex(selectedIndex, direction, visiblePokemon.length);
    await renderDialog();
    if (document.getElementById('pokemonDialog').open) focusNavigation(direction);
}

function usePlaceholder(image) {
    image.onerror = null;
    image.src = 'assets/images/placeholder.svg';
}

function flipCollector() {
    const front = document.getElementById('collectorFront');
    const back = document.getElementById('collectorBack');
    const showBack = back.hidden;
    front.hidden = showBack;
    back.hidden = !showBack;
    document.getElementById('collectorFlip').setAttribute('aria-pressed', '' + showBack);
    syncNavigationButtons();
}

function init() {
    document.querySelector('.site-header').innerHTML = headerTemplate();
    document.querySelector('[data-id="content"]').innerHTML = collectionTemplate();
    document.querySelector('.site-footer--motto').innerHTML = footerTemplate('impressum.html', 'Impressum');
    loadPokemon();
}

init();