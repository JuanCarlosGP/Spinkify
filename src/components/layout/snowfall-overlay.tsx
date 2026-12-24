import { useEffect, useMemo, useRef } from "react";
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from "react-native";
import { useSettings } from "@/lib/settings/settings-context";
import { USE_NATIVE_DRIVER } from "@/lib/use-native-driver";

type FlakeSpec = {
  xPct: number;
  size: number;
  phase: number;
  opacity: number;
  drift: number;
};

const FLAKES: FlakeSpec[] = [
  { xPct: 0.05, size: 8, phase: 0.0, opacity: 0.9, drift: 12 },
  { xPct: 0.12, size: 6.5, phase: 0.37, opacity: 0.82, drift: -10 },
  { xPct: 0.2, size: 9.5, phase: 0.71, opacity: 0.88, drift: 14 },
  { xPct: 0.28, size: 7, phase: 0.18, opacity: 0.84, drift: -12 },
  { xPct: 0.36, size: 9, phase: 0.54, opacity: 0.9, drift: 12 },
  { xPct: 0.44, size: 6.5, phase: 0.86, opacity: 0.8, drift: -13 },
  { xPct: 0.52, size: 9.5, phase: 0.29, opacity: 0.92, drift: 14 },
  { xPct: 0.6, size: 7, phase: 0.63, opacity: 0.84, drift: -11 },
  { xPct: 0.68, size: 8.5, phase: 0.08, opacity: 0.9, drift: 13 },
  { xPct: 0.76, size: 6.5, phase: 0.46, opacity: 0.82, drift: -12 },
  { xPct: 0.84, size: 9, phase: 0.79, opacity: 0.88, drift: 11 },
  { xPct: 0.92, size: 7.5, phase: 0.24, opacity: 0.86, drift: -11 },
  { xPct: 0.16, size: 7.5, phase: 0.92, opacity: 0.84, drift: 10 },
  { xPct: 0.64, size: 8, phase: 0.41, opacity: 0.86, drift: -12 },
];

function SnowFlake({
  spec,
  master,
  width,
  height,
}: {
  spec: FlakeSpec;
  master: Animated.Value;
  width: number;
  height: number;
}) {
  const progress = useMemo(
    () => Animated.modulo(Animated.add(master, spec.phase), 1),
    [master, spec.phase],
  );

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, height + 20],
  });
  const translateX = progress.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, spec.drift, 0],
  });

  const left = useMemo(() => Math.round(spec.xPct * width), [spec.xPct, width]);

  return (
    <Animated.View
      style={[
        styles.flake,
        {
          left,
          width: spec.size,
          height: spec.size,
          borderRadius: spec.size / 2,
          opacity: spec.opacity,
          transform: [{ translateY }, { translateX }],
        },
      ]}
    />
  );
}

export function SnowfallOverlay() {
  const { settings } = useSettings();
  const { width, height } = useWindowDimensions();
  const master = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!settings.christmasTheme) return;
    master.setValue(0);
    const loop = Animated.loop(
      Animated.timing(master, {
        toValue: 1,
        duration: 7800,
        easing: Easing.linear,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [master, settings.christmasTheme]);

  if (!settings.christmasTheme) return null;

  return (
    <View
      pointerEvents="none"
      style={[
        styles.host,
        Platform.OS === "web" ? ({ position: "fixed" } as object) : null,
      ]}
    >
      {FLAKES.map((flake, idx) => (
        <SnowFlake key={idx} spec={flake} master={master} width={width} height={height} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  host: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 45,
    overflow: "hidden",
  },
  flake: {
    position: "absolute",
    top: 0,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(176, 158, 150, 0.58)",
  },
});
