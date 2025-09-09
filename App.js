import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

  const Stack = createNativeStackNavigator();

import CreateUserScreen from './screens/CreateUserScreen';
import UsersList from './screens/UsersList';

import UserDetailScreen from './screens/UserDetailScreen';

function MyStack() {
  return(
    <Stack.Navigator>
      <Stack.Screen name="UsersList" component={UsersList} options={{title: 'LISTA DE USUARIOS'}}/>
      <Stack.Screen name="CreateUserScreen" component={CreateUserScreen} options={{title: 'CREA UN NUEVO USUARIO'}}/>
      <Stack.Screen name="UserDetailScreen" component={UserDetailScreen} options={{title: 'DETALLES DEL USUARIO'}}/>
    </Stack.Navigator>
  )
}

export default function App() {
  return (
  <NavigationContainer>
    <MyStack/>
  </NavigationContainer>   
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#97d0ffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
