import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Play, Shuffle } from "lucide-react-native";
import { BunnyStickerIcon, HeartFlowerIcon } from "@/components/icons/kawaii-icons";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { TrackRow } from "@/components/music/track-row";
import { Screen } from "@/components/ui/screen";
import { ScreenHeader } from "@/components/ui/screen-header";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import type { Track } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export default function FavoritesScreen() {
  const { favoriteTracks, isFavorite, toggleFavorite } = useLibrary();
  const { currentTrack, playing, playTracks, playTrack, togglePlay } = usePlayer();
  const [actionTrack, setActionTrack] = useState<Track | null>(null);

  function playShuffled() {
    if (favoriteTracks.length === 0) return;
    const copy = [...favoriteTracks];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    void playTracks(copy, 0);
  }

  return (
    <Screen>
      <ScreenHeader
        left={
          <>
            <HeartFlowerIcon size={32} />
            <Text numberOfLines={1} style={type.pageTitle}>
              Favoritos
            </Text>
          </>
        }
        right={
          <View style={[styles.countBadge, shadows.soft]}>
            <Text style={styles.countBadgeText}>
              {favoriteTracks.length}{" "}
              {favoriteTracks.length === 1 ? "canción" : "canciones"}
            </Text>
          </View>
        }
      />

      {favoriteTracks.length > 0 ? (
        <View style={styles.actionsRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              void playTracks(favoriteTracks, 0);
            }}
            style={({ pressed }) => [
              styles.playAllBtn,
              shadows.soft,
              { opacity: pressed ? 0.88 : 1 },
            ]}
          >
            <Play color={colors.ink} size={15} fill={colors.ink} />
            <Text style={styles.playAllText}>Reproducir todo</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              playShuffled();
            }}
            style={({ pressed }) => [
              styles.shuffleBtn,
              shadows.soft,
              { opacity: pressed ? 0.88 : 1 },
            ]}
          >
            <Shuffle color={colors.ink} size={15} strokeWidth={1.85} />
            <Text style={styles.shuffleText}>Aleatorio</Text>
          </Pressable>
        </View>
      ) : null}

      {favoriteTracks.length === 0 ? (
        <View style={[styles.emptyCard, shadows.soft]}>
          <BunnyStickerIcon size={96} />
          <Text style={type.sectionTitle}>Aún sin favoritos</Text>
          <Text style={[type.body, styles.emptyBody]}>
            Toca el corazón rosa pastel en el reproductor o en cualquier canción para guardarla aquí.
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {favoriteTracks.map((track) => {
            const active = currentTrack?.id === track.id;
            return (
              <TrackRow
                key={track.id}
                track={track}
                active={active}
                playing={active && playing}
                favorite={isFavorite(track.id)}
                showHeart
                onToggleFavorite={() => toggleFavorite(track.id)}
                onPlay={() => {
                  if (active) togglePlay();
                  else void playTrack(track, favoriteTracks);
                }}
                onMore={() => setActionTrack(track)}
              />
            );
          })}
        </View>
      )}

      <TrackActionsSheet track={actionTrack} onClose={() => setActionTrack(null)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  countBadge: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: colors.pinkSoft,
    borderWidth: 1,
    borderColor: colors.pink,
    alignItems: "center",
    justifyContent: "center",
  },
  countBadgeText: {
    fontFamily: fonts.sansBold,
    fontSize: 12.5,
    color: colors.ink,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  playAllBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.sage,
    borderWidth: 1,
    borderColor: colors.sageDeep,
    borderRadius: 999,
    paddingVertical: 11,
  },
  playAllText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
  shuffleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  shuffleText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: "center",
    gap: 10,
  },
  emptyBody: {
    textAlign: "center",
  },
  list: {
    gap: 4,
  },
});
