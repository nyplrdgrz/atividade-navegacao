import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  botao: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 4,
    width: 200, 
    alignItems: "center",
    margin: 5
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
  },
  esqueceuSenha: {
    color: "#000",
    fontSize: 14,
    textDecorationLine: "underline",
    marginTop: 15,
  }
});