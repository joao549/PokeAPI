import {View, Text, Image, StyleSheet} from 'react-native';

export default function PokemonCard({name, id, image}){
    return(
        <View>
            <Text>{name}</Text>
            <Text>{id}</Text>
            <Image source={{uri: image}} style={styles.image}/>
        </View>
    )
}

const styles = StyleSheet.create({
    image: {
        width: 120,
        height: 120,
    },

});