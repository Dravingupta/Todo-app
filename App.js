import { StyleSheet, Text, View } from 'react-native'
import { NavigationContainer } from '@react-navigation/native';  // ← Add this import
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react'

import LoginScreen from "./src/screen/LoginScreen"
import HomeScreen from "./src/screen/HomeScreen"
import RegisterScreen from "./src/screen/RegisterScreen"

const Stack = createStackNavigator();



const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='HomeScreen' component={HomeScreen} />
        <Stack.Screen name='LoginScreen' component={LoginScreen} />
        <Stack.Screen name='RegisterScreen' component={RegisterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})