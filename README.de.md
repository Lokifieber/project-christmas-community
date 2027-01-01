# Project Christmas · Community Edition

Zwei interaktive Weihnachtsgeschenke zum Personalisieren. **The Magic Gift** führt durch eine verschneite Weihnachtswelt, einen Brief und ein Geschenk. **Family Edition** öffnet einen versiegelten Umschlag und eine animierte Klappkarte. Beide Oberflächen funktionieren auf Desktop und Smartphone und unterstützen reduzierte Bewegung.

[English](README.md) · [Sicherheit](SECURITY.md) · [Änderungen](CHANGELOG.md) · [Fremdlizenzen](THIRD_PARTY_NOTICES.md)

| The Magic Gift | Family Edition |
| --- | --- |
| ![Verschneites Haus und versiegelter Brief auf dem Desktop](docs/magic-desktop.png) | ![Geöffnete Weihnachtskarte auf dem Desktop](docs/family-desktop.png) |
| [Smartphone-Vorschau](docs/magic-mobile.png) | [Smartphone-Vorschau](docs/family-mobile.png) |

[Klappanimation als GIF ansehen](docs/family-opening.gif)

## Schnellstart

1. Installiere Git und die in [.node-version](.node-version) genannte Node.js-Version. npm ist in Node.js enthalten. Wenn PowerShell die npm-Skripte blockiert, verwende `npm.cmd`.
2. Klone das Projekt und starte den lokalen Demo-Modus.

   ```sh
   git clone https://github.com/LokiFieber/project-christmas-community.git
   cd project-christmas-community
   npm ci
   npm run demo
   ```

3. Öffne [The Magic Gift](http://127.0.0.1:4182/) und die [Familienkarte](http://127.0.0.1:4182/familie/). Der Demo-Modus verwendet festgelegte Beispieldaten, startet sofort und benötigt kein Cloudflare-Konto. Ctrl+C beendet ihn.

## Private Fassung personalisieren

1. Kopiere [.env.example](.env.example) nach `.dev.vars` und setze `COMMUNITY_MODE=private`. Wähle unterschiedliche Passwörter mit mindestens 14 Zeichen und vermeide reine Ziffernfolgen oder sich wiederholende Muster. Erzeuge für jede Sitzung ein eigenes Signing-Secret. Rufe dazu zweimal auf:

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
   ```

2. Kopiere [server/example.json](server/example.json) in eine eigene Datei außerhalb des Repositories. Speichere die bearbeitete Konfiguration einzeilig als `CHRISTMAS_CONFIG` in `.dev.vars`. Das folgende Kommando erzeugt die Zeile aus deiner Datei:

   ```sh
   node -e "console.log(JSON.stringify(JSON.parse(require('node:fs').readFileSync('private-media-config.json','utf8'))))"
   ```

   | Einstellung | Wirkung |
   | --- | --- |
   | `gift.enabled` und `family.enabled` | Mit `false` den jeweiligen Geschenkbereich deaktivieren. |
   | `gift.recipient`, `heading`, `letter`, `signature` | Empfänger, Überschrift, Briefabsätze als Liste und Unterschrift. |
   | `gift.release` | UTC-Zeitpunkt wie `2030-12-24T00:00:00Z`. `null` öffnet die Geschichte direkt nach der Anmeldung. Die Serverzeit entscheidet. |
   | `gift.title` und `description` | Botschaft bei der Geschenkenthüllung ändern. |
   | `family.recipient`, `heading`, `greeting`, `signature`, `postmark` | Umschlag, Deckseite, Gruß und Unterschrift der Klappkarte. Die Karte hat keinen Countdown. |
   | `gift.image`, `gift.music`, `family.image`, `family.music` | Optionale Fotos und Musik pro Bereich aktivieren. |
   | `gift.download` | Optionalen privaten R2-Download aktivieren. |

3. Lege optionale Dateien im ignorierten Verzeichnis `private-media/` ab. Verwende nur die Dateinamen `gift-photo.png`, `gift-music.mp3`, `family-photo.png` und `family-music.mp3`. Entferne Metadaten vor der Nutzung. Ohne Musik bleibt der jeweilige Player ausgeblendet. Ohne Foto zeigt die Familienkarte eine Winterillustration.
4. Starte `npm run dev:limiter` und in einem zweiten Terminal `npm run dev`. In der Wrangler-Ausgabe muss `AUTH_LIMITER` als verbunden angezeigt werden. Öffne die URLs aus dem Schnellstart und melde dich mit dem Passwort des jeweiligen Bereichs an.

## Build, Tests und optionale Veröffentlichung

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run build` erzeugt `dist/` ohne persönliche Medien. `npm run build:private` übernimmt die vorgesehenen privaten Dateien für einen geschützten Build. `npm run preview` startet den vorhandenen Build samt Pages Functions.

1. Wähle ein eigenes Cloudflare-Pages-Projekt und passe `name` in `wrangler.jsonc` an. Verwende `main` als Produktionsbranch und `dist` als Ausgabeverzeichnis. Nutze standardmäßig `npm run build`. Private Mediendateien gehören nur in eine geschützte Build-Umgebung.
2. Für den privaten Betrieb veröffentliche deinen Limiter aus `auth-limiter/wrangler.jsonc` unter einem eigenen Namen mit der SQLite-Migration und hinterlege die Klasse `LoginLimiter` als `AUTH_LIMITER`. Der Name muss mit der Pages-Konfiguration übereinstimmen.
3. Hinterlege unter **Workers & Pages → dein Pages-Projekt → Settings → Variables and Secrets → Production** die vier Zugangswerte als Secrets und die personalisierte Konfiguration als Secret `CHRISTMAS_CONFIG`. Setze `COMMUNITY_MODE=private` und prüfe `COMMUNITY_PRIVATE=enabled`. Für Preview keine Zugangsdaten oder Freigabe setzen. Bei einer Abweichung von `main` `COMMUNITY_PRODUCTION_BRANCH` im Build und in der Laufzeit setzen.
4. Setze **Settings → Runtime → Fail open / closed** vor dem ersten privaten Upload auf **Fail closed** und belasse die Functions-Routen in `public/_routes.json`. Prüfe Produktionsadresse, Deployment-Alias und Preview anonym und anschließend beide Zugänge getrennt.
5. Für einen öffentlichen Demo-Betrieb verwende `COMMUNITY_MODE=demo` und den normalen medienfreien Build. Beispielinhalte sind dabei fest vorgegeben. Die privaten Medien und Downloads bleiben deaktiviert.

### Optionaler Download und Datenschutz

Erstelle für den Download bei Bedarf einen privaten R2-Bucket ohne öffentliche Entwicklungs-URL oder Custom Domain. Binde ihn nur in Produktion als `GIFT_FILES`. Speichere die Datei als `gift.bin` und setze `gift.download=true`. Der Download erfordert die gültige Geschenksitzung und die serverseitige Freigabe. Autorisierte Empfänger können die heruntergeladene Datei weitergeben.

Lege private Texte, Fotos, Songs, Dokumente und Secrets außerhalb öffentlicher Git-Historien ab. Kläre vor der Nutzung die Rechte an Medien, auch bei KI-generiertem Material. Hole die Einwilligung abgebildeter oder aufgenommener Personen ein und entferne EXIF-Daten und eingebettete Medieninformationen. Die Edition wird ohne Songs und Beispieldokumente ausgeliefert. Für eigene Projektbestandteile gilt MIT. Abhängigkeiten und Schriftarten behalten ihre jeweiligen Lizenzen.
