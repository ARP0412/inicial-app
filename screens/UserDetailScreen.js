import React, { useEffect, useState } from "react";
import { View, StyleSheet, TextInput, ScrollView, Button, ActivityIndicator, Alert, Text } from "react-native";
import { db } from "../database/firebase";
import { doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";

const UserDetailScreen = (props) => {
  const [user, setUser] = useState({
    id: "",
    name: "",
    monto: "",
  });

  const [inputMonto, setInputMonto] = useState("");
  const [loading, setLoading] = useState(true);

  const getUserById = async (id) => {
    const docRef = doc(db, "users", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setUser({
        id: docSnap.id,
        ...docSnap.data(),
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserById(props.route.params.userId);
  }, []);

  const updateUser = async () => {
    if (inputMonto === "") {
      Alert.alert("Error", "Debe ingresar un valor");
      return;
    }

    try {
      const dbRef = doc(db, "users", user.id);
      const nuevoMonto = parseInt(user.monto) + parseInt(inputMonto);

      await updateDoc(dbRef, {
        monto: nuevoMonto.toString(),
      });

      Alert.alert("Exito", "Saldo actualizado correctamente");

      setUser({ ...user, monto: nuevoMonto.toString() });
      setInputMonto("");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo actualizar el usuario");
    }
  };

  const deleteUser = async () => {
    Alert.alert(
      "Eliminar usuario",
      "¿Está seguro que desea eliminar este usuario?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              const dbRef = doc(db, "users", user.id);
              await deleteDoc(dbRef);
              Alert.alert("Exito", "Usuario eliminado correctamente");
              props.navigation.navigate("UsersList"); // volver a lista
            } catch (error) {
              console.error(error);
              Alert.alert("Error", "No se pudo eliminar el usuario");
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/*Nombre*/}
      <View style={styles.row}>
        <Text style={styles.label}>Nombre:</Text>
        <Text style={styles.value}>{user.name}</Text>
      </View>

      {/*Valor actual*/}
      <View style={styles.row}>
        <Text style={styles.label}>Saldo actual:</Text>
        <Text style={styles.value}>{user.monto}</Text>
      </View>

      {/*Valor a sumar*/}
      <View style={styles.row}>
        <Text style={styles.label}>Valor a sumar:</Text>
        <TextInput
          style={styles.input}
          value={inputMonto}
          onChangeText={(value) => setInputMonto(value)}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.buttons}>
        <Button title="Actualizar Saldo" onPress={updateUser} />
      </View>
      <View style={styles.buttons}>
        <Button
          color="#d62b2bff"
          title="Eliminar Usuario"
          onPress={deleteUser}
        />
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
  value: {
    fontSize: 16,
    flex: 1,
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
    fontSize: 16,
    padding: 2,
  },
  buttons: {
    marginTop: 20,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default UserDetailScreen;
