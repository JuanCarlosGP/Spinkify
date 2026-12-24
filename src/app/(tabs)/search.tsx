import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { SlidersHorizontal, Search, X } from "lucide-react-native";
import { CozyCover } from "@/components/art/cozy-art";
import { SearchLeafIcon } from "@/components/icons/kawaii-icons";
import { FoldersSheet } from "@/components/music/folders-sheet";
import { TrackActionsSheet } from "@/components/music/track-actions-sheet";
import { TrackRow } from "@/components/music/track-row";
import { Screen } from "@/components/ui/screen";
import { ScreenHeader } from "@/components/ui/screen-header";
import { webInteractiveStyle } from "@/lib/interactive";
import { useLibrary } from "@/lib/music/library-context";
import { usePlayer } from "@/lib/music/player-context";
import type { Track } from "@/lib/music/types";
import { colors, fonts, shadows, type } from "@/lib/theme";
import { triggerUiHaptic } from "@/lib/ui-haptics";

type Scope = "all" | "tracks" | "albums" | "playlists";

const SCOPES: { key: Scope; label: string }[] = [
  { key: "all", label: "Todo" },
  { key: "tracks", label: "Canciones" },
  { key: "albums", label: "Álbumes" },
  { key: "playlists", label: "Playlists" },
];

export default function SearchScreen() {
  const router = useRouter();
  const { tracks, albums, playlists, isFavorite, toggleFavorite } = useLibrary();
  const { currentTrack, playing, playTrack, togglePlay } = usePlayer();
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<Scope>("all");
  const [foldersOpen, setFoldersOpen] = useState(false);
  const [actionTrack, setActionTrack] = useState<Track | null>(null);

  const q = query.trim().toLowerCase();

  const matchingTracks = useMemo(() => {
    if (!q) return tracks;
    return tracks.filter((t) =>
      `${t.title} ${t.artistName} ${t.albumName}`.toLowerCase().includes(q),
    );
  }, [q, tracks]);

  const matchingAlbums = useMemo(() => {
    if (!q) return albums;
    return albums.filter((a) => `${a.name} ${a.artistName}`.toLowerCase().includes(q));
  }, [albums, q]);

  const matchingPlaylists = useMemo(() => {
    if (!q) return playlists;
    return playlists.filter((p) => `${p.name} ${p.subtitle}`.toLowerCase().includes(q));
  }, [playlists, q]);

  return (
    <Screen>
      <ScreenHeader
        left={
          <>
            <SearchLeafIcon size={32} />
            <Text numberOfLines={1} style={type.pageTitle}>
              Buscar
            </Text>
          </>
        }
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Carpetas locales"
            onPress={() => {
              triggerUiHaptic();
              setFoldersOpen(true);
            }}
            style={({ pressed }) => [
              styles.squareBtn,
              shadows.soft,
              webInteractiveStyle(),
              { opacity: pressed ? 0.84 : 1 },
            ]}
          >
            <SlidersHorizontal color={colors.ink} size={19} strokeWidth={1.85} />
          </Pressable>
        }
      />

      <View style={[styles.searchBox, shadows.soft]}>
        <Search color={colors.taupe} size={18} strokeWidth={1.85} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Canciones, álbumes, artistas o carpetas..."
          placeholderTextColor={colors.taupe}
          style={styles.input}
          returnKeyType="search"
        />
        {query ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Limpiar búsqueda"
            onPress={() => setQuery("")}
          >
            <X color={colors.taupe} size={18} strokeWidth={1.85} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {SCOPES.map((item) => {
          const active = scope === item.key;
          return (
            <Pressable
              key={item.key}
              accessibilityRole="button"
              onPress={() => {
                triggerUiHaptic();
                setScope(item.key);
              }}
              style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}
            >
              <Text style={[styles.chipText, active ? styles.chipTextActive : null]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {(scope === "all" || scope === "albums") && matchingAlbums.length > 0 ? (
        <View style={styles.section}>
          <Text style={type.sectionTitle}>Álbumes ({matchingAlbums.length})</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsRow}
          >
            {matchingAlbums.map((album) => (
              <Pressable
                key={album.id}
                accessibilityRole="button"
                onPress={() => {
                  triggerUiHaptic();
                  router.push({
                    pathname: "/collection/[id]",
                    params: { id: album.id, kind: "album" },
                  });
                }}
                style={styles.cardItem}
              >
                <CozyCover
                  coverUri={album.coverUri}
                  artKind={album.artKind}
                  size={104}
                  radius={16}
                  style={shadows.soft}
                />
                <Text numberOfLines={1} style={styles.cardTitle}>
                  {album.name}
                </Text>
                <Text numberOfLines={1} style={type.meta}>
                  {album.artistName}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      ) : null}

      {(scope === "all" || scope === "playlists") && matchingPlaylists.length > 0 ? (
        <View style={styles.section}>
          <Text style={type.sectionTitle}>Playlists ({matchingPlaylists.length})</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsRow}
          >
            {matchingPlaylists.map((pl) => (
              <Pressable
                key={pl.id}
                accessibilityRole="button"
                onPress={() => {
                  triggerUiHaptic();
                  router.push({
                    pathname: "/collection/[id]",
                    params: { id: pl.id, kind: "playlist" },
                  });
                }}
                style={styles.cardItem}
              >
                <CozyCover
                  coverUri={pl.coverUri}
                  artKind={pl.artKind}
                  size={104}
                  radius={16}
                  style={shadows.soft}
                />
                <Text numberOfLines={1} style={styles.cardTitle}>
                  {pl.name}
                </Text>
                <Text numberOfLines={1} style={type.meta}>
                  {pl.trackIds.length} canciones
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      ) : null}

      {scope === "all" || scope === "tracks" ? (
        <View style={styles.section}>
          <Text style={type.sectionTitle}>Canciones ({matchingTracks.length})</Text>
          {matchingTracks.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={type.body}>No encontramos canciones con «{query}».</Text>
            </View>
          ) : (
            matchingTracks.map((track) => {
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
                    else void playTrack(track, matchingTracks);
                  }}
                  onMore={() => setActionTrack(track)}
                />
              );
            })
          )}
        </View>
      ) : null}

      <FoldersSheet open={foldersOpen} onOpenChange={setFoldersOpen} />
      <TrackActionsSheet track={actionTrack} onClose={() => setActionTrack(null)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  squareBtn: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    fontFamily: fonts.sansSemiBold,
    fontSize: 14,
    color: colors.ink,
    paddingVertical: 2,
  },
  chipsRow: {
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDeep,
  },
  chipIdle: {
    backgroundColor: colors.card,
    borderColor: colors.border,
  },
  chipText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.ink,
  },
  chipTextActive: {
    fontFamily: fonts.sansBold,
  },
  section: {
    gap: 10,
  },
  cardsRow: {
    gap: 12,
  },
  cardItem: {
    width: 104,
    gap: 4,
  },
  cardTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 13,
    color: colors.ink,
  },
  emptyBox: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
});
