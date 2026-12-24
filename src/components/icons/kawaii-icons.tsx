import { useEffect, useRef } from "react";
import { Animated, Easing, View } from "react-native";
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
import { USE_NATIVE_DRIVER } from "@/lib/use-native-driver";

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

export function HomeHouseIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34">
      {/* Bear ears peeking behind roof */}
      <Circle cx="10.2" cy="10.6" r="3.4" fill="#F2DEC2" stroke={INK} strokeWidth="1.55" />
      <Circle cx="23.8" cy="10.6" r="3.4" fill="#F2DEC2" stroke={INK} strokeWidth="1.55" />
      <Circle cx="10.2" cy="10.6" r="1.5" fill="#EAA599" />
      <Circle cx="23.8" cy="10.6" r="1.5" fill="#EAA599" />
      {/* House body */}
      <Path
        d="M7.5 15.2L17 7.6L26.5 15.2V26.2C26.5 26.8 26 27.2 25.4 27.2H8.6C8 27.2 7.5 26.8 7.5 26.2V15.2Z"
        fill="#FFFBF6"
        stroke={INK}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Roof */}
      <Path
        d="M5.6 15.8L17 6.8L28.4 15.8L26.7 17.3L17 9.6L7.3 17.3Z"
        fill="#EAA599"
        stroke={INK}
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      {/* Bushes on corners */}
      <Path d="M5.8 27.2C5.2 25.4 6.8 24.2 8.2 25.2C8.8 24.4 10 25 9.8 27.2Z" fill="#98C2A1" stroke={INK} strokeWidth="1.2" />
      <Path d="M24.2 27.2C24 25 25.2 24.4 25.8 25.2C27.2 24.2 28.8 25.4 28.2 27.2Z" fill="#98C2A1" stroke={INK} strokeWidth="1.2" />
      {/* Windows & arched door */}
      <Rect x="9.6" y="18.2" width="3.5" height="3.5" rx="0.7" fill="#CFE2EC" stroke={INK} strokeWidth="1.3" />
      <Rect x="20.9" y="18.2" width="3.5" height="3.5" rx="0.7" fill="#CFE2EC" stroke={INK} strokeWidth="1.3" />
      <Path
        d="M14.7 27.2V21.2C14.7 20 15.7 19 17 19C18.3 19 19.3 20 19.3 21.2V27.2Z"
        fill="#D99B78"
        stroke={INK}
        strokeWidth="1.45"
      />
    </Svg>
  );
}

export function SearchLeafIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34">
      {/* Handle */}
      <Line x1="20.5" y1="20.5" x2="27.5" y2="27.5" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
      <Line x1="20.5" y1="20.5" x2="27.5" y2="27.5" stroke="#D19877" strokeWidth="2" strokeLinecap="round" />
      {/* Outer rim & sky blue lens */}
      <Circle cx="14.5" cy="14.5" r="8.8" fill="#C7B8AA" stroke={INK} strokeWidth="1.65" />
      <Circle cx="14.5" cy="14.5" r="6.7" fill="#DAEBF2" stroke={INK} strokeWidth="1.35" />
      <Path d="M10.4 12.6C11 10.6 12.5 9.5 14.5 9.3" stroke="#FFFBF6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* Two-leaf sprout on top-right rim */}
      <Path d="M21.4 9.2L23.5 6.8" stroke={INK} strokeWidth="1.35" strokeLinecap="round" />
      <Path
        d="M23.3 7C21 6.3 20.5 4 22.8 3.3C24 4.3 24 5.8 23.3 7Z"
        fill="#98C2A1"
        stroke={INK}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <Path
        d="M23.6 7.1C26 7.2 27.5 5.6 26.8 3.7C24.8 4 23.8 5.5 23.6 7.1Z"
        fill="#BCE0C4"
        stroke={INK}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function HeadphonesNoteIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34">
      {/* Sage green headband */}
      <Path
        d="M6.8 19.2V15.5C6.8 9.9 11.4 5.3 17 5.3C22.6 5.3 27.2 9.9 27.2 15.5V19.2"
        stroke={INK}
        strokeWidth="4.4"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M6.8 19.2V15.5C6.8 9.9 11.4 5.3 17 5.3C22.6 5.3 27.2 9.9 27.2 15.5V19.2"
        stroke="#A4C9AC"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left & right cozy earcups */}
      <Rect x="4.2" y="16.5" width="4.8" height="9.2" rx="2.4" fill="#F2B8B0" stroke={INK} strokeWidth="1.5" />
      <Rect x="8.6" y="17.8" width="2.3" height="6.6" rx="1.1" fill="#BCE0C4" stroke={INK} strokeWidth="1.2" />
      <Rect x="25" y="16.5" width="4.8" height="9.2" rx="2.4" fill="#F2B8B0" stroke={INK} strokeWidth="1.5" />
      <Rect x="23.1" y="17.8" width="2.3" height="6.6" rx="1.1" fill="#BCE0C4" stroke={INK} strokeWidth="1.2" />
      {/* Double eighth note inside */}
      <Path d="M15.8 23V14.6L21 13.2V21.2" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M15.8 23V14.6L21 13.2V21.2" stroke="#E8B98D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Ellipse cx="14.2" cy="23.3" rx="2.3" ry="1.8" fill="#E8B98D" stroke={INK} strokeWidth="1.35" />
      <Ellipse cx="19.4" cy="21.6" rx="2.3" ry="1.8" fill="#E8B98D" stroke={INK} strokeWidth="1.35" />
    </Svg>
  );
}

export function HeartFlowerIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34">
      {/* Two little green leaves peeking right */}
      <Path d="M24.2 13.8C25.8 11.4 28.4 10.6 29.4 12.2C28.2 14 26.2 14.8 24.2 13.8Z" fill="#98C2A1" stroke={INK} strokeWidth="1.25" />
      <Path d="M24.4 15.8C26.8 14.8 28.8 15.4 28.6 17.2C26.8 17.8 25.2 17.2 24.4 15.8Z" fill="#BCE0C4" stroke={INK} strokeWidth="1.25" />
      {/* Plump coral-pink heart */}
      <Path
        d="M15.4 26.6C15.4 26.6 5 19.9 5 12.5C5 8.8 7.9 6.1 11.2 6.1C13.3 6.1 14.7 7.1 15.4 8.6C16.1 7.1 17.5 6.1 19.6 6.1C22.9 6.1 25.8 8.8 25.8 12.5C25.8 19.9 15.4 26.6 15.4 26.6Z"
        fill="#F4A8B2"
        stroke={INK}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* White highlight */}
      <Path d="M8.6 11.2C8.8 9.6 10 8.6 11.4 8.4" stroke="#FFFBF6" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* 5-petal cream daisy */}
      <Circle cx="23.2" cy="18.2" r="2" fill="#FFFBF6" stroke={INK} strokeWidth="1.2" />
      <Circle cx="26.3" cy="20.4" r="2" fill="#FFFBF6" stroke={INK} strokeWidth="1.2" />
      <Circle cx="25.1" cy="23.9" r="2" fill="#FFFBF6" stroke={INK} strokeWidth="1.2" />
      <Circle cx="21.3" cy="23.9" r="2" fill="#FFFBF6" stroke={INK} strokeWidth="1.2" />
      <Circle cx="20.1" cy="20.4" r="2" fill="#FFFBF6" stroke={INK} strokeWidth="1.2" />
      <Circle cx="23.2" cy="21.4" r="1.9" fill="#F7D388" stroke={INK} strokeWidth="1.15" />
    </Svg>
  );
}

export function BearCassetteIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34">
      <Circle cx="8.2" cy="9.2" r="3.4" fill="#EED2B0" stroke={INK} strokeWidth="1.55" />
      <Circle cx="20.6" cy="9.2" r="3.4" fill="#EED2B0" stroke={INK} strokeWidth="1.55" />
      <Circle cx="8.2" cy="9.2" r="1.5" fill="#F2B8B0" />
      <Circle cx="20.6" cy="9.2" r="1.5" fill="#F2B8B0" />
      <Ellipse cx="14.4" cy="15.2" rx="8.8" ry="7.4" fill="#F4DEC2" stroke={INK} strokeWidth="1.55" />
      <Circle cx="11.2" cy="14.4" r="1.15" fill={INK} />
      <Circle cx="17.6" cy="14.4" r="1.15" fill={INK} />
      <Ellipse cx="9.2" cy="16.4" rx="1.8" ry="1" fill="#F4A8B2" opacity="0.8" />
      <Ellipse cx="19.6" cy="16.4" rx="1.8" ry="1" fill="#F4A8B2" opacity="0.8" />
      <Ellipse cx="14.4" cy="16.1" rx="1.4" ry="0.95" fill={INK} />
      {/* Pastel pink cassette overlapping bottom-right */}
      <Rect x="12.5" y="17.6" width="16.8" height="11" rx="2.3" fill="#EBB1B5" stroke={INK} strokeWidth="1.55" />
      <Rect x="14.6" y="19.5" width="12.6" height="4.2" rx="1" fill="#FFFBF6" stroke={INK} strokeWidth="1.2" />
      <Circle cx="17.6" cy="21.6" r="1.25" fill={INK} />
      <Circle cx="24.2" cy="21.6" r="1.25" fill={INK} />
      <Polygon points="15.4,28.6 17,26 24.8,26 26.4,28.6" fill="#D4959A" stroke={INK} strokeWidth="1.15" />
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
      {/* Subtle warm shadow beneath circle */}
      <Circle cx="24" cy="28.2" r="18.2" fill="#E3D2BF" opacity="0.55" />
      {/* Inner circle background */}
      <Circle cx="24" cy="26.5" r="18.2" fill={active ? "#DFECE2" : "#FFFBF6"} />
      {/* Open-top circle border so the sprout sits cleanly in the gap */}
      <Path
        d="M17.2 9.6A18.2 18.2 0 1 0 30.8 9.6"
        fill="none"
        stroke={INK}
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      {/* Two-leaf sprout emerging from center-top gap */}
      <Path d="M24 13.5V7.5" stroke={INK} strokeWidth="1.55" strokeLinecap="round" />
      <Path
        d="M24 9.5C19.5 9.2 17 6.2 18 3.6C21.2 3.8 23.6 6.2 24 9.5Z"
        fill="#98C2A1"
        stroke={INK}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <Path
        d="M24 9.5C28.5 9.2 31 6.2 30 3.6C26.8 3.8 24.4 6.2 24 9.5Z"
        fill="#BCE0C4"
        stroke={INK}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Shuffle crossing arrows */}
      <Path d="M14 22H17.8C20.2 22 21.5 24.4 23 26.8C24.5 29.2 25.8 31.6 28.2 31.6H32.8" stroke={INK} strokeWidth="1.85" strokeLinecap="round" fill="none" />
      <Path d="M14 31.6H17.8C20.2 31.6 21.5 29.2 23 26.8C24.5 24.4 25.8 22 28.2 22H32.8" stroke={INK} strokeWidth="1.85" strokeLinecap="round" fill="none" />
      <Path d="M30.2 19.6L33.2 22L30.2 24.4" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M30.2 29.2L33.2 31.6L30.2 34" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

export function RepeatFlowerIcon({ size = 46, active = false }: { size?: number; active?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle cx="24" cy="28.2" r="18.2" fill="#E3D2BF" opacity="0.55" />
      <Circle
        cx="24"
        cy="26.5"
        r="18.2"
        fill={active ? "#DFECE2" : "#FFFBF6"}
        stroke={INK}
        strokeWidth="1.85"
      />
      {/* Top repeat curve leading into flower */}
      <Path
        d="M15.2 25.2V23.2C15.2 21 17 19.4 19.4 19.4H28.2"
        stroke={INK}
        strokeWidth="1.85"
        strokeLinecap="round"
        fill="none"
      />
      {/* Bottom repeat curve with left arrowhead */}
      <Path
        d="M32.8 27.6V29.6C32.8 31.8 31 33.4 28.6 33.4H17.2"
        stroke={INK}
        strokeWidth="1.85"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M19.8 30.9L16.6 33.4L19.8 35.9"
        stroke={INK}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* 5-petal pastel pink flower perched cleanly on upper-right curve */}
      <Circle cx="30.6" cy="17.8" r="1.75" fill="#F5C6D1" stroke={INK} strokeWidth="1.1" />
      <Circle cx="33.5" cy="19.8" r="1.75" fill="#F5C6D1" stroke={INK} strokeWidth="1.1" />
      <Circle cx="32.4" cy="23.1" r="1.75" fill="#F5C6D1" stroke={INK} strokeWidth="1.1" />
      <Circle cx="28.8" cy="23.1" r="1.75" fill="#F5C6D1" stroke={INK} strokeWidth="1.1" />
      <Circle cx="27.7" cy="19.8" r="1.75" fill="#F5C6D1" stroke={INK} strokeWidth="1.1" />
      <Circle cx="30.6" cy="20.8" r="1.55" fill="#F7D388" stroke={INK} strokeWidth="1.05" />
    </Svg>
  );
}

export function PrevTrackIcon({ size = 46 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle cx="24" cy="28.2" r="18.2" fill="#E3D2BF" opacity="0.55" />
      <Circle cx="24" cy="26.5" r="18.2" fill="#FFFBF6" stroke={INK} strokeWidth="1.85" />
      <Rect x="16" y="19.7" width="2.4" height="13.6" rx="1.2" fill={INK} />
      <Polygon points="30.5,19.7 20,26.5 30.5,33.3" fill={INK} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    </Svg>
  );
}

export function NextTrackIcon({ size = 46 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Circle cx="24" cy="28.2" r="18.2" fill="#E3D2BF" opacity="0.55" />
      <Circle cx="24" cy="26.5" r="18.2" fill="#FFFBF6" stroke={INK} strokeWidth="1.85" />
      <Polygon points="17.5,19.7 28,26.5 17.5,33.3" fill={INK} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <Rect x="29.6" y="19.7" width="2.4" height="13.6" rx="1.2" fill={INK} />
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

export function MoonIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Path
        d="M16.5 4.2C10.8 4.4 6.2 9 6.2 14.7C6.2 20.5 10.9 25.2 16.7 25.2C18.9 25.2 20.9 24.5 22.6 23.3C18.1 22.9 14.5 19.1 14.5 14.5C14.5 10.3 17.4 6.7 21.3 5.7C19.8 4.7 18.2 4.2 16.5 4.2Z"
        fill="#F7D388"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
        transform="translate(-1.5, -1.7)"
      />
      <Circle cx="19.5" cy="7.5" r="1.4" fill="#F5C6D1" stroke={INK} strokeWidth="0.95" />
      <Circle cx="21.5" cy="12" r="0.9" fill="#F7D388" />
    </Svg>
  );
}

export function SparkleStarIcon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Path
        d="M13 3.2C14.1 8.4 17.6 11.9 22.8 13C17.6 14.1 14.1 17.6 13 22.8C11.9 17.6 8.4 14.1 3.2 13C8.4 11.9 11.9 8.4 13 3.2Z"
        fill="#F7D388"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Circle cx="20.5" cy="5.5" r="1.5" fill="#F5C6D1" stroke={INK} strokeWidth="1" />
      <Circle cx="5.5" cy="20" r="1.2" fill="#98C2A1" stroke={INK} strokeWidth="0.9" />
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

export function HollyIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M14 14C10 9 5 9 4 13C6 15 6 18 4 20C8 20 11 18 14 14Z"
        fill="#9DC2A6"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Path
        d="M14 14C18 9 23 9 24 13C22 15 22 18 24 20C20 20 17 18 14 14Z"
        fill="#A8CBB1"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Circle cx="12.2" cy="14.5" r="2.4" fill="#E37B74" stroke={INK} strokeWidth="1.3" />
      <Circle cx="15.8" cy="14.5" r="2.4" fill="#E37B74" stroke={INK} strokeWidth="1.3" />
      <Circle cx="14" cy="11.8" r="2.4" fill="#EB8F88" stroke={INK} strokeWidth="1.3" />
    </Svg>
  );
}

export function ChristmasTreeIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Rect x="12" y="21.5" width="4" height="3.5" rx="1" fill="#C49A6C" stroke={INK} strokeWidth="1.3" />
      <Path
        d="M14 5L6.5 14H10.5L5.5 21.5H22.5L17.5 14H21.5L14 5Z"
        fill="#8BB896"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Polygon
        points="14,1.6 15,3.7 17.3,4 15.6,5.5 16,7.7 14,6.6 12,7.7 12.4,5.5 10.7,4 13,3.7"
        fill="#F6D776"
        stroke={INK}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="12" r="1.4" fill="#E37B74" />
      <Circle cx="16.2" cy="15.8" r="1.5" fill="#F6D776" />
      <Circle cx="10.5" cy="18.2" r="1.5" fill="#E37B74" />
      <Circle cx="16.8" cy="19" r="1.3" fill="#FFFDF9" />
    </Svg>
  );
}

export function CandyCaneIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M10 11C10 6.5 18 6.5 18 11V23"
        stroke={INK}
        strokeWidth="5.4"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M10 11C10 6.5 18 6.5 18 11V23"
        stroke="#FFFDF9"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M10.3 9.5L12.5 8.2M15.8 7.8L17.8 9.6M16.5 13.5L19.5 15M16.5 18.2L19.5 19.7"
        stroke="#E37B74"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </Svg>
  );
}

const GARLAND_BULBS = [
  { x: 22, y: 11, color: "#E37B74", group: 0 },
  { x: 66, y: 11, color: "#F6D776", group: 1 },
  { x: 112, y: 11, color: "#8BB896", group: 0 },
  { x: 158, y: 11, color: "#E37B74", group: 1 },
  { x: 204, y: 11, color: "#A9D3EA", group: 0 },
  { x: 248, y: 11, color: "#F6D776", group: 1 },
  { x: 294, y: 11, color: "#E37B74", group: 0 },
  { x: 338, y: 11, color: "#8BB896", group: 1 },
];

export function ChristmasGarlandBar() {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    pulse.setValue(0);
    const loop = Animated.loop(
      Animated.timing(pulse, {
        toValue: 2,
        duration: 2400,
        easing: Easing.linear,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const opacityA = pulse.interpolate({ inputRange: [0, 1, 2], outputRange: [0.08, 0.55, 0.08] });
  const opacityB = pulse.interpolate({ inputRange: [0, 1, 2], outputRange: [0.55, 0.08, 0.55] });
  const scaleA = pulse.interpolate({ inputRange: [0, 1, 2], outputRange: [0.8, 1.3, 0.8] });
  const scaleB = pulse.interpolate({ inputRange: [0, 1, 2], outputRange: [1.3, 0.8, 1.3] });

  return (
    <View style={{ width: "100%", height: 28, position: "relative" }}>
      {GARLAND_BULBS.map((bulb, idx) => {
        const isA = bulb.group === 0;
        return (
          <Animated.View
            key={idx}
            pointerEvents="none"
            style={{
              position: "absolute",
              left: `${(bulb.x / 360) * 100}%`,
              top: bulb.y + 4.2,
              width: 22,
              height: 22,
              marginLeft: -11,
              marginTop: -11,
              borderRadius: 11,
              backgroundColor: bulb.color,
              opacity: isA ? opacityA : opacityB,
              transform: [{ scale: isA ? scaleA : scaleB }],
            }}
          />
        );
      })}
      <Svg width="100%" height={28} viewBox="0 0 360 28" preserveAspectRatio="none">
        <Path
          d="M-4 4 Q45 16 90 6 Q135 16 180 6 Q225 16 270 6 Q315 16 364 4"
          stroke="#6B8E72"
          strokeWidth="2.2"
          fill="none"
        />
        {GARLAND_BULBS.map((bulb, idx) => (
          <G key={idx}>
            <Rect x={bulb.x - 1.8} y={bulb.y - 1} width={3.6} height={2.5} rx={0.8} fill={INK} />
            <Circle
              cx={bulb.x}
              cy={bulb.y + 4.2}
              r={3.5}
              fill={bulb.color}
              stroke={INK}
              strokeWidth="1.2"
            />
          </G>
        ))}
      </Svg>
    </View>
  );
}
