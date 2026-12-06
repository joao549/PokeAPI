import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import { getPokemon } from '../services/api';


export default function PokemonCard({name, id, image}){
    return(
        <Pressable onPress={() => getPokemon(id)}>
            <Text>{name}</Text>
            <Text>{id}</Text>
            <Image source={{uri: image}} style={styles.image}/>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    image: {
        width: 120,
        height: 120,
    },

});