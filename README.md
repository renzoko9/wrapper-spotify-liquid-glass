# Spotify Liquid Glass

Un reproductor de Spotify de escritorio minimalista con estética de vidrio líquido, construido con Tauri + React. La ventana flota siempre encima con un efecto transparente y esmerilado que se adapta al arte del álbum en reproducción.

<div align="center">
  <img src="src/assets/preview.png" alt="Vista completa" width="380" />
  <br/>
  <br/>
  <img src="src/assets/preview-compact.png" alt="Vista compacta" width="380" />
</div>

## Características

- UI de vidrio líquido — el arte del álbum se difumina en el fondo de la ventana en tiempo real
- Vista de reproductor completa y compacta
- Controles de reproducción: play/pausa, siguiente, anterior, aleatorio, repetir
- Barra de progreso y control de volumen
- Barra de título con revelado al pasar el cursor y controles nativos de ventana
- Ventana siempre encima, sin marcos y transparente (380×640)
- OAuth 2.0 de Spotify con PKCE — sin backend requerido

## Stack tecnológico

| Capa                | Tecnología                     |
| ------------------- | ------------------------------ |
| Shell de escritorio | Tauri v2 (Rust)                |
| Frontend            | React 19 + TypeScript          |
| Estilos             | Tailwind CSS v4                |
| Bundler             | Vite                           |
| Estado              | Zustand + TanStack React Query |
| Autenticación       | Spotify Web API — flujo PKCE   |

## Requisitos previos

- [Node.js](https://nodejs.org/) 18+
- [Rust](https://www.rust-lang.org/tools/install) (toolchain estable)
- [Prerrequisitos de Tauri CLI](https://v2.tauri.app/start/prerequisites/) para tu sistema operativo
- Una cuenta de Spotify (gratuita o premium)

## Configuración

### 1. Crear una aplicación en Spotify

1. Ve al [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) y crea una nueva aplicación.
2. En **Redirect URIs**, agrega: `http://127.0.0.1:5173/callback`
3. Copia tu **Client ID**.

### 2. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_SPOTIFY_CLIENT_ID=tu_client_id_aqui
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Ejecutar en desarrollo

```bash
npm run tauri dev
```

### 5. Compilar para producción

```bash
npm run tauri build
```

## Estructura del proyecto

```
src/
├── app.tsx                           # Componente raíz, shell de vidrio
├── core/
│   ├── config/spotify.config.ts      # Endpoints y scopes de la API
│   ├── constants/                    # Claves de storage, rutas de endpoints
│   ├── dto/spotify.dto.ts            # Tipos de respuesta de la API de Spotify
│   ├── services/
│   │   ├── spotify-auth.service.ts   # Flujo OAuth PKCE
│   │   └── spotify-player.service.ts # Llamadas a la API de reproducción
│   └── store/
│       ├── auth.store.ts             # Estado de autenticación (Zustand)
│       └── ui.store.ts               # Estado de la UI
└── ui/
    ├── components/
    │   ├── atoms/                    # Icon, ProgressBar
    │   └── molecules/                # TitleBar, WindowControls, TrackInfo,
    │                                 # PlaybackControls, VolumeControl
    ├── features/
    │   ├── login/                    # Pantalla de inicio de sesión
    │   └── player/                   # PlayerScreen, PlayerWidget, PlayerWidgetCompact
    └── hooks/                        # usePlayback, useUserProfile
src-tauri/
└── src/
    └── lib.rs                        # Configuración de Tauri (ventana transparente en Windows)
```

## Permisos de Spotify (scopes)

La aplicación solicita los siguientes permisos:

| Scope                         | Propósito                                                    |
| ----------------------------- | ------------------------------------------------------------ |
| `user-read-playback-state`    | Leer el estado de reproducción e información del dispositivo |
| `user-modify-playback-state`  | Controlar la reproducción (play, pausa, seek, volumen)       |
| `user-read-currently-playing` | Leer la canción en reproducción actual                       |
| `streaming`                   | Acceso al Web Playback SDK                                   |
| `user-read-private`           | Leer el perfil de usuario                                    |
| `user-read-email`             | Leer el email del usuario                                    |

## Notas

- El control de reproducción requiere una **sesión activa de Spotify** en cualquier dispositivo.
- La API web de Spotify no permite iniciar reproducción desde cero en cuentas gratuitas — se necesita cuenta Premium para control completo de reproducción.
- Los tokens se almacenan en `localStorage` y se refrescan automáticamente antes de expirar.
