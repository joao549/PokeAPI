import { useState, useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Pressable } from 'react-native';
import { getPokemon, getPokemonSpecies, getEvolutionChain } from '../services/api';
import formatName from '../utils/formatName';
import typeColors from '../utils/typeColors';
import pokemonImages from '../utils/pokemonImages';

function getEvolutionNames(chain) {
    const names = [];

    const partes = chain.species.url.split('/');
    const id = partes[partes.length - 2];

    if (id >= 1 && id <= 151) {
        names.push({
            name: chain.species.name,
            id: id
        })
    }

    chain.evolves_to.forEach(evolution => {
        names.push(...getEvolutionNames(evolution));
    });

    return names;
}


export default function PokemonScreen({ route, navigation }) {
    const { id } = route.params;
    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null)
    const [evolutionChain, setEvolutionChain] = useState(null);
    const [evolutionNames, setEvolutionNames] = useState([]);
    const scrollRef = useRef(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ y: 0, animated: false });
        getPokemon(id)
            .then(data => {
                setPokemon(data);
                console.log(data.stats);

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
        <ScrollView
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
            
        >
            <View>
                <View style={styles.pokemonHeader}>
                    {pokemon && (
                        <Image
                            source={pokemonImages[pokemon.id]}
                            style={styles.pokemonImage}
                            resizeMode="contain"
                        />
                    )}

                    <Text style={styles.pokemonName}>
                        {pokemon ? formatName(pokemon.name) : "Carregando..."}
                    </Text>
                </View>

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

                        <View style={styles.abilitiesList}>
                            {pokemon.abilities.map(item => (
                                <View
                                    key={item.ability.name}
                                    style={styles.abilityItem}
                                >
                                    <Text style={styles.abilityIcon}>✦</Text>
                                    <Text style={styles.abilityName}>
                                        {formatName(item.ability.name)}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                {pokemon && (
                    <View style={styles.stats}>
                        <Text style={styles.sectionTitle}>Atributos</Text>

                        {pokemon.stats.map(item => (
                            <View key={item.stat.name} style={styles.statItem}>
                                <View style={styles.statHeader}>
                                    <Text style={styles.statName}>
                                        {formatName(item.stat.name.replace('-', ' '))}
                                    </Text>

                                    <Text style={styles.statValue}>
                                        {item.base_stat}
                                    </Text>
                                </View>

                                <View style={styles.statBarBackground}>
                                    <View
                                        style={[
                                            styles.statBarFill,
                                            { width: `${Math.min(item.base_stat / 255 * 100, 100)}%` }
                                        ]}
                                    />
                                </View>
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
                                    <Pressable
                                        style={styles.pokemon}
                                        onPress={() => navigation.navigate('Pokemon', { id: pokemon.id })}
                                    >
                                        <Image
                                            source={{ uri: image }}
                                            style={styles.image}
                                        />
                                        <Text>{formatName(pokemon.name)}</Text>
                                    </Pressable>
                                </View>

                                {index < evolutionNames.length - 1 && (
                                    <Text style={styles.arrow}>→</Text>
                                )}
                            </View>
                        );
                    })}
                </ScrollView>
            </View>
        </ScrollView>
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
    pokemonHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },

    pokemonImage: {
        width: 75,
        height: 75,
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
    },

    abilitiesList: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
    },

    abilityItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EEEEEE',
        padding: 12,
        borderRadius: 10,
        gap: 8,
    },

    abilityIcon: {
        fontSize: 24,
        color: '#707070',
    },

    abilityName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#222222',
        textAlign: 'center',
    },
    stats: {
        marginTop: 20,
        paddingHorizontal: 20,
        gap: 14,
    },

    statItem: {
        backgroundColor: '#EEEEEE',
        padding: 12,
        borderRadius: 10,
        gap: 8,
    },

    statHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    statName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#444444',
    },

    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222222',
    },

    statBarBackground: {
        height: 10,
        backgroundColor: '#D0D0D0',
        borderRadius: 10,
        overflow: 'hidden',
    },

    statBarFill: {
        height: '100%',
        backgroundColor: '#78C850',
        borderRadius: 10,
    },
});