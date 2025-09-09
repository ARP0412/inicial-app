import React, { useState } from "react";
import { View, Button, TextInput, ScrollView, StyleSheet, Text, Alert } from "react-native";
import { db } from "../database/firebase";
import { collection, addDoc } from "firebase/firestore";

const CreateUserScreen = (props) => {
  const [state, setState] = useState({
    name: "",
    monto: "",
  });

  const handleChangeText = (name, value) => {
    setState({ ...state, [name]: value });
  };

  const saveNewUser = async () => {
    if (state.name === "" || state.monto === "") {
      Alert.alert("Error", "Debe llenar todos los campos");
    } else {
      try {
        await addDoc(collection(db, "users"), {
          name: state.name,
          monto: state.monto,
          createdAt: new Date(),
        });

        Alert.alert("Éxito", "Usuario guardado con éxito");

        // Limpia el formulario después de guardar
        setState({ name: "", monto: "" });
        props.navigation.navigate("UsersList");
      } catch (error) {
        console.error("Error al guardar el usuario: ", error);
        Alert.alert("Error", "No se pudo guardar el usuario");
      }
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/*Nombre*/}
      <View style={styles.row}> 
        <Text style={styles.label}>Nombre:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingrese nombre"
          value={state.name}
          onChangeText={(value) => handleChangeText("name", value)}
        />
      </View>

      {/*Valor*/}
      <View style={styles.row}>
        <Text style={styles.label}>Valor:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingrese monto"
          value={state.monto}
          onChangeText={(value) => handleChangeText("monto", value)}
          keyboardType="numeric" 
        />
      </View>

      {/*Boton*/}
      <View style={styles.buttons}>
        <Button title="Guardar Usuario" onPress={saveNewUser}/>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 35,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
    paddingBottom: 5,
  },
  label: {
    fontWeight: "bold",
    fontSize: 16,
    width: 120,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 2,
  },
  buttons: {
    marginTop: 20,
  },
});

export default CreateUserScreen;
