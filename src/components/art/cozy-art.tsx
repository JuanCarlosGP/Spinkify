import { Image, StyleSheet, Text, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from "react-native";
import type { CozyArtKind } from "@/lib/music/types";
import { useSettings } from "@/lib/settings/settings-context";
import { colors, fonts } from "@/lib/theme";

const ART_SOURCES: Record<CozyArtKind, ImageSourcePropType> = {
  lake: require("../../../assets/art/lake.jpg"),
  picnic: require("../../../assets/art/picnic.jpg"),
  forest: require("../../../assets/art/forest.jpg"),
  cloud: require("../../../assets/art/cloud.jpg"),
  watermelon: require("../../../assets/art/watermelon.jpg"),
  train: require("../../../assets/art/train.jpg"),
  guitar: require("../../../assets/art/guitar-bunny.jpg"),
  happyCloud: require("../../../assets/art/happy-cloud.jpg"),
  hero: require("../../../assets/art/hero-picnic.jpg"),
};

const CHRISTMAS_ART_SOURCES: Record<CozyArtKind, ImageSourcePropType> = {
  lake: require("../../../assets/art/navidad/lake.jpeg"),
  picnic: require("../../../assets/art/navidad/picnic.jpeg"),
  forest: require("../../../assets/art/navidad/forest.jpeg"),
  cloud: require("../../../assets/art/navidad/cloud.jpeg"),
  watermelon: require("../../../assets/art/navidad/watermelon.jpeg"),
  train: require("../../../assets/art/navidad/train.jpeg"),
  guitar: require("../../../assets/art/navidad/guitar-bunny.jpeg"),
  happyCloud: require("../../../assets/art/navidad/happy-cloud.jpeg"),
  hero: require("../../../assets/art/navidad/hero-picnic.jpeg"),
};

export function CozyArtwork({
  kind,
  titleOverlay,
}: {
  kind: CozyArtKind;
  titleOverlay?: string;
}) {
  const { settings } = useSettings();
  const palette = settings.christmasTheme ? CHRISTMAS_ART_SOURCES : ART_SOURCES;

  return (
    <View style={styles.artFill}>
      <Image source={palette[kind] ?? palette.lake} style={styles.image} resizeMode="cover" />
      {titleOverlay ? (
        <View pointerEvents="none" style={styles.overlayWrap}>
          <Text style={styles.overlayText}>{titleOverlay}</Text>
        </View>
      ) : null}
    </View>
  );
}

export function CozyCover({
  coverUri,
  artKind,
  size,
  radius = 16,
  titleOverlay,
  style,
}: {
  coverUri?: string | null;
  artKind: CozyArtKind;
  size: number;
  radius?: number;
  titleOverlay?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        styles.coverWrap,
        { width: size, height: size, borderRadius: radius },
        style,
      ]}
    >
      {coverUri ? (
        <Image source={{ uri: coverUri }} style={styles.image} resizeMode="cover" />
      ) : (
        <CozyArtwork kind={artKind} titleOverlay={titleOverlay} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  artFill: {
    ...StyleSheet.absoluteFillObject,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  coverWrap: {
    overflow: "hidden",
    backgroundColor: colors.creamWarm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  overlayWrap: {
    position: "absolute",
    top: 14,
    left: 24,
    right: 24,
    alignItems: "center",
  },
  overlayText: {
    fontFamily: fonts.sansBold,
    fontSize: 22,
    lineHeight: 26,
    color: colors.ink,
    textAlign: "center",
    textShadowColor: "rgba(255, 253, 249, 0.7)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
