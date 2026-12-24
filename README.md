# Spinkify

Aplicación Android personal construida con Expo SDK 54, React Native 0.81.5, TypeScript y `expo-router` (`src/app`), siguiendo la estructura base del proyecto plantilla.

## Requisitos

- Node 20+
- Cuenta Expo (solo para compilar el APK con EAS)

## Desarrollo (Windows / PowerShell)

```powershell
cd e:\jc\personal\spinkify
npm install
npx expo start
```

## APK interno (EAS)

La primera vez, vincula el proyecto en Expo:

```powershell
npx eas-cli login
npx eas-cli init
```

Luego genera el APK de distribución interna:

```powershell
npx eas-cli build --platform android --profile preview
```

El perfil `preview` en `eas.json` genera un **APK** directo (no AAB). También hay un workflow en `.github/workflows/release-apk.yml` para compilar y publicar `Spinkify.apk` en GitHub Releases.

## Estructura

```
src/app/          rutas (expo-router, tabs y pantallas)
src/components/   UI reutilizable (layout, sheets, diálogos, esqueletos)
src/hooks/        hooks por pantalla/estado
src/lib/          tema, contexto del dock, almacenamiento, SQLite y utilidades
plugins/          config plugins de Expo / Gradle
scripts/          utilidades de desarrollo y release APK
assets/           iconos y splash de la app
```
