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

const INK = "#544137";

export function SunIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Circle cx="13" cy="13" r="4.8" fill="#F7D388" stroke={INK} strokeWidth="1.45" />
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
        fill="#98C2A1"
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
        <Circle cx="19.2" cy="6.2" r="3.2" fill="#EAA599" stroke={colors.cream} strokeWidth="1.3" />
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
      <Circle cx="13.5" cy="14" r="2" fill="#F5C6D1" />
      <Circle cx="30.5" cy="14" r="2" fill="#F5C6D1" />
      <Ellipse cx="22" cy="24" rx="12" ry="10.2" fill={colors.card} stroke={INK} strokeWidth="1.55" />
      <Circle cx="17.3" cy="22.8" r="1.4" fill={INK} />
      <Circle cx="26.7" cy="22.8" r="1.4" fill={INK} />
      <Ellipse cx="14.5" cy="25.5" rx="2.4" ry="1.35" fill="#F5C6D1" opacity="0.82" />
      <Ellipse cx="29.5" cy="25.5" rx="2.4" ry="1.35" fill="#F5C6D1" opacity="0.82" />
      <Ellipse cx="22" cy="25" rx="2.6" ry="1.9" fill={colors.creamWarm} />
      <Ellipse cx="22" cy="24.5" rx="1.5" ry="1.05" fill={INK} />
      <Path d="M20.3 26.8C21.2 27.6 22.8 27.6 23.7 26.8" stroke={INK} strokeWidth="1.35" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

export function FlowerIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="6.1" r="3.1" fill="#F5C6D1" stroke={INK} strokeWidth="1.3" />
      <Circle cx="17.6" cy="10.1" r="3.1" fill="#F5C6D1" stroke={INK} strokeWidth="1.3" />
      <Circle cx="15.5" cy="16.7" r="3.1" fill="#F5C6D1" stroke={INK} strokeWidth="1.3" />
      <Circle cx="8.5" cy="16.7" r="3.1" fill="#F5C6D1" stroke={INK} strokeWidth="1.3" />
      <Circle cx="6.4" cy="10.1" r="3.1" fill="#F5C6D1" stroke={INK} strokeWidth="1.3" />
      <Circle cx="12" cy="12" r="2.9" fill="#F7D388" stroke={INK} strokeWidth="1.3" />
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
      <Path d="M22.5 21V11.8L28.5 10.2V18.8" stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="20.7" cy="21.4" rx="2.4" ry="1.9" fill="#F5C6D1" stroke={INK} strokeWidth="1.5" />
      <Ellipse cx="26.7" cy="19.4" rx="2.4" ry="1.9" fill="#F5C6D1" stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function HomeHouseIcon({ size = 31 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30">
      <Path
        d="M5.5 13.8L15 5.8L24.5 13.8V24C24.5 24.7 24 25.2 23.3 25.2H6.7C6 25.2 5.5 24.7 5.5 24V13.8Z"
        fill="#FFFBF6"
        stroke={INK}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <Path
        d="M4 14.2L15 4.8L26 14.2L24.3 15.6L15 7.7L5.7 15.6Z"
        fill="#EAA599"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Rect x="7.8" y="16.5" width="3.8" height="3.8" rx="0.9" fill="#AECBD6" stroke={INK} strokeWidth="1.35" />
      <Rect x="18.4" y="16.5" width="3.8" height="3.8" rx="0.9" fill="#AECBD6" stroke={INK} strokeWidth="1.35" />
      <Path
        d="M12.7 25.2V18.8C12.7 17.5 13.7 16.5 15 16.5C16.3 16.5 17.3 17.5 17.3 18.8V25.2Z"
        fill="#F2D0A4"
        stroke={INK}
        strokeWidth="1.45"
      />
    </Svg>
  );
}

export function SearchLeafIcon({ size = 31 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30">
      {/* Handle */}
      <Line x1="18.6" y1="18.6" x2="25.2" y2="25.2" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <Line x1="18.6" y1="18.6" x2="25.2" y2="25.2" stroke="#D9B48F" strokeWidth="1.4" strokeLinecap="round" />
      {/* Sky blue lens */}
      <Circle cx="13.2" cy="13.2" r="8" fill="#AECBD6" stroke={INK} strokeWidth="1.8" />
      <Path d="M8.8 11.2C9.4 9.2 11 8 13.2 7.8" stroke="#FFFBF6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* Sprout emerging from top-right rim */}
      <Path d="M20.2 8.2L22 5.8" stroke={INK} strokeWidth="1.35" strokeLinecap="round" />
      <Path
        d="M21.8 6C19.6 5.2 19 3 21.2 2.4C22.4 3.4 22.4 4.8 21.8 6Z"
        fill="#98C2A1"
        stroke={INK}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <Path
        d="M22.1 6.2C24.4 6.2 25.8 4.6 25 2.7C23.2 3.1 22.2 4.6 22.1 6.2Z"
        fill="#BCE0C4"
        stroke={INK}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function HeadphonesNoteIcon({ size = 31 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30">
      <Path
        d="M5.5 17.5V14.2C5.5 9 9.7 4.8 15 4.8C20.3 4.8 24.5 9 24.5 14.2V17.5"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M5.5 17.5V14.2C5.5 9 9.7 4.8 15 4.8C20.3 4.8 24.5 9 24.5 14.2V17.5"
        stroke="#F7D388"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <Rect x="3.8" y="15.8" width="4.8" height="8.4" rx="2.4" fill="#F2D0A4" stroke={INK} strokeWidth="1.65" />
      <Rect x="21.4" y="15.8" width="4.8" height="8.4" rx="2.4" fill="#F2D0A4" stroke={INK} strokeWidth="1.65" />
      <Path d="M13.2 20.6V13.4L18.4 12.1V18.8" stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="11.6" cy="21" rx="2.2" ry="1.7" fill="#98C2A1" stroke={INK} strokeWidth="1.35" />
      <Ellipse cx="16.8" cy="19.4" rx="2.2" ry="1.7" fill="#F5C6D1" stroke={INK} strokeWidth="1.35" />
    </Svg>
  );
}

export function HeartFlowerIcon({ size = 31 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30">
      <Path
        d="M14.2 24.6C14.2 24.6 4.4 18.4 4.4 11.4C4.4 8 7 5.5 10.1 5.5C12.1 5.5 13.5 6.5 14.2 7.9C14.9 6.5 16.3 5.5 18.3 5.5C21.4 5.5 24 8 24 11.4C24 18.4 14.2 24.6 14.2 24.6Z"
        fill="#F5C6D1"
        stroke={INK}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <Circle cx="20.6" cy="16.2" r="1.8" fill="#FFFBF6" stroke={INK} strokeWidth="1.15" />
      <Circle cx="23.4" cy="18.2" r="1.8" fill="#FFFBF6" stroke={INK} strokeWidth="1.15" />
      <Circle cx="22.3" cy="21.4" r="1.8" fill="#FFFBF6" stroke={INK} strokeWidth="1.15" />
      <Circle cx="18.9" cy="21.4" r="1.8" fill="#FFFBF6" stroke={INK} strokeWidth="1.15" />
      <Circle cx="17.8" cy="18.2" r="1.8" fill="#FFFBF6" stroke={INK} strokeWidth="1.15" />
      <Circle cx="20.6" cy="19.1" r="1.7" fill="#F7D388" stroke={INK} strokeWidth="1.15" />
    </Svg>
  );
}

export function BearCassetteIcon({ size = 31 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30">
      <Circle cx="7.4" cy="8.4" r="3" fill="#EED2B0" stroke={INK} strokeWidth="1.55" />
      <Circle cx="17.8" cy="8.4" r="3" fill="#EED2B0" stroke={INK} strokeWidth="1.55" />
      <Ellipse cx="12.6" cy="13.2" rx="7.2" ry="5.9" fill="#F2DEC2" stroke={INK} strokeWidth="1.55" />
      <Circle cx="10" cy="12.7" r="1" fill={INK} />
      <Circle cx="15.2" cy="12.7" r="1" fill={INK} />
      <Ellipse cx="12.6" cy="14.2" rx="1.2" ry="0.8" fill={INK} />
      {/* Pastel pink-coral cassette */}
      <Rect x="8.2" y="16" width="16.4" height="10" rx="2.4" fill="#F5C6D1" stroke={INK} strokeWidth="1.6" />
      <Rect x="10.4" y="18" width="12" height="3.8" rx="1.1" fill="#FFFBF6" stroke={INK} strokeWidth="1.2" />
      <Circle cx="13.4" cy="19.9" r="1.2" fill={INK} />
      <Circle cx="19.4" cy="19.9" r="1.2" fill={INK} />
      <Polygon points="11.2,26 12.6,23.6 20.2,23.6 21.6,26" fill="#EAA599" stroke={INK} strokeWidth="1.1" />
    </Svg>
  );
}

export function MusicNotesMiniIcon({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M9 17.5V6.5L19 4.5V15.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="7" cy="17.8" rx="2.4" ry="1.9" fill="#F5C6D1" stroke={INK} strokeWidth="1.5" />
      <Ellipse cx="17" cy="15.8" rx="2.4" ry="1.9" fill="#98C2A1" stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function WatermelonIcon({ size = 17 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M3.8 15.8C7.2 20.6 16.8 20.6 20.2 15.8L12 4.8L3.8 15.8Z" fill="#EAA599" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <Path d="M3.8 15.8C7.2 20.6 16.8 20.6 20.2 15.8" stroke="#98C2A1" strokeWidth="2.7" strokeLinecap="round" fill="none" />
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
        fill={filled ? "#F5C6D1" : "none"}
        stroke={INK}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ShuffleLeafIcon({ size = 46, active = false }: { size?: number; active?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle
        cx="24"
        cy="25"
        r="19"
        fill={active ? "#DFECE2" : "#FFFBF6"}
        stroke={INK}
        strokeWidth="1.7"
      />
      {/* Sprout emerging on top of circle */}
      <Path d="M24 10V4.5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <Path
        d="M24 6.5C21 6.5 19.6 4.2 21.2 2.4C23.2 2.8 24.2 4.6 24 6.5Z"
        fill="#98C2A1"
        stroke={INK}
        strokeWidth="1.2"
      />
      <Path
        d="M24 7C27 7 28.4 4.8 26.8 3C24.8 3.4 23.8 5 24 7Z"
        fill="#BCE0C4"
        stroke={INK}
        strokeWidth="1.2"
      />
      {/* Shuffle arrows */}
      <Path d="M13.5 20.5H17.5C19.8 20.5 21 22.8 22.5 25C24 27.2 25.2 29.5 27.5 29.5H32.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M13.5 29.5H17.5C19.8 29.5 21 27.2 22.5 25C24 22.8 25.2 20.5 27.5 20.5H32.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M30 18L33 20.5L30 23" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M30 27L33 29.5L30 32" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

export function RepeatFlowerIcon({ size = 46, active = false }: { size?: number; active?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle
        cx="24"
        cy="25"
        r="19"
        fill={active ? "#DFECE2" : "#FFFBF6"}
        stroke={INK}
        strokeWidth="1.7"
      />
      <Path d="M31 19H18.5C16 19 14 21 14 23.5V25" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M17 31H29.5C32 31 34 29 34 26.5V25" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M28.8 16.6L31.6 19L28.8 21.4" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M19.2 28.6L16.4 31L19.2 33.4" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Tiny flower on top-right */}
      <Circle cx="30" cy="18.2" r="1.4" fill="#F5C6D1" stroke={INK} strokeWidth="1" />
      <Circle cx="32.2" cy="19.6" r="1.4" fill="#F5C6D1" stroke={INK} strokeWidth="1" />
      <Circle cx="31.3" cy="22" r="1.4" fill="#F5C6D1" stroke={INK} strokeWidth="1" />
      <Circle cx="28.7" cy="22" r="1.4" fill="#F5C6D1" stroke={INK} strokeWidth="1" />
      <Circle cx="27.8" cy="19.6" r="1.4" fill="#F5C6D1" stroke={INK} strokeWidth="1" />
      <Circle cx="30" cy="20.4" r="1.2" fill="#F7D388" stroke={INK} strokeWidth="0.95" />
    </Svg>
  );
}

export function PrevTrackIcon({ size = 46 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle cx="24" cy="25" r="19" fill="#FFFBF6" stroke={INK} strokeWidth="1.7" />
      <Rect x="16" y="18.2" width="2.4" height="13.6" rx="1.2" fill={INK} />
      <Polygon points="30.5,18.2 20,25 30.5,31.8" fill={INK} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    </Svg>
  );
}

export function NextTrackIcon({ size = 46 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle cx="24" cy="25" r="19" fill="#FFFBF6" stroke={INK} strokeWidth="1.7" />
      <Polygon points="17.5,18.2 28,25 17.5,31.8" fill={INK} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <Rect x="29.6" y="18.2" width="2.4" height="13.6" rx="1.2" fill={INK} />
    </Svg>
  );
}

export function BearPlayPauseIcon({ playing, size = 78 }: { playing: boolean; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80">
      <Ellipse cx="40" cy="70" rx="22" ry="5" fill="#DFCEBC" opacity="0.55" />
      <Circle cx="21" cy="22" r="10.8" fill="#F5C6D1" stroke={INK} strokeWidth="2.4" />
      <Circle cx="59" cy="22" r="10.8" fill="#F5C6D1" stroke={INK} strokeWidth="2.4" />
      <Ellipse cx="40" cy="43" rx="29.5" ry="26" fill="#F5C6D1" stroke={INK} strokeWidth="2.4" />
      <Circle cx="21" cy="22" r="8.6" fill="#F5C6D1" />
      <Circle cx="59" cy="22" r="8.6" fill="#F5C6D1" />
      <Circle cx="21" cy="21.5" r="4.6" fill="#FBE2E6" />
      <Circle cx="59" cy="21.5" r="4.6" fill="#FBE2E6" />
      <Ellipse cx="40" cy="43" rx="28" ry="24.5" fill="#F5C6D1" />
      {playing ? (
        <G>
          <Rect x="31" y="32.5" width="6" height="21" rx="3" fill="#FFFBF6" stroke={INK} strokeWidth="2" />
          <Rect x="43" y="32.5" width="6" height="21" rx="3" fill="#FFFBF6" stroke={INK} strokeWidth="2" />
        </G>
      ) : (
        <Polygon
          points="33.5,31.5 53,43 33.5,54.5"
          fill="#FFFBF6"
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
      <Circle cx="9.2" cy="9.6" r="4.2" fill="#FFFBF6" stroke={INK} strokeWidth="1.65" />
      <Circle cx="24.8" cy="9.6" r="4.2" fill="#FFFBF6" stroke={INK} strokeWidth="1.65" />
      <Circle cx="9.2" cy="9.6" r="1.8" fill="#F5C6D1" />
      <Circle cx="24.8" cy="9.6" r="1.8" fill="#F5C6D1" />
      <Ellipse cx="17" cy="18.2" rx="12" ry="10.2" fill="#FFFBF6" stroke={INK} strokeWidth="1.65" />
      <Circle cx="13" cy="17.2" r="1.3" fill={INK} />
      <Circle cx="21" cy="17.2" r="1.3" fill={INK} />
      <Ellipse cx="10.4" cy="19.6" rx="2.1" ry="1.2" fill="#F5C6D1" />
      <Ellipse cx="23.6" cy="19.6" rx="2.1" ry="1.2" fill="#F5C6D1" />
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
      <Circle cx="13" cy="18.2" r="1.7" fill="#98C2A1" stroke={INK} strokeWidth="1.2" />
      <Circle cx="18.5" cy="16.4" r="1.7" fill="#F5C6D1" stroke={INK} strokeWidth="1.2" />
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
      <Ellipse cx="16" cy="19.3" rx="2.3" ry="1.8" fill="#F5C6D1" stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function FolderMusicIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M3.5 7.5C3.5 6.4 4.4 5.5 5.5 5.5H9.6L11.4 7.5H18.5C19.6 7.5 20.5 8.4 20.5 9.5V17.5C20.5 18.6 19.6 19.5 18.5 19.5H5.5C4.4 19.5 3.5 18.6 3.5 17.5V7.5Z"
        fill="#F8E7CE"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Path d="M13 15V10.8L16.2 10" stroke={INK} strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <Circle cx="11.8" cy="15.3" r="1.5" fill="#98C2A1" stroke={INK} strokeWidth="1.2" />
    </Svg>
  );
}

/** Decorative Osito Blanco character sticker for empty states & cozy cards. */
export function BearStickerIcon({ size = 96 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* Headphones */}
      <Path d="M25 36C25 18 75 18 75 36" stroke={INK} strokeWidth="2.4" fill="none" />
      <Rect x="18" y="30" width="9" height="16" rx="4.5" fill="#F2DEC2" stroke={INK} strokeWidth="2" />
      <Rect x="73" y="30" width="9" height="16" rx="4.5" fill="#F2DEC2" stroke={INK} strokeWidth="2" />
      {/* Body */}
      <Ellipse cx="50" cy="70" rx="22" ry="20" fill="#FFFBF6" stroke={INK} strokeWidth="2.2" />
      {/* Head */}
      <Circle cx="34" cy="28" r="7.5" fill="#FFFBF6" stroke={INK} strokeWidth="2.2" />
      <Circle cx="66" cy="28" r="7.5" fill="#FFFBF6" stroke={INK} strokeWidth="2.2" />
      <Ellipse cx="50" cy="44" rx="24" ry="19" fill="#FFFBF6" stroke={INK} strokeWidth="2.2" />
      {/* Face */}
      <Circle cx="41.5" cy="43" r="2.2" fill={INK} />
      <Circle cx="58.5" cy="43" r="2.2" fill={INK} />
      <Ellipse cx="36" cy="47.5" rx="4" ry="2.2" fill="#F5C6D1" />
      <Ellipse cx="64" cy="47.5" rx="4" ry="2.2" fill="#F5C6D1" />
      <Ellipse cx="50" cy="46.5" rx="2.6" ry="1.8" fill={INK} />
      {/* Popsicle */}
      <Path d="M55 57C55 50 67 50 67 57V66H55Z" fill="#EAA599" stroke={INK} strokeWidth="1.8" />
      <Path d="M55 64H67" stroke="#98C2A1" strokeWidth="3.2" />
      <Line x1="61" y1="66" x2="61" y2="75" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </Svg>
  );
}

/** Decorative Conejita Rosa character sticker for empty states & cozy cards. */
export function BunnyStickerIcon({ size = 96 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* Ears */}
      <Ellipse cx="39" cy="23" rx="6.5" ry="16" fill="#F5C6D1" stroke={INK} strokeWidth="2.2" />
      <Ellipse cx="61" cy="23" rx="6.5" ry="16" fill="#F5C6D1" stroke={INK} strokeWidth="2.2" />
      <Ellipse cx="39" cy="24" rx="3" ry="9.5" fill="#FBE2E6" />
      <Ellipse cx="61" cy="24" rx="3" ry="9.5" fill="#FBE2E6" />
      {/* Headphones */}
      <Path d="M27 42C27 25 73 25 73 42" stroke={INK} strokeWidth="2.2" fill="none" />
      <Rect x="21" y="37" width="8.5" height="15" rx="4.2" fill="#F2DEC2" stroke={INK} strokeWidth="1.9" />
      <Rect x="70.5" y="37" width="8.5" height="15" rx="4.2" fill="#F2DEC2" stroke={INK} strokeWidth="1.9" />
      {/* Body */}
      <Ellipse cx="50" cy="74" rx="18" ry="17" fill="#F5C6D1" stroke={INK} strokeWidth="2.2" />
      {/* Head */}
      <Ellipse cx="50" cy="49" rx="21" ry="17" fill="#F5C6D1" stroke={INK} strokeWidth="2.2" />
      <Circle cx="42" cy="48" r="2.1" fill={INK} />
      <Circle cx="58" cy="48" r="2.1" fill={INK} />
      <Ellipse cx="37" cy="52" rx="3.8" ry="2" fill="#EAA599" opacity="0.65" />
      <Ellipse cx="63" cy="52" rx="3.8" ry="2" fill="#EAA599" opacity="0.65" />
      <Ellipse cx="50" cy="51" rx="2.2" ry="1.5" fill={INK} />
      {/* Little bow */}
      <Polygon points="50,65 42,61 42,69" fill="#EAA599" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <Polygon points="50,65 58,61 58,69" fill="#EAA599" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <Circle cx="50" cy="65" r="2.2" fill="#FFFBF6" stroke={INK} strokeWidth="1.4" />
    </Svg>
  );
}
