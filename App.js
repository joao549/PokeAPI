import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useEffect } from 'react';
import {getPokemon, getPokemons} from './src/services/api'

export default function App() {
  useEffect(() => {
  getPokemons().then(data => console.log(data.results[0]));
}, []);
  return (
    <View style={styles.container}>      
        
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
