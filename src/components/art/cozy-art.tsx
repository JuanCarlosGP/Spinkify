import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from "react-native-svg";
import type { CozyArtKind } from "@/lib/music/types";
import { colors } from "@/lib/theme";

const INK = colors.ink;

export function CozyArtwork({
  kind,
  titleOverlay,
}: {
  kind: CozyArtKind;
  titleOverlay?: string;
}) {
  switch (kind) {
    case "hero":
    case "picnic":
      return <PicnicScene wide={kind === "hero"} />;
    case "forest":
      return <ForestScene />;
    case "cloud":
      return <CloudScene />;
    case "watermelon":
      return <WatermelonScene />;
    case "train":
      return <TrainScene />;
    case "lake":
    default:
      return <LakeScene titleOverlay={titleOverlay} />;
  }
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
        <Image source={{ uri: coverUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
      ) : (
        <CozyArtwork kind={artKind} titleOverlay={titleOverlay} />
      )}
    </View>
  );
}

function LakeScene({ titleOverlay }: { titleOverlay?: string }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200">
      <Rect width="200" height="200" fill="#CFE2EC" />
      {/* Distant hills */}
      <Path d="M0 95 Q45 55 100 82 Q155 45 200 85 L200 130 L0 130 Z" fill="#B6D2B8" stroke={INK} strokeWidth="1.4" />
      {/* Sun */}
      <Circle cx="162" cy="34" r="11" fill={colors.butter} stroke={INK} strokeWidth="1.4" />
      {/* Clouds */}
      <Path d="M18 46 Q24 34 38 38 Q48 28 60 39 Q69 40 69 49 L18 49 Z" fill={colors.card} stroke={INK} strokeWidth="1.2" />
      <Path d="M148 58 Q154 49 166 52 Q176 46 184 55 L184 62 L148 62 Z" fill={colors.card} stroke={INK} strokeWidth="1.2" />
      {/* Lake & Sailboat */}
      <Path d="M0 102 Q70 112 96 150 L0 165 Z" fill="#9BC4DC" stroke={INK} strokeWidth="1.3" />
      <Polygon points="28,128 38,112 38,128" fill={colors.card} stroke={INK} strokeWidth="1.2" />
      <Path d="M24 130 H44 L40 136 H28 Z" fill={colors.peach} stroke={INK} strokeWidth="1.2" />
      {/* Meadow & Path */}
      <Path d="M0 162 Q65 110 140 110 L200 110 L200 200 L0 200 Z" fill="#BEE0BA" stroke={INK} strokeWidth="1.4" />
      <Path d="M55 200 Q80 120 145 112 L195 118 Q150 155 150 200 Z" fill="#F2E4CE" stroke={INK} strokeWidth="1.4" />
      {/* Bear + Bunny */}
      <G transform="translate(88, 102)">
        <Circle cx="10" cy="11" r="6" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Circle cx="30" cy="11" r="6" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="20" cy="24" rx="14" ry="13" fill={colors.card} stroke={INK} strokeWidth="1.6" />
        <Ellipse cx="20" cy="45" rx="13" ry="15" fill={colors.card} stroke={INK} strokeWidth="1.6" />
        <Circle cx="15.5" cy="23" r="1.4" fill={INK} />
        <Circle cx="24.5" cy="23" r="1.4" fill={INK} />
        <Ellipse cx="13" cy="26" rx="2.5" ry="1.4" fill={colors.pink} />
        <Ellipse cx="27" cy="26" rx="2.5" ry="1.4" fill={colors.pink} />
        <Circle cx="20" cy="26" r="1.5" fill={INK} />
        {/* Popsicle */}
        <Path d="M22 33 C22 29 28 29 28 33 V39 H22 Z" fill={colors.coral} stroke={INK} strokeWidth="1.2" />
        <Line x1="25" y1="39" x2="25" y2="44" stroke={INK} strokeWidth="1.4" />
      </G>
      <G transform="translate(132, 122)">
        <Ellipse cx="10" cy="9" rx="3.2" ry="7" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.4" />
        <Ellipse cx="20" cy="9" rx="3.2" ry="7" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.4" />
        <Circle cx="15" cy="20" r="8.5" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.4" />
        <Ellipse cx="15" cy="35" rx="8" ry="9" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.4" />
        <Circle cx="12.5" cy="20" r="1.1" fill={INK} />
        <Circle cx="17.5" cy="20" r="1.1" fill={INK} />
      </G>
      {/* Flowers */}
      <Circle cx="176" cy="170" r="4" fill={colors.pink} stroke={INK} strokeWidth="1" />
      <Circle cx="164" cy="182" r="3.5" fill={colors.butter} stroke={INK} strokeWidth="1" />
      {titleOverlay ? (
        <SvgText
          x="100"
          y="38"
          textAnchor="middle"
          fill={INK}
          fontSize="16"
          fontWeight="bold"
        >
          {titleOverlay}
        </SvgText>
      ) : null}
    </Svg>
  );
}

function PicnicScene({ wide }: { wide?: boolean }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
      <Rect width="200" height="200" fill="#D5E9EE" />
      <Path d="M0 95 Q60 65 130 88 Q170 72 200 84 L200 200 L0 200 Z" fill="#C2DFB9" stroke={INK} strokeWidth="1.4" />
      {wide ? (
        <Path d="M0 105 Q32 108 42 135 L0 142 Z" fill="#9BC4DC" stroke={INK} strokeWidth="1.2" />
      ) : null}
      {/* Tree on right */}
      <Rect x="160" y="65" width="16" height="65" fill="#B59074" stroke={INK} strokeWidth="1.4" />
      <Circle cx="168" cy="48" r="34" fill="#9AC495" stroke={INK} strokeWidth="1.5" />
      {/* Picnic blanket */}
      <Polygon points="28,155 155,130 175,168 55,192" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <Line x1="58" y1="150" x2="148" y2="173" stroke={colors.pink} strokeWidth="2.5" opacity="0.7" />
      <Line x1="78" y1="145" x2="105" y2="182" stroke={colors.pink} strokeWidth="2.5" opacity="0.7" />
      {/* Bear */}
      <G transform="translate(52, 92)">
        <Circle cx="10" cy="10" r="5" fill={colors.card} stroke={INK} strokeWidth="1.4" />
        <Circle cx="26" cy="10" r="5" fill={colors.card} stroke={INK} strokeWidth="1.4" />
        <Ellipse cx="18" cy="21" rx="12" ry="11" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="18" cy="39" rx="11" ry="12" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Circle cx="14.5" cy="20" r="1.2" fill={INK} />
        <Circle cx="21.5" cy="20" r="1.2" fill={INK} />
        <Rect x="18" y="30" width="13" height="10" rx="1.5" fill={colors.peachSoft} stroke={INK} strokeWidth="1.2" />
      </G>
      {/* Bunny */}
      <G transform="translate(106, 98)">
        <Ellipse cx="11" cy="7" rx="3.4" ry="8" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.4" />
        <Ellipse cx="21" cy="7" rx="3.4" ry="8" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.4" />
        <Ellipse cx="16" cy="21" rx="10" ry="9" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="16" cy="37" rx="9" ry="11" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.5" />
        <Circle cx="13" cy="20" r="1.1" fill={INK} />
        <Circle cx="19" cy="20" r="1.1" fill={INK} />
      </G>
      {/* Turntable / tea cup */}
      <Rect x="84" y="150" width="26" height="18" rx="3" fill={colors.peach} stroke={INK} strokeWidth="1.3" />
      <Circle cx="95" cy="159" r="5.5" fill={INK} />
      <Circle cx="95" cy="159" r="1.6" fill={colors.card} />
      {/* Music note */}
      <Path d="M100 54V42L108 40" stroke={colors.coral} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Circle cx="98.5" cy="54.5" r="2.2" fill={colors.coral} />
      {/* Flowers */}
      <Circle cx="24" cy="176" r="4.5" fill={colors.butter} stroke={INK} strokeWidth="1.1" />
      <Circle cx="182" cy="178" r="4.5" fill={colors.pink} stroke={INK} strokeWidth="1.1" />
    </Svg>
  );
}

function ForestScene() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200">
      <Rect width="200" height="200" fill="#89A8B8" />
      {/* Pines */}
      <Polygon points="28,132 52,55 76,132" fill="#779E7B" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <Polygon points="82,126 112,35 142,126" fill="#688E6E" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <Polygon points="145,134 170,58 195,134" fill="#779E7B" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      {/* Ground */}
      <Path d="M0 125 Q100 112 200 125 L200 200 L0 200 Z" fill="#A9CA99" stroke={INK} strokeWidth="1.4" />
      {/* Tent */}
      <Polygon points="95,165 138,104 182,165" fill={colors.peachSoft} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Polygon points="122,165 138,132 154,165" fill="#7E6758" stroke={INK} strokeWidth="1.3" />
      {/* Bear sitting */}
      <G transform="translate(40, 114)">
        <Circle cx="10" cy="10" r="4.5" fill={colors.card} stroke={INK} strokeWidth="1.4" />
        <Circle cx="24" cy="10" r="4.5" fill={colors.card} stroke={INK} strokeWidth="1.4" />
        <Ellipse cx="17" cy="20" rx="11" ry="10" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="17" cy="37" rx="10" ry="11" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Circle cx="14" cy="20" r="1.1" fill={INK} />
        <Circle cx="20" cy="20" r="1.1" fill={INK} />
      </G>
      {/* Fireflies */}
      <Circle cx="76" cy="54" r="3" fill={colors.butter} />
      <Circle cx="152" cy="40" r="2.6" fill={colors.butter} />
      <Circle cx="178" cy="76" r="2.8" fill={colors.butter} />
      {/* Mushroom */}
      <Rect x="22" y="156" width="6" height="10" rx="2" fill={colors.card} stroke={INK} strokeWidth="1.2" />
      <Path d="M16 157 C16 147 34 147 34 157 Z" fill={colors.coral} stroke={INK} strokeWidth="1.2" />
    </Svg>
  );
}

function CloudScene() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200">
      <Rect width="200" height="200" fill="#9BB8CE" />
      {/* Crescent moon */}
      <Path d="M52 34 C38 36 30 48 32 62 C34 75 47 84 60 82 C49 78 44 68 45 57 C46 47 50 40 52 34 Z" fill={colors.butter} stroke={INK} strokeWidth="1.4" />
      {/* Stars */}
      <Circle cx="108" cy="42" r="3.5" fill={colors.butter} stroke={INK} strokeWidth="1" />
      <Circle cx="158" cy="54" r="4.5" fill={colors.butter} stroke={INK} strokeWidth="1" />
      <Circle cx="140" cy="26" r="2" fill={colors.cream} />
      <Circle cx="78" cy="70" r="2" fill={colors.cream} />
      {/* Fluffy cloud */}
      <Path
        d="M32 146 C22 146 18 134 28 124 C26 108 42 98 56 106 C64 90 92 86 108 100 C122 88 148 94 152 114 C168 112 180 128 172 144 C178 156 164 168 148 164 C132 174 108 172 96 164 C82 174 56 172 48 162 C36 164 26 156 32 146 Z"
        fill={colors.card}
        stroke={INK}
        strokeWidth="1.6"
      />
      {/* Sleeping bear on cloud */}
      <G transform="translate(64, 92)">
        <Circle cx="14" cy="14" r="5" fill={colors.card} stroke={INK} strokeWidth="1.4" />
        <Circle cx="36" cy="12" r="5" fill={colors.card} stroke={INK} strokeWidth="1.4" />
        <Ellipse cx="26" cy="24" rx="14" ry="12" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="48" cy="30" rx="15" ry="10" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Path d="M19 24 Q22 26 25 24" stroke={INK} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <Path d="M29 24 Q32 26 35 24" stroke={INK} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <Ellipse cx="18" cy="27" rx="2.4" ry="1.3" fill={colors.pink} />
      </G>
    </Svg>
  );
}

function WatermelonScene() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200">
      <Rect width="200" height="200" fill="#CFE7EC" />
      {/* Ocean */}
      <Rect x="0" y="96" width="200" height="72" fill="#9BC7DA" stroke={INK} strokeWidth="1.3" />
      <Rect x="0" y="164" width="200" height="36" fill="#F2DEC2" stroke={INK} strokeWidth="1.3" />
      {/* Pier */}
      <Rect x="32" y="138" width="108" height="14" rx="3" fill="#C9A27E" stroke={INK} strokeWidth="1.4" />
      <Rect x="44" y="152" width="10" height="34" fill="#B58B67" stroke={INK} strokeWidth="1.3" />
      <Rect x="116" y="152" width="10" height="34" fill="#B58B67" stroke={INK} strokeWidth="1.3" />
      {/* Bear eating watermelon */}
      <G transform="translate(64, 80)">
        <Circle cx="12" cy="10" r="5.5" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Circle cx="34" cy="10" r="5.5" fill={colors.card} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="23" cy="24" rx="15" ry="13" fill={colors.card} stroke={INK} strokeWidth="1.6" />
        <Ellipse cx="23" cy="46" rx="14" ry="14" fill={colors.card} stroke={INK} strokeWidth="1.6" />
        <Circle cx="18" cy="22" r="1.4" fill={INK} />
        <Circle cx="28" cy="22" r="1.4" fill={INK} />
        {/* Watermelon slice */}
        <Path d="M10 34 C16 44 30 44 36 34 L23 26 Z" fill={colors.coral} stroke={INK} strokeWidth="1.3" />
        <Path d="M10 34 C16 44 30 44 36 34" stroke={colors.sageDeep} strokeWidth="2.5" fill="none" />
      </G>
      {/* Seagulls */}
      <Path d="M36 42 Q44 34 52 42 Q60 34 68 42" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <Path d="M128 32 Q136 24 144 32 Q152 24 160 32" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </Svg>
  );
}

function TrainScene() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200">
      <Rect width="200" height="200" fill="#EAE0CE" />
      {/* Train window */}
      <Rect x="16" y="34" width="144" height="108" rx="18" fill="#D4E8F0" stroke={INK} strokeWidth="2" />
      <Path d="M16 112 Q58 84 102 104 Q134 86 160 98 L160 142 L16 142 Z" fill="#BBD9B5" stroke={INK} strokeWidth="1.3" />
      <Path d="M34 66 Q42 54 58 58 Q68 50 78 60 L78 68 L34 68 Z" fill={colors.card} stroke={INK} strokeWidth="1.1" />
      {/* Grab handles */}
      <Line x1="48" y1="0" x2="48" y2="20" stroke={INK} strokeWidth="2" />
      <Polygon points="40,20 56,20 52,32 44,32" fill={colors.peachSoft} stroke={INK} strokeWidth="1.4" />
      <Line x1="126" y1="0" x2="126" y2="20" stroke={INK} strokeWidth="2" />
      <Polygon points="118,20 134,20 130,32 122,32" fill={colors.peachSoft} stroke={INK} strokeWidth="1.4" />
      {/* Seat */}
      <Rect x="150" y="102" width="44" height="90" rx="14" fill="#E8C2B0" stroke={INK} strokeWidth="1.5" />
      {/* Bunny */}
      <G transform="translate(96, 76)">
        <Ellipse cx="18" cy="14" rx="6" ry="15" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="36" cy="14" rx="6" ry="15" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.5" />
        <Ellipse cx="27" cy="40" rx="20" ry="18" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.6" />
        <Ellipse cx="27" cy="74" rx="20" ry="22" fill={colors.pinkSoft} stroke={INK} strokeWidth="1.6" />
        <Circle cx="20" cy="39" r="2" fill={INK} />
        <Circle cx="34" cy="39" r="2" fill={INK} />
        <Ellipse cx="15" cy="45" rx="3.5" ry="2" fill={colors.pink} />
        <Ellipse cx="39" cy="45" rx="3.5" ry="2" fill={colors.pink} />
        <Ellipse cx="27" cy="44" rx="2.2" ry="1.4" fill={INK} />
      </G>
    </Svg>
  );
}

const styles = StyleSheet.create({
  coverWrap: {
    overflow: "hidden",
    backgroundColor: colors.creamWarm,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
