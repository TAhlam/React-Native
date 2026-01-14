import { View, Text, StyleSheet } from "react-native";

export default function ProfilScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Mon Profil</Text>
      <Text style={styles.info}>Nom complet : Taourirt Ahlam</Text>
      <Text style={styles.info}>École : ESTIAM</Text>
      <Text style={styles.info}>Année : 4ème</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  titre: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  info: {
    fontSize: 18,
    marginVertical: 5,
  },
});
