# Aufbau von Ashfold

Das Spiel ist eine einzige Datei `index.html`. `build.py` hängt dafür alle Dateien aus `src/` in alphabetischer Reihenfolge aneinander.
Spätere Dateien erweitern frühere, indem sie Funktionen umhüllen (`const _f=f; f=function(){…}`). Die Tabelle zeigt, welche Datei was umhüllt.

Regeln für Änderungen:
- Eine Funktion nie ein zweites Mal mit `function name(){}` deklarieren: Es gilt immer nur die letzte, die früheren sind toter Code. Entweder die bestehende ändern oder umhüllen.
- Neue Dateien alphabetisch hinter die Datei legen, deren Funktionen sie umhüllen.
- Vor und nach grösseren Umbauten `snap.py` laufen lassen (Fingerabdruck aller Funktionen und Bildschirme) und vergleichen.

| Datei | Inhalt | umhüllt |
|---|---|---|
| `01-basis.js` | ========================================================= ASHFOLD – Top-down-Abenteuer (Prototyp) Programmierung: Kowalski und Claude ================… |  |
| `02-kacheln-alt.js` | Kacheln (32x32) |  |
| `03-figuren.js` | Sprites |  |
| `04-pflanzen.js` | Pflanzen & Deko (32x32, handgezeichnet) |  |
| `05-natur.js` | Bäume & Steine v2 (Pixel-Generator) |  |
| `06-kacheln.js` | Kacheln v2 (detailliert, kachelbar) |  |
| `07-boss.js` | Panzerkäfer v2 |  |
| `08-objekte.js` | Objekte v2 |  |
| `09-items.js` | Gegenstände v2 |  |
| `10-npcs.js` | Oswin & Alter Mann v2 |  |
| `11-statue.js` | Käfer-Wächter-Statue v2 |  |
| `12-haeuser.js` | Haeuser (96x112 px, handgezeichnet) |  |
| `13-welt.js` | Welt |  |
| `13a-biome.js` | Gebiete (Biome): eigene Kacheln, Licht und Wetter pro Gebiet |  |
| `14-audio.js` | Audio |  |
| `14b-sfx.js` | Eigene Klänge je Aktion (Edo 22:38) |  |
| `15-eingabe.js` | Eingabe |  |
| `16-anzeige.js` | Anzeige |  |
| `17-zustand.js` | Spielzustand |  |
| `18-kollision.js` | Kollision |  |
| `19-dialoge.js` | Dialoge |  |
| `20-logik.js` | Spiellogik |  |
| `20a-etappe2.js` | Etappe 2: Enterhaken, Versunkene Mühle, Nerida |  |
| `20b-dorf.js` | Dorf Ashfold: Häuser und Bewohner |  |
| `20c-etappe3.js` | Etappe 3: Schlammmoor, Glühwurmhöhlen, Bomben, Borvak, Mira |  |
| `20d-etappe4.js` | Etappe 4: Schlackeberge, Schlackeschmiede, Feuerstab, Ignar, Brenna, Tag und Nacht |  |
| `20e-etappe5.js` | Etappe 5a: Frostkamm, Frostbau, Pegasusstiefel, Ysolde |  |
| `20f-etappe5b.js` | Etappe 5b: Gläserne Ebene, Sternwarte, Spiegelschild, Seraphon |  |
| `20g-etappe6.js` | Etappe 6: Aschethron, Morgenklinge, Malgrim, Aldrics Opfer, Tagebuch | QUEST.brenna, QUEST.mira |
| `20h-etappe7.js` | Etappe 7a: drei Speicherplätze, B-Feld, Munition |  |
| `20i-quests.js` | Etappe 7c: Nebenquests | QUEST.mira |
| `20j-nachtrag.js` | Etappe 7d: Nachgeholtes |  |
| `20k-runde2.js` | Runde 2 (19.12.): Fehler, Steuerung, Bosse, Teleporter, Bomben |  |
| `20l-runde2b.js` | Runde 2b: Dorfbewohner detaillierter, Häuser individuell |  |
| `20m-runde2c.js` | Runde 2c: Bosse neu gezeichnet (grösser, epischer) und zusätzliche Angriffe |  |
| `20n-runde2d.js` | Runde 2d: Dungeonräume individueller, neue Rätselräume |  |
| `20o-bosse.js` | Runde 2e: Bosse einzeln neu gezeichnet (ersetzt die Figuren aus 20m) |  |
| `20p-zubehoer.js` | Zubehör zum Anlegen (Stiefel, Halskette, Laterne, Schild) und neue Grafiken |  |
| `20q-runde3b.js` | Runde 3b: Boss-Animationen, einzigartige Fähigkeiten, Drache und Aschenherz neu |  |
| `20r-raetsel.js` | Runde 3e: Tempelrätsel über mehrere Räume ---------------- Ω Kristallschalter (Schwert, Pfeil oder Feuerstab): wechselt im ganzen Tempel rote und blau… | buildMap, drawObj, drawR2, updateR2 |
| `20t-bossneu.js` | Bosse: Figuren aus Edos Blatt (19.12., 20:58), Drache aus vorschlaege/b7.py. Animation über ein Rig: Atmen, Flügelschlag/Haarwehen in Spaltenstreifen,… |  |
| `21-render.js` | Rendering |  |
| `21a-optik.js` | Schönere Abgründe und Geschosse (überschreibt drawShot und drawE4) |  |
| `21b-welt.js` | Runde 3d: eigene Architektur je Dungeon, Tor-Effekte, Glutaltar, Sandstürme, Siegel |  |
| `21c-items.js` | Alle Gegenstände neu gepixelt (Edo 19.12., 21:36). Quelle vorschlaege/items.py + eng.py, als PNG eingebettet; Enterhaken-Zielanzeige | drawEnt, drawObj, drawPlayer, drawR2, drawWarp, ringBell, warpUpdate |
| `22-titel.js` | Titelbildschirm |  |
| `22b-runde4.js` | Runde 4: Belohnungen, Gepäck, Material (Edo 23:04) | QUEST.brenna, buildMap, damageEnemy, drawObj, drawR2, drawWarp, explode, folkTalk, hurtPlayer, invInfo, loadScreen, qMark, r4Update, updateR2, warpUpdate |
| `22c-neuzeichnen.js` | R4n (1) Normale Gegner neu gezeichnet (vorschlaege/gegner.py) |  |
| `22d-bossleiste.js` | Bossleiste (Edo 20.12. 02:03): genau und ohne Flackern, Rahmen im Thema des Dungeons (vorschlaege/bossbar.py) |  |
| `23-cutscenes.js` | Cutscenes |  |
| `23a-ende.js` | Runde 3f: eigene Bossmusik je Boss, Abschied (die Heimkehr steht seit 23.12. in 23zu-stabgang.js) | drawCutUI, drawR2, updateR2 |
| `23b-anfang.js` | Runde 3g: neuer Spielbeginn. Kael erwacht in seiner Hütte, sucht Aldric, der die Geschichte erzählt | CUTS.intro.end, CUTS.prolog.end, drawCutUI, drawR2, talk, updateR2 |
| `23c-szenen.js` | Runde 4g–m: weitere Szenen | QUEST.brenna, drawEnt, drawR2, enterDungeon, giveItem, r4Update, talk |
| `23d-runde5.js` | Runde 5: Zwischengeschichten (Edo 23:53) | damageEnemy, drawEnt, drawPit, drawR2, enterDungeon, evDone, isMini, loadScreen, ofenDraw, qMark, r5Update, updateEnt, updateR2 |
| `23e-seiten.js` | R5i Teil 1 (Edo 19:50/01:01): Tagebuchseiten liegen nicht mehr herum. Jede Seite hat Aldric als Beichte an ein Grab gelegt; der Geist dort gibt sie he… | drawR2, r5Update |
| `23f-herzteile.js` | R5i Teil 2 (Edo 19:50/01:01): Herzteile liegen nicht mehr offen herum. Jede Stelle hat einen Grund: vergraben, Schrein mit Lichterprüfung, bewacht, Ge… | QUEST.mira, _placeExtras, drawR2, explode, folkTalk, loadScreen, qMark, r5Update, tryInteract |
| `23g-bewohner.js` | Bewohner neu gezeichnet (Edo 23:24 / 03:08): jede Figur einzeln, im Stil von Aldric und Oswin (vorschlaege/chibi.py). Aldric, Oswin und Tavin bleiben,… |  |
| `23h-laufen.js` | Rest von Punkt 4 (Edo 23:24): Laufbilder für die Gegner mit nur einem Bild, Krug und Schild sauber neu | r5Update |
| `23i-raetsel2.js` | Punkt 3b (Edo 20.12. 04:14 «Alle einbauen»): je Dungeon ein eigenes Rätsel in einem neuen Nebenraum. Lauf A: Ruine (Schatten) und Mühle (Schleusen) | chestExtra, damageEnemy, drawR2, lightCrystal, r5Update, updateE4 |
| `23j-quelle.js` | Edo 20.12. 11:07 / 11:39: Feenquelle und Rückkehr-Siegel neu. Quelle = grosses Becken mit Feenstatue (40x44), fest, wird aktiv angesprochen und heilt … | drawR2, loadScreen, ofenDraw, r5Update, tryInteract, updateR2 |
| `23k-musik2.js` | Edo 20.12. 12:47: Musik komplett neu. Neues Klangwerk (mehrere Stimmen: Melodie, Bass, Akkordfläche, Arpeggio, Schlagwerk; Hüllkurven, Vibrato, Pulswe… |  |
| `23k-titelmusik.js` | ersetzt durch 23k-musik2.js (Edo 20.12. 12:47: alle Stücke neu) |  |
| `23l-musikspiel.js` | Edo 20.12. 13:40: Musik im Spiel verankert (eigene Stücke für Lager, Kloster; Vareks Motiv und Kampfmusik), Soundeffekte über das neue Klangwerk, Kael… | CUTS.herold1.start, drawPlayer, loadScreen, r5Update, tone, varekNew |
| `23m-itemanim.js` | Edo 20.12. 14:04: Gegenstände sehen im Einsatz genauso aus wie ihr Bild im Inventar. Schwertschwung, Feuerstab und Enterhaken zeichnen jetzt das Item-… | drawHook |
| `23n-mausmenue.js` | Edo 20.12. 14:09: alle Listenmenüs mit der Maus bedienbar (drüberfahren wählt, Klick bestätigt): Händler-/Vogt-/Mira-Menü, Brennas Schmiede, Spielstän… | forgeUpdate, menuUpdate, pauseUpdate, titleUpdate, wallFront |
| `23o-skelett.js` | Edo 20.12. 14:14: Skelette neu gezeichnet (vorschlaege/skelett.py): Skelettkrieger mit Eisenreif, glühenden Augen, Holzschild und rostiger Klinge, zwe… | ofenDraw |
| `23p-raetseloptik.js` | Edo 20.12. 14:33: «die sehen nicht so gut aus. prüfe ob alle neuen rätsel optisch dazupassen» ---------------- Alles, was in den neuen Rätseln noch al… | ofenDraw |
| `23q-bedienung.js` | Edo 20.12. 14:35: Bedienungshinweise passen sich dem Eingabegerät an (hauptsächlich Maus), und das Reisesiegel zeigt kein «J» mehr ---------------- Te… | showMsg |
| `23r-rast.js` | Edo 20.12. 15:15: Besiegte bleiben besiegt, bis du rastest ---------------- Jeder einzelne besiegte Gegner bleibt weg (draussen und im Dungeon, auch i… | continueGame, cutUpdate, drawR2, killEnemy, loadScreen, quelleLohn, updateBombs |
| `23s-bauanker.js` | Edo 20.12. 15:12/15:15: grosse Bauten in die Umgebung einbinden (Punkt 1 und 2) ---------------- 1) Die Bilder bringen keinen eigenen Hintergrund mehr… |  |
| `23t-eintritt.js` | Edo 20.12. 22:39: Dungeon betreten – Kael «teleportiert» nicht mehr in die Tür ---------------- Bisher sprang Kael beim Berühren der Tür an den Türpla… | drawPlayer, enterDungeon |
| `23u-handy.js` | Edo 21.12. 10:22: Handyformat ---------------- Handy quer: das Spiel füllt die ganze Bildhöhe (Breitformat), die Anzeige sitzt kompakt oben in den Sei… | drawHUDWide, titleMenuDraw, titleUpdate |
| `23v-knoepfe.js` | Edo 21.12. 10:28: Joystick und alle Touch-Knöpfe im Stil der Spielgrafik ---------------- Statt halbtransparenter Kreise: Pixelgrafik aus der Palette … |  |
| `23w-angeln.js` | Edo 21.12. 11:09: Angeln neu – richtige Grafik, mehr Spiel, und man fängt wirklich etwas ---------------- Vorher: blauer Balken, Schwimmer, einmal im … | drawR2 |
| `23x-tippen.js` | Edo 21.12. 11:34: «Die Touchflächen sind immer noch nicht gut» ---------------- Auf dem iPhone lagen die Tippflächen neben den gezeichneten Knöpfen (u… |  |
| `23y-makeover.js` | Edo 21.12. 11:55: Makeover für 10 Gegner und 9 Objekte/Gegenstände (vorschlaege/makeover.py) ---------------- Gegner: Schleim, Wolf, Krähe, Irrlicht, … | drawR2 |
| `23z-geschichte.js` | Edo 21.12. 21:36: Geschichte erweitert ---------------- 1) Der Held heisst EMRIK. Die Welt hat den Namen vergessen; Mira deutet ihn an, Aldric spricht… | QUEST.mira, drawScarf, loadScreen, ofenDraw, qMark, tryInteract, updateR2 |
| `23za-feinschliff.js` | Edo 21.12. 22:45: Feinschliff ---------------- Enterhaken neu gezeichnet, Schiebestein auf Druckplatte (der Dorf-Stab ist seit 23.12. entfernt) … | _placeExtras, boxHit, drawObj, drawR2, enterHouse, fairySave, loadScreen, ofenDraw, statueFor, tryInteract, updateEnt |
| `23zb-notizbuch.js` | Edo 21.12. 23:18: Notizbuch im Pausemenü ---------------- Hält fest, was Kael über die Geschichte erfahren hat (Schal, Erlass-Tafeln, Mira, Gräber, Ha… | drawPause, pauseUpdate |
| `23zc-musik3.js` | Edo 22.12. 09:03: Neue Stücke für die neuen Stellen der Geschichte ---------------- schal: Aldric überreicht den Schal. hain: der stille Hain mit dem … | QUEST.mira, loadScreen, schalSzene, tryInteract, updateR2 |
| `23zd-sichern.js` | Edo 22.12. 09:54: Spielstände sichern und übertragen ---------------- Auf dem Titelbild unten links: «Spielstände sichern». Alle drei Stände lassen si… | titleUpdate |
| `23ze-start.js` | Edo 22.12. 09:54: Sauberer Start ---------------- Viele überarbeitete Bilder (Häuser, Gegner, Enterhaken, Rüstung) werden kurz nach dem Laden über die… |  |
| `23zf-raumhilfe.js` | Edo 22.12. 09:54: Raumhilfe ---------------- Wer in einem Dungeon-Raum länger als 75 Sekunden festhängt, bekommt oben rechts ein kleines «Tipp: H» (au… | drawR2, updateR2 |
| `23zg-einstellungen.js` | Edo 22.12. 11:33: Einstellungen ---------------- Lautstärke für Musik und Geräusche getrennt (0 bis 100 %), gespeichert im Browser (wird mit den Spiel… | audioInit, drawPause, pauseUpdate, titleUpdate |
| `23zh-orden.js` | Edo 22.12. 12:56: Der alte Orden. Drei Geister (Ansgar, Edda, Falk), Ordenshalle unter Aldrics Haus (Raum 77,0), Lichtgestalten im Ende, Notizbuchseite «Der Orden». Bilder aus vorschlaege/geister.py und ordenshalle.py, Datei erzeugt von vorschlaege/orden_einbauen.py | qMark, updateQuests, drawEnt, boxHit, ofenDraw, tryInteract, exitDungeon, loadScreen, updateR2, drawR2, notizZeilen, QUEST.geistw |
| `23zi-handy2.js` | Edo 22.12. 17:33: Touch-Steuerung geprüft. Steuerkreuz und Antippen im Pausemenü, Zeilen antippen in Laden, Schmiede und Glutaltar, Schlussbild ohne Tippen-als-A, Fenster auf kleinen Bildschirmen | pauseUpdate |
| `23zj-aldric.js` | Edo 22.12. 20:34: Ausrufezeichen über Aldric, sobald er etwas Neues zu sagen hat (Merker aldGehoert) | qMark, talk |
| `23zk-dichte.js` | Edo 22.12. 20:50: Obergrenze für gewöhnliche Gegner (Moor 3, Wald 4, Ruine 4 pro Feld/Raum), wählt reihum je eine Art | loadScreen |
| `23zl-mira.js` | Edo 22.12. 21:31: Mira zieht nach der ersten Schatzkarte vor ihre Kartenstube am Dorfplatz; Zettel im Moor, Hinweis von Aldric, Notizbuch | loadScreen, QUEST.mira, qMark, boxHit, ofenDraw, tryInteract, talk, notizZeilen |
| `23zm-klosterlampe.js` | Edo 22.12. 21:35: Bilder der Gebetslampen im Klosterhof (an/aus); gezeichnet in 23d-runde5.js | – |
| `23zn-ende.js` | Edo 22.12. 22:39: Abschied und Heimkehr warten bei jeder Textzeile auf einen Tastendruck; Aldric sichtbar, letzte Worte, Stab an seiner Stelle; echte Spielzeit (S.flags.zeit) | cutUpdate, drawCutUI, CUTS.abschied, CUTS.heimkehr, drawR2, newGame, update |
| `23zo-tuer.js` | Edo 22.12. 22:57: Hauseintritt (Kael über dem Hausbild), freier Landeplatz beim Raumwechsel im Dungeon, Sicherheitsnetz gegen Feststecken | drawPlayer, drawR2, edge, updateR2 |
| `23zp-weltkarte.js` | Edo 23.12. 10:33: Miras grosser Kartentisch in der Kartenstube (72,0), aus den echten Oberwelt-Bildschirmen gezeichnet; erledigte Tore durchgestrichen. Erzeugt von vorschlaege/weltkarte_einbauen.py | boxHit, ofenDraw, tryInteract |
| `23zq-tausch.js` | Edo 23.12. 10:54: Tauschkette «Das Erbstück» (acht Schritte, S.flags.tausch), Schalnadel (S.flags.nadel), Notizbuch, Anzeige in der Pause. Erzeugt von vorschlaege/tausch_einbauen.py | folkTalk, qMark, notizZeilen, drawPlayer |
| `23zr-zeichen.js` | Edo 23.12. 11:10: Farbe der Zeichen über den Köpfen, Gelb = Hauptgeschichte, Grün = Nebenaufträge (qHaupt, qFarbe; gezeichnet in 21c-items.js) | – |
| `23zs-gesichter.js` | Edo 23.12. 12:30: Gesichter in Gesprächen (37 Brustbilder, links neben dem Text; Sprecher aus talk oder «NAME: » am Seitenanfang). Erzeugt von vorschlaege/gesichter_einbauen.py | talk, showMsg, drawDialog (neu, alte Fassung in 21-render.js entfernt) |
| `23zt-stab.js` | Edo 23.12. 13:23: Aldrics Stab am Ende mit grünem Kristall in Goldfassung wie in seiner Hand (ersetzt das Bild STAB). Erzeugt von vorschlaege/aldricstab.py | – |
| `23zu-stabgang.js` | Edo 23.12. 13:38: die ganze Heimkehr-Szene (Dorfplatz, dann stiller Hain: Kael stellt Aldrics Stab neben Emriks Stein). Nach dem Ende steht der Stab im Hain | CUTS.heimkehr (hier definiert), ofenDraw, boxHit, tryInteract, notizZeilen |
| `23zv-einrichtung.js` | Edo 23.12. 16:23–19:28: Inneneinrichtung aller Häuser und des Ladens (Schmiede 70, Gasthaus 71, Kartenstube 72, Bäckerei 73, Bauernhof 74, Kaels Hütte 75, Aldrics Haus 76, Laden). Je Raum ein Bild über den Innenraum, feste Flächen, Ansehtexte, Lichter; alte Möbelkacheln und Teppiche fallen weg. Erzeugt von vorschlaege/einrichten.py (Aufbau Schmiede/Gasthaus) + einrichten2.py (Bilder mit eng.py wie Sägewerk/Hochofen, übrige Räume, Teppiche) + einrichten_einbauen.py | boxHit, ofenDraw, collectLights, tryInteract; setzt DUN[k].rows und SHOP.rows |
| `23zw-truhen.js` | Edo 23.12. 19:47–20:05: Truhen neu, drei Arten je nach Inhalt des Raums (gewöhnlich, Boss-Schlüssel, Gegenstand des Dungeons), offen mit nach hinten geklapptem Deckel. Erzeugt von vorschlaege/truhen.py + truhen_einbauen.py | drawObj, collectLights; neu truhenArt(m) |
| `23zx-bett.js` | Edo 24.12. 14:57: Kaels Bett im Stil der neuen Möbel (Bettkachel '9'); die sechs Bilder des Aufstehens in 23b-anfang.js sind mit demselben Bett neu zusammengesetzt. Erzeugt von vorschlaege/bett.py | OBJ['9'] |
| `23zy-controller.js` | Edo 24.12. 15:50/15:58: Controller-Unterstützung, ganz mit Controller spielbar. Fragt den Controller jede Bildfolge ab und löst dieselben Tasten aus wie die Tastatur; rechter Stick zielt frei (setzt MOUSE.aim); Fenster «Einstellungen» und «Spielstände sichern» mit Stick/A/B bedienbar; hw(handy,tastatur) liefert alle Bedienhinweise und nennt Controller-Knöpfe, solange PADAN gilt | drawR2 (Zielmarke); neu hw(), PADAN |
| `23zz-herzcontainer.js` | Edo 24.12. 16:18: Herzcontainer eines Fürsten bleibt liegen, auch wenn Kael im selben Moment stirbt (Merker hcOffen:<Raum>, wird beim Betreten wieder hingelegt); einmalige Nachlieferung für Stände, denen so ein Herz fehlt (hcSoll) | addItem, loadScreen, update; neu hcSoll() |
| `23zza-handyzielen.js` | Edo 24.12. 16:47: Zielen am Handy/Tablet durch Tippen aufs Spielbild (setzt MOUSE.aim wie ein Rechtsklick), kurze Marke an der Stelle; beim Fund von Bogen, Haken, Feuerstab ein Satz zum Zielen (Handy und Controller) | drawR2, giveItem |
| `23zzb-varek.js` | Edo 24.12. 16:56: Varek lässt sich nicht mehr in feste Objekte stossen; hinter Falks Grab wird der Stein über ihn gezeichnet; seine Auftrittsszene spielt sein Thema (Regel in 23l-musikspiel.js) | updateEnt, drawEnt, CUTS.herold*.start/end |
| `23zzc-geheim.js` | Edo 24.12. 18:10: geheime Zusatzszene auf dem Ende-Bild nach 27 Sekunden ohne Eingabe (Kael läuft herein, winkt, bedankt sich; 27 Funken); erste Taste schliesst nur die Szene | drawEnd, update |
| `24-main.js` | Hauptschleife |  |
