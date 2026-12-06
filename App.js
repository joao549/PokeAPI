import { StyleSheet, View } from 'react-native';
import { useEffect } from 'react';
import HomeScreen from './src/screens/HomeScreen';
import PokemonScreen from './src/screens/PokemonScreen'
import { getPokemons } from './src/services/api'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const stack = createNativeStackNavigator();


export default function App() {
  useEffect(() => {
    getPokemons().then(data => console.log(data.results[0]));
  }, []);
  return (
    <NavigationContainer>
      <stack.Navigator>
        <stack.Screen name = "Home" component={HomeScreen}/>

      <stack.Screen name = "Pokemon" component={PokemonScreen} options={{title : 'Detalhes do Pokémon'}}/>
      </stack.Navigator>
    </NavigationContainer>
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
