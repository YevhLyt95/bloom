import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { initDatabase } from './src/db/database';
import { colors, typography, spacing } from './src/theme/tokens';

import OverviewScreen from './src/screens/OverviewScreen';
import AddPlantScreen from './src/screens/AddPlantScreen';
import PlantDetailScreen from './src/screens/PlantDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function prepareApp() {
      try{
        await initDatabase();
      } finally {
        if (isMounted) {
          setIsDbReady(true);
        }
      }
    }

    prepareApp();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!isDbReady) {
    return(
      <SafeAreaView style={[styles.loadingContainer, styles.centered]}>
        <Text style={typography.p}>Starting Bloom...</Text>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Overview"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="Overview" component={OverviewScreen} />
        <Stack.Screen
          name="AddPlant"
          component={AddPlantScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="PlantDetail" component={PlantDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});