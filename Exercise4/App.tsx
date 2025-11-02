// Exercise4 / App.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator } from "react-native";

/*
  Ejercicio 4:
  - cargando: true inicialmente
  - useEffect con setTimeout para cambiar a false después de 3 segundos
  - muestra "Cargando..." si true, sino "Bienvenido a la aplicación"
*/

const App: React.FC = () => {
  const [cargando, setCargando] = useState<boolean>(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCargando(false);
    }, 3000);

    // cleanup por si el componente se desmonta antes de los 3s
    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ejercicio 4 — Simulación de carga</Text>

      <View style={styles.box}>
        {cargando ? (
          <>
            <ActivityIndicator size="large" />
            <Text style={styles.loadingText}>Cargando...</Text>
          </>
        ) : (
          <Text style={styles.welcomeText}>Bienvenido a la aplicación</Text>
        )}
      </View>

      <Text style={styles.note}>Se usa setTimeout de 3000 ms para simular la carga.</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#021124" },
  title: { color: "#e6eef8", fontSize: 20, marginBottom: 16 },
  box: {
    padding: 24,
    backgroundColor: "#04293a",
    borderRadius: 10,
    alignItems: "center",
  },
  loadingText: { marginTop: 12, color: "#bfe9ff" },
  welcomeText: { color: "#caffbf", fontSize: 18, fontWeight: "700" },
  note: { marginTop: 14, color: "#94a3b8" },
});

export default App;
