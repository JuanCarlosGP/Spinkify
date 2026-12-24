import { StyleSheet, Text, View } from "react-native";
import { Screen } from "@/components/ui/screen";
import { colors, type } from "@/lib/theme";

export default function SavedScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={type.label}>Archivo</Text>
        <Text style={type.pageTitle}>Colección</Text>
      </View>

      <View style={styles.card}>
        <Text style={type.sectionTitle}>Pantalla preparada</Text>
        <Text style={type.body}>
          Espacio reservado para contenido guardado, historial o elementos locales en SQLite.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.sheet,
    padding: 18,
    gap: 8,
  },
});
