# Transparent Chat (Kick & YouTube)

---

## English

Floating, transparent overlay to view **Kick**, **YouTube Live**, and **Twitch** chat on top of other apps (TransparentTwitchChat-style).

The original TransparentTwitchChat is built with **C# (WPF)** and WebView2 and is distributed as a portable `.exe`. This version uses **Electron** to support Kick and YouTube with the same idea.

### Requirements

- Node.js 18+ (LTS recommended)
- Windows (tested on 10/11)

### Install and run

```bash
cd path/to/TransparentChat
npm install
npm start
```

1. Choose platform: **Kick**, **YouTube Live**, or **Twitch**.
2. Enter the **channel username** (Kick/Twitch) or **video ID / stream URL** (YouTube).
3. Adjust width and height if needed.
4. Click **"Open chat window"**.

The chat window is **transparent**: only messages are visible over your desktop or game, ideal for **single-monitor streaming**. It stays on top by default. Drag from the top bar to move it; use the × button to close. In OBS: add "Window Capture" and select the chat window for the overlay.

### Screenshots

| Kick | Twitch | YouTube Live |
|------|--------|--------------|
| ![Kick chat overlay](capturakick.png) | ![Twitch chat overlay](capturatwitch.png) | ![YouTube Live chat overlay](capturayoutube.png) |

*Chat overlay in action: Kick, Twitch, and YouTube Live (transparent over game/desktop).*

### Build the .exe (portable)

```bash
npm run build
```

The portable executable is created in `dist/`, e.g.  
`TransparentChat-Kick-YouTube-1.0.0-Portable.exe`.

To also build the NSIS installer:

```bash
npm run build:installer
```

### Notes

- **YouTube Live**: uses the official chat embed URL (`embed_domain=localhost`). If YouTube restricts this later, another integration may be needed.
- **Kick**: loads the channel chat page (`https://kick.com/USERNAME/chatroom`). Changes to Kick’s site may require updates.
- **Twitch**: uses the official chat popout, same concept as the original TransparentTwitchChat.

### Project structure

- `main.js` – Electron logic, transparent window, chat URLs.
- `config.html` – Settings window (platform, channel, size).
- `i18n.js` – English and Spanish strings.
- `package.json` – Dependencies and build scripts.

**Language:** The app and README support **English** and **Español**. Use the "Language" dropdown in the settings window.

---

## Español

Ventana flotante y transparente para ver el chat de **Kick**, **YouTube Live** y **Twitch** encima del resto de aplicaciones (estilo TransparentTwitchChat).

El original TransparentTwitchChat está hecho en **C# (WPF)** con WebView2 y se distribuye como `.exe` portable. Esta versión está hecha en **Electron** para poder soportar Kick y YouTube con el mismo concepto.

### Requisitos

- Node.js 18+ (recomendado LTS)
- Windows (probado en 10/11)

### Instalación y uso

```bash
cd ruta/a/TransparentChat
npm install
npm start
```

1. Elige la plataforma: **Kick**, **YouTube Live** o **Twitch**.
2. Introduce el **usuario del canal** (Kick/Twitch) o el **ID del vídeo / URL del directo** (YouTube).
3. Ajusta ancho y alto si quieres.
4. Pulsa **"Abrir ventana de chat"**.

La ventana del chat es **transparente**: solo se ven los mensajes sobre el escritorio o el juego, ideal para **stream con un solo monitor**. Va siempre encima por defecto (ventana fija). Arrastra desde la barrita superior para moverla; el botón × la cierra. En OBS: añade "Captura de ventana" y elige la ventana del chat para el overlay.

### Capturas de pantalla

| Kick | Twitch | YouTube Live |
|------|--------|--------------|
| ![Chat overlay Kick](capturakick.png) | ![Chat overlay Twitch](capturatwitch.png) | ![Chat overlay YouTube Live](capturayoutube.png) |

*Ventana de chat en uso: Kick, Twitch y YouTube Live (transparente sobre el juego/escritorio).*

### Generar el .exe (portable)

```bash
npm run build
```

El ejecutable portable se genera en `dist/` con un nombre tipo:  
`TransparentChat-Kick-YouTube-1.0.0-Portable.exe`.

Para construir también el instalador NSIS:

```bash
npm run build:installer
```

### Notas

- **YouTube Live**: usa la URL oficial de embed del chat (`embed_domain=localhost`). Si YouTube la bloquea en el futuro, puede que haya que usar otra forma de integración.
- **Kick**: carga la página del chat del canal (`https://kick.com/USUARIO/chatroom`). Si Kick cambia la estructura de la web, podría requerir ajustes.
- **Twitch**: usa el popout oficial del chat, igual que el concepto del TransparentTwitchChat original.

### Estructura del proyecto

- `main.js` – Lógica de Electron, ventana transparente y URLs de chat.
- `config.html` – Ventana de configuración (plataforma, canal, tamaño).
- `i18n.js` – Textos en inglés y español.
- `package.json` – Dependencias y scripts de build.

**Idioma:** La app y este README están en **inglés** y **español**. Usa el desplegable "Idioma" en la ventana de configuración.
