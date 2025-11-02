// Exercise1 / App.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from "react-native";

/*
  Ejercicio 1:
  - Estado: usuario { nombre, edad }
  - Dos TextInput para nombre y edad
  - Mostrar: "Hola, [nombre]. Tienes [edad] años."
  - Validar que edad solo acepte números y no esté vacía
*/

const App: React.FC = () => {
  // Definimos el estado usuario
  const [usuario, setUsuario] = useState<{ nombre: string; edad: string }>({
    nombre: "",
    edad: "",
  });

  // Estado para mostrar mensaje de error en la edad
  const [errorEdad, setErrorEdad] = useState<string | null>(null);

  // Handler del cambio en nombre
  const onChangeNombre = (text: string) => {
    setUsuario((prev) => ({ ...prev, nombre: text }));
  };

  // Handler del cambio en edad: aceptamos solo dígitos
  const onChangeEdad = (text: string) => {
    // Filtrar todo menos dígitos
    const soloDigitos = text.replace(/[^0-9]/g, "");
    setUsuario((prev) => ({ ...prev, edad: soloDigitos }));
    // Validación simple: no vacío
    if (soloDigitos === "") {
      setErrorEdad("La edad no puede estar vacía.");
    } else {
      setErrorEdad(null);
    }
  };

  // Botón que muestra un Alert con mensaje validado (opcional)
  const onPressMostrar = () => {
    if (usuario.edad === "") {
      setErrorEdad("La edad no puede estar vacía.");
      Alert.alert("Error", "Ingresa una edad válida.");
      return;
    }
    Alert.alert("Información", `Hola, ${usuario.nombre || "amigo"}. Tienes ${usuario.edad} años y ganaste un premio`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ejercicio 1 — Formulario (useState)</Text>

      <View style={styles.formRow}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          placeholder="Ingresa tu nombre"
          value={usuario.nombre}
          onChangeText={onChangeNombre}
          style={styles.input}
          autoCapitalize="words"
          returnKeyType="done"
        />
      </View>

      <View style={styles.formRow}>
        <Text style={styles.label}>Edad</Text>
        <TextInput
          placeholder="Ingresa tu edad"
          value={usuario.edad}
          onChangeText={onChangeEdad}
          style={styles.input}
          keyboardType="numeric"
          returnKeyType="done"
          maxLength={3}
        />
        {errorEdad ? <Text style={styles.error}>{errorEdad}</Text> : null}
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultText}>
          Hola, {usuario.nombre || "[sin nombre]"}.
        </Text>
        <Text style={styles.resultText}>
          Tienes {usuario.edad !== "" ? usuario.edad : "[edad no ingresada]"} años.
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={onPressMostrar}>
        <Text style={styles.buttonText}>Mostrar</Text>
      </TouchableOpacity>

      <Text style={styles.tip}>Tip: la edad solo acepta números (keyboardType="numeric").</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0f172a" },
  title: { fontSize: 20, fontWeight: "700", color: "#e2e8f0", marginBottom: 16 },
  formRow: { marginBottom: 12 },
  label: { color: "#cbd5e1", marginBottom: 6 },
  input: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  error: { color: "#ff6b6b", marginTop: 6 },
  resultBox: {
    marginTop: 16,
    padding: 12,
    backgroundColor: "#1e293b",
    borderRadius: 8,
  },
  resultText: { color: "#e2e8f0" },
  button: {
    marginTop: 16,
    backgroundColor: "#0ea5a4",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#042f2e", fontWeight: "700" },
  tip: { marginTop: 12, color: "#94a3b8", fontSize: 12 },
});

export default App;
