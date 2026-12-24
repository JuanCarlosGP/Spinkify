import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { NativeScrollEvent, NativeSyntheticEvent } from "react-native";
import { usePathname } from "expo-router";

type ChromeContextValue = {
  visible: boolean;
  handleScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  reveal: () => void;
};

const ChromeContext = createContext<ChromeContextValue | null>(null);

export function ChromeProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);
  const lastOffsetY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    setVisible(true);
    lastOffsetY.current = 0;
  }, [pathname]);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const y = event.nativeEvent.contentOffset.y;
      const dy = y - lastOffsetY.current;

      if (y <= 4) {
        setVisible(true);
      } else if (dy > 10) {
        setVisible(false);
      } else if (dy < -10) {
        setVisible(true);
      }

      lastOffsetY.current = y;
    },
    [],
  );

  const reveal = useCallback(() => {
    setVisible(true);
  }, []);

  const value = useMemo<ChromeContextValue>(
    () => ({
      visible,
      handleScroll,
      reveal,
    }),
    [handleScroll, reveal, visible],
  );

  return <ChromeContext.Provider value={value}>{children}</ChromeContext.Provider>;
}

export function useChrome(): ChromeContextValue | null {
  return useContext(ChromeContext);
}
