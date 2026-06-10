# Gochi 🐣

A little virtual pet mobile app. Feed it, play with it, and keep it happy —
it remembers you between visits, and its stats slowly drop while you're away.

Built with plain **HTML/CSS/JavaScript** and wrapped into a native Android/iOS
app with **[Capacitor](https://capacitorjs.com/)** (the modern successor to
PhoneGap/Cordova).

## Project layout

```
gochi/
├── www/                  # The app itself — edit these files
│   ├── index.html        # Screen layout
│   ├── css/style.css     # Styling
│   └── js/app.js         # Pet logic and state
├── capacitor.config.json # Capacitor settings (app name, id)
└── package.json          # Dependencies and scripts
```

## Run it in your browser (quickest way to develop)

```bash
npm install
npm start
```

Then open the printed URL (usually http://localhost:3000). Use your browser's
device toolbar (F12 → phone icon) to preview it at phone size.

## Run it on an Android phone

Prerequisites: [Node.js](https://nodejs.org) and
[Android Studio](https://developer.android.com/studio).

```bash
npm install
npx cap add android      # one-time: generates the native Android project
npm run android          # builds and launches on a connected device/emulator
```

For iOS (requires a Mac with Xcode): `npx cap add ios` then `npm run ios`.

## Ideas to make it yours

- Give your pet a name (ask once, store it in `localStorage`)
- Add more pet stages and moods in `petEmoji()` / `moodText()` in `js/app.js`
- Add sounds, a mini-game, or daily streaks
- Use a Capacitor plugin, e.g. local notifications to remind you to feed it
