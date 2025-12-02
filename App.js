import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Import des écrans
import HomeScreen from './src/screens/HomeScreen';
import CaptureScreen from './src/screens/CaptureScreen';
import ImportScreen from './src/screens/ImportScreen';
import GenerationScreen from './src/screens/GenerationScreen';
import PlacementScreen from './src/screens/PlacementScreen';
import ExportScreen from './src/screens/ExportScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#8B4513',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Artisanat AR Marocain' }}
        />
        <Stack.Screen
          name="Capture"
          component={CaptureScreen}
          options={{ title: 'Capturer l\'espace' }}
        />
        
        <Stack.Screen
          name="Import"
          component={ImportScreen}
          options={{ title: 'Importer un article' }}
        />
        <Stack.Screen
          name="Generation"
          component={GenerationScreen}
          options={{ title: 'Génération 3D' }}
        />
        <Stack.Screen
          name="Placement"
          component={PlacementScreen}
          options={{ title: 'Placer l\'objet' }}
        />
        <Stack.Screen
          name="Export"
          component={ExportScreen}
          options={{ title: 'Exporter l\'image' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}