const apiBase = 'https://pokeapi.co/api/v2/';

const responseCache = {};
let pokemonNameIndex = null;

async function getPokemonNameIndex() {
    if (pokemonNameIndex) return pokemonNameIndex;
    const page = await requestJson(apiBase + 'pokemon/?limit=1&offset=0');
    if (!page || !page.count) return null;
    const index = await requestJson(apiBase + 'pokemon/?limit=' + page.count + '&offset=0');
    if (!index || !index.results || index.next || index.results.length !== index.count) return null;
    pokemonNameIndex = index.results;
    return pokemonNameIndex;
}

async function requestJson(url) {
    if (!hasPrefix(url, apiBase)) return null;
    const response = await fetch(url);
    if (response.status !== 200) return null;
    return await response.json();
}

function isPokemonData(pokemon) {
    return pokemon && typeof pokemon.id === 'number' && typeof pokemon.name === 'string'
        && pokemon.types && pokemon.types.length && pokemon.types[0].type
        && pokemon.sprites && pokemon.sprites.other && pokemon.stats && pokemon.species;
}

async function fetchPokemonPage(url) {
    const page = await getCachedJson(url);
    if (!page || !page.results) return null;
    const pokemon = [];
    for (let i = 0; i < page.results.length; i++) {
        const item = await getPokemon(page.results[i].url);
        if (!item) return null;
        pokemon.push(item);
    }
    return { pokemon: pokemon, count: page.count };
}

async function getCachedJson(url) {
    if (responseCache[url]) return responseCache[url];
    const data = await requestJson(url);
    if (data) responseCache[url] = data;
    return data;
}

async function fetchEvolution(pokemon) {
    const species = await getCachedJson(pokemon.species.url);
    if (!species || !species.evolution_chain) return null;
    return await getCachedJson(species.evolution_chain.url);
}

async function getPokemon(url) {
    const item = await getCachedJson(url);
    if (!isPokemonData(item)) {
        responseCache[url] = null;
        return null;
    }
    responseCache[url] = {
        id: item.id, name: item.name, types: item.types, stats: item.stats, species: item.species,
        sprites: { front_default: item.sprites.front_default, other: item.sprites.other }
    };
    return responseCache[url];
}

async function fetchPokemonMatches(matches) {
    const pokemon = [];
    for (let i = 0; i < matches.length; i++) {
        const item = await getPokemon(matches[i].url);
        if (!item) return null;
        pokemon.push(item);
    }
    return pokemon;
}

function getDefaultPokemonUrl(species) {
    if (!species || !species.varieties) return null;
    for (let i = 0; i < species.varieties.length; i++) {
        const variety = species.varieties[i];
        if (variety.is_default) return variety.pokemon.url;
    }
    return null;
}

async function getEvolutionArtwork(node) {
    try {
        const species = await getCachedJson(node.species.url);
        const url = getDefaultPokemonUrl(species);
        const pokemon = url ? await getPokemon(url) : null;
        if (pokemon) return getImageUrl(pokemon);
    } catch (error) {
        return 'assets/images/placeholder.svg';
    }
    return 'assets/images/placeholder.svg';
}

async function getEvolutionNodes(chain) {
    const nodes = [{ node: chain, parentIndex: -1 }];
    for (let i = 0; i < nodes.length; i++) {
        const record = nodes[i];
        record.artwork = await getEvolutionArtwork(record.node);
        for (let j = 0; j < record.node.evolves_to.length; j++) {
            nodes.push({ node: record.node.evolves_to[j], parentIndex: i });
        }
    }
    return nodes;
}