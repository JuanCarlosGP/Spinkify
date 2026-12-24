import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react-native";
import { BottomSheet } from "@/components/layout/bottom-sheet";
import { SheetScrollView } from "@/components/layout/sheet-scroll-view";
import { Screen } from "@/components/ui/screen";
import { TintWash, tintWashStyles } from "@/components/ui/tint-wash";
import { useAppInfo } from "@/hooks/use-app-info";
import { webInteractiveStyle } from "@/lib/interactive";
import { colors, fonts, surfaceTint, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export default function HomeScreen() {
  const { name, version, versionCode } = useAppInfo();
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={type.label}>Plantilla base</Text>
        <Text style={type.pageTitle}>{name}</Text>
      </View>

      <View style={styles.hero}>
        <TintWash
          id="hero-card"
          from={surfaceTint("spinkify-hero")}
          to={colors.sheet}
          style={tintWashStyles.fill}
        />
        <View style={styles.heroBadge}>
          <Sparkles color={colors.accent} size={15} strokeWidth={1.75} />
          <Text style={styles.heroBadgeText}>v{version} · build {versionCode}</Text>
        </View>
        <Text style={styles.heroTitle}>Todo listo para empezar</Text>
        <Text style={type.body}>
          Estructura base con Expo Router, tema oscuro editorial, dock flotante, bottom sheets
          gestuales, SQLite y perfil de compilación APK.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            triggerUiHaptic();
            setSheetOpen(true);
          }}
          style={({ pressed }) => [
            styles.primaryBtn,
            webInteractiveStyle(),
            { opacity: pressed ? 0.88 : 1 },
          ]}
        >
          <Text style={styles.primaryBtnText}>Probar sheet inferior</Text>
          <ArrowUpRight color={colors.accentText} size={17} strokeWidth={2} />
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={type.sectionTitle}>Módulos preparados</Text>
        <View style={styles.grid}>
          <InfoTile title="Navegación" detail="Dock flotante y rutas en src/app" />
          <InfoTile title="Persistencia" detail="AsyncStorage, SecureStore y SQLite" />
          <InfoTile title="Componentes" detail="Screen, BottomSheet, Dialog, Bone" />
          <InfoTile title="Build APK" detail="EAS preview + GitHub Actions" />
        </View>
      </View>

      <BottomSheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetScrollView contentContainerStyle={styles.sheetContent}>
          <View style={styles.sheetIcon}>
            <Layers color={colors.accent} size={20} strokeWidth={1.75} />
          </View>
          <Text style={type.pageTitle}>Base preparada</Text>
          <Text style={type.body}>
            Este es el componente BottomSheet con gesto de arrastre para cerrar. Cuéntame tu idea
            cuando quieras y empezamos a construir las pantallas reales de Spinkify.
          </Text>
        </SheetScrollView>
      </BottomSheet>
    </Screen>
  );
}

function InfoTile({ title, detail }: { title: string; detail: string }) {
  return (
    <View style={styles.tile}>
      <Text style={type.itemTitle}>{title}</Text>
      <Text style={type.meta}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  hero: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.sheet,
    overflow: "hidden",
    padding: 20,
    gap: 12,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    backgroundColor: "rgba(14, 13, 12, 0.55)",
  },
  heroBadgeText: {
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    color: colors.accent,
  },
  heroTitle: {
    fontFamily: fonts.serif,
    fontSize: 26,
    lineHeight: 32,
    color: colors.ink,
  },
  primaryBtn: {
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  primaryBtnText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.accentText,
  },
  section: {
    gap: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  tile: {
    width: "48%",
    flexGrow: 1,
    minWidth: 145,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.sheet,
    padding: 14,
    gap: 6,
  },
  sheetContent: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 32,
    gap: 12,
  },
  sheetIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.ruleLight,
    backgroundColor: colors.sheetRaised,
    alignItems: "center",
    justifyContent: "center",
  },
});
