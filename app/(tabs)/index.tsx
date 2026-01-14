import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  FlatList,
  StatusBar,
  ScrollView,
} from "react-native";

interface Article {
  id: string;
  nom: string;
  achete: boolean;
}

export default function HomeScreen() {
  const [darkMode, setDarkMode] = useState(false);

  const prenomCarte = "Ahlam";
  const nomCarte = "Taourirt";

  const direBonjour = () => {
    Alert.alert("Hello", "Bienvenue sur mon TP React Native !");
  };
  const direAutre = () => {
    Alert.alert("Info supplémentaire", "Deuxième bouton : tout fonctionne.");
  };

  const [compteur, setCompteur] = useState(0);

  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const totalCaracteres = prenom.length + nom.length;

  const [article, setArticle] = useState("");
  const [liste, setListe] = useState<Article[]>([
    { id: "1", nom: "Pain", achete: false },
    { id: "2", nom: "Lait", achete: false },
    { id: "3", nom: "Oeufs", achete: false },
  ]);

  const ajouterArticle = () => {
    if (article.trim() === "") return;

    const nouvelArticle: Article = {
      id: Date.now().toString(),
      nom: article.trim(),
      achete: false,
    };

    setListe((prev) => [...prev, nouvelArticle]);
    setArticle("");
  };

  const supprimerArticle = (id: string) => {
    setListe((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleAchete = (id: string) => {
    setListe((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, achete: !item.achete } : item
      )
    );
  };

  const theme = useMemo(() => {
    return darkMode
      ? {
          background: "#0b0b0f",
          card: "#151520",
          text: "#ffffff",
          subText: "#b7b7c2",
          inputBg: "#11111a",
          border: "#2a2a35",
        }
      : {
          background: "#f5f5f5",
          card: "#ffffff",
          text: "#111111",
          subText: "#6b7280",
          inputBg: "#ffffff",
          border: "#d1d5db",
        };
  }, [darkMode]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            TP React Native
          </Text>

          <TouchableOpacity
            style={[
              styles.themeBtn,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
            onPress={() => setDarkMode((v) => !v)}
          >
            <Text style={{ fontSize: 16 }}>{darkMode ? "☀️" : "🌙"}</Text>
            <Text style={[styles.themeBtnText, { color: theme.text }]}>
              {darkMode ? "Clair" : "Sombre"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Ex.1 — Carte de visite
          </Text>

          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={styles.emoji}>👨‍💻</Text>
            <Text style={[styles.name, { color: theme.text }]}>
              {prenomCarte} {nomCarte}
            </Text>
            <Text style={[styles.formation, { color: theme.subText }]}>
              4ème année ESTIAM
            </Text>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Ex.2 — Boutons
          </Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: "#007AFF" }]}
              onPress={direBonjour}
            >
              <Text style={styles.btnText}>Clique ici</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, { backgroundColor: "#FF9500" }]}
              onPress={direAutre}
            >
              <Text style={styles.btnText}>Deuxième</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Ex.3 — Compteur
          </Text>

          <Text
            style={[
              styles.counter,
              { color: compteur >= 0 ? "#34C759" : "#FF3B30" },
            ]}
          >
            {compteur}
          </Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: "#FF3B30" }]}
              onPress={() => setCompteur((c) => c - 1)}
            >
              <Text style={styles.btnText}>-1</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, { backgroundColor: "#34C759" }]}
              onPress={() => setCompteur((c) => c + 1)}
            >
              <Text style={styles.btnText}>+1</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, { backgroundColor: "#8E8E93" }]}
              onPress={() => setCompteur(0)}
            >
              <Text style={styles.btnText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Ex.4 — TextInput
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.inputBg,
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
            placeholder="Entre ton prénom..."
            placeholderTextColor={theme.subText}
            value={prenom}
            onChangeText={setPrenom}
          />

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.inputBg,
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
            placeholder="Entre ton nom..."
            placeholderTextColor={theme.subText}
            value={nom}
            onChangeText={setNom}
          />

          <Text style={[styles.bigText, { color: theme.text }]}>
            {totalCaracteres > 0
              ? `Salut ${prenom} ${nom} !`.replace(/\s+/g, " ").trim()
              : "Entre ton prénom et ton nom ci-dessus"}
          </Text>

          <Text style={[styles.subInfo, { color: theme.subText }]}>
            Total caractères (prénom+nom) : {totalCaracteres}
          </Text>
        </View>

        {/* Ex.5 */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <View style={styles.listHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Ex.5 — Liste de courses
            </Text>

            <Text
              style={[
                styles.badge,
                { color: theme.text, borderColor: theme.border },
              ]}
            >
              {liste.length} article(s)
            </Text>
          </View>

          <View style={styles.inputRow}>
            <TextInput
              style={[
                styles.inputFlex,
                {
                  backgroundColor: theme.inputBg,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
              placeholder="Ajouter un article..."
              placeholderTextColor={theme.subText}
              value={article}
              onChangeText={setArticle}
              onSubmitEditing={ajouterArticle}
              returnKeyType="done"
            />

            <TouchableOpacity style={styles.addBtn} onPress={ajouterArticle}>
              <Text style={styles.addBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={liste}
            keyExtractor={(item) => item.id}
            scrollEnabled={false} 
            nestedScrollEnabled
            style={{ marginTop: 8 }}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.item,
                  { backgroundColor: theme.inputBg, borderColor: theme.border },
                ]}
              >
                <TouchableOpacity
                  style={{ flex: 1 }}
                  onPress={() => toggleAchete(item.id)}
                >
                  <Text
                    style={[
                      styles.itemText,
                      { color: theme.text },
                      item.achete ? styles.itemBought : null,
                    ]}
                  >
                    {item.nom}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => supprimerArticle(item.id)}>
                  <Text style={{ fontSize: 18 }}>🗑️</Text>
                </TouchableOpacity>
              </View>
            )}
            ListEmptyComponent={
              <Text
                style={[
                  styles.subInfo,
                  { color: theme.subText, marginTop: 10 },
                ]}
              >
                Aucun article. Ajoute-en un !
              </Text>
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 55,
    paddingHorizontal: 16,
  },

  scrollContent: {
    paddingBottom: 120,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
  },

  themeBtn: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },

  themeBtnText: {
    fontSize: 14,
    fontWeight: "700",
  },

  section: {
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
  },

  card: {
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },

  emoji: { fontSize: 56 },

  name: { fontSize: 22, fontWeight: "800", marginTop: 8 },

  formation: { fontSize: 14, marginTop: 4 },

  row: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },

  btn: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },

  btnText: { color: "white", fontWeight: "800", fontSize: 16 },

  counter: {
    fontSize: 64,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 10,
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },

  bigText: {
    marginTop: 6,
    fontSize: 20,
    fontWeight: "900",
  },

  subInfo: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: "600",
  },

  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },

  badge: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "800",
  },

  inputRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },

  inputFlex: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
  },

  addBtn: {
    width: 48,
    height: 48,
    backgroundColor: "#007AFF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  addBtnText: { color: "white", fontSize: 26, fontWeight: "900" },

  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },

  itemText: {
    fontSize: 16,
    fontWeight: "700",
  },

  itemBought: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
});
