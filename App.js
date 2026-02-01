import { StyleSheet, Text, View } from 'react-native'
import { NavigationContainer } from '@react-navigation/native';  // ← Add this import
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react'

import LoginScreen from "./src/screen/LoginScreen";
import HomeScreen from "./src/screen/HomeScreen";
import RegisterScreen from "./src/screen/RegisterScreen";
import AddTaskScreen from "./src/screen/AddTaskScreen";
import EditScreen from "./src/screen/EditScreen";

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="LoginScreen"
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#000',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name='LoginScreen'
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name='RegisterScreen'
          component={RegisterScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name='HomeScreen'
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name='AddTaskScreen'
          component={AddTaskScreen}
          options={{ title: 'Add Task' }}
        />
        <Stack.Screen
          name='EditScreen'
          component={EditScreen}
          options={{ title: 'Edit Task' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App

const styles = StyleSheet.create({})