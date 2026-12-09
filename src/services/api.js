const BASE_URL = 'https://pokeapi.co/api/v2';

async function getPokemon(identifier) {
    const response = await fetch(`${BASE_URL}/pokemon/${identifier}`);

    if (!response.ok) {
        throw new Error('Pokemon não encontrado, verifique a consulta e tente novamente.')
    }

    const data = await response.json();

    return data;
}

async function getPokemons(limit = 20, offset = 0) {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);

    if (!response.ok) {
        throw new Error('Erro ao buscar Pokémon');
    }

    const data = await response.json()
    

    return data;
}

async function getPokemonSpecies(id) {
    const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);

    if (!response.ok) {
        throw new Error("Erro ao buscar a espécie do Pokémon");
    }
    const data = await response.json();

    return data
}

async function getEvolutionChain(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao buscar cadeia evolutiva');
    }

    return await response.json();
}

async function getPokemonsByType(type) {
    const response = await fetch(`${BASE_URL}/type/${type}`);

    if (!response.ok) {
        throw new Error('Erro ao buscar Pokémon por tipo');
    }

    const data = await response.json();

    return data.pokemon.map(item => item.pokemon.name);
}

export { getPokemon, getPokemons, getPokemonSpecies, getEvolutionChain, getPokemonsByType };