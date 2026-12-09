import { useState, useEffect } from "react";
import { getPokemons, getPokemon } from "../services/api";
import { FlatList, View, Text, StyleSheet, TextInput, Pressable } from "react-native";
import PokemonCard from "../components/PokemonCard";

export default function HomeScreen({ navigation }) {
    const [pokemons, setPokemons] = useState([]);
    const [busca, setBusca] = useState("");
    const [ordenacao, setOrdenacao] = useState("id");
    const [direcao, setDirecao] = useState("asc");

    const pokemonsFiltrados = pokemons
        .filter(pokemon =>
            pokemon.name.includes(busca.trim().toLowerCase())
        )
        .sort((a, b) => {
            if (ordenacao === "id") {
                return direcao === "asc"
                    ? a.id - b.id
                    : b.id - a.id;
            }

            if (ordenacao === "peso") {
                return direcao === "desc"
                    ? b.weight - a.weight
                    : a.weight - b.weight;
            }

            if (ordenacao === "hp") {
                const hpA = a.stats.find(s => s.stat.name === "hp").base_stat;
                const hpB = b.stats.find(s => s.stat.name === "hp").base_stat;

                return direcao === "desc" ? hpB - hpA : hpA - hpB;
            }

            if (ordenacao === "ataque") {
                const ataqueA = a.stats.find(s => s.stat.name === "attack").base_stat;
                const ataqueB = b.stats.find(s => s.stat.name === "attack").base_stat;

                return direcao === "desc"
                    ? ataqueB - ataqueA
                    : ataqueA - ataqueB;
            }

            return direcao === "asc"
                ? a.name.localeCompare(b.name)
                : b.name.localeCompare(a.name);
        });

    useEffect(() => {
        async function carregarPokemons() {
            try {
                const data = await getPokemons(151);

                const detalhes = await Promise.all(
                    data.results.map(item => getPokemon(item.name))
                );

                setPokemons(detalhes);
            } catch (error) {
                console.log(error);
            }
        }

        carregarPokemons();
    }, []);

    return (
        <FlatList
            data={pokemonsFiltrados}
            ListHeaderComponent={
                <View style={styles.header}>
                    <Text style={styles.title}>Pokédex</Text>
                    <Text style={styles.subtitle}>Região de Kanto · 151 Pokémon</Text>

                    <TextInput
                        value={busca}
                        onChangeText={setBusca}
                        style={styles.search}
                        placeholder="Buscar Pokémon..."
                    />

                    <View style={styles.filters}>
                        {[
                            { label: "ID", value: "id" },
                            { label: "A–Z", value: "az" },
                            { label: "Peso", value: "peso" },
                            { label: "HP", value: "hp" },
                            { label: "Ataque", value: "ataque" },
                        ].map(item => (
                            <Pressable
                                key={item.value}
                                onPress={() => {
                                    if (ordenacao === item.value) {
                                        setDirecao(direcao === "desc" ? "asc" : "desc");
                                    } else {
                                        setOrdenacao(item.value);
                                        setDirecao(
                                            item.value === "id" || item.value === "az"
                                                ? "asc"
                                                : "desc"
                                        );
                                    }
                                }}
                                style={[
                                    styles.filterButton,
                                    ordenacao === item.value && styles.filterButtonActive
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.filterText,
                                        ordenacao === item.value && styles.filterTextActive
                                    ]}
                                >
                                    {item.label}
                                </Text>
                            </Pressable>
                        ))}
                    </View>

                </View>
            }
            renderItem={({ item }) => (
                <PokemonCard
                    name={item.name}
                    id={item.id}
                    image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${item.id}.png`}
                    types={item.types.map(type => type.type.name)}
                    navigation={navigation}
                />
            )}
            keyExtractor={item => item.name}
            numColumns={2}
        />
    );
}
const styles = StyleSheet.create({
    header: {
        padding: 20,
        paddingBottom: 12,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#222',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    search: {
        backgroundColor: '#F0F0F0',
        padding: 12,
        borderRadius: 12,
        marginTop: 16,
        fontSize: 15,
    },
    filters: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 12,
    },

    filterButton: {
        paddingVertical: 9,
        paddingHorizontal: 14,
        borderRadius: 20,
        backgroundColor: "#F0F0F0",
    },

    filterButtonActive: {
        backgroundColor: "#222",
    },

    filterText: {
        color: "#333",
        fontWeight: "600",
    },

    filterTextActive: {
        color: "#FFF",
    },
});