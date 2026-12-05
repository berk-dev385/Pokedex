const apiBase = 'https://pokeapi.co/api/v2/';

const responseCache = {};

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