import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight, Play, RefreshCw, Search } from "lucide-react-native";
import { CozyArtwork, CozyCover } from "@/components/art/cozy-art";
import {
  BearAvatarIcon,
  BellIcon,
  CandyCaneIcon,
  ChristmasGarlandBar,
  ChristmasTreeIcon,
  FlowerIcon,
  HeartIcon,
  HollyIcon,
  MoonIcon,
  SparkleStarIcon,
  SunIcon,
} from "@/components/icons/kawaii-icons";
import { FoldersSheet } from "@/components/music/folders-sheet";
import { NotificationsSheet } from "@/components/music/notifications-sheet";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { TrackRow } from "@/components/music/track-row";
import { Screen } from "@/components/ui/screen";
import { ScreenHeader } from "@/components/ui/screen-header";
import { webInteractiveStyle } from "@/lib/interactive";
import { getDailyQuote } from "@/lib/music/daily-quotes";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import { useOta } from "@/lib/ota/ota-context";
import { useSettings } from "@/lib/settings/settings-context";
import type { Track } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

export default function HomeScreen() {
  const router = useRouter();
  const { folders, tracks, playlists, recentTracks } = useLibrary();
  const { unreadCount, markAllRead } = useOta();
  const { settings } = useSettings();
  const isChristmas = settings.christmasTheme;
  const { currentTrack, playing, playTracks, playTrack, togglePlay } = usePlayer();
  const [foldersOpen, setFoldersOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quoteOffset, setQuoteOffset] = useState(0);
  const [hour, setHour] = useState(() => new Date().getHours());
  const [actionTrack, setActionTrack] = useState<Track | null>(null);

  useEffect(() => {
    const id = setInterval(() => setHour(new Date().getHours()), 60_000);
    return () => clearInterval(id);
  }, []);

  const dailyQuote = getDailyQuote(quoteOffset);
  const dayPhase =
    hour >= 6 && hour < 13 ? "morning" : hour >= 13 && hour < 20 ? "afternoon" : "night";
  const mixTitle =
    dayPhase === "morning"
      ? "Mix de la Mañana"
      : dayPhase === "afternoon"
        ? "Mix de la Tarde"
        : "Mix de la Noche";

  const morningMix =
    recentTracks.length > 0 ? recentTracks.slice(0, 24) : tracks.slice(0, 24);
  const recentsList = recentTracks.length > 0 ? recentTracks.slice(0, 5) : tracks.slice(0, 5);

  return (
    <Screen>
      {isChristmas ? (
        <View style={styles.garlandWrap}>
          <ChristmasGarlandBar />
        </View>
      ) : null}

      {/* Cabecera */}
      <ScreenHeader
        left={
          <>
            <Text numberOfLines={1} style={type.pageTitle}>
              Hola Jenny
            </Text>
            {dayPhase === "morning" ? (
              <HeartIcon size={22} filled />
            ) : dayPhase === "afternoon" ? (
              <SunIcon size={23} />
            ) : (
              <MoonIcon size={22} />
            )}
            {isChristmas ? <HollyIcon size={22} /> : null}
          </>
        }
        right={
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Avisos y estado de carpetas"
              onPress={() => {
                triggerUiHaptic();
                markAllRead();
                setNotifOpen(true);
              }}
              style={({ pressed }) => [styles.bellBtn, webInteractiveStyle(), { opacity: pressed ? 0.78 : 1 }]}
            >
              <BellIcon size={24} unread={unreadCount > 0 || folders.length === 0} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Carpetas y perfil"
              onPress={() => {
                triggerUiHaptic();
                setFoldersOpen(true);
              }}
              style={({ pressed }) => [webInteractiveStyle(), { opacity: pressed ? 0.84 : 1 }]}
            >
              <BearAvatarIcon size={40} />
            </Pressable>
          </>
        }
      />

      {/* Buscador píldora */}
      <View style={[styles.searchBar, shadows.soft]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Buscar canciones o playlists"
          onPress={() => {
            triggerUiHaptic();
            router.push({ pathname: "/search", params: { focus: String(Date.now()) } });
          }}
          style={({ pressed }) => [
            styles.searchTap,
            webInteractiveStyle(),
            { opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Search color={colors.taupe} size={18} strokeWidth={1.85} />
          <Text numberOfLines={1} style={styles.searchPlaceholder}>
            Buscar canciones o playlists...
          </Text>
        </Pressable>
      </View>

      {/* Para ti hoy */}
      <View style={styles.section}>
        <View style={styles.sectionTitleRow}>
          <Text style={type.sectionTitle}>Para ti hoy</Text>
          {isChristmas ? <ChristmasTreeIcon size={21} /> : null}
        </View>
        <View
          style={[
            styles.heroCard,
            shadows.card,
            isChristmas ? { borderColor: "#D9A7A1", backgroundColor: "#FFF7F5" } : null,
          ]}
        >
          <View style={styles.heroLeft}>
            <Text style={styles.heroTitle}>{mixTitle}</Text>
            <Text style={styles.heroSub}>
              Vuelve a escuchar tus últimas canciones
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                if (morningMix.length > 0) {
                  void playTracks(morningMix, 0);
                } else {
                  setFoldersOpen(true);
                }
              }}
              style={({ pressed }) => [
                styles.listenPill,
                isChristmas
                  ? { backgroundColor: "#F2A7A0", borderColor: "#C76B64" }
                  : null,
                webInteractiveStyle(),
                { opacity: pressed ? 0.86 : 1 },
              ]}
            >
              <Play color={colors.ink} size={12} fill={colors.ink} strokeWidth={1.6} />
              <Text style={styles.listenText}>Escuchar</Text>
            </Pressable>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Abrir ${mixTitle}`}
            onPress={() => {
              triggerUiHaptic();
              if (morningMix.length > 0) {
                void playTracks(morningMix, 0);
                router.push("/player");
              } else {
                setFoldersOpen(true);
              }
            }}
            style={styles.heroArt}
          >
            <CozyArtwork kind="hero" />
          </Pressable>
        </View>

        {/* Frase diaria */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Frase del día, toca para ver otra"
          onPress={() => {
            triggerUiHaptic();
            setQuoteOffset((prev) => prev + 1);
          }}
          style={({ pressed }) => [
            styles.quoteCard,
            shadows.soft,
            webInteractiveStyle(),
            isChristmas ? { borderColor: "#D9A7A1", backgroundColor: "#FFF7F5" } : null,
            { opacity: pressed ? 0.92 : 1 },
          ]}
        >
          <View
            style={[
              styles.quoteBadge,
              isChristmas ? { backgroundColor: "#FBE0DE", borderColor: "#D9A7A1" } : null,
            ]}
          >
            {isChristmas ? <HollyIcon size={22} /> : <SparkleStarIcon size={22} />}
          </View>
          <View style={styles.quoteBody}>
            <Text style={[styles.quoteTag, isChristmas ? { color: "#A35650" } : null]}>
              {isChristmas ? "Nota navideña del día" : "Nota del día"}
            </Text>
            <Text style={styles.quoteText}>{dailyQuote}</Text>
          </View>
          <RefreshCw color={colors.taupe} size={15} strokeWidth={1.8} />
        </Pressable>
      </View>

      {/* Tus Playlists Favoritas */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <View style={styles.sectionTitleRow}>
            <Text style={type.sectionTitle}>Tus Playlists Favoritas</Text>
            {isChristmas ? <HollyIcon size={20} /> : <FlowerIcon size={19} />}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              router.push({ pathname: "/library", params: { tab: "playlists" } });
            }}
            style={[styles.seeAllBtn, webInteractiveStyle()]}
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
                size={126}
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
          <View style={styles.sectionTitleRow}>
            <Text style={type.sectionTitle}>Escuchado Recientemente</Text>
            {isChristmas ? <CandyCaneIcon size={19} /> : null}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              triggerUiHaptic();
              router.push("/library");
            }}
            style={[styles.seeAllBtn, webInteractiveStyle()]}
          >
            <Text style={styles.seeAllText}>Ver todo</Text>
            <ChevronRight color={colors.taupe} size={16} strokeWidth={2} />
          </Pressable>
        </View>

        <View style={styles.recentList}>
          {recentsList.length === 0 ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                setFoldersOpen(true);
              }}
              style={[styles.emptyHintCard, webInteractiveStyle()]}
            >
              <Text style={type.body}>
                Aún no hay canciones. Toca aquí para añadir una carpeta de música de tu teléfono.
              </Text>
            </Pressable>
          ) : (
            recentsList.map((track) => {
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
            })
          )}
        </View>
      </View>

      <FoldersSheet open={foldersOpen} onOpenChange={setFoldersOpen} />
      <TrackActionsSheet track={actionTrack} onClose={() => setActionTrack(null)} />
      <NotificationsSheet
        open={notifOpen}
        onOpenChange={setNotifOpen}
        onOpenFolders={() => setFoldersOpen(true)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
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
    paddingVertical: 11,
  },
  searchTap: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.taupe,
  },
  section: {
    gap: 11,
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
  garlandWrap: {
    marginHorizontal: -18,
    marginTop: -10,
    marginBottom: -12,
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
    height: 158,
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
    width: "49%",
    height: "100%",
    position: "relative",
    overflow: "hidden",
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  quoteCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  quoteBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: colors.peachSoft,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  quoteBody: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  quoteTag: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: colors.taupe,
  },
  quoteText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.ink,
  },
  carousel: {
    gap: 12,
    paddingRight: 8,
  },
  plCard: {
    width: 126,
    gap: 5,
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
    gap: 3,
  },
  emptyHintCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
});
