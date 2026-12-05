import { useState, useEffect } from "react";
import { getPokemons } from "../services/api";
import { View,Text } from "react-native";

export default function HomeScreen(){
    const [pokemons, setPokemons] = useState([]);
    useEffect(() => {
    getPokemons()
        .then(data => setPokemons(data.results))
        .catch(error => console.log(error));
}, []);
    return(
        <Text>Pokedex</Text>
    );
}