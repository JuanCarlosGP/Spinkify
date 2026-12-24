import { Platform, type TextStyle, type ViewStyle } from "react-native";

export const colors = {
  // Warm cream & surface palette
  cream: "#FDF8F0",
  creamWarm: "#FAF3E8",
  card: "#FFFDF9",
  cardSoft: "#FBF5EC",
  void: "#FDF8F0",
  sheet: "#FFFDF9",
  sheetRaised: "#FAF3E8",
  sheetHover: "#F4EADF",

  // Borders
  border: "#E2D2C0",
  borderStrong: "#CBB59D",
  rule: "#E2D2C0",
  ruleLight: "#D7C3AE",

  // Text & hand-drawn ink
  ink: "#4A3428",
  inkSoft: "#6D5649",
  taupe: "#8C7365",
  muted: "#8C7365",

  // Cozy pastel accents
  sage: "#A8CBB1",
  sageSoft: "#DFECE2",
  sageDeep: "#749F80",
  sageText: "#334A3A",
  peach: "#F2D0A4",
  peachSoft: "#FAE8CE",
  pink: "#F4B8C1",
  pinkSoft: "#FBE2E6",
  coral: "#E87A70",
  butter: "#F7DC88",

  // Semantic aliases
  accent: "#A8CBB1",
  accentText: "#4A3428",
  warn: "#E2AD6B",
  danger: "#D97B72",
  ok: "#749F80",
} as const;

export const fonts = {
  sans: Platform.select({ web: "Nunito, system-ui, sans-serif", default: "Nunito_400Regular" }),
  sansMedium: Platform.select({
    web: "Nunito, system-ui, sans-serif",
    default: "Nunito_600SemiBold",
  }),
  sansSemiBold: Platform.select({
    web: "Nunito, system-ui, sans-serif",
    default: "Nunito_600SemiBold",
  }),
  sansBold: Platform.select({
    web: "Nunito, system-ui, sans-serif",
    default: "Nunito_700Bold",
  }),
  sansExtraBold: Platform.select({
    web: "Nunito, system-ui, sans-serif",
    default: "Nunito_800ExtraBold",
  }),
} as const;

export const type = {
  pageTitle: {
    fontFamily: fonts.sansExtraBold,
    fontSize: 27,
    lineHeight: 33,
    letterSpacing: -0.3,
    color: colors.ink,
  } satisfies TextStyle,
  sectionTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 19,
    lineHeight: 25,
    letterSpacing: -0.2,
    color: colors.ink,
  } satisfies TextStyle,
  body: {
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    color: colors.taupe,
  } satisfies TextStyle,
  label: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.7,
    textTransform: "uppercase",
    color: colors.taupe,
  } satisfies TextStyle,
  itemTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
  } satisfies TextStyle,
  meta: {
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 18,
    color: colors.taupe,
  } satisfies TextStyle,
};

export const shadows = {
  card: Platform.select<ViewStyle>({
    web: { boxShadow: "0 4px 16px rgba(140, 115, 101, 0.10)" } as unknown as ViewStyle,
    default: {
      shadowColor: "#8C7365",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 3,
    },
  }) as ViewStyle,
  soft: Platform.select<ViewStyle>({
    web: { boxShadow: "0 2px 10px rgba(140, 115, 101, 0.08)" } as unknown as ViewStyle,
    default: {
      shadowColor: "#8C7365",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 6,
      elevation: 2,
    },
  }) as ViewStyle,
  cover: Platform.select<ViewStyle>({
    web: { boxShadow: "0 10px 26px rgba(74, 52, 40, 0.14)" } as unknown as ViewStyle,
    default: {
      shadowColor: "#4A3428",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.14,
      shadowRadius: 16,
      elevation: 6,
    },
  }) as ViewStyle,
};

export const layout = {
  navHeight: 74,
  miniPlayerHeight: 64,
  miniPlayerGap: 10,
  screenPad: 20,
} as const;
