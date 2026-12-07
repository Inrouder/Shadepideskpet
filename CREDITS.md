# Credits und Lizenzen

## Shadepi Deskpet und ShadepiRPG

- **Shadepi (shad3pi)** – Idee, Figuren, Gestaltung und Entwicklung. **Claude und CodexAi** – Unterstützung bei der Umsetzung. [Projektgeschichte](https://github.com/Inrouder/Shadepideskpet/commits/main/) · [Rollen im Abspann von ShadepiRPG](https://github.com/Inrouder/ShadepiRPG/blob/main/docs/see-epilog-v069.md#abspann-nach-nutzervorgabe)
- Die Entwickler übernehmen oder bearbeiten Figuren, Kampfposen, Requisiten, Effekte und UI aus ShadepiRPG. Teile der Grafiken entstanden mit generativer KI anhand von Spielreferenzen. Die Importskripte dokumentieren die Zuordnung. Beide Projekt-Repositories führen keine allgemeine Open-Source-Lizenz für den eigenen Code und die Spielinhalte. [Grafikquellen](https://github.com/Inrouder/ShadepiRPG/blob/main/assets/README.md) · [Arcade-Grafiken](https://github.com/Inrouder/ShadepiRPG/blob/main/assets/arcade/README.md) · [Importskripte](tools/)

## Ton und Musik

- **„Blade of Neon“ von shad3pi**, mit **Suno** erstellt. Die beiden Fassungen `Fight.mp3` und `Boss.mp3` stammen unverändert aus ShadepiRPG. Shadepi hat die Verbreitung beider Titel als Teil des Spiels bestätigt. [Musikzuordnung in ShadepiRPG](https://github.com/Inrouder/ShadepiRPG/blob/main/assets/music/README.md) · [Suno-Nutzungsbedingungen](https://suno.com/terms)
- Alle 30 WAV-Dateien stimmen mit der Fassung von ShadepiRPG vor dem Wechsel zu CC0-Aufnahmen überein. Deskpet liefert die projektspezifisch synthetisierten Klänge aus. [Geprüfte historische Dateien](https://github.com/Inrouder/ShadepiRPG/tree/dd7abbd19ba7b9f75e334524712efd5da11a689d/assets/audio) · [Späterer Wechsel der RPG-Soundquellen](https://github.com/Inrouder/ShadepiRPG/commit/13ab1dcf4449ba49df33eab9662a7e56f605e4b3)

## Schriften

| Schrift | Urheber und Lizenz |
| --- | --- |
| Shadepi Pixel | Bearbeitung von Jersey 10 der Soft Type Project Authors, Copyright 2023. [SIL Open Font License 1.1](app/assets/fonts/OFL-ShadepiPixel-Jersey10.txt) |
| Silkscreen | The Silkscreen Project Authors, Copyright 2001. [SIL Open Font License 1.1](app/assets/fonts/OFL-Silkscreen.txt) |

## Mitgelieferte Software

- **Electron** verwendet die MIT-Lizenz. Die mitgelieferten Komponenten von **Chromium** haben eigene Lizenzen. `LICENSE.electron.txt` und `LICENSES.chromium.html` liegen im Windows-Paket neben der Programmdatei. [Electron](https://github.com/electron/electron) · [Lizenztexte im Build](https://github.com/electron/electron/releases)
- **Koffi**, **electron-updater** und weitere Laufzeitpakete verwenden MIT, ISC, Blue Oak Model License oder die mit `argparse` gelieferte Python-Lizenz. Der vollständige Hinweis führt die Paketversionen und die Texte auf. [Drittanbieter-Hinweise](app/third-party-notices.txt)
- Der Installer und die Portable-EXE verwenden **NSIS**. Die Lizenztexte für die mitgelieferten Installer-Komponenten und Quellcode-Verweise für StdUtils und Nsis7z sind in den Drittanbieter-Hinweisen enthalten. Der Autor kennzeichnet WinShell im Installer als Freeware. [NSIS](https://nsis.sourceforge.io/License) · [WinShell](https://nsis.sourceforge.io/WinShell_plug-in) · [Drittanbieter-Hinweise](app/third-party-notices.txt)

## Externe Nachrichtenquellen

Die Gaming-News rufen RSS- und Atom-Feeds direkt vom Rechner der Spieler ab. Die App zeigt den Quellennamen und verlinkt auf den Artikel. Titel und gekürzte Vorschautexte stammen von den jeweiligen Anbietern und folgen deren Nutzungsbedingungen. Die Quellen sind im News-Modul aufgeführt. [Feed-Liste](main/news.js)
