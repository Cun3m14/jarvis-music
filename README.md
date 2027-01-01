# JARVIS Music

[Deutsch](#deutsch) | [English](#english)

## Deutsch

JARVIS Music ist eine Windows-Desktop-App für den privaten Gebrauch. Sie zeigt die offizielle Website von YouTube Music in einer von JARVIS inspirierten Oberfläche.

**[JARVIS Music für Windows herunterladen (ZIP)](https://pixorafilms.de/downloads/?action=download&file=Jarvis_youtube_music_v1.zip)**

### Voraussetzungen

- Windows 10 oder neuer
- Node.js 20.19+ (oder 22.12+) zum Starten aus dem Quellcode und zum Erstellen des Installationsprogramms

### Aus dem Quellcode starten

```sh
npm install
npm start
```

### Installationsprogramm für Windows erstellen

```sh
npm run build:win
```

Das NSIS-Installationsprogramm findest du im Ordner `dist/`. Unter Linux benötigst du dafür Wine. Mit `npm run build:win:dir` kannst du stattdessen eine portable Version ohne Installationsprogramm im Ordner `dist/win-unpacked` erstellen.

### Wichtige Hinweise

JARVIS Music ist eine unabhängige Benutzeroberfläche und kein offizielles Produkt von Google oder YouTube. Für die Wiedergabe, die Anmeldung, Abonnements und alle Musikinhalte ist weiterhin YouTube Music zuständig. Die App lädt keine Audiodateien herunter, extrahiert keine Audiodaten und leitet den Audiostream nicht über einen Proxy weiter.

Du brauchst eine Internetverbindung und ein Google-Konto für YouTube Music. YouTube legt fest, ob du ein Premium-Abo benötigst und welche Inhalte in deiner Region verfügbar sind.

## English

A private Windows desktop shell with a JARVIS-inspired interface around the official YouTube Music website.

**[Download JARVIS Music for Windows (ZIP)](https://pixorafilms.de/downloads/?action=download&file=Jarvis_youtube_music_v1.zip)**

### Requirements

- Windows 10 or later
- Node.js 20.19+ (or 22.12+)

### Run from source

```sh
npm install
npm start
```

### Build a Windows installer

```sh
npm run build:win
```

The NSIS installer is written to `dist/`. On Linux, building the installer requires Wine; `npm run build:win:dir` creates a portable app folder at `dist/win-unpacked` without an installer.

### Important

JARVIS Music is an independent interface, not an official Google or YouTube product. Playback, account sign-in, subscriptions, and all music content remain provided by YouTube Music. The app does not download, extract, or proxy audio. You need an internet connection and a YouTube/Google account; any Premium or regional requirements are determined by YouTube.
