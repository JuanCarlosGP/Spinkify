import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { RotateCcw } from "lucide-react-native";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Screen } from "@/components/ui/screen";
import { useAppInfo } from "@/hooks/use-app-info";
import { webInteractiveStyle } from "@/lib/interactive";
import { useSettings } from "@/lib/settings/settings-context";
import { colors, fonts, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export default function SettingsScreen() {
  const { name, version, versionCode, androidPackage } = useAppInfo();
  const { settings, updateSettings, resetSettings } = useSettings();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={type.label}>Preferencias</Text>
        <Text style={type.pageTitle}>Ajustes</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.settingRow}>
          <View style={styles.settingMeta}>
            <Text style={type.itemTitle}>Vibración háptica</Text>
            <Text style={type.meta}>Respuesta táctil al pulsar botones y pestañas</Text>
          </View>
          <Switch
            value={settings.hapticsEnabled}
            onValueChange={(value) => {
              if (value) triggerUiHaptic();
              updateSettings({ hapticsEnabled: value });
            }}
            trackColor={{ false: colors.rule, true: colors.accent }}
            thumbColor={colors.ink}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingMeta}>
            <Text style={type.itemTitle}>Modo compacto</Text>
            <Text style={type.meta}>Preferencia de densidad visual persistida</Text>
          </View>
          <Switch
            value={settings.compactMode}
            onValueChange={(value) => {
              triggerUiHaptic();
              updateSettings({ compactMode: value });
            }}
            trackColor={{ false: colors.rule, true: colors.accent }}
            thumbColor={colors.ink}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={type.sectionTitle}>Aplicación</Text>
        <Row label="Nombre" value={name} />
        <Row label="Paquete Android" value={androidPackage} />
        <Row label="Versión" value={`${version} (${versionCode})`} />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => {
          triggerUiHaptic();
          setConfirmReset(true);
        }}
        style={({ pressed }) => [
          styles.resetBtn,
          webInteractiveStyle(),
          { opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <RotateCcw color={colors.danger} size={17} strokeWidth={1.85} />
        <Text style={styles.resetBtnText}>Restablecer ajustes</Text>
      </Pressable>

      <ConfirmDialog
        open={confirmReset}
        title="Restablecer ajustes"
        message="Se volverá a los valores por defecto guardados en este dispositivo."
        confirmLabel="Restablecer"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          void resetSettings();
          setConfirmReset(false);
        }}
      />
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={type.meta}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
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
    padding: 16,
    gap: 14,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  settingMeta: {
    flex: 1,
    gap: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.rule,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  infoValue: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
    color: colors.ink,
  },
  resetBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.sheet,
    paddingVertical: 14,
  },
  resetBtnText: {
    fontFamily: fonts.sansMedium,
    fontSize: 15,
    color: colors.danger,
  },
});
