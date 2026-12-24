import { useMemo, useRef, useState } from "react";
import { PanResponder, StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";
import { BearThumbIcon } from "@/components/icons/kawaii-icons";
import { colors, fonts } from "@/lib/theme";
import { triggerSelectionUiHaptic } from "@/lib/ui-haptics";

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function BearSeekBar({
  currentTime,
  duration,
  onSeek,
}: {
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
}) {
  const [trackWidth, setTrackWidth] = useState(280);
  const [scrubbingRatio, setScrubbingRatio] = useState<number | null>(null);
  const widthRef = useRef(280);
  const durationRef = useRef(duration);
  durationRef.current = duration;

  const liveRatio =
    scrubbingRatio !== null
      ? scrubbingRatio
      : duration > 0
        ? Math.min(1, Math.max(0, currentTime / duration))
        : 0;

  const ratioFromX = (x: number) => {
    const w = Math.max(1, widthRef.current);
    return Math.min(1, Math.max(0, x / w));
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (event) => {
          triggerSelectionUiHaptic();
          setScrubbingRatio(ratioFromX(event.nativeEvent.locationX));
        },
        onPanResponderMove: (event) => {
          setScrubbingRatio(ratioFromX(event.nativeEvent.locationX));
        },
        onPanResponderRelease: (event) => {
          const finalRatio = ratioFromX(event.nativeEvent.locationX);
          setScrubbingRatio(null);
          if (durationRef.current > 0) {
            onSeek(finalRatio * durationRef.current);
          }
        },
        onPanResponderTerminate: () => {
          setScrubbingRatio(null);
        },
      }),
    [onSeek],
  );

  const onLayout = (event: LayoutChangeEvent) => {
    const w = event.nativeEvent.layout.width;
    if (w > 0) {
      widthRef.current = w;
      setTrackWidth(w);
    }
  };

  const thumbSize = 30;
  const thumbLeft = Math.max(
    0,
    Math.min(trackWidth - thumbSize, liveRatio * trackWidth - thumbSize / 2),
  );
  const displayedTime =
    scrubbingRatio !== null && duration > 0 ? scrubbingRatio * duration : currentTime;

  return (
    <View style={styles.wrap}>
      <View style={styles.touchArea} onLayout={onLayout} {...panResponder.panHandlers}>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${Math.round(liveRatio * 1000) / 10}%` }]} />
        </View>
        <View pointerEvents="none" style={[styles.thumbWrap, { left: thumbLeft }]}>
          <BearThumbIcon size={thumbSize} />
        </View>
      </View>
      <View style={styles.timesRow}>
        <Text style={styles.timeText}>{formatClock(displayedTime)}</Text>
        <Text style={styles.timeText}>{formatClock(duration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 4,
  },
  touchArea: {
    height: 32,
    justifyContent: "center",
    position: "relative",
  },
  track: {
    height: 9,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: colors.sage,
    borderRadius: 999,
  },
  thumbWrap: {
    position: "absolute",
    top: 1,
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  timesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timeText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    color: colors.taupe,
  },
});
