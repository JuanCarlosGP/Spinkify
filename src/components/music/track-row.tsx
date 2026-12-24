import { Pressable, StyleSheet, Text, View } from "react-native";
import { MoreVertical, Pause, Play } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { HeartIcon } from "@/components/icons/kawaii-icons";
import { webInteractiveStyle } from "@/lib/interactive";
import type { Track } from "@/lib/music/types";
import { colors, fonts } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export function TrackRow({
  track,
  active = false,
  playing = false,
  favorite = false,
  showHeart = false,
  onPlay,
  onToggleFavorite,
  onMore,
}: {
  track: Track;
  active?: boolean;
  playing?: boolean;
  favorite?: boolean;
  showHeart?: boolean;
  onPlay: () => void;
  onToggleFavorite?: () => void;
  onMore?: () => void;
}) {
  return (
    <View style={[styles.row, active ? styles.rowActive : null]}>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          triggerUiHaptic();
          onPlay();
        }}
        style={({ pressed }) => [
          styles.mainTap,
          webInteractiveStyle(),
          { opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <CozyCover coverUri={track.coverUri} artKind={track.artKind} size={50} radius={13} />
        <View style={styles.meta}>
          <Text numberOfLines={1} style={[styles.title, active ? styles.titleActive : null]}>
            {track.title}
          </Text>
          <Text numberOfLines={1} style={styles.artist}>
            {track.artistName}
          </Text>
        </View>
      </Pressable>

      {showHeart && onToggleFavorite ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
          hitSlop={8}
          onPress={() => {
            triggerUiHaptic();
            onToggleFavorite();
          }}
          style={[styles.iconBtn, webInteractiveStyle()]}
        >
          <HeartIcon size={20} filled={favorite} />
        </Pressable>
      ) : null}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={active && playing ? "Pausar" : "Reproducir"}
        hitSlop={6}
        onPress={() => {
          triggerUiHaptic();
          onPlay();
        }}
        style={({ pressed }) => [
          styles.playCircle,
          active && playing ? styles.playCircleActive : null,
          webInteractiveStyle(),
          { opacity: pressed ? 0.8 : 1 },
        ]}
      >
        {active && playing ? (
          <Pause color={colors.ink} size={14} fill={colors.ink} strokeWidth={1.6} />
        ) : (
          <Play
            color={colors.ink}
            size={14}
            fill={active ? colors.ink : "none"}
            strokeWidth={1.75}
            style={{ marginLeft: 1.5 }}
          />
        )}
      </Pressable>

      {onMore ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Opciones de ${track.title}`}
          hitSlop={8}
          onPress={() => {
            triggerUiHaptic();
            onMore();
          }}
          style={[styles.moreBtn, webInteractiveStyle()]}
        >
          <MoreVertical color={colors.taupe} size={18} strokeWidth={1.8} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 15,
  },
  rowActive: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mainTap: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  meta: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  title: {
    fontFamily: fonts.sansBold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
  },
  titleActive: {
    color: colors.sageDeep,
  },
  artist: {
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 17,
    color: colors.taupe,
  },
  iconBtn: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
  },
  playCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1.25,
    borderColor: colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  playCircleActive: {
    backgroundColor: colors.sageSoft,
    borderColor: colors.sageDeep,
  },
  moreBtn: {
    width: 26,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
  },
});
