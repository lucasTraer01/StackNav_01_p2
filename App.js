import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Principal from './src/Principal';
import Tela01 from './src/tela01';
import Tela02 from './src/tela02';
import Tela03 from './src/tela03';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Principal">

        <Stack.Screen 
          name="Principal" 
          component={Principal} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="Tela01" 
          component={Tela01} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="Tela02" 
          component={Tela02} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="Tela03" 
          component={Tela03} 
          options={{ headerShown: false }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;