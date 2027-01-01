# JARVIS Music

A private Windows desktop shell with a JARVIS-inspired interface around the official YouTube Music website.

**[Download JARVIS Music for Windows (ZIP)](https://pixorafilms.de/downloads/?action=download&file=Jarvis_youtube_music_v1.zip)**

## Requirements

- Windows 10 or later
- Node.js 20.19+ (or 22.12+)

## Run from source

```sh
npm install
npm start
```

## Build a Windows installer

```sh
npm run build:win
```

The NSIS installer is written to `dist/`. On Linux, building the installer requires Wine; `npm run build:win:dir` creates a portable app folder at `dist/win-unpacked` without an installer.

## Important

JARVIS Music is an independent interface, not an official Google or YouTube product. Playback, account sign-in, subscriptions, and all music content remain provided by YouTube Music. The app does not download, extract, or proxy audio. You need an internet connection and a YouTube/Google account; any Premium or regional requirements are determined by YouTube.
