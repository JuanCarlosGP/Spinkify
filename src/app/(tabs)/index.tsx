import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight, Mic, Play, Search, SlidersHorizontal } from "lucide-react-native";
import { CozyArtwork, CozyCover } from "@/components/art/cozy-art";
import {
  BearAvatarIcon,
  BellIcon,
  FlowerIcon,
  SproutIcon,
  SunIcon,
} from "@/components/icons/kawaii-icons";
import { BottomSheet } from "@/components/layout/bottom-sheet";
import { SheetScrollView } from "@/components/layout/sheet-scroll-view";
import { FoldersSheet } from "@/components/music/folders-sheet";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { TrackRow } from "@/components/music/track-row";
import { Screen } from "@/components/ui/screen";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import type { Track } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export default function HomeScreen() {
  const router = useRouter();
  const { userName, folders, tracks, playlists, recentTracks } = useLibrary();
  const { currentTrack, playing, playTracks, playTrack, togglePlay } = usePlayer();
  const [foldersOpen, setFoldersOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifRead, setNotifRead] = useState(false);
  const [actionTrack, setActionTrack] = useState<Track | null>(null);

  const morningMix = tracks.slice(0, 24);
  const recentsList = recentTracks.length > 0 ? recentTracks.slice(0, 5) : tracks.slice(0, 5);

  return (
    <Screen>
      {/* Cabecera */}
      <View style={styles.header}>
        <View style={styles.greetingWrap}>
          <Text numberOfLines={1} style={styles.greeting}>
            ¡Hola, {userName}!
          </Text>
          <SunIcon size={22} />
          <SproutIcon size={20} />
        </View>
        <View style={styles.headerActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Avisos y estado de carpetas"
            onPress={() => {
              triggerUiHaptic();
              setNotifRead(true);
              setNotifOpen(true);
            }}
            style={({ pressed }) => [styles.bellBtn, { opacity: pressed ? 0.78 : 1 }]}
          >
            <BellIcon size={24} unread={!notifRead && folders.length === 0} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Carpetas y perfil"
            onPress={() => {
              triggerUiHaptic();
              setFoldersOpen(true);
            }}
            style={({ pressed }) => [{ opacity: pressed ? 0.84 : 1 }]}
          >
            <BearAvatarIcon size={40} />
          </Pressable>
        </View>
      </View>

      {/* Buscador píldora */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Buscar canciones, playlists, artistas"
        onPress={() => {
          triggerUiHaptic();
          router.push("/search");
        }}
        style={({ pressed }) => [
          styles.searchBar,
          shadows.soft,
          webInteractiveStyle(),
          { opacity: pressed ? 0.92 : 1 },
        ]}
      >
        <Search color={colors.taupe} size={18} strokeWidth={1.85} />
        <Text numberOfLines={1} style={styles.searchPlaceholder}>
          Buscar canciones, playlists, artistas...
        </Text>
        <View style={styles.searchRight}>
          <Mic color={colors.taupe} size={17} strokeWidth={1.8} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Carpetas locales"
            hitSlop={8}
            onPress={(event) => {
              event.stopPropagation();
              triggerUiHaptic();
              setFoldersOpen(true);
            }}
          >
            <SlidersHorizontal color={colors.taupe} size={17} strokeWidth={1.8} />
          </Pressable>
        </View>
      </Pressable>

      {/* Para ti hoy */}
      <View style={styles.section}>
        <Text style={type.sectionTitle}>Para ti hoy</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            triggerUiHaptic();
            if (morningMix.length > 0) {
              void playTracks(morningMix, 0);
              router.push("/player");
            }
          }}
          style={({ pressed }) => [
            styles.heroCard,
            shadows.card,
            webInteractiveStyle(),
            { opacity: pressed ? 0.95 : 1 },
          ]}
        >
          <View style={styles.heroLeft}>
            <Text style={styles.heroTitle}>Mix de la Mañana</Text>
            <Text style={styles.heroSub}>
              Música suave para empezar el día · {morningMix.length} canciones
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={(event) => {
                event.stopPropagation();
                triggerUiHaptic();
                if (morningMix.length > 0) {
                  void playTracks(morningMix, 0);
                }
              }}
              style={({ pressed }) => [
                styles.listenPill,
                { opacity: pressed ? 0.86 : 1 },
              ]}
            >
              <Play color={colors.ink} size={13} fill={colors.ink} strokeWidth={1.6} />
              <Text style={styles.listenText}>Escuchar</Text>
            </Pressable>
          </View>
          <View style={styles.heroArt}>
            <CozyArtwork kind="hero" />
          </View>
        </Pressable>
      </View>

      {/* Tus Playlists Favoritas */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <View style={styles.sectionTitleRow}>
            <Text style={type.sectionTitle}>Tus Playlists Favoritas</Text>
            <FlowerIcon size={19} />
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              router.push({ pathname: "/library", params: { tab: "playlists" } });
            }}
            style={styles.seeAllBtn}
          >
            <Text style={styles.seeAllText}>Ver todo</Text>
            <ChevronRight color={colors.taupe} size={16} strokeWidth={2} />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
        >
          {playlists.map((playlist) => (
            <Pressable
              key={playlist.id}
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                router.push({
                  pathname: "/collection/[id]",
                  params: { id: playlist.id, kind: "playlist" },
                });
              }}
              style={({ pressed }) => [
                styles.plCard,
                webInteractiveStyle(),
                { opacity: pressed ? 0.88 : 1 },
              ]}
            >
              <CozyCover
                coverUri={playlist.coverUri}
                artKind={playlist.artKind}
                size={128}
                radius={18}
                style={shadows.soft}
              />
              <Text numberOfLines={1} style={styles.plTitle}>
                {playlist.name}
              </Text>
              <Text numberOfLines={1} style={styles.plSub}>
                {playlist.trackIds.length} canciones · {playlist.subtitle}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Escuchado Recientemente */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <Text style={type.sectionTitle}>Escuchado Recientemente</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              router.push("/library");
            }}
            style={styles.seeAllBtn}
          >
            <Text style={styles.seeAllText}>Ver todo</Text>
            <ChevronRight color={colors.taupe} size={16} strokeWidth={2} />
          </Pressable>
        </View>

        <View style={styles.recentList}>
          {recentsList.map((track) => {
            const isCurrent = currentTrack?.id === track.id;
            return (
              <TrackRow
                key={track.id}
                track={track}
                active={isCurrent}
                playing={isCurrent && playing}
                onPlay={() => {
                  if (isCurrent) togglePlay();
                  else void playTrack(track, recentsList);
                }}
                onMore={() => setActionTrack(track)}
              />
            );
          })}
        </View>
      </View>

      <FoldersSheet open={foldersOpen} onOpenChange={setFoldersOpen} />
      <TrackActionsSheet track={actionTrack} onClose={() => setActionTrack(null)} />

      <BottomSheet open={notifOpen} onOpenChange={setNotifOpen} viewportRatio={0.45}>
        <SheetScrollView contentContainerStyle={styles.notifContent}>
          <Text style={type.sectionTitle}>Tu biblioteca local</Text>
          <Text style={type.body}>
            {folders.length === 0
              ? "Todavía no vinculaste carpetas del teléfono. Pulsa el botón de abajo para elegir tu carpeta de música en Android y cargar tus canciones."
              : `Tienes ${folders.length} carpeta(s) conectada(s) con ${tracks.length} canciones listas para escuchar sin conexión.`}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setNotifOpen(false);
              setFoldersOpen(true);
            }}
            style={styles.notifBtn}
          >
            <Text style={styles.notifBtnText}>Gestionar carpetas</Text>
          </Pressable>
        </SheetScrollView>
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  greetingWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  greeting: {
    fontFamily: fonts.sansExtraBold,
    fontSize: 25,
    lineHeight: 31,
    letterSpacing: -0.3,
    color: colors.ink,
    flexShrink: 1,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  bellBtn: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.taupe,
  },
  searchRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  section: {
    gap: 12,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  seeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  seeAllText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.taupe,
  },
  heroCard: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    minHeight: 146,
  },
  heroLeft: {
    flex: 1,
    padding: 16,
    justifyContent: "space-between",
    gap: 8,
  },
  heroTitle: {
    fontFamily: fonts.sansExtraBold,
    fontSize: 18,
    lineHeight: 23,
    color: colors.ink,
  },
  heroSub: {
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 18,
    color: colors.taupe,
  },
  listenPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.sage,
    borderWidth: 1,
    borderColor: colors.sageDeep,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginTop: 2,
  },
  listenText: {
    fontFamily: fonts.sansBold,
    fontSize: 13,
    color: colors.ink,
  },
  heroArt: {
    width: "46%",
    minHeight: 146,
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  carousel: {
    gap: 12,
    paddingRight: 8,
  },
  plCard: {
    width: 128,
    gap: 6,
  },
  plTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.ink,
  },
  plSub: {
    fontFamily: fonts.sans,
    fontSize: 12,
    lineHeight: 16,
    color: colors.taupe,
  },
  recentList: {
    gap: 4,
  },
  notifContent: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 12,
  },
  notifBtn: {
    alignSelf: "flex-start",
    backgroundColor: colors.sage,
    borderWidth: 1,
    borderColor: colors.sageDeep,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  notifBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.ink,
  },
});
