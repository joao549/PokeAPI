import { useState, useEffect } from "react";
import { getPokemons, getPokemon } from "../services/api";
import {
    FlatList,
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    ScrollView
} from "react-native";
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

    const filtros = [
        { label: "ID", value: "id" },
        { label: "A–Z", value: "az" },
        { label: "Peso", value: "peso" },
        { label: "HP", value: "hp" },
        { label: "Ataque", value: "ataque" },
    ];

    return (
        <FlatList
            style={styles.list}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={styles.cardRow}
            data={pokemonsFiltrados}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
                <View style={styles.header}>

                    <View style={styles.hero}>
                        <View style={styles.heroDecoration} />
                        <View style={styles.heroDecorationSmall} />

                        <View style={styles.heroTop}>
                            <View style={styles.generationBadge}>
                                <Text style={styles.generationText}>GEN I</Text>
                            </View>

                            <Text style={styles.heroEyebrow}>
                                POKÉDEX REGIONAL
                            </Text>
                        </View>

                        <Text style={styles.title}>Pokédex</Text>

                        <Text style={styles.subtitle}>
                            Explore os 151 Pokémon originais de Kanto.
                        </Text>

                        <View style={styles.heroFooter}>
                            <Text style={styles.heroMeta}>
                                REGIÃO DE KANTO
                            </Text>

                            <Text style={styles.heroNumber}>
                                #001 — #151
                            </Text>
                        </View>
                    </View>

                    <View style={styles.controls}>

                        <Text style={styles.sectionTitle}>
                            ENCONTRE SEU POKÉMON
                        </Text>

                        <View style={styles.searchContainer}>
                            <Text style={styles.searchIcon}>⌕</Text>

                            <TextInput
                                value={busca}
                                onChangeText={setBusca}
                                style={styles.search}
                                placeholder="Buscar por nome..."
                                placeholderTextColor="#9299A8"
                                autoCapitalize="none"
                                autoCorrect={false}
                                returnKeyType="search"
                            />

                            {busca.length > 0 && (
                                <Pressable onPress={() => setBusca("")}>
                                    <Text style={styles.clearSearch}>×</Text>
                                </Pressable>
                            )}
                        </View>

                        <View style={styles.filterHeading}>
                            <Text style={styles.filterTitle}>
                                ORDENAR POR
                            </Text>

                            <Text style={styles.filterHint}>
                                Toque novamente para inverter
                            </Text>
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.filterRow}
                        >
                            {filtros.map(item => {
                                const selecionado = ordenacao === item.value;

                                let label = item.label;

                                if (selecionado) {
                                    if (item.value === "az") {
                                        label = direcao === "asc" ? "A–Z ↑" : "Z–A ↓";
                                    } else {
                                        label = `${item.label} ${direcao === "asc" ? "↑" : "↓"}`;
                                    }
                                }

                                return (
                                    <Pressable
                                        key={item.value}
                                        onPress={() => {
                                            if (ordenacao === item.value) {
                                                setDirecao(
                                                    direcao === "desc" ? "asc" : "desc"
                                                );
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
                                            selecionado && styles.filterButtonActive
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.filterText,
                                                selecionado && styles.filterTextActive
                                            ]}
                                        >
                                            {label}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </ScrollView>
                    </View>

                    <View style={styles.resultsHeader}>
                        <Text style={styles.resultsTitle}>
                            Pokémon
                        </Text>

                        <Text style={styles.resultsCount}>
                            {pokemonsFiltrados.length} encontrados
                        </Text>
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
            ListEmptyComponent={
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyTitle}>
                        Nenhum Pokémon encontrado
                    </Text>

                    <Text style={styles.emptySubtitle}>
                        Tente pesquisar por outro nome.
                    </Text>
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({

    list: {
        flex: 1,
        backgroundColor: "#F3F5FA",
    },

    listContent: {
        paddingBottom: 24,
        paddingHorizontal: 8,
    },

    cardRow: {
        justifyContent: "space-between",
    },

    header: {
        paddingHorizontal: 8,
        paddingTop: 12,
    },

    hero: {
        backgroundColor: "#19243D",
        borderRadius: 24,
        padding: 22,
        paddingTop: 20,
        paddingBottom: 18,
        overflow: "hidden",
    },

    heroDecoration: {
        position: "absolute",
        width: 190,
        height: 190,
        borderRadius: 95,
        backgroundColor: "rgba(255,255,255,0.045)",
        right: -65,
        top: -75,
    },

    heroDecorationSmall: {
        position: "absolute",
        width: 115,
        height: 115,
        borderRadius: 58,
        backgroundColor: "rgba(255,255,255,0.035)",
        right: 45,
        bottom: -75,
    },

    heroTop: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },

    generationBadge: {
        backgroundColor: "#E94B4B",
        paddingHorizontal: 11,
        paddingVertical: 6,
        borderRadius: 8,
    },

    generationText: {
        color: "#FFFFFF",
        fontSize: 11,
        fontWeight: "900",
        letterSpacing: 1,
    },

    heroEyebrow: {
        color: "#AEB9D0",
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1.5,
    },

    title: {
        fontSize: 38,
        fontWeight: "900",
        color: "#FFFFFF",
        marginTop: 22,
        letterSpacing: -1,
    },

    subtitle: {
        fontSize: 14,
        color: "#C2CBDA",
        marginTop: 5,
        lineHeight: 21,
    },

    heroFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "rgba(255,255,255,0.13)",
        marginTop: 22,
        paddingTop: 14,
    },

    heroMeta: {
        color: "#AEB9D0",
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 1,
    },

    heroNumber: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "800",
    },

    controls: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 16,
        marginTop: 14,
        borderWidth: 1,
        borderColor: "#E8EBF2",
    },

    sectionTitle: {
        fontSize: 11,
        fontWeight: "900",
        color: "#19243D",
        letterSpacing: 1,
        marginBottom: 11,
    },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F3F5F9",
        borderRadius: 13,
        paddingHorizontal: 13,
        borderWidth: 1,
        borderColor: "#E9ECF3",
    },

    searchIcon: {
        fontSize: 27,
        color: "#858EA0",
        marginRight: 8,
    },

    search: {
        flex: 1,
        paddingVertical: 14,
        fontSize: 14,
        color: "#19243D",
    },

    clearSearch: {
        fontSize: 25,
        color: "#858EA0",
        paddingHorizontal: 5,
    },

    filterHeading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 20,
        marginBottom: 11,
    },

    filterTitle: {
        fontSize: 11,
        fontWeight: "900",
        color: "#19243D",
        letterSpacing: 1,
    },

    filterHint: {
        fontSize: 10,
        color: "#9299A8",
    },

    filterRow: {
        gap: 8,
        paddingRight: 4,
    },

    filterButton: {
        backgroundColor: "#F0F2F7",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 11,
        borderWidth: 1,
        borderColor: "#E8EBF2",
    },

    filterButtonActive: {
        backgroundColor: "#E94B4B",
        borderColor: "#E94B4B",
    },

    filterText: {
        color: "#4D5668",
        fontSize: 12,
        fontWeight: "800",
    },

    filterTextActive: {
        color: "#FFFFFF",
    },

    resultsHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 22,
        marginBottom: 7,
        paddingHorizontal: 5,
    },

    resultsTitle: {
        color: "#19243D",
        fontSize: 20,
        fontWeight: "900",
    },

    resultsCount: {
        color: "#858EA0",
        fontSize: 12,
        fontWeight: "600",
    },

    emptyContainer: {
        alignItems: "center",
        paddingVertical: 45,
    },

    emptyTitle: {
        color: "#19243D",
        fontSize: 16,
        fontWeight: "800",
    },

    emptySubtitle: {
        color: "#858EA0",
        fontSize: 13,
        marginTop: 7,
    },
});