import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import { isRunningInExpoGo } from "expo";
import * as Notifications from "expo-notifications";
import {
  applyOtaUpdate,
  getOtaInfo,
  isApkNotification,
  isOtaNotification,
  prefetchOtaUpdate,
  type OtaInfo,
} from "@/lib/ota/apply-update";
import { fetchRemoteApk, isRemoteApkNewer, type RemoteApk } from "@/lib/ota/github-apk";
import { downloadAndInstallApk } from "@/lib/ota/install-apk";

const NOTICES_KEY = "spinkify.notices.v1";
const PUSH_TOKEN_KEY = "spinkify.push-token.v1";
const OTA_CHANNEL = "ota";

export type NoticeKind = "ota" | "apk" | "push" | "info";

export type InboxNotice = {
  id: string;
  kind: NoticeKind;
  title: string;
  body: string;
  createdAt: number;
  read: boolean;
};

type OtaContextValue = {
  buildLabel: string;
  otaInfo: OtaInfo;
  remoteApk: RemoteApk | null;
  hasNewApk: boolean;
  checking: boolean;
  applyingOta: boolean;
  apkProgress: number | null;
  pushToken: string | null;
  pushStatus: string | null;
  notices: InboxNotice[];
  unreadCount: number;
  checkForUpdates: (notifyIfNew?: boolean) => Promise<void>;
  refreshPushToken: () => Promise<void>;
  applyOta: () => Promise<boolean>;
  installApk: () => void;
  markAllRead: () => void;
  clearNotices: () => void;
};

const OtaContext = createContext<OtaContextValue | null>(null);

if (Platform.OS !== "web") {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

function localBuildIdentity() {
  const version = Constants.expoConfig?.version ?? "0.1.1";
  const codeRaw = Constants.nativeBuildVersion ?? Constants.expoConfig?.android?.versionCode;
  const code = codeRaw != null && /^\d+$/.test(String(codeRaw)) ? Number(codeRaw) : null;
  return { version, code, label: code ? `${version} (${code})` : version };
}

function projectId(): string | undefined {
  return Constants.easConfig?.projectId ?? Constants.expoConfig?.extra?.eas?.projectId;
}

export function OtaProvider({ children }: { children: ReactNode }) {
  const identity = useMemo(() => localBuildIdentity(), []);
  const [otaInfo, setOtaInfo] = useState<OtaInfo>({
    supported: false,
    available: false,
    channel: null,
    updateId: null,
  });
  const [remoteApk, setRemoteApk] = useState<RemoteApk | null>(null);
  const [checking, setChecking] = useState(false);
  const [applyingOta, setApplyingOta] = useState(false);
  const [apkProgress, setApkProgress] = useState<number | null>(null);
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [pushStatus, setPushStatus] = useState<string | null>(null);
  const [notices, setNotices] = useState<InboxNotice[]>([]);

  const persistNotices = useCallback((next: InboxNotice[]) => {
    void AsyncStorage.setItem(NOTICES_KEY, JSON.stringify(next));
  }, []);

  const pushNotice = useCallback(
    (notice: Omit<InboxNotice, "createdAt" | "read">) => {
      setNotices((prev) => {
        if (prev.some((n) => n.id === notice.id)) return prev;
        const next: InboxNotice[] = [
          { ...notice, createdAt: Date.now(), read: false },
          ...prev,
        ].slice(0, 25);
        persistNotices(next);
        return next;
      });
    },
    [persistNotices],
  );

  const refreshPushToken = useCallback(async () => {
    if (Platform.OS === "web" || isRunningInExpoGo()) return;
    try {
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync(OTA_CHANNEL, {
          name: "Actualizaciones Spinkify",
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 160, 80, 160],
          lightColor: "#A8CBB1",
          lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
        }).catch(() => {});
      }
      const current = await Notifications.getPermissionsAsync();
      let status = current.status;
      let canAskAgain = current.canAskAgain;
      if (status !== "granted") {
        const req = await Notifications.requestPermissionsAsync();
        status = req.status;
        canAskAgain = req.canAskAgain;
      }
      if (status !== "granted") {
        setPushStatus(
          canAskAgain
            ? "Permiso de notificaciones pendiente. Pulsa Reintentar para activarlo."
            : "Notificaciones bloqueadas en el móvil. Ábrelo en Ajustes.",
        );
        return;
      }
      const id = projectId();
      if (!id) {
        setPushStatus("Falta projectId de EAS.");
        return;
      }
      const tok = (await Notifications.getExpoPushTokenAsync({ projectId: id })).data;
      if (tok) {
        setPushToken(tok);
        setPushStatus(null);
        void AsyncStorage.setItem(PUSH_TOKEN_KEY, tok);
      } else {
        setPushStatus("Expo devolvió un token vacío. Reintenta con internet.");
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      setPushStatus(`No se pudo obtener token (${msg}).`);
    }
  }, []);

  const checkForUpdates = useCallback(
    async (notifyIfNew = false) => {
      setChecking(true);
      try {
        const [nextOta, nextRemote] = await Promise.all([
          getOtaInfo(),
          fetchRemoteApk().catch(() => null),
        ]);
        setOtaInfo(nextOta);
        setRemoteApk(nextRemote);

        if (nextOta.available) {
          const id = `ota:${nextOta.updateId || nextOta.channel || "latest"}`;
          pushNotice({
            id,
            kind: "ota",
            title: "Actualización OTA descargándose",
            body: "Hay mejoras nuevas listas. Pulsa «Aplicar actualización OTA» para reiniciar con ellas.",
          });
          void prefetchOtaUpdate();
          if (notifyIfNew && Platform.OS === "android" && !isRunningInExpoGo()) {
            void Notifications.scheduleNotificationAsync({
              content: {
                title: "Spinkify tiene una actualización",
                body: "Se está descargando en segundo plano. Toca para aplicarla.",
                data: { ota: true },
              },
              trigger: null,
            }).catch(() => {});
          }
        }

        if (nextRemote && isRemoteApkNewer(nextRemote, identity.version, identity.code)) {
          const id = `apk:${nextRemote.version}:${nextRemote.versionCode ?? 0}`;
          pushNotice({
            id,
            kind: "apk",
            title: `Nueva APK ${nextRemote.version} disponible`,
            body: "Hay cambios nativos que requieren instalar la nueva APK desde la campanita.",
          });
          if (notifyIfNew && Platform.OS === "android" && !isRunningInExpoGo()) {
            void Notifications.scheduleNotificationAsync({
              content: {
                title: `Nueva APK Spinkify ${nextRemote.version}`,
                body: "Requiere actualizar la APK. Toca para descargar e instalar.",
                data: { apk: true },
              },
              trigger: null,
            }).catch(() => {});
          }
        }

        if (!pushToken && !notifyIfNew) {
          await refreshPushToken();
        }
      } finally {
        setChecking(false);
      }
    },
    [identity.code, identity.version, pushNotice, pushToken, refreshPushToken],
  );

  useEffect(() => {
    let cancelled = false;
    void AsyncStorage.getItem(NOTICES_KEY).then((raw) => {
      if (!raw || cancelled) return;
      try {
        const parsed = JSON.parse(raw) as InboxNotice[];
        if (Array.isArray(parsed)) setNotices(parsed);
      } catch {
        // Ignore corrupt notices cache.
      }
    });
    void AsyncStorage.getItem(PUSH_TOKEN_KEY).then((tok) => {
      if (tok && !cancelled) setPushToken(tok);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (Platform.OS === "web" || isRunningInExpoGo()) return;
    let cancelled = false;

    const handleNotificationData = (data: Record<string, unknown> | undefined) => {
      if (isApkNotification(data)) {
        void downloadAndInstallApk();
        return;
      }
      if (isOtaNotification(data)) {
        void applyOtaUpdate();
      }
    };

    const recordFromNotification = (notification: Notifications.Notification) => {
      const content = notification.request.content;
      const data = content.data as Record<string, unknown> | undefined;
      pushNotice({
        id: `push:${notification.request.identifier || Date.now()}`,
        kind: isApkNotification(data) ? "apk" : isOtaNotification(data) ? "ota" : "push",
        title: content.title || "Aviso de Spinkify",
        body: content.body || "Tienes una novedad pendiente.",
      });
    };

    const receivedSub = Notifications.addNotificationReceivedListener((notification) => {
      recordFromNotification(notification);
      const data = notification.request.content.data as Record<string, unknown> | undefined;
      if (isOtaNotification(data) || isApkNotification(data)) {
        void checkForUpdates(false);
      }
    });

    const responseSub = Notifications.addNotificationResponseReceivedListener((event) => {
      Notifications.clearLastNotificationResponse();
      recordFromNotification(event.notification);
      handleNotificationData(
        event.notification.request.content.data as Record<string, unknown> | undefined,
      );
    });

    void Notifications.getLastNotificationResponseAsync().then((last) => {
      if (!last || cancelled) return;
      Notifications.clearLastNotificationResponse();
      recordFromNotification(last.notification);
      handleNotificationData(
        last.notification.request.content.data as Record<string, unknown> | undefined,
      );
    });

    void (async () => {
      await refreshPushToken();
      if (!cancelled) {
        await checkForUpdates(true);
      }
    })();

    return () => {
      cancelled = true;
      receivedSub.remove();
      responseSub.remove();
    };
  }, [checkForUpdates, pushNotice, refreshPushToken]);

  const applyOta = useCallback(async () => {
    setApplyingOta(true);
    try {
      return await applyOtaUpdate();
    } finally {
      setApplyingOta(false);
    }
  }, []);

  const installApk = useCallback(() => {
    if (apkProgress != null) return;
    setApkProgress(0);
    void downloadAndInstallApk((ratio) => setApkProgress(ratio)).finally(() =>
      setApkProgress(null),
    );
  }, [apkProgress]);

  const markAllRead = useCallback(() => {
    setNotices((prev) => {
      if (prev.every((n) => n.read)) return prev;
      const next = prev.map((n) => ({ ...n, read: true }));
      persistNotices(next);
      return next;
    });
  }, [persistNotices]);

  const clearNotices = useCallback(() => {
    setNotices([]);
    persistNotices([]);
  }, [persistNotices]);

  const hasNewApk = Boolean(
    remoteApk && isRemoteApkNewer(remoteApk, identity.version, identity.code),
  );
  const unreadCount = notices.filter((n) => !n.read).length;

  const value = useMemo<OtaContextValue>(
    () => ({
      buildLabel: identity.label,
      otaInfo,
      remoteApk,
      hasNewApk,
      checking,
      applyingOta,
      apkProgress,
      pushToken,
      pushStatus,
      notices,
      unreadCount,
      checkForUpdates,
      refreshPushToken,
      applyOta,
      installApk,
      markAllRead,
      clearNotices,
    }),
    [
      apkProgress,
      applyingOta,
      checkForUpdates,
      checking,
      clearNotices,
      hasNewApk,
      identity.label,
      installApk,
      applyOta,
      markAllRead,
      notices,
      otaInfo,
      pushStatus,
      pushToken,
      refreshPushToken,
      remoteApk,
      unreadCount,
    ],
  );

  return <OtaContext.Provider value={value}>{children}</OtaContext.Provider>;
}

export function useOta(): OtaContextValue {
  const ctx = useContext(OtaContext);
  if (!ctx) throw new Error("useOta must be used inside OtaProvider");
  return ctx;
}
