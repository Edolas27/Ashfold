# ASHFOLD – Das Erbe der Aschewanderer

Top-down-Abenteuer im Stil klassischer 16-Bit-Spiele. Über dem Tal von Ashfold steigt Rauch auf: Die sieben Siegel, die den Aschekönig Malgrim bannen, sind gebrochen. Kael zieht los, um sie neu zu entzünden, und erfährt dabei, was vor dreihundert Jahren wirklich geschah.

**Spielen:** https://edolas27.github.io/Ashfold/
**Musik anhören:** https://edolas27.github.io/Ashfold/Musik.html

Läuft im Browser auf PC und Handy, ohne Installation. Auf dem Handy lässt sich die Seite als App zum Startbildschirm hinzufügen; danach startet sie auch ohne Netz.

## Inhalt

- 28 Oberwelt-Bildschirme in sechs Gebieten: Tal, Flüsterwald, Moor, Schlackeberge, Frostkamm und Gläserne Ebene
- 7 Dungeons mit 62 Räumen: Ruine, Versunkene Mühle, Glühwurmhöhlen, Schlackeschmiede, Frostbau, Sternwarte und Aschethron
- 7 Bosse, die im Lauf des Spiels härter werden und in Raserei geraten
- Schwert, Bogen, Bomben, Enterhaken, Feuerstab und weiteres Zubehör, dazu drei Rüstungsstufen und die Morgenklinge
- Rätsel mit Schiebesteinen, Kristallschaltern, Licht, Eis und Schatten; wer festhängt, bekommt auf Wunsch einen Tipp
- Eine Geschichte mit Nebenfiguren, Tagebuchseiten an sieben Gräbern, Erlass-Tafeln und einem versteckten Ort
- Herzteile, Quellen, Glutaltäre, Angeln, ein Notizbuch und eine Karte
- 42 eigene Musikstücke, im Browser erzeugt
- Drei Spielstände, die sich als Datei oder Code sichern und auf ein anderes Gerät übertragen lassen

## Steuerung

| | PC | Handy |
|---|---|---|
| Bewegen | WASD oder Pfeiltasten | Stick |
| Schwert, ansprechen, wählen | Linksklick, J oder Leertaste | A |
| Gegenstand benutzen | Rechtsklick oder K | B |
| Gegenstand wechseln | Q | ⇄ |
| Pausemenü | Tab oder Enter | Pause-Knopf |
| Notizbuch, Einstellungen | N und E im Pausemenü | im Pausemenü antippen |
| Tipp im Dungeon | H | antippen |
| Musik an/aus, Vollbild | M, F | Vollbild-Knopf |

Die vollständige Liste steht im Spiel unter Einstellungen, Reiter «Steuerung».

## Aufbau

Das ganze Spiel steckt in einer einzigen Datei (`index.html`), ohne externe Abhängigkeiten. `build.py` setzt sie aus den Dateien in `src/` zusammen.

- `AUFBAU.md`: welche Quelldatei was enthält und was sie erweitert
- `PLAN.md`: Verlauf aller Wünsche und Änderungen
- `vorschlaege/`: Python-Skripte, mit denen die Pixelbilder gezeichnet wurden, und Prüfwerkzeuge
- `Vorschau/`: Bilder aus der Entwicklung

---
Programmierung: Kowalski und Claude
