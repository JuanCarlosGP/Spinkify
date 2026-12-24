import { StyleSheet, Text, View } from "react-native";
import { Screen } from "@/components/ui/screen";
import { colors, type } from "@/lib/theme";

export default function ExploreScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={type.label}>Sección</Text>
        <Text style={type.pageTitle}>Explorar</Text>
      </View>

      <View style={styles.card}>
        <Text style={type.sectionTitle}>Pantalla preparada</Text>
        <Text style={type.body}>
          Espacio reservado para la segunda pestaña principal de la aplicación.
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
