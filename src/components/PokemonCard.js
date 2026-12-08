import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import formatName from '../utils/formatName';
import { getPokemon } from '../services/api';


export default function PokemonCard({name, id, image, navigation}){
    return(
        <Pressable onPress={() => navigation.navigate("Pokemon", {id})}>
            <Text>{formatName(name)}</Text>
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