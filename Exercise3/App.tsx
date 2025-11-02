// Exercise3 / App.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";

/*
  Ejercicio 3:
  - estado hora
  - useEffect con setInterval actualiza cada segundo
  - limpiar interval al desmontar (cleanup)
  - formato HH:mm:ss
*/

const formatTime = (date: Date) => {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
};

const App: React.FC = () => {
  const [hora, setHora] = useState<string>(formatTime(new Date()));

  useEffect(() => {
    // Guardamos el id del intervalo
    const intervalId = setInterval(() => {
      setHora(formatTime(new Date()));
    }, 1000);

    // Cleanup: limpiar el intervalo cuando el componente se desmonte
    return () => {
      clearInterval(intervalId);
    };
  }, []); // [] -> se ejecuta una vez al montar y la limpieza al desmontar

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ejercicio 3 — Reloj (setInterval)</Text>

      <View style={styles.clockBox}>
        <Text style={styles.clockText}>{hora}</Text>
      </View>

      <Text style={styles.note}>Formato HH:mm:ss — se actualiza cada segundo.</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0b3c5d" },
  title: { fontSize: 20, color: "#f0f4f8", marginBottom: 16 },
  clockBox: {
    padding: 24,
    backgroundColor: "#1e6091",
    borderRadius: 12,
    alignItems: "center",
  },
  clockText: { fontSize: 48, color: "#fff", fontWeight: "700" },
  note: { marginTop: 16, color: "#dbeafe" },
});

export default App;
