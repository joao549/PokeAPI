import { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { getPokemon, getPokemonSpecies, getEvolutionChain } from '../services/api';
import formatName from '../utils/formatName';

function getEvolutionNames(chain) {
    const names = [];

    const partes = chain.species.url.split('/');
    const id = partes[partes.length - 2];

    names.push({
        name: chain.species.name,
        id: id
    });

    chain.evolves_to.forEach(evolution => {
        names.push(...getEvolutionNames(evolution));
    });

    return names;
}


export default function PokemonScreen({ route }) {
    const { id } = route.params;
    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null)
    const [evolutionChain, setEvolutionChain] = useState(null);
    const [evolutionNames, setEvolutionNames] = useState([]);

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
                setEvolutionNames(getEvolutionNames(data.chain));
            })
            .catch(error => console.log(error));
    }, [id]);

    return (
        <View>
            <Text>{pokemon ? formatName(pokemon.name) : "Carregando..."}</Text>

            <Text style={styles.sectionTitle}>Cadeia Evolutiva</Text>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.evolutionChain}>
                    {evolutionNames.map((pokemon, index) => {
                        const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;

                        return (


                            <View key={pokemon.id} style={styles.evolutionItem}>
                                <View style={styles.pokemon}>
                                    <Image
                                        source={{ uri: image }}
                                        style={styles.image}
                                    />
                                    <Text>{formatName(pokemon.name)}</Text>
                                </View>

                                {index < evolutionNames.length - 1 && (
                                    <Text style={styles.arrow}>→</Text>
                                )}
                            </View>

                        );
                    })}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    evolutionChain: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 15,
        gap: 12,
    },
    evolutionItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    pokemon: {
        alignItems: 'center',
        backgroundColor: "#EEEEEE",
        borderRadius: 12,
        padding: 10,

    },
    image: {
        width: 100,
        height: 100,
    },
    arrow: {
        fontSize: 24,
        marginHorizontal: 8,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 15,
        marginTop: 20,
        marginBottom: 10,
    },
});