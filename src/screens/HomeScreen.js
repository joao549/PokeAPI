import { useState, useEffect } from "react";
import { getPokemons } from "../services/api";
import { FlatList, Pressable } from "react-native";
import PokemonCard from "../components/PokemonCard";

export default function HomeScreen({navigation}) {
    const [pokemons, setPokemons] = useState([]);

    useEffect(() => {
        getPokemons()
            .then(data => setPokemons(data.results))
            .catch(error => console.log(error));
    }, []);

    return (
        <FlatList
            data={pokemons}
            renderItem={({ item }) => {
                const partes = item.url.split("/");
                const id = partes[partes.length -2];
                const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

                return (                    
                    <PokemonCard
                        name={item.name}
                        id = {id}
                        image = {image}
                        navigation={navigation}
                    />
                );
            }}
            keyExtractor={item => item.name}
        />
    );
}