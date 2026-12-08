import { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { getPokemon, getPokemonSpecies, getEvolutionChain } from '../services/api';
import formatName from '../utils/formatName';
import typeColors from '../utils/typeColors';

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
            <Text style={styles.pokemonName}>{pokemon ? formatName(pokemon.name) : "Carregando..."}</Text>

            {pokemon && (
                <View style={styles.types}>
                    {pokemon.types.map(item => (
                        <View
                            key={item.type.name}
                            style={[
                                styles.typeBadge,
                                { backgroundColor: typeColors[item.type.name] }
                            ]}
                        >
                            <Text style={styles.typeText}>
                                {formatName(item.type.name)}
                            </Text>
                        </View>
                    ))}
                </View>
            )}

            {pokemon && (
                <View style={styles.measurements}>
                    <View>
                        <Text style={styles.measurementLabel}>Altura</Text>
                        <Text style={styles.measurementValue}>
                            {(pokemon.height / 10).toFixed(1)} m
                        </Text>
                    </View>

                    <View>
                        <Text style={styles.measurementLabel}>Peso</Text>
                        <Text style={styles.measurementValue}>
                            {(pokemon.weight / 10).toFixed(1)} kg
                        </Text>
                    </View>
                </View>
            )}

            {pokemon && (
                <View style={styles.abilities}>
                    <Text style={styles.sectionTitle}>Habilidades</Text>

                    {pokemon.abilities.map(item => (
                        <View key={item.ability.name}>
                            <Text>{formatName(item.ability.name)}</Text>

                        </View>
                    ))}
                </View>
            )}

            <Text style={styles.sectionTitle}>Cadeia Evolutiva</Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.evolutionChain}
            >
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
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    evolutionChain: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 1,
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
        width: 200,
        height: 200,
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
        textAlign: 'center'
    },
    types: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        marginTop: 10,
    },

    typeBadge: {
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
    },

    typeText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    measurements: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 20,
        padding: 15,
        backgroundColor: '#EEEEEE',
        borderRadius: 12,
    },
    measurementLabel: {
        fontSize: 14,
        color: '#666666',
    },

    measurementValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#222222',
    },
    pokemonName: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 10,
        color: '#222222',
        letterSpacing: 1,
    },
    abilities: {
    marginTop: 20,
    paddingHorizontal: 15,
    gap: 10,
},
});