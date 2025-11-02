// Exercise2 / App.tsx
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

/*
  Ejercicio 2:
  - contador inicia en 0
  - boton incrementa en 1
  - useEffect muestra mensaje en consola cada vez que cambia contador
  - si contador es múltiplo de 5, mostrar mensaje en pantalla
*/

const App: React.FC = () => {
  const [contador, setContador] = useState<number>(0);

  // useEffect que se ejecuta cada vez que contador cambia
  useEffect(() => {
    console.log(`El contador ha cambiado: ${contador}`);

    // No return porque no hay cleanup necesario
  }, [contador]);

  const incrementar = () => setContador((c) => c + 1);

  const esMultiploDe5 = contador > 0 && contador % 5 === 0;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ejercicio 2 — Contador (useState + useEffect)</Text>

      <View style={styles.counterBox}>
        <Text style={styles.counterText}>{contador}</Text>
        {esMultiploDe5 ? (
          <Text style={styles.multipleText}>¡Ha alcanzado un múltiplo de 5!</Text>
        ) : null}
      </View>

      <TouchableOpacity style={styles.button} onPress={incrementar}>
        <Text style={styles.buttonText}>Incrementar</Text>
      </TouchableOpacity>

      <Text style={styles.note}>Observa la consola (log) cada vez que cambie el contador.</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#001219" },
  title: { color: "#e6f6f5", fontSize: 20, marginBottom: 16 },
  counterBox: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#014f86",
    borderRadius: 10,
  },
  counterText: { fontSize: 48, color: "#e6f6f5", fontWeight: "700" },
  multipleText: { color: "#ffd166", marginTop: 8, fontWeight: "600" },
  button: {
    marginTop: 20,
    backgroundColor: "#06d6a0",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { fontWeight: "700", color: "#042a2b" },
  note: { marginTop: 12, color: "#94a3b8" },
});

export default App;
