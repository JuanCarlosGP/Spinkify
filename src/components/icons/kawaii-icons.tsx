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

export function SunIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="4.6" fill={colors.butter} stroke={INK} strokeWidth="1.6" />
      <Line x1="12" y1="2.5" x2="12" y2="5" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="12" y1="19" x2="12" y2="21.5" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="2.5" y1="12" x2="5" y2="12" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="19" y1="12" x2="21.5" y2="12" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="5.3" y1="5.3" x2="7.1" y2="7.1" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="16.9" y1="16.9" x2="18.7" y2="18.7" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="18.7" y1="5.3" x2="16.9" y2="7.1" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="7.1" y1="16.9" x2="5.3" y2="18.7" stroke={colors.peach} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

export function SproutIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 20V11" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <Path
        d="M12 12C8.2 12 5.5 9.6 5.5 6.3C8.8 6.3 11.7 8.4 12 12Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Path
        d="M12 13C15.8 13 18.5 10.6 18.5 7.3C15.2 7.3 12.3 9.4 12 13Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BellIcon({ size = 22, unread = false }: { size?: number; unread?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M18 15.5V10.5C18 7.2 15.4 4.5 12 4.5C8.6 4.5 6 7.2 6 10.5V15.5L4.5 17.5H19.5L18 15.5Z"
        fill={colors.card}
        stroke={INK}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <Path d="M10 18.5C10.4 19.7 11.1 20.3 12 20.3C12.9 20.3 13.6 19.7 14 18.5" stroke={INK} strokeWidth="1.65" strokeLinecap="round" />
      {unread ? <Circle cx="18.2" cy="5.8" r="3" fill={colors.coral} stroke={colors.cream} strokeWidth="1.2" /> : null}
    </Svg>
  );
}

export function BearAvatarIcon({ size = 38 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Circle cx="20" cy="20" r="18.5" fill={colors.card} stroke={colors.borderStrong} strokeWidth="1.5" />
      <Circle cx="12.5" cy="13.5" r="4" fill={colors.card} stroke={INK} strokeWidth="1.5" />
      <Circle cx="27.5" cy="13.5" r="4" fill={colors.card} stroke={INK} strokeWidth="1.5" />
      <Circle cx="12.5" cy="13.5" r="1.8" fill={colors.peach} />
      <Circle cx="27.5" cy="13.5" r="1.8" fill={colors.peach} />
      <Ellipse cx="20" cy="22" rx="10.5" ry="9" fill={colors.card} stroke={INK} strokeWidth="1.55" />
      <Circle cx="16" cy="21" r="1.25" fill={INK} />
      <Circle cx="24" cy="21" r="1.25" fill={INK} />
      <Ellipse cx="13.6" cy="23.4" rx="2.1" ry="1.2" fill={colors.pink} opacity="0.7" />
      <Ellipse cx="26.4" cy="23.4" rx="2.1" ry="1.2" fill={colors.pink} opacity="0.7" />
      <Ellipse cx="20" cy="23.3" rx="1.6" ry="1.1" fill={INK} />
      <Path d="M18.6 25.3C19.4 26 20.6 26 21.4 25.3" stroke={INK} strokeWidth="1.3" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

export function FlowerIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="6.2" r="3.1" fill={colors.pink} stroke={INK} strokeWidth="1.4" />
      <Circle cx="17.5" cy="10.1" r="3.1" fill={colors.pink} stroke={INK} strokeWidth="1.4" />
      <Circle cx="15.4" cy="16.5" r="3.1" fill={colors.pink} stroke={INK} strokeWidth="1.4" />
      <Circle cx="8.6" cy="16.5" r="3.1" fill={colors.pink} stroke={INK} strokeWidth="1.4" />
      <Circle cx="6.5" cy="10.1" r="3.1" fill={colors.pink} stroke={INK} strokeWidth="1.4" />
      <Circle cx="12" cy="12" r="3" fill={colors.butter} stroke={INK} strokeWidth="1.4" />
    </Svg>
  );
}

export function BearNoteIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Circle cx="7.5" cy="8.5" r="3.1" fill={colors.card} stroke={INK} strokeWidth="1.6" />
      <Circle cx="17.5" cy="8.5" r="3.1" fill={colors.card} stroke={INK} strokeWidth="1.6" />
      <Ellipse cx="12.5" cy="14.5" rx="7.6" ry="6.5" fill={colors.card} stroke={INK} strokeWidth="1.6" />
      <Circle cx="10.1" cy="14" r="1" fill={INK} />
      <Circle cx="14.9" cy="14" r="1" fill={INK} />
      <Ellipse cx="12.5" cy="16" rx="1.2" ry="0.8" fill={INK} />
      <Path d="M20.5 19V11.5L25 10.3V17.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="19" cy="19.5" r="2" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
      <Circle cx="23.5" cy="18" r="2" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function HomeHouseIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M5 12.8L14 5L23 12.8V22.5C23 23.1 22.5 23.5 21.9 23.5H6.1C5.5 23.5 5 23.1 5 22.5V12.8Z"
        fill={colors.creamWarm}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Path
        d="M3.5 13.5L14 4.5L24.5 13.5"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Path
        d="M5.5 12.5L14 5.2L22.5 12.5H5.5Z"
        fill={colors.peach}
      />
      <Rect x="11.3" y="16" width="5.4" height="7.5" rx="2.2" fill={colors.peachSoft} stroke={INK} strokeWidth="1.4" />
    </Svg>
  );
}

export function SearchLeafIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Circle cx="12.2" cy="12.2" r="7.2" fill={colors.sageSoft} stroke={INK} strokeWidth="1.65" />
      <Path d="M12.2 16V10.5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <Path
        d="M12.2 12.2C10 12.2 8.7 10.6 8.8 8.6C10.8 8.6 12.1 10 12.2 12.2Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.25"
      />
      <Path
        d="M12.2 12.8C14.4 12.8 15.7 11.2 15.6 9.2C13.6 9.2 12.3 10.6 12.2 12.8Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.25"
      />
      <Line x1="17.5" y1="17.5" x2="23.2" y2="23.2" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
    </Svg>
  );
}

export function HeadphonesNoteIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M5.5 16.5V14C5.5 9.3 9.3 5.5 14 5.5C18.7 5.5 22.5 9.3 22.5 14V16.5"
        stroke={INK}
        strokeWidth="1.75"
        strokeLinecap="round"
        fill="none"
      />
      <Rect x="4" y="15" width="4.2" height="7.5" rx="2.1" fill={colors.peach} stroke={INK} strokeWidth="1.55" />
      <Rect x="19.8" y="15" width="4.2" height="7.5" rx="2.1" fill={colors.peach} stroke={INK} strokeWidth="1.55" />
      <Path d="M13.8 19.2V12.5L17.4 11.6" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="12.3" cy="19.5" r="2" fill={colors.sage} stroke={INK} strokeWidth="1.4" />
    </Svg>
  );
}

export function HeartFlowerIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Path
        d="M14 23.2C14 23.2 5 17.6 5 11.2C5 8.1 7.4 5.8 10.2 5.8C12 5.8 13.3 6.7 14 8C14.7 6.7 16 5.8 17.8 5.8C20.6 5.8 23 8.1 23 11.2C23 17.6 14 23.2 14 23.2Z"
        fill={colors.pink}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Circle cx="19.2" cy="16.5" r="2" fill={colors.cream} stroke={INK} strokeWidth="1.2" />
      <Circle cx="19.2" cy="16.5" r="0.8" fill={colors.butter} />
    </Svg>
  );
}

export function BearCassetteIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Circle cx="8.2" cy="8.2" r="2.8" fill={colors.peachSoft} stroke={INK} strokeWidth="1.5" />
      <Circle cx="17.8" cy="8.2" r="2.8" fill={colors.peachSoft} stroke={INK} strokeWidth="1.5" />
      <Ellipse cx="13" cy="12.4" rx="6.6" ry="5.2" fill={colors.peachSoft} stroke={INK} strokeWidth="1.5" />
      <Circle cx="10.8" cy="11.9" r="0.9" fill={INK} />
      <Circle cx="15.2" cy="11.9" r="0.9" fill={INK} />
      <Rect x="7.5" y="15" width="14.5" height="9" rx="2.2" fill={colors.peach} stroke={INK} strokeWidth="1.55" />
      <Rect x="9.6" y="16.8" width="10.3" height="3.2" rx="1" fill={colors.cream} stroke={INK} strokeWidth="1.15" />
      <Circle cx="12.2" cy="18.4" r="1" fill={INK} />
      <Circle cx="17.3" cy="18.4" r="1" fill={INK} />
    </Svg>
  );
}

export function MusicNotesMiniIcon({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M9 17V6.5L19 4.5V15" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="7" cy="17.5" r="2.4" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
      <Circle cx="17" cy="15.5" r="2.4" fill={colors.sage} stroke={INK} strokeWidth="1.5" />
    </Svg>
  );
}

export function WatermelonIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M4 16C7 20.5 17 20.5 20 16L12 5L4 16Z" fill={colors.coral} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <Path d="M4 16C7 20.5 17 20.5 20 16" stroke={colors.sageDeep} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Circle cx="10.5" cy="13.5" r="0.8" fill={INK} />
      <Circle cx="13.8" cy="13.2" r="0.8" fill={INK} />
      <Circle cx="12" cy="10.6" r="0.8" fill={INK} />
    </Svg>
  );
}

export function HeartIcon({ size = 24, filled = false }: { size?: number; filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 20.3C12 20.3 4 15.2 4 9.6C4 6.9 6.1 4.8 8.7 4.8C10.3 4.8 11.4 5.6 12 6.7C12.6 5.6 13.7 4.8 15.3 4.8C17.9 4.8 20 6.9 20 9.6C20 15.2 12 20.3 12 20.3Z"
        fill={filled ? colors.pink : "none"}
        stroke={INK}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ShuffleLeafIcon({ size = 24, active = false }: { size?: number; active?: boolean }) {
  const stroke = active ? colors.sageDeep : INK;
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Path d="M3 8H7.8C10.2 8 11.5 10.2 13 13C14.5 15.8 15.8 18 18.2 18H22.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M3 18H7.8C10.2 18 11.5 15.8 13 13C14.5 10.2 15.8 8 18.2 8H22.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M19.8 5.5L22.8 8L19.8 10.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M19.8 15.5L22.8 18L19.8 20.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path
        d="M8.5 7.5C6.5 7 5.5 5 6 3.2C8 3.6 9.2 5.4 8.5 7.5Z"
        fill={colors.sage}
        stroke={INK}
        strokeWidth="1.3"
      />
    </Svg>
  );
}

export function RepeatFlowerIcon({ size = 24, active = false }: { size?: number; active?: boolean }) {
  const stroke = active ? colors.sageDeep : INK;
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Path d="M18.5 6.5H7.5C5.3 6.5 3.5 8.3 3.5 10.5V12" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M7.5 19.5H18.5C20.7 19.5 22.5 17.7 22.5 15.5V14" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Path d="M16.5 4.2L19.2 6.5L16.5 8.8" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M9.5 17.2L6.8 19.5L9.5 21.8" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="12.5" cy="6.2" r="2.1" fill={colors.peach} stroke={INK} strokeWidth="1.2" />
      <Circle cx="12.5" cy="6.2" r="0.7" fill={colors.cream} />
    </Svg>
  );
}

export function PrevTrackIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Line x1="6" y1="6.5" x2="6" y2="19.5" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
      <Polygon points="19.5,6.5 9.5,13 19.5,19.5" fill={colors.peach} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </Svg>
  );
}

export function NextTrackIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Polygon points="6.5,6.5 16.5,13 6.5,19.5" fill={colors.peach} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Line x1="20" y1="6.5" x2="20" y2="19.5" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
    </Svg>
  );
}

export function BearPlayPauseIcon({ playing, size = 72 }: { playing: boolean; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 76 76">
      <Circle cx="21" cy="21" r="10.5" fill={colors.peach} stroke={INK} strokeWidth="2.4" />
      <Circle cx="55" cy="21" r="10.5" fill={colors.peach} stroke={INK} strokeWidth="2.4" />
      <Circle cx="21" cy="21" r="5" fill={colors.peachSoft} />
      <Circle cx="55" cy="21" r="5" fill={colors.peachSoft} />
      <Ellipse cx="38" cy="41" rx="28" ry="25" fill={colors.peach} stroke={INK} strokeWidth="2.4" />
      {playing ? (
        <G>
          <Rect x="29.5" y="31.5" width="5.5" height="19" rx="2.75" fill={colors.card} stroke={INK} strokeWidth="2" />
          <Rect x="41" y="31.5" width="5.5" height="19" rx="2.75" fill={colors.card} stroke={INK} strokeWidth="2" />
        </G>
      ) : (
        <Polygon
          points="32,30 50,41 32,52"
          fill={colors.card}
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}

export function BearThumbIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="9" cy="9.5" r="4" fill={colors.card} stroke={INK} strokeWidth="1.7" />
      <Circle cx="23" cy="9.5" r="4" fill={colors.card} stroke={INK} strokeWidth="1.7" />
      <Ellipse cx="16" cy="17.5" rx="11.5" ry="9.5" fill={colors.card} stroke={INK} strokeWidth="1.7" />
      <Circle cx="12.2" cy="16.5" r="1.3" fill={INK} />
      <Circle cx="19.8" cy="16.5" r="1.3" fill={INK} />
      <Ellipse cx="10" cy="19" rx="2" ry="1.1" fill={colors.pink} />
      <Ellipse cx="22" cy="19" rx="2" ry="1.1" fill={colors.pink} />
      <Ellipse cx="16" cy="18.8" rx="1.6" ry="1.1" fill={INK} />
    </Svg>
  );
}

export function NotebookMusicIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Rect x="6" y="4" width="17" height="20" rx="2.8" fill={colors.peachSoft} stroke={INK} strokeWidth="1.55" />
      <Line x1="4.5" y1="8.5" x2="7.5" y2="8.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <Line x1="4.5" y1="13" x2="7.5" y2="13" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <Line x1="4.5" y1="17.5" x2="7.5" y2="17.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <Path d="M13.5 16.5V10.5L18.5 9.3V15" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="12.2" cy="16.8" r="1.6" fill={colors.sage} stroke={INK} strokeWidth="1.2" />
      <Circle cx="17.2" cy="15.3" r="1.6" fill={colors.peach} stroke={INK} strokeWidth="1.2" />
    </Svg>
  );
}

export function QueueMusicIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Line x1="4" y1="7" x2="14" y2="7" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="4" y1="12" x2="14" y2="12" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="4" y1="17" x2="10" y2="17" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M16.5 17.5V9L20.5 8" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx="14.5" cy="17.8" r="2.2" fill={colors.peach} stroke={INK} strokeWidth="1.5" />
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
