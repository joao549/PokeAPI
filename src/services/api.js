const BASE_URL = 'https://pokeapi.co/api/v2';

async function getPokemon(identifier) {
    try {
        const response = await fetch(`${BASE_URL}/pokemon/${identifier}`);

        if (!response.ok) {
            throw new Error('Pokemon não encontrado, verifique a consulta e tente novamente.')
        }

        const data = await response.json();

        return data;

        
    } catch (e) {
        throw e;
    }
}

async function getPokemons(limit = 20, offset = 0) {
    try {
        const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);

        if (!response.ok) {
            throw new Error('Erro ao buscar Pokémon');
        }        

        const data = await response.json()

        return data;
        
    } catch (e) {
        throw e;
    }
}

async function getPokemonSpecies(id) {
    //TODO
}

async function PokemonTypes(){
    //TODO
}

export {getPokemon, getPokemons};