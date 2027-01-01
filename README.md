# JARVIS Music

[Deutsch](#deutsch) | [English](#english)

![JARVIS Music – rundes Player-Widget mit Albumcover, Lautstärke und Wiedergabesteuerung](assets/jarvis-music-player.png)

## Deutsch

JARVIS Music ist eine Windows-Desktop-App für den privaten Gebrauch. Sie zeigt die offizielle Website von YouTube Music in einer von JARVIS inspirierten Oberfläche.

**[JARVIS Music für Windows herunterladen (ZIP)](https://pixorafilms.de/downloads/?action=download&file=Jarvis_youtube_music_v1.zip)**

### Update mit `app.asar` installieren

**Erste Installation:** Entpacke die vollständige ZIP-Datei in einen eigenen Ordner und starte `JARVIS Music.exe`.

**Update:** Wenn du eine neue `app.asar` für deine Version von JARVIS Music erhältst, musst du nur diese eine Datei austauschen. Dafür brauchst du kein Node.js.

1. Lade die neue `app.asar` herunter. **Nicht entpacken.**
2. Beende JARVIS Music vollständig. Falls das Symbol im Infobereich der Taskleiste sichtbar ist, klicke mit der rechten Maustaste darauf und wähle **Beenden**.
3. Öffne im Explorer den Ordner mit `JARVIS Music.exe` und darin den Unterordner `resources`.
4. Kopiere die bisherige `app.asar` zur Sicherung in einen anderen Ordner.
5. Kopiere die neue Datei nach `resources` und bestätige das Ersetzen. Sie muss genau `app.asar` heißen, nicht `app (1).asar`.
6. Starte `JARVIS Music.exe` neu. Nutzt du die App auf mehreren PCs, wiederhole die Schritte auf jedem PC.

**Falls die App nicht startet:** Beende JARVIS Music und kopiere deine Sicherung zurück nach `resources\app.asar`. Wenn ein Update auch die EXE ändert, benötigst du das vollständige ZIP-Paket.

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

### Install an `app.asar` update

**First installation:** Extract the full ZIP into its own folder and run `JARVIS Music.exe`.

**Update:** If you receive a new `app.asar` for your version of JARVIS Music, you only need to replace that one file. No Node.js installation is required.

1. Download the new `app.asar`. **Do not extract it.**
2. Quit JARVIS Music completely. If you see its notification area icon, right-click it and select **Beenden**.
3. In File Explorer, open the folder containing `JARVIS Music.exe`, then open `resources`.
4. Back up the existing `app.asar` in a different folder.
5. Copy the new file into `resources` and confirm the replacement. Make sure the filename is exactly `app.asar`, not `app (1).asar`.
6. Restart `JARVIS Music.exe`. If you use the app on multiple PCs, repeat these steps on each one.

**If the app won't start:** Quit JARVIS Music and restore your backup to `resources\app.asar`. If an update also changes the EXE, you need the full ZIP package.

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
