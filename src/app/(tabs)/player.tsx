import { useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { ChevronLeft, MoreHorizontal } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import {
  BearPlayPauseIcon,
  HeartIcon,
  NextTrackIcon,
  PrevTrackIcon,
  RepeatFlowerIcon,
  ShuffleLeafIcon,
  WatermelonIcon,
} from "@/components/icons/kawaii-icons";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { BearSeekBar } from "@/components/player/bear-seek-bar";
import { Screen } from "@/components/ui/screen";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";
import { USE_NATIVE_DRIVER } from "@/lib/use-native-driver";

export default function PlayerScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { isFavorite, toggleFavorite } = useLibrary();
  const {
    currentTrack,
    nextTrack,
    playing,
    currentTime,
    duration,
    shuffle,
    repeat,
    togglePlay,
    next,
    prev,
    seekTo,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer();

  const [optionsOpen, setOptionsOpen] = useState(false);
  const heartScale = useRef(new Animated.Value(1)).current;

  const coverSize = Math.min(width - 56, 300);

  if (!currentTrack) {
    return (
      <Screen>
        <View style={styles.emptyWrap}>
          <Text style={type.pageTitle}>Nada sonando aún</Text>
          <Text style={type.body}>Elige una canción de Inicio o Mi Música.</Text>
        </View>
      </Screen>
    );
  }

  const fav = isFavorite(currentTrack.id);
  const coverTitleOverlay =
    currentTrack.albumName === "Melodía del Lago" ? "Melodía\ndel Lago" : undefined;

  function handleToggleFav() {
    if (!currentTrack) return;
    triggerUiHaptic();
    toggleFavorite(currentTrack.id);
    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1.24,
        speed: 40,
        bounciness: 12,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.spring(heartScale, {
        toValue: 1,
        speed: 24,
        bounciness: 8,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]).start();
  }

  return (
    <Screen>
      {/* Cabecera */}
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Volver"
          onPress={() => {
            triggerUiHaptic();
            if (router.canGoBack()) router.back();
            else router.replace("/");
          }}
          style={({ pressed }) => [
            styles.headerBoxBtn,
            shadows.soft,
            webInteractiveStyle(),
            { opacity: pressed ? 0.82 : 1 },
          ]}
        >
          <ChevronLeft color={colors.ink} size={22} strokeWidth={2} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Opciones de la canción"
          onPress={() => {
            triggerUiHaptic();
            setOptionsOpen(true);
          }}
          style={({ pressed }) => [
            styles.headerBoxBtn,
            shadows.soft,
            webInteractiveStyle(),
            { opacity: pressed ? 0.82 : 1 },
          ]}
        >
          <MoreHorizontal color={colors.ink} size={20} strokeWidth={2} />
        </Pressable>
      </View>

      {/* Portada principal */}
      <View style={styles.coverStage}>
        <CozyCover
          coverUri={currentTrack.coverUri}
          artKind={currentTrack.artKind}
          size={coverSize}
          radius={26}
          titleOverlay={coverTitleOverlay}
          style={[shadows.cover, styles.mainCover]}
        />
      </View>

      {/* Info de pista + corazón */}
      <View style={styles.trackInfoRow}>
        <View style={styles.trackInfoText}>
          <Text numberOfLines={1} style={styles.trackTitle}>
            {currentTrack.title}
          </Text>
          <View style={styles.artistLine}>
            <Text numberOfLines={1} style={styles.trackArtist}>
              {currentTrack.artistName}
            </Text>
            <WatermelonIcon size={17} />
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={fav ? "Quitar de favoritos" : "Marcar favorito"}
          onPress={handleToggleFav}
          style={[styles.heartBtn, webInteractiveStyle()]}
        >
          <Animated.View style={{ transform: [{ scale: heartScale }] }}>
            <HeartIcon size={28} filled={fav} />
          </Animated.View>
        </Pressable>
      </View>

      {/* Barra de progreso con cabeza de osito */}
      <BearSeekBar
        currentTime={currentTime}
        duration={duration || currentTrack.durationSec || 1}
        onSeek={seekTo}
      />

      {/* Controles principales */}
      <View style={styles.controlsRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Modo aleatorio"
          onPress={() => {
            triggerUiHaptic();
            toggleShuffle();
          }}
          style={({ pressed }) => [
            styles.smallCtrl,
            webInteractiveStyle(),
            { opacity: pressed ? 0.72 : 1 },
          ]}
        >
          <ShuffleLeafIcon size={46} active={shuffle} />
          {shuffle ? <View style={styles.ctrlDot} /> : null}
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Canción anterior"
          onPress={() => {
            triggerUiHaptic();
            void prev();
          }}
          style={({ pressed }) => [
            styles.smallCtrl,
            webInteractiveStyle(),
            { opacity: pressed ? 0.72 : 1 },
          ]}
        >
          <PrevTrackIcon size={46} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={playing ? "Pausar" : "Reproducir"}
          onPress={() => {
            triggerUiHaptic();
            togglePlay();
          }}
          style={({ pressed }) => [
            styles.bearPlayBtn,
            webInteractiveStyle(),
            { transform: [{ scale: pressed ? 0.94 : 1 }] },
          ]}
        >
          <BearPlayPauseIcon playing={playing} size={82} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Siguiente canción"
          onPress={() => {
            triggerUiHaptic();
            void next();
          }}
          style={({ pressed }) => [
            styles.smallCtrl,
            webInteractiveStyle(),
            { opacity: pressed ? 0.72 : 1 },
          ]}
        >
          <NextTrackIcon size={46} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Repetir: ${repeat}`}
          onPress={() => {
            triggerUiHaptic();
            cycleRepeat();
          }}
          style={({ pressed }) => [
            styles.smallCtrl,
            webInteractiveStyle(),
            { opacity: pressed ? 0.72 : 1 },
          ]}
        >
          <RepeatFlowerIcon size={46} active={repeat !== "off"} />
          {repeat !== "off" ? (
            <Text style={styles.repeatTag}>{repeat === "one" ? "1" : "∞"}</Text>
          ) : null}
        </Pressable>
      </View>

      {/* Siguiente canción */}
      {nextTrack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Siguiente canción: ${nextTrack.title}`}
          onPress={() => {
            triggerUiHaptic();
            void next();
          }}
          style={({ pressed }) => [
            styles.nextCard,
            shadows.soft,
            webInteractiveStyle(),
            { opacity: pressed ? 0.88 : 1 },
          ]}
        >
          <CozyCover
            coverUri={nextTrack.coverUri}
            artKind={nextTrack.artKind}
            size={44}
            radius={12}
          />
          <View style={styles.nextMid}>
            <Text style={styles.nextLabel}>Siguiente</Text>
            <Text numberOfLines={1} style={styles.nextTitle}>
              {nextTrack.title}
            </Text>
            <Text numberOfLines={1} style={styles.nextArtist}>
              {nextTrack.artistName}
            </Text>
          </View>
        </Pressable>
      ) : (
        <View style={[styles.nextCard, shadows.soft]}>
          <View style={styles.nextMid}>
            <Text style={styles.nextLabel}>Siguiente</Text>
            <Text numberOfLines={1} style={styles.nextArtist}>
              No hay más canciones en la cola
            </Text>
          </View>
        </View>
      )}

      <TrackActionsSheet
        track={optionsOpen ? currentTrack : null}
        onClose={() => setOptionsOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  emptyWrap: {
    paddingTop: 40,
    gap: 8,
  },
  header: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerBoxBtn: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  headerNotes: {
    marginTop: -6,
  },
  headerTitle: {
    fontFamily: fonts.sansExtraBold,
    fontSize: 20,
    lineHeight: 25,
    color: colors.ink,
  },
  coverStage: {
    alignItems: "center",
    paddingVertical: 4,
  },
  mainCover: {
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
  },
  trackInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  trackInfoText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  trackTitle: {
    fontFamily: fonts.sansExtraBold,
    fontSize: 25,
    lineHeight: 31,
    color: colors.ink,
  },
  artistLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  trackArtist: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.taupe,
    flexShrink: 1,
  },
  heartBtn: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  controlsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 2,
  },
  smallCtrl: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  ctrlDot: {
    position: "absolute",
    bottom: 4,
    width: 5,
    height: 5,
    borderRadius: 999,
    backgroundColor: colors.sageDeep,
  },
  repeatTag: {
    position: "absolute",
    bottom: 1,
    fontFamily: fonts.sansBold,
    fontSize: 10,
    color: colors.sageDeep,
  },
  bearPlayBtn: {
    alignItems: "center",
    justifyContent: "center",
  },
  nextCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  nextMid: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  nextLabel: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    letterSpacing: 0.4,
    textTransform: "uppercase",
    color: colors.taupe,
  },
  nextTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 15,
    color: colors.ink,
  },
  nextArtist: {
    fontFamily: fonts.sans,
    fontSize: 13,
    color: colors.taupe,
  },
});
