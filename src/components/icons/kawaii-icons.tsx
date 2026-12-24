import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
} from "react-native-svg";
import { colors } from "@/lib/theme";

const INK = colors.ink;

export function SunIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Circle cx="13" cy="13" r="4.8" fill="#F6D06B" stroke={INK} strokeWidth="1.45" />
      <Line x1="13" y1="2.8" x2="13" y2="5.6" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="13" y1="20.4" x2="13" y2="23.2" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="2.8" y1="13" x2="5.6" y2="13" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="20.4" y1="13" x2="23.2" y2="13" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="5.8" y1="5.8" x2="7.7" y2="7.7" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="18.3" y1="18.3" x2="20.2" y2="20.2" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="20.2" y1="5.8" x2="18.3" y2="7.7" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="7.7" y1="18.3" x2="5.8" y2="20.2" stroke="#E8B454" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function SproutIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 20.5C12 16 12 13 12 11" stroke={INK} strokeWidth="1.65" strokeLinecap="round" fill="none" />
      <Path
        d="M12 13C7.6 13 4.8 10.1 4.8 6.4C8.6 6.4 11.7 8.9 12 13Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <Path d="M7.6 9.1L11.2 12" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
      <Path
        d="M12 13.8C16.2 13.8 19.2 11.1 19.2 7.5C15.5 7.5 12.4 9.9 12 13.8Z"
        fill="#BCE0C4"
        stroke={INK}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <Path d="M16.2 10L12.6 12.9" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
    </Svg>
  );
}

export function BellIcon({ size = 24, unread = false }: { size?: number; unread?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Path
        d="M19.5 16.5V11.2C19.5 7.6 16.6 4.8 13 4.8C9.4 4.8 6.5 7.6 6.5 11.2V16.5L4.8 18.6H21.2L19.5 16.5Z"
        fill={colors.card}
        stroke={INK}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <Path
        d="M10.7 19.2C11.1 20.6 11.9 21.3 13 21.3C14.1 21.3 14.9 20.6 15.3 19.2"
        stroke={INK}
        strokeWidth="1.65"
        strokeLinecap="round"
        fill="none"
      />
      {unread ? (
        <Circle cx="19.2" cy="6.2" r="3.2" fill={colors.coral} stroke={colors.cream} strokeWidth="1.3" />
      ) : null}
    </Svg>
  );
}

export function BearAvatarIcon({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44">
      <Circle cx="22" cy="22" r="20.5" fill="#F9EFE2" stroke={colors.borderStrong} strokeWidth="1.7" />
      <Circle cx="13.5" cy="14" r="4.4" fill={colors.card} stroke={INK} strokeWidth="1.5" />
      <Circle cx="30.5" cy="14" r="4.4" fill={colors.card} stroke={INK} strokeWidth="1.5" />
      <Circle cx="13.5" cy="14" r="2" fill={colors.peach} />
      <Circle cx="30.5" cy="14" r="2" fill={colors.peach} />
      <Ellipse cx="22" cy="24" rx="12" ry="10.2" fill={colors.card} stroke={INK} strokeWidth="1.55" />
      <Circle cx="17.3" cy="22.8" r="1.4" fill={INK} />
      <Circle cx="26.7" cy="22.8" r="1.4" fill={INK} />
      <Ellipse cx="14.5" cy="25.5" rx="2.4" ry="1.35" fill={colors.pink} opacity="0.78" />
      <Ellipse cx="29.5" cy="25.5" rx="2.4" ry="1.35" fill={colors.pink} opacity="0.78" />
      <Ellipse cx="22" cy="25" rx="2.6" ry="1.9" fill={colors.creamWarm} />
      <Ellipse cx="22" cy="24.5" rx="1.5" ry="1.05" fill={INK} />
      <Path d="M20.3 26.8C21.2 27.6 22.8 27.6 23.7 26.8" stroke={INK} strokeWidth="1.35" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

export function FlowerIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="6.1" r="3.1" fill="#F8D2DC" stroke={INK} strokeWidth="1.3" />
      <Circle cx="17.6" cy="10.1" r="3.1" fill="#F8D2DC" stroke={INK} strokeWidth="1.3" />
      <Circle cx="15.5" cy="16.7" r="3.1" fill="#F8D2DC" stroke={INK} strokeWidth="1.3" />
      <Circle cx="8.5" cy="16.7" r="3.1" fill="#F8D2DC" stroke={INK} strokeWidth="1.3" />
      <Circle cx="6.4" cy="10.1" r="3.1" fill="#F8D2DC" stroke={INK} strokeWidth="1.3" />
      <Circle cx="12" cy="12" r="2.9" fill="#F6D574" stroke={INK} strokeWidth="1.3" />
    </Svg>
  );
}

export function BearNoteIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 30">
      <Circle cx="7.5" cy="8.5" r="3.4" fill={colors.card} stroke={INK} strokeWidth="1.7" />
      <Circle cx="19.5" cy="8.5" r="3.4" fill={colors.card} stroke={INK} strokeWidth="1.7" />
      <Ellipse cx="13.5" cy="15.5" rx="8.6" ry="7.3" fill={colors.card} stroke={INK} strokeWidth="1.7" />
      <Circle cx="10.6" cy="14.9" r="1.05" fill={INK} />
      <Circle cx="16.4" cy="14.9" r="1.05" fill={INK} />
      <Ellipse cx="13.5" cy="17.1" rx="1.35" ry="0.95" fill={INK} />
      <Path d="M11.8 18.8C12.7 19.6 14.3 19.6 15.2 18.8" stroke={INK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
      {/* Music double note badge */}
      <Path d="M22.5 21V11.8L28.5 10.2V18.8" stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="20.7" cy="21.4" rx="2.4" ry="1.9" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
      <Ellipse cx="26.7" cy="19.4" rx="2.4" ry="1.9" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function HomeHouseIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M5.5 13L14 5.5L22.5 13V22.8C22.5 23.4 22 23.8 21.4 23.8H6.6C6 23.8 5.5 23.4 5.5 22.8V13Z"
        fill="#FAF0E1"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Path
        d="M5 13.4L14 5L23 13.4L21.5 14.4L14 7.5L6.5 14.4Z"
        fill="#E5A27B"
        stroke={INK}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <Rect x="8" y="15.4" width="4.4" height="4.4" rx="0.9" fill="#DCE9EE" stroke={INK} strokeWidth="1.3" />
      <Line x1="10.2" y1="15.4" x2="10.2" y2="19.8" stroke={INK} strokeWidth="1.1" />
      <Line x1="8" y1="17.6" x2="12.4" y2="17.6" stroke={INK} strokeWidth="1.1" />
      <Path
        d="M15 23.8V17.4C15 16.2 16 15.2 17.2 15.2C18.4 15.2 19.4 16.2 19.4 17.4V23.8Z"
        fill={colors.peach}
        stroke={INK}
        strokeWidth="1.4"
      />
    </Svg>
  );
}

export function SearchLeafIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Circle cx="12" cy="12" r="7.5" fill={colors.sageSoft} stroke={INK} strokeWidth="1.7" />
      <Path d="M12 16.4V10.6" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <Path
        d="M12 12.6C9.4 12.6 8 10.8 8.2 8.5C10.5 8.5 11.9 10.1 12 12.6Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.25"
      />
      <Path
        d="M12 13.3C14.5 13.3 15.9 11.5 15.8 9.2C13.5 9.2 12.1 10.8 12 13.3Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.25"
      />
      <Line x1="17.5" y1="17.5" x2="23.4" y2="23.4" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      <Line x1="17.5" y1="17.5" x2="23.4" y2="23.4" stroke={colors.peach} strokeWidth="0.9" strokeLinecap="round" />
    </Svg>
  );
}

export function HeadphonesNoteIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M5.5 16.5V13.8C5.5 9.1 9.3 5.3 14 5.3C18.7 5.3 22.5 9.1 22.5 13.8V16.5"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M5.5 16.5V13.8C5.5 9.1 9.3 5.3 14 5.3C18.7 5.3 22.5 9.1 22.5 13.8V16.5"
        stroke={colors.peach}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
      <Rect x="3.8" y="15" width="4.4" height="7.8" rx="2.2" fill={colors.peach} stroke={INK} strokeWidth="1.55" />
      <Rect x="19.8" y="15" width="4.4" height="7.8" rx="2.2" fill={colors.peach} stroke={INK} strokeWidth="1.55" />
      <Path d="M13.6 19.6V12.2L17.6 11.2" stroke={INK} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="12" cy="19.8" rx="2.2" ry="1.8" fill={colors.sage} stroke={INK} strokeWidth="1.4" />
    </Svg>
  );
}

export function HeartFlowerIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M13.6 23.2C13.6 23.2 4.6 17.5 4.6 11.1C4.6 8 7 5.7 9.8 5.7C11.6 5.7 12.9 6.6 13.6 7.9C14.3 6.6 15.6 5.7 17.4 5.7C20.2 5.7 22.6 8 22.6 11.1C22.6 17.5 13.6 23.2 13.6 23.2Z"
        fill={colors.pink}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Circle cx="19.4" cy="15.2" r="1.7" fill={colors.card} stroke={INK} strokeWidth="1.1" />
      <Circle cx="22.1" cy="17.1" r="1.7" fill={colors.card} stroke={INK} strokeWidth="1.1" />
      <Circle cx="21" cy="20.1" r="1.7" fill={colors.card} stroke={INK} strokeWidth="1.1" />
      <Circle cx="17.8" cy="20.1" r="1.7" fill={colors.card} stroke={INK} strokeWidth="1.1" />
      <Circle cx="16.7" cy="17.1" r="1.7" fill={colors.card} stroke={INK} strokeWidth="1.1" />
      <Circle cx="19.4" cy="18" r="1.6" fill="#F6D574" stroke={INK} strokeWidth="1.1" />
    </Svg>
  );
}

export function BearCassetteIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Circle cx="8" cy="8.2" r="2.9" fill="#E8C6A0" stroke={INK} strokeWidth="1.5" />
      <Circle cx="18" cy="8.2" r="2.9" fill="#E8C6A0" stroke={INK} strokeWidth="1.5" />
      <Ellipse cx="13" cy="12.6" rx="6.8" ry="5.5" fill="#EED2B0" stroke={INK} strokeWidth="1.5" />
      <Circle cx="10.6" cy="12.1" r="0.95" fill={INK} />
      <Circle cx="15.4" cy="12.1" r="0.95" fill={INK} />
      <Ellipse cx="13" cy="13.5" rx="1.1" ry="0.75" fill={INK} />
      <Rect x="7.5" y="15.2" width="15" height="9.2" rx="2.2" fill="#E8B98D" stroke={INK} strokeWidth="1.55" />
      <Rect x="9.6" y="17" width="10.8" height="3.5" rx="1" fill={colors.cream} stroke={INK} strokeWidth="1.15" />
      <Circle cx="12.3" cy="18.7" r="1.1" fill={INK} />
      <Circle cx="17.7" cy="18.7" r="1.1" fill={INK} />
    </Svg>
  );
}

export function MusicNotesMiniIcon({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M9 17.5V6.5L19 4.5V15.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="7" cy="17.8" rx="2.4" ry="1.9" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
      <Ellipse cx="17" cy="15.8" rx="2.4" ry="1.9" fill={colors.sage} stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function WatermelonIcon({ size = 17 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M3.8 15.8C7.2 20.6 16.8 20.6 20.2 15.8L12 4.8L3.8 15.8Z" fill={colors.coral} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <Path d="M3.8 15.8C7.2 20.6 16.8 20.6 20.2 15.8" stroke="#76A87E" strokeWidth="2.7" strokeLinecap="round" fill="none" />
      <Circle cx="10.4" cy="13.6" r="0.8" fill={INK} />
      <Circle cx="13.8" cy="13.3" r="0.8" fill={INK} />
      <Circle cx="12" cy="10.4" r="0.8" fill={INK} />
    </Svg>
  );
}

export function HeartIcon({ size = 26, filled = false }: { size?: number; filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Path
        d="M13 21.8C13 21.8 4.2 16.1 4.2 9.9C4.2 6.9 6.6 4.6 9.4 4.6C11.1 4.6 12.3 5.5 13 6.8C13.7 5.5 14.9 4.6 16.6 4.6C19.4 4.6 21.8 6.9 21.8 9.9C21.8 16.1 13 21.8 13 21.8Z"
        fill={filled ? colors.pink : "none"}
        stroke={INK}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ShuffleLeafIcon({ size = 26, active = false }: { size?: number; active?: boolean }) {
  const stroke = active ? colors.sageDeep : INK;
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path d="M3.5 9H8.2C10.8 9 12.2 11.4 13.8 14C15.4 16.6 16.8 19 19.4 19H23.8" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <Path d="M3.5 19H8.2C10.8 19 12.2 16.6 13.8 14C15.4 11.4 16.8 9 19.4 9H23.8" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <Path d="M20.8 6.2L24 9L20.8 11.8" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M20.8 16.2L24 19L20.8 21.8" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path
        d="M9 8.6C6.7 8 5.5 5.8 6.2 3.7C8.4 4.2 9.7 6.2 9 8.6Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.35"
      />
    </Svg>
  );
}

export function RepeatFlowerIcon({ size = 26, active = false }: { size?: number; active?: boolean }) {
  const stroke = active ? colors.sageDeep : INK;
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path d="M19.5 7H7.8C5.4 7 3.5 8.9 3.5 11.3V13" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <Path d="M8.5 21H20.2C22.6 21 24.5 19.1 24.5 16.7V15" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <Path d="M17.3 4.5L20.2 7L17.3 9.5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M10.7 18.5L7.8 21L10.7 23.5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="18.6" cy="11.2" r="1.4" fill={colors.peach} stroke={INK} strokeWidth="1.05" />
      <Circle cx="20.7" cy="12.7" r="1.4" fill={colors.peach} stroke={INK} strokeWidth="1.05" />
      <Circle cx="19.9" cy="15.1" r="1.4" fill={colors.peach} stroke={INK} strokeWidth="1.05" />
      <Circle cx="17.3" cy="15.1" r="1.4" fill={colors.peach} stroke={INK} strokeWidth="1.05" />
      <Circle cx="16.5" cy="12.7" r="1.4" fill={colors.peach} stroke={INK} strokeWidth="1.05" />
      <Circle cx="18.6" cy="13.4" r="1.2" fill="#F6D574" stroke={INK} strokeWidth="1" />
    </Svg>
  );
}

export function PrevTrackIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Rect x="5.4" y="6.5" width="2.4" height="15" rx="1.2" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
      <Polygon points="21.2,6.8 10.6,14 21.2,21.2" fill={colors.peach} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </Svg>
  );
}

export function NextTrackIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Polygon points="6.8,6.8 17.4,14 6.8,21.2" fill={colors.peach} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Rect x="20.2" y="6.5" width="2.4" height="15" rx="1.2" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function BearPlayPauseIcon({ playing, size = 78 }: { playing: boolean; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80">
      {/* Subtle warm ground shadow */}
      <Ellipse cx="40" cy="70" rx="22" ry="5" fill="#D5C2AE" opacity="0.55" />
      {/* Combined bear silhouette */}
      <Circle cx="21" cy="22" r="10.8" fill={colors.peach} stroke={INK} strokeWidth="2.4" />
      <Circle cx="59" cy="22" r="10.8" fill={colors.peach} stroke={INK} strokeWidth="2.4" />
      <Ellipse cx="40" cy="43" rx="29.5" ry="26" fill={colors.peach} stroke={INK} strokeWidth="2.4" />
      {/* Cover ear seam inside head */}
      <Circle cx="21" cy="22" r="8.6" fill={colors.peach} />
      <Circle cx="59" cy="22" r="8.6" fill={colors.peach} />
      <Ellipse cx="40" cy="43" rx="28" ry="24.5" fill={colors.peach} />
      {playing ? (
        <G>
          <Rect x="31" y="32.5" width="6" height="21" rx="3" fill={colors.card} stroke={INK} strokeWidth="2" />
          <Rect x="43" y="32.5" width="6" height="21" rx="3" fill={colors.card} stroke={INK} strokeWidth="2" />
        </G>
      ) : (
        <Polygon
          points="33.5,31.5 53,43 33.5,54.5"
          fill={colors.card}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}

export function BearThumbIcon({ size = 30 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34">
      <Circle cx="9.2" cy="9.6" r="4.2" fill={colors.card} stroke={INK} strokeWidth="1.65" />
      <Circle cx="24.8" cy="9.6" r="4.2" fill={colors.card} stroke={INK} strokeWidth="1.65" />
      <Circle cx="9.2" cy="9.6" r="1.8" fill={colors.peach} />
      <Circle cx="24.8" cy="9.6" r="1.8" fill={colors.peach} />
      <Ellipse cx="17" cy="18.2" rx="12" ry="10.2" fill={colors.card} stroke={INK} strokeWidth="1.65" />
      <Circle cx="13" cy="17.2" r="1.3" fill={INK} />
      <Circle cx="21" cy="17.2" r="1.3" fill={INK} />
      <Ellipse cx="10.4" cy="19.6" rx="2.1" ry="1.2" fill={colors.pink} />
      <Ellipse cx="23.6" cy="19.6" rx="2.1" ry="1.2" fill={colors.pink} />
      <Ellipse cx="17" cy="19.3" rx="1.6" ry="1.1" fill={INK} />
      <Path d="M15.4 21.1C16.3 21.8 17.7 21.8 18.6 21.1" stroke={INK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

export function NotebookMusicIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30">
      <Rect x="7" y="4" width="18" height="22" rx="3" fill="#F8E7CE" stroke={INK} strokeWidth="1.6" />
      <Line x1="5" y1="8.5" x2="8.5" y2="8.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="5" y1="13" x2="8.5" y2="13" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="5" y1="17.5" x2="8.5" y2="17.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <Line x1="5" y1="22" x2="8.5" y2="22" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <Path d="M14.5 17.8V10.8L20 9.5V16" stroke={INK} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="13" cy="18.2" r="1.7" fill={colors.sage} stroke={INK} strokeWidth="1.2" />
      <Circle cx="18.5" cy="16.4" r="1.7" fill={colors.peach} stroke={INK} strokeWidth="1.2" />
    </Svg>
  );
}

export function QueueMusicIcon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Line x1="4" y1="7.5" x2="15" y2="7.5" stroke={INK} strokeWidth="1.85" strokeLinecap="round" />
      <Line x1="4" y1="13" x2="15" y2="13" stroke={INK} strokeWidth="1.85" strokeLinecap="round" />
      <Line x1="4" y1="18.5" x2="11" y2="18.5" stroke={INK} strokeWidth="1.85" strokeLinecap="round" />
      <Path d="M18 19V9.5L22.5 8.5" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="16" cy="19.3" rx="2.3" ry="1.8" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function FolderMusicIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M3.5 7.5C3.5 6.4 4.4 5.5 5.5 5.5H9.6L11.4 7.5H18.5C19.6 7.5 20.5 8.4 20.5 9.5V17.5C20.5 18.6 19.6 19.5 18.5 19.5H5.5C4.4 19.5 3.5 18.6 3.5 17.5V7.5Z"
        fill={colors.peachSoft}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Path d="M13 15V10.8L16.2 10" stroke={INK} strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <Circle cx="11.8" cy="15.3" r="1.5" fill={colors.sage} stroke={INK} strokeWidth="1.2" />
    </Svg>
  );
}
