import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { getPokemon, getPokemonSpecies, getEvolutionChain } from '../services/api';



export default function PokemonScreen({ route }) {
    const { id } = route.params;
    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null)
    const [evolutionChain, setEvolutionChain] = useState(null);

    useEffect(() => {
        getPokemon(id)
            .then(data => {
                setPokemon(data);

                return getPokemonSpecies(id);
            })
            .then(data => {
                setSpecies(data);
                return getEvolutionChain(data.evolution_chain.url);
            })
            .then(data => {
                setEvolutionChain(data);
                console.log(data.chain);
            })
            .catch(error => console.log(error));
    }, [id]);

    return (
        <View>
            <Text>{pokemon ? pokemon.name : "Carregando..."}</Text>
            <Text>
                {evolutionChain?.chain?.species?.name}
            </Text>
            <Text>
                {evolutionChain?.chain?.evolves_to[0]?.species?.name}
            </Text>
        </View>


    );
}