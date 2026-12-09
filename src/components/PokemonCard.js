import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import formatName from '../utils/formatName';
import typeColors from '../utils/typeColors';
import mixColors from '../utils/mixColors';

export default function PokemonCard({ name, id, image, navigation, types }) {    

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
        <Pressable
    onPress={() => navigation.navigate("Pokemon", { id })}
    style={[styles.card, { backgroundColor }]}
>
    <Text style={styles.pokemonId}>
        #{String(id).padStart(3, '0')}
    </Text>

    <Image
        source={{ uri: image }}
        style={styles.image}
    />

    <Text style={styles.pokemonName}>
        {formatName(name)}
    </Text>
</Pressable>
    )
}

const styles = StyleSheet.create({pokemonId: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    alignSelf: 'flex-end',
},

pokemonName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 8,
},

image: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
},

card: {
    flex: 1,
    margin: 8,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
},
});