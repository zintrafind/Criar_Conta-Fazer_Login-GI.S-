import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { Text } from "@/components/Text";

export default function Register() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        {/* TITULO */}
        <Text style={styles.title} variant="title">
          Cadastro
        </Text>

        {/* NOME */}
        <Text style={styles.label} variant="subtitle">
          Nome
        </Text>

        <View style={styles.inputBox}>
          <AntDesign name="user" size={20} color="#005386" />
          <TextInput placeholder="Digite seu nome" style={styles.input} />
        </View>

        {/* EMAIL */}
        <Text style={styles.label} variant="subtitle">
          Email
        </Text>

        <View style={styles.inputBox}>
          <AntDesign name="mail" size={20} color="#005386" />
          <TextInput placeholder="Digite seu email" style={styles.input} />
        </View>

        {/* SENHA */}
        <Text style={styles.label} variant="subtitle">
          Senha
        </Text>

        <View style={styles.inputBox}>
          <AntDesign name="lock" size={20} color="#005386" />
          <TextInput
            placeholder="Digite sua senha"
            secureTextEntry
            style={styles.input}
          />
        </View>

        {/* BOTAO */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} variant="body">
            Cadastrar
          </Text>
        </TouchableOpacity>

        {/* OU */}
        <Text style={styles.or}>Ou</Text>

        {/* SOCIAL */}
        <View style={styles.social}>
          <View style={styles.iconBox}>
            <AntDesign name="google" size={24} color="#005386" />
          </View>

          <View style={styles.iconBox}>
            <FontAwesome name="facebook" size={24} color="#005386" />
          </View>
        </View>

        {/* LINK LOGIN */}
        <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
          <Text style={styles.link}>Já tenho conta</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#d8f2fb",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 25,
    elevation: 5,
  },

  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
    fontFamily: "Montserrat_700Bold",
  },

  label: {
    marginBottom: 5,
    fontSize: 14,
    color: "#2f5d73",
    fontFamily: "Montserrat_600SemiBold",
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e4f8ff",
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 10,
    height: 50,
    gap: 10,
  },

  input: {
    flex: 1,
    color: "#333",
    fontFamily: "Montserrat_400Regular",
  },

  button: {
    backgroundColor: "#0099ff",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontFamily: "Montserrat_600SemiBold",
  },

  or: {
    textAlign: "center",
    marginVertical: 15,
    color: "#555",
    fontFamily: "Montserrat_400Regular",
  },

  social: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#d4e8ff",
    justifyContent: "center",
    alignItems: "center",
  },

  link: {
    textAlign: "center",
    marginTop: 20,
    color: "#0099ff",
    fontFamily: "Montserrat_500Medium",
  },
});