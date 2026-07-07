import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';

export default function App() {
  const [numero1, setnumero1] = useState(0);
  const [numero2, setnumero2] = useState(0);


  function calcular(){
    Alert.alert("RESPUESTA", "")
  }


  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Ingresa primer numero"
        style={styles.input}
        keyboardType="numeric"
        onChangeText={(texto) => setnumero1(parseFloat(texto) || 0)}
      />

      <TextInput
        placeholder="Ingresa segundo numero"
        style={styles.input}
        keyboardType="numeric"
        onChangeText={(texto) => setnumero2(parseFloat(texto) || 0)}
      />

      <Button
        title="Calcular"
        onPress={() => {
          const resultado = numero1 + numero2;
          console.log('Resultado:', resultado);
        }}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    fontSize: 20,
    backgroundColor: '#be68e0',
    width: '80%',
    height: 50,
    margin: 20,
    paddingHorizontal: 10,
    color: '#ffffff',
  },

  container: {
    flex: 1,
    backgroundColor: '#94f0ea',
    alignItems: 'center',
    justifyContent: 'center',
  },

  result: {
    fontSize: 24,
    color: '#333333',
    marginTop: 20,
  },
});
