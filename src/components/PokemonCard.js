import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { useState, useEffect } from 'react';
import formatName from '../utils/formatName';
import typeColors from '../utils/typeColors';
import mixColors from '../utils/mixColors';
import { getPokemon } from '../services/api';

export default function PokemonCard({ name, id, image, navigation }) {
    const [types, setTypes] = useState([]);

    useEffect(() => {
        getPokemon(id)
            .then(data => {
                setTypes(data.types.map(item => item.type.name));
            })
            .catch(error => console.log(error));
    }, [id]);

    let backgroundColor = '#FFFFFF';

    if (types.length === 1) {
        backgroundColor = typeColors[types[0]];
    } else if (types.length === 2) {
        backgroundColor = mixColors(
            typeColors[types[0]],
            typeColors[types[1]]
        );
    }
    return (
        <Pressable onPress={() => navigation.navigate("Pokemon", { id })} style= {[styles.card, {backgroundColor}]}>
            <Text>{formatName(name)}</Text>
            <Text>{id}</Text>
            <Image source={{ uri: image }} style={styles.image} />
        </Pressable>
    )
}

const styles = StyleSheet.create({
    image: {
        width: 120,
        height: 120,
    },
    card: {
        flex: 1,
        margin: 8,
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
});