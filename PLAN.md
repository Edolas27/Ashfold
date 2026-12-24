# RUNDE 3 (Edos Liste vom 19.12.2026, 18:03) – STATUS: FERTIG (19.12.), kein weiterer Lauf eingeplant
# Arbeitsweise wie Runde 2 (bauen, testen, Vorschau ansehen, PLAN.md, GitHub UND C:\Users\jonah\Documents\Ashfold, Bericht, nächsten Lauf mit send_later). Nach R3h: «fertig», kein weiterer Lauf.
# Edos Vorgaben: Detailgrad wie Bosse in A Link to the Past (Referenzbild: grosser gepanzerter Boss mit Stacheln, Schwanz, leuchtendem Kern; nur als Massstab für Detail, nicht kopieren); Rätsel wie Zelda-Tempel.
#  R3a [erledigt 19.12.] Sofortfehler: Glutaltar-Menü reagiert zuverlässig auf W/S und Pfeile (eigene Tastenerkennung), zurückgeworfene Geschosse bleiben Lichtkugeln statt Pfeile.
#  R3b [erledigt 19.12.] src/20q-runde3b.js + Posen in 20o: je Boss ein Angriffsbild (NERIDA[2], BORVAK[2], IGNAR[2], YSOLDE[2], SERA_ATK/SERA_STUN, MALG_ATK/MALG_STUN), `bossPose` (Atmen, Ausholen, Neigen im Sturm, Taumeln) für alle `_boss`-Sprites, Gefahrenfelder `haz`/`updateHaz`/`drawHaz`, `bossAbility`: Käfer Steinschlag nach Wandtreffer, Nerida Geysire, Borvak Raketenfaust, Ignar Flammenspur, Ysolde Frostring (friert ein), Seraphon Lichtstrahlen, Malgrim Kreuzschlag; Drache neu mit Flügelschlag (DRACHE2), dritte Gestalt als Aschenherz mit Auge (HERZ, neues drawMalgrim). Test r3b.py. Offen aus R3b: Gesichter nur leicht angepasst.
#  Nachtrag 18:20: `detailPass` in 20o (Flächenmuster je Boss: Schuppen, Nieten, Risse, Runen, Platten, Frost; Kantenlicht, Schatten, Glanzpunkte) und Stacheln mit orangen Spitzen (`spikes`) für Borvak, Ignar, Ysolde, Malgrim; Drache mit Schuppen.
#  R3c [erledigt 19.12.] in src/21a-optik.js: drei Schwerter (`SWLV`: Stahl, Glutklinge mit Flammenschweif und Funken, Morgenklinge golden, länger, mit Leuchten; Icons `swordIcon`), Spiegelschild-Einsatz `drawMirrorUse` (Schild mit Glanz und Lichtbögen), Sprint-Nachbilder `drawDashFx`, Geschossformen je Gebiet `shotShape` (Tropfen, Dornenkugel, Flamme, Eissplitter, Stern, Schädelkugel), Blöcke gleiten (`pushAnim`, Staub). Test r3c.py.
#  R3d [erledigt 19.12.] Welt: Dungeons und Dungeon-Eingänge individueller und mit mehr Tiefe (Wände, Höhenstufen, Schatten, eigene Architektur je Dungeon), Glutaltar (Teleporter) schöner, Sandstürme besser gekennzeichnet und in Bewegung, Siegel im Bossraum sichtbar und nach dem Sieg verändert. → src/21b-welt.js: eigene Wand-/Bodenkacheln für Mühle, Höhlen, Schmiede, Frostbau, Sternwarte, Aschethron; gateFx je Tor; neuer Glutaltar + altarFx; Sandstürme wandern (wirbelMove) mit Sogkreis; drawSeal im Bossraum (matt/gerissen vor, leuchtend/drehend nach dem Sieg). Test r3d.py.
#  R3e [erledigt 19.12.] Rätsel deutlich schwerer und grösser, an Zelda-Tempel angelehnt (raumübergreifend: Schalter, Schlüsselketten, Blöcke, Wasserstand/Feuer/Eis/Licht je Dungeon), bestehende Räume überarbeiten. → src/20r-raetsel.js: Kristallschalter Ω (Schwert/Pfeil) wechselt tempelweit rote/blaue Sperren (я/Я, б/Б, Zustand S.flags["sw:<nr>"]), Runensteine Σ/σ (3 je Tempel, 4 im Aschethron), Runentor Γ vor jedem Bosstor (Dungeon 2–7), Insel-Schalter nur per Pfeil, Zäune an Türen; Platzierung per put/ring/isl/fen (prüft freie Felder, RBAD muss leer sein), rUnstick, Runenanzeige. Tests r3e.py (Löser: alle Runen erreichbar, keine Sackgasse), r3e2.py. Nachtrag Edo 19:11: Schädel ohne eigenen Hintergrund (SKULLS), natürlichere Bodenrisse (crackArt) in 21b-welt.js. Der erste Dungeon (Panzerkäfer) bleibt bewusst unverändert als Einstieg.
#  R3f [erledigt 19.12.] Ende und Musik: Bossmusik je Boss neu komponiert und wiedererkennbar; nach dem Endsieg kein abruptes Ende, sondern emotionale Schlussszene und Rückkehr ins Dorf, wo die anderen warten. → src/23a-ende.js: sieben neu komponierte Bossthemen (SONGS.boss, boss_nerida … boss_malgrim; eigenes Motiv, Tonart, Tempo, Klangfarbe; musicTick neu mit Schlagzeug `drum`, Echo-Stimme `echo`, Tempo +10 % in der Wutphase über MUSR), Lieder `abschied` und `heim`; nach Malgrims Tod Szene CUTS.abschied (Stille, Aschefall, Aldrics Stab, Untertitel) → CUTS.heimkehr auf dem Dorfplatz 1,2 (Dorfbewohner im Halbkreis, Jubel, Frage nach Aldric, Stab wird gepflanzt, Trieb) → Abspann (finale). Stab bleibt nach dem Sieg auf dem Dorfplatz stehen. Test r3f.py. Nachtrag Edo 19:28: text() kennt `maxw` (verkleinert Schrift statt Überlauf); gesetzt für Dungeon-Name und B-Beschriftung in der Seitenleiste und für Untertitel.
#  R3g [erledigt 19.12.] Edo 18:34: Neuer Spielbeginn. Kael liegt im eigenen Haus im Bett und wird vom Beben geweckt (ein paar Dialoge). Dann muss man zuerst Aldric finden; er gibt den Auftrag und erzählt die Geschichte (wie, wo, warum, was). Bestehenden Prolog/Intro entsprechend umbauen. → src/23b-anfang.js: startGame und Spiel+ beginnen mit CUTS.erwachen in Kaels Hütte (75,0): Nacht, Kael im Bett, zwei Beben, er springt auf, Dialoge; beim ersten Schritt vor die Tür Hinweis der Bäckerin (Flag startOut); Aldric (1,1) erzählt beim ersten Gespräch die Vorgeschichte (prolog als Erzählung, Flag aldricStory, dann Blick auf die Ruine, Erklärung der sieben Siegel und Fürsten, Auftrag, Schwert). Flags start2/startOut/aldricStory. Test r3g.py. Alte Tests t2.py und prolog.py setzen den alten Beginn voraus und sind überholt. Nachtrag Edo 19:41: Felswand hinter jedem Dungeontor eigen (GWALL/gateWall in 21b-welt.js, Kachel M auf Torbildschirmen).
#  R3h [erledigt 19.12.] Edo 18:42: NACH allem Bisherigen pro Boss 3 weitere Aussehens-Varianten als Vorschlag schicken (7 Bosse × 3, dürfen stark vom jetzigen abweichen, noch mehr Details, beste Mühe, eigene Referenzen suchen: per WebSearch Stilrichtungen/Bossdesigns recherchieren, nichts kopieren). Nur Vorschlagsblatt (PNG, gross, beschriftet), NICHT ins Spiel einbauen; Edo wählt danach aus. → sieben Blätter Varianten-1-Panzerkaefer.png … Varianten-7-Malgrim.png (je 3 Gestalten A/B/C mit Beschreibung) in C:\Users\jonah\Documents\Ashfold\Bosse\Varianten; Generator in vorschlaege/ (eng.py, b1–b4.py; Python, nicht Teil des Spiels). Nichts eingebaut, Edo wählt aus.
#  Nachtrag Edo 19:58–20:32 [erledigt 19.12.]: Bosse neu. Verworfen: kantige Fassung, verpixelte Vorlagenbilder. Endstand (Edo 20:32): alle sieben Figuren komplett neu gepixelt, Edos Bilder nur als Referenz (Nerida, Borvak, Ignar, Ysolde, Seraphon, Malgrim, Drache). Quelle vorschlaege/b6.py + eng.py (Formen → Pixel, 10 Farbstufen, Schlagschatten, Umriss), je Ruhe-, Taumel- und Angriffsbild, Drache mit zwei Flügelstellungen; eingebettet in src/20t-bossneu.js (104 px, Malgrim/Drache 128 px). Panzerkäfer und Aschenherz unverändert. Nachtrag 20:41 (Edo: Stil, der am besten zum Spiel passt): gleiche Figuren im SPIELSTIL neu gerendert (vorschlaege/b7.py: eng.WARP=True für gedrungene Proportionen mit grossem Kopf wie Kael, eng.NSH=6 Farbstufen mit Raster, kräftigere Farben; 96 px, Malgrim/Drache 120 px). Das ist der eingebaute Stand.
#  Nachtrag Edo 19:58–20:32 [erledigt 19.12.]: Bosse neu. Verworfen: kantige Fassung, verpixelte Vorlagenbilder. Endstand (Edo 20:32): alle sieben Figuren komplett neu gepixelt, Edos Bilder nur als Referenz (Nerida, Borvak, Ignar, Ysolde, Seraphon, Malgrim, Drache). Quelle vorschlaege/b6.py + eng.py (Formen → Pixel, 10 Farbstufen, Schlagschatten, Umriss), je Ruhe-, Taumel- und Angriffsbild, Drache mit zwei Flügelstellungen; eingebettet in src/20t-bossneu.js (104 px, Malgrim/Drache 128 px). Panzerkäfer und Aschenherz unverändert.
#  Nachtrag Edo 20:45 [erledigt 19.12.]: Bosse nochmals komplett neu, diesmal im A-Link-to-the-Past-Stil (Edos Wahl «Komplett neu, anderer Stil»): klare Flächen, 4 Farbstufen je Material, dunkle Umrisse und Innenkonturen, kein Rauschen, gedrungenere Proportionen mit grösserem Kopf. Quelle vorschlaege/alttp/ (px.py Engine, ein Skript je Boss, einbau.py schreibt die PNGs in src/20t-bossneu.js; gleiche Grössen und Versätze wie vorher). Panzerkäfer und Aschenherz unverändert. Vorschaublatt Bosse-ALttP-Stil.png. Ersetzt die Fassung «gedrungene Proportionen, 6 Farbstufen mit Raster» von 20:46 aus einem anderen Chat (Quelle b7.py bleibt im Repo).
#  Nachtrag Edo 20:58 [erledigt 19.12.]: Bosse, Endstand. Verworfen: kantige Fassung, verpixelte Vorlagenbilder, eigene Neuzeichnungen (b6/b7). ENDSTAND (Edo 20:58, «hierher zurück»): Nerida, Borvak, Ignar, Ysolde, Seraphon, Malgrim stammen aus Edos Figurenblatt (Ruhe- und Angriffsbild, ausgeschnitten in nativer Auflösung, lokal /home/claude/sheet), der Drache aus vorschlaege/b7.py. Eingebettet in src/20t-bossneu.js zusammen mit dem Animations-Rig (RIGS, neues bossPose): Atmen, Flügelschlag und Haarwehen in Spaltenstreifen, Schweben, Schweif-/Saumwelle, Blinzeln, pulsierendes Glühen, Rauch, Flammen, Funken, drehender Bohrer, Ausholen mit Zittern, Bildwechsel mit Aufploppen, Sturm mit Nachbildern, Trefferzucken, Taumeln (entsättigtes Bild), Schrittstaub und Beben bei schweren Bossen. Nachtrag 22:56: Spiegelraum 50,1 schwerer: zwei Lichtquellen, zwei Ziele, acht Spiegel (vorher zwei), Strahlen kreuzen sich; genau eine Lösung (per Test durchgerechnet). Nachtrag 22:54: Sternbild-Rätsel neu (starStep, drawStars in 21c-items.js): eingelassene Sternplatten ohne Punkte, Lichtlinien; Raum 50,2 mit sechs Sternen, Folge zeigt die Sternkarte (def.starShow, Tafel lesen), Fehltritt löscht und kostet ein halbes Herz; Raum 50,0 behält sein Himmelsrichtungs-Rätsel im neuen Aussehen. Nachtrag 22:44: Sandsturm neu gezeichnet (drawWirbel in 21c-items.js: Windhose aus Sandbändern, Sand strömt spiralig hinein; Ring und Ausrufezeichen entfernt), Teile der Morgenklinge als Griff (Aldric, shardG), Parierstange (Mira, shardP), Klinge (Truhe, shardK, Flag shardC); Inventar-Icon setzt die vorhandenen Teile zusammen (vorschlaege/teile.py). Nachtrag 22:38: Boss-Statuen je Gebiet (statueFor(m), STBOSS Biom->Boss, aus den Bossfiguren erzeugt: vorschlaege/statuen.py; Tal und D1 behalten die Käferstatue), eigener Klang je Aktion (neue Datei 14b-sfx.js mit 87 Klängen, 134 Aufrufe umbenannt), Glocken neu (Glockenstuhl, Glocke schwingt beim Läuten, Klang bell; vorschlaege/glocke.py). Nachtrag 22:28: Feuerstab-Flamme löst Kristallschalter und Runensteine aus (rHit in updateE4); Minibosse neu gezeichnet (6 Figuren 24x24, vorschlaege/minis.py, MINISPR + drawEnt-Hülle in 21c-items.js; KI und Trefferfelder unverändert), kleine Leiste mit Namen (miniBar, isMini = e.mini oder Typ ritter). Nachtrag 22:24: drei eigene Schwert-Icons (Stahl, Glutklinge, Morgenklinge; vorschlaege/swords.py), Kael mit Körperbewegung bei Angriff und Item-Einsatz (drawPlayer-Hülle: Ausholen, Ausfallschritt, Strecken, Rückstoss beim Bogen, Heben beim Feuerstab, Ducken beim Bombenlegen, Neigen beim Sprint, Strahlen beim Fund), Quest-Zeichen über Köpfen (qMark: ! neue Aufgabe gold, ? Abgabe/Belohnung blau), Glutaltar neu gezeichnet (vorschlaege/altar.py); alles in 21c-items.js. Nachtrag 22:14: Loren in der Schmiede neu eingebunden (Gleis mit Schwellen, Stollenportale mit Warnlampe in den Seitenwänden, neue Lore mit Glut, fährt von Portal zu Portal statt hin und her; Gleise in 31,2 auf Kartenzeile 9 und in 31,1 auf Zeile 3 verlegt, damit sie nicht durch Türen und Runenringe führen), loreUpd/loreRails/loreDraw in 21c-items.js. Nachtrag 21:51: Glutaltar-Menü mit der Maus bedienbar (Zeile überfahren wählt, Klick reist, Klick daneben schliesst; Tasten gehen weiterhin; ohne Rahmen, gewählte Zeile nur heller), in 21c-items.js. Nachtrag 21:36: Enterhaken-Zielanzeige (Klammern, gestrichelte Linie, Symbol am Ziel, Glitzern an Hakenpfosten) und alle Gegenstände neu gepixelt (src/21c-items.js, Quelle vorschlaege/items.py); herumliegende Dinge mit vier Helligkeitsstufen, farbigem Umriss und Bodenschatten (mk in 21b-welt.js). Nachtrag 21:26: Runenanzeige auf die obere Wand verlegt und beschriftet; Risse werden nicht mehr über Schädel gezeichnet; je Dungeon vier eigene herumliegende Dinge (BIO_DECO-Zusatz in 21b-welt.js, z. B. Leuchtpilze, Spitzhacke, Barren, gefrorener Fisch, Schriftrolle, zerbrochene Krone). Nachtrag 21:19: Laufanimation für Borvak, Ignar und Malgrim (RIGS.legs: Beine heben und setzen abwechselnd, Takt nach zurückgelegter Strecke, Körper wippt und neigt sich). Panzerkäfer und Aschenherz unverändert. Die ALttP-Fassung von 20:45 (anderer Chat-Zweig, vorschlaege/alttp) ist damit im Spiel ersetzt, ihre Quellen bleiben im Repo.
#  OFFEN NACH RUNDE 3 (wartet auf Edo): Auswahl der Bossvarianten; Vorschlag vom 19:50, Herzteile und Tagebuchseiten in die Umgebung einzubinden (Sockel, Verstecke, Belohnung, vergraben, bewacht; Seiten bei Überresten von Aschewanderern) – noch nicht bestätigt, nicht gebaut. Bossgesichter «natürlicher» nur leicht angepasst.

# RUNDE 2 (Edos Liste vom 19.12.2026, 15:14) – STATUS: FERTIG (19.12.), kein weiterer Lauf eingeplant
# Arbeitsweise wie bisher: Teilschritt bauen, alle Tests, Vorschau, PLAN.md nachführen, auf GitHub hochladen UND in C:\Users\jonah\Documents\Ashfold speichern (wenn der PC verbunden ist), Bericht, nächsten Lauf mit send_later einplanen. Nach R2d: Status «fertig», kein weiterer Lauf.
#  R2a [erledigt 19.12.] in src/20k-runde2.js: Grosser Schlüssel gilt nur noch im eigenen Dungeon (P.bossKeyD) und wird verbraucht (Ursache dafür, dass Ignars Tor ohne Schlüssel und ohne Feuerstab aufging); Inventar mit Tab (Escape entfernt), im Inventar Item mit Pfeilen + J/A auf B legen (auch Haken), Q wechselt alle Items; Bogen richtig herum; neue Bombengrafik mit Lunte; im Laden schliesst Klick/A die Sprechblase; Teleporter (Kachel `%`) nach Bosssieg zum Dungeon-Eingang; Bosse: jeder Treffer zählt nur 0.6 (mehr Leben), Wut ab halber Energie (22 % schneller), Aura, eigene Bossmusik je Boss (boss_<name>). Test r2.py.
#  R2b [erledigt 19.12.] in src/20l-runde2b.js: `folkImg2` (Gesicht, Frisuren, Kopfbedeckungen, Werkzeug in der Hand je Bewohner), 13 neue Möbel-Kacheln (@ Amboss, & Fass, $ Theke, * Kartentisch, ^ Brotregal, { Globus, } Mehlsäcke, < Heu, > Eierkorb, ( Waffenständer, ) Kohle, | Garderobe, : Stuhl), je Haus eigenes Biom haus0 bis haus6 mit eigenem Boden und eigener Wand (`def.haus`), eigene Grundrisse `HAUS_ROWS2`. Test r2b.py. Bewohner stehen weiterhin draussen.
#  R2c [erledigt 19.12.] in src/20m-runde2c.js: gemeinsamer Zeichner `lordImg(o)` (Rüstung, Umhang, Schulterplatten, Kopfschmuck, Waffe, leuchtendes Emblem), Borvak, Ignar, Ysolde, Seraphon, Malgrim neu in 96x96 (Versatz `_ox/_oy`, von D() berücksichtigt), Nerida neu in 64x64, Drache neu in 96x96; `bossExtra` gibt jedem Boss in der Wutphase einen zusätzlichen Geschoss-Angriff. Der Panzerkäfer bleibt optisch wie er ist (Edos früherer Entscheid). Test r2c.py.
#  R2d [erledigt 19.12.] in src/20n-runde2d.js: Bodendekor je Dungeon (`BIO_DECO`, `drawBioDeco`), feste Wandstücke je Dungeon (`placeProps`, 8 neue Kacheln ; [ ] + - / ~ z plus Möbel aus R2b), sechs neue Rätselräume 11,3 (Mahlsteine), 20,2 (Kristalle über dem Abgrund), 30,0 (Kohlebecken und Block), 42,0 (Eisrutschen, 13 Züge), 50,0 (Sternplatten nach Rätselspruch), 62,2 (Sprint, Feuer, Block); Truhen-Belohnungen `hpiece` (4 neue Herzteile, gesamt 28) und `schatz` (200 Rubine). Test r2d.py (alle sechs Räume per Skript gelöst).
#  R2e [erledigt 19.12.] in src/20o-bosse.js: sechs einzeln gezeichnete Bossfiguren mit Gesicht und Schattierung (neridaNeu = Wasserfrau, zweiteilig mit geschlitztem Rock; borvakNeu = mechanischer Golem; ignarNeu = Teufel mit Schmiedehammer; ysoldeNeu = Eisgeist; seraphonNeu = alter Magier mit Buch; malgrimNeu = Dämonenkönig). Seraphon zaubert Lichtstrahlen aus dem Buch, die an den Wänden gespiegelt werden (`seraBeams`, Spiegelschild blockt). `lordImg` aus 20m wird nicht mehr für Bosse benutzt. Test r2e.py. Käfer und Drache unverändert.
#  Nachtrag 19.12. 16:43: Jeder Boss braucht genau 20 Treffer (`bossHits`, Zähler e.hitsN in updateR2; Malgrim 7 je Gestalt = 21). Käfer: Pfeile machen keinen Schaden mehr und betäuben höchstens alle 8 Sekunden (e.arrowCd). Test hits.py.
#  Nachtrag 19.12. 17:17–17:24: Zubehör (Schild, Laufstiefel, Laterne, Halskette) muss im Inventar angelegt werden, 2 Plätze (`P.own`, `P.acc`, src/20p-zubehoer.js, neue Grafiken, Infozeile im Inventar); Feuerstab zeigt nicht mehr das Schwert (`P.poseItem`); `unstick()` schiebt Kael aus einer Truhe, die auf ihm erscheint; Abgründe mit Felsrand (`drawPit`) und Geschosse mit Leuchten und Schweif (src/21a-optik.js). Tests acc.py, stuck.py, opt.py.

# STATUS: FERTIG (19.12.2026). Alle Etappen 1 bis 7 sind gebaut, getestet und auf GitHub. Kein weiterer Lauf eingeplant.
# Nachbesserung 19.12. nachmittags: Erreichbarkeit aller automatisch gesetzten Objekte per Flutfüllung geprüft (test/reach.py), Häuser mit Holzboden und Möbeln (Kacheln `9` Bett, `0` Tisch, `!` Regal, `?` Ofen), Schatten der Fürsten mit je eigenem Angriff (`shadeAttack`), Fischer am See (0,1), Feen-Anzeige in der Handy-Kopfzeile, Gegner in späten Gebieten stärker (`tierScale`), Titelbanner höher und Schrift mittig (`mid`, `k` in text()), Leben-Schriftzug kleiner, 9 Herzen pro Zeile am Handy.
# Bekannte Lücken: Balancing nur in Zahlen und per Skript geprüft, nie von Hand durchgespielt; Bosse sterben mit Schwertstufe 2 und 3 schneller (Bossleben nicht angepasst); Nebenquest-Belohnungen überwiegend Rubine.

# ASHFOLD – Bauplan und Stand

Diese Datei ist die verbindliche Arbeitsgrundlage. Nach jeder Etappe wird der Abschnitt «Stand» aktualisiert.
Ausführliches Konzept: https://claude.ai/artifact/HpDfU63sMT8DED1ruGfc7P

## Auftrag von Edo (19.12.2026)

- Das ganze Spiel genau nach Konzept bauen, Etappe für Etappe, selbständig und ohne Rückfragen.
- Jede fertige und getestete Etappe darf Claude selbst auf GitHub hochladen (Repo Edolas27/Ashfold, GitHub Pages).
- Nach jeder Etappe: Vorschau-Bild, kurzer Testbericht und `Ashfold.html` in den Chat, dann die nächste Etappe selbst einplanen.
- Wird der Chat komprimiert: diese Datei lesen und beim ersten offenen Punkt unter «Nächste Schritte» weitermachen.
- Deutsch mit «ss» statt «ß», echte Umlaute.

## Arbeitsweise

- Quellcode: `/home/claude/ashfold-src/src/*` (nummerierte Dateien), bauen mit `python3 /home/claude/ashfold-src/build.py` → `/home/claude/ashfold/index.html`.
- Tests in `/home/claude/test`: `t2.py` (Durchlauf Dungeon 1), `t3.py` (Handy), `t8.py` (Laden), `t11.py` (Ende), `save.py` (Speichern), `d2.py` und `d2b.py` (Dungeon 2, Haken, Nerida, Hebel, Mimik), `wald.py`, `prolog.py`. Vor jedem Hochladen alle laufen lassen.
- Hochladen: `index.html`, `src/`, `build.py`, `PLAN.md` nach `/home/claude/ashfold-repo` kopieren, committen, `git -c push.negotiate=true push`.
- Danach `Ashfold.html` (Kopie von index.html) mit SendUserFile schicken.
- Neue Inhalte als eigene Datei `src/20x-etappeN.js` plus kleine Patches; Räume in `src/13-welt.js`.

## Technik-Notizen

- Bildschirm 16×12 Kacheln. Oberwelt `OVER['x,y']` mit `biome`, `gate`, `dun:{cx,cy,need,locked,msg}`, `sign`, `ents`, `npcs`, `houses`.
- Dungeons `DUN['x,y']` mit `doors`, `chest`, `chestAppear`, `boss`, `bossName`, `biome`, `lever`, `drain`. Jeder Dungeon nutzt einen eigenen Koordinatenbereich (Dungeon 1: x 0–2, Dungeon 2: x 10–12, Dungeon 3: x 20–22 usw.).
- Gebiete in `src/13a-biome.js` (`BIO_DEF`): tal, wald, moor, schlacke, frost, glas, muehle. Tore: `GATES[0..6]`.
- Dungeon-Karte: Name und Zeilenzahl pro Dungeon in 21-render (HUD) und 22-titel (Pause) über `dx0=Math.floor(S.cx/10)*10`; bei neuen Dungeons ergänzen. Musik: `SONGS` in 14-audio, Auswahl in `loadScreen`.
- Dorfbewohner: `folk:[[x,y,'typ',[[Akt 0],[Akt 1],[Akt 2]]]]` in OVER, Figuren in `FOLK_DEF` (20b-dorf). Türtexte über `doorMsg`.
- Etappe-3-Bausteine (20c-etappe3.js): Kacheln `x` rissiger Fels (Bombe, auch in der Oberwelt nutzbar), `k`/`l` Kristall dunkel/hell, `w` Wagen, `q` Schatzkreuz; Türtyp `crystal`, `litChest`, `dark:true`, `potBombs`; `explode()`, `QUEST` für Bewohner mit Aufgaben (`folk:[x,y,'typ',null,'questname']`). Dungeon 3 liegt bei x 20–22, Dungeon 4 kommt nach x 30–32.
- Etappe-4-Bausteine (20d-etappe4.js): Kacheln `o` Schiebeblock, `u` Druckplatte, `G` Block auf Platte, `j` kalte Feuerschale, `i` Eisblock (schmilzt durch Feuerstab, schon eingebaut); `roomCheck()` löst Räume (Türtyp `crystal`, `litChest`); `S.fireS` Flammen, `S.burns` Feuerflecken; `nightNow()`/`S.night`; Item-Wahl über `P.bsel` (bow/bomb/fire) und `cycleItem()`. Dungeon 4 liegt bei x 30–32, Dungeon 5 kommt nach x 40–42, Dungeon 6 nach x 50–52.
- Etappe-5-Bausteine (20e-etappe5.js): Kacheln `I` Eisboden (rutschen), `A` Abgrund, `i` Eisblock; `P.slide`, `P.dash` (Sturmlauf), `P.frozen`, `P.sliding` (sperrt Eingabe); Geschoss-Flag `web`. Bosse mit Betäubungsmuster stehen gemeinsam in `damageEnemy` (borvak/ignar/ysolde).
- Etappe-5b-Bausteine (20f-etappe5b.js): Kacheln `m` Lichtquelle (Richtung in `def.emit`), `y`/`r` Spiegel (Interaktion dreht), `n` Ziel; `def.stars` Sternplatten-Reihenfolge; `traceBeams()`; `P.mirrorT` Spiegelschild, zurückgeworfene Geschosse haben `s.refl` und zählen als Pfeil. Dungeon 7 (Aschethron) kommt nach x 60–62, Zugang unter dem Tal mit Morgenklinge.
- Etappe-6-Bausteine (20g-etappe6.js): `P.shards`, `S.flags.morgen`, `P.swordLv=3`; Tagebuch über `def.page`/`def.pageAt` und Kachel `f`; `malgrimHit()` steuert die Phasen (`e.phase` 0–2) und das Ende; Abspann startet jetzt nur noch nach Malgrim (`S.flags['clear:61,0']`).
- Speichern (20h-etappe7.js): `SAVE_SLOT`, `SAVE_KEYS`, `slotInfo()`, `titleUpdate()`, `titleMenuDraw()`; `bIcon()` fürs B-Feld. Test `e7.py`.
- Etappe 7b (20h-etappe7.js): Kacheln `1` Herzteil, `2` Feenquelle, `3` Glutaltar, gesetzt durch `placeExtras()` in buildMap (`def.hpiece`, `def.spring`, `def.altar`); `P.hpieces`, `P.bottles`, `P.fairies`, `fairySave()`; `S.warp` Schnellreise; `drawWorldMap()`. Test `e7b.py`.
- Gegner: `spawn()` in 17-zustand, KI in `updateEnt`, Zeichnen in `drawEnt`. Bosse brauchen `e.max` (Lebensbalken).
- Items: Flags an `S.p`, Liste `SAVE_F` für den Spielstand, Icon in `ITEMSPR`.
- Abspann startet bei Aldric, sobald der letzte gebaute Boss besiegt ist (`talk()` in 20-logik). Bei jeder neuen Etappe auf den neuen letzten Boss umstellen.

## Feste Entscheide

- Held: Kael. Mentor: Aldric (Wendung: brach vor 300 Jahren selbst ein Siegel, opfert sich in Akt 3). Händler: Oswin. Kartografin: Mira.
- Endgegner: Malgrim, der Aschekönig (3 Phasen: König, Aschedrache, Aschesturm).
- Schrift überall New Rocker. Schwierigkeit eher hart. 8-Bit-Klang, im Browser erzeugt.
- Gebiete öffnen sich der Reihe nach über Items.

| Nr | Gebiet | Dungeon | Rätselthema | Item | Boss |
| --- | --- | --- | --- | --- | --- |
| 1 | Tal von Ashfold | Ruine des Panzerkäfers | Schalter, Schlüssel, Auge | Bogen | Skarn, der Panzerkäfer |
| 2 | Flüsterwald | Versunkene Mühle | Wasserstand | Enterhaken | Nerida, die Ertrunkene |
| 3 | Schlammmoor | Glühwurmhöhlen | Dunkelheit, Licht, Sprengen | Bomben | Borvak, der Grubenmeister |
| 4 | Schlackeberge | Schlackeschmiede | Lava, Loren, Gewichte | Feuerstab | Ignar, der Schmiedefürst |
| 5 | Frostkamm | Frostbau | Eis rutschen, Blöcke | Pegasusstiefel | Ysolde, die Frostritterin |
| 6 | Gläserne Ebene | Sternwarte | Lichtstrahlen, Spiegel | Spiegelschild | Seraphon, der Sternendeuter |
| 7 | Unter dem Tal | Aschethron | alle Items gemischt | Morgenklinge | Malgrim, der Aschekönig |

## Stand

- [x] Etappe 1: Code aufgeteilt, automatisches Speichern, Gebiets-System, Prolog, neue Schrift, Titelbild mit Ruine, Dungeon-Tore.
- [x] Etappe 2: Flüsterwald (3 Bildschirme, eigene Musik), Versunkene Mühle (10 Räume, eigene Musik, Karte im Pausenmenü), Enterhaken, Hebel-Rätsel, Miniboss Gefallener Ritter, Schatzraum, Nerida; Gegner Dornenbusch-Mimik, Waldschrat, Pilzling; Dorf Ashfold auf 3 Bildschirmen mit 8 Häusern und 10 Bewohnern (plus Aldric und Oswin), deren Sätze sich nach Akt ändern.
- Offen aus Etappe 2 (in Etappe 7 nachholen): Häuser ausser Oswins Laden sind noch nicht betretbar; Mühle hat 10 statt 12 Räume.
- Tests neu: `d2c.py` (Ritter, Schatzraum), `dorf.py`, `e2r.py` (Waldgegner, Musik, Karte).

- [x] Etappe 3: Schlammmoor (3 Bildschirme, Zugang südlich vom Dorfplatz per Enterhaken, eigene Musik), Gegner Moorhand (nur per Haken herausziehbar), Irrlicht (nur Pfeile/Bomben), Wasserläufer; Glühwurmhöhlen (7 Räume, stockdunkel, Lichtkristalle öffnen Türen, rissige Wände), Bomben (Q bzw. ⇄ wechselt Bogen/Bomben), Gegner Schattenkrabbler, Boss Borvak (Bombe betäubt ihn, dann Schwert); Mira mit erster Schatzkarte (Kreuz im Flüsterwald), Quest Oswins Wagen.
- Offen aus Etappe 3 (in Etappe 7 nachholen): Gegner Bohrwurm, Quest Käferkinder, Miras Karten 2 bis 5, Laterne als Pflicht-Item, Minibosse in Dungeon 3.
- Test neu: `e3.py`.

- [x] Etappe 4: Schlackeberge (2 Bildschirme östlich der Felder, Zugang durch Sprengen der Felsbrocken, eigene Musik), Gegner Lavaschnecke (Feuerspur), Funkengeist (explodiert), Schlackegolem (nur Bomben); Schlackeschmiede (7 Räume: Block-und-Platten-Rätsel, Feuerschalen-Rätsel über Lava), Feuerstab (Q/⇄ wechselt Bogen, Bomben, Feuer), Glutkohle, Boss Ignar (3 Flammen überhitzen die Rüstung, dann Schwert); Brenna schmiedet mit Glutkohle die Glutklinge (doppelter Schaden) und verkauft das Kettenhemd (150 Rubine, halbiert schwere Treffer); Tag und Nacht ab Akt 2 (Nacht: dunkel, zusätzliche Fledermäuse).
- Offen aus Etappe 4 (in Etappe 7 nachholen): Loren auf Schienen, Miniboss in Dungeon 4, Rüstungsstufen 2 und 3, Nacht-Geheimnisse (Geisterwache), Lava leuchtet nicht.
- Test neu: `e4.py`.

- [x] Etappe 5a: Frostkamm (2 Bildschirme nördlich der Flusswiesen, Zugang durch Schmelzen der Eisblöcke, eigene Musik), Gegner Eisspinne (Netz friert ein), Frostwolf (umkreist, springt), Schneemaus (versteckt sich, Feuerstab treibt sie heraus); Frostbau (7 Räume: Eis-Rutschrätsel, Abgrund für den Sturmlauf, Eiswand), Pegasusstiefel (Sturmlauf mit K, fliegt über 3 Kacheln Abgrund), Boss Ysolde (Rammstoss bricht den Eisschild, dann Schwert).
- Offen aus Etappe 5a (in Etappe 7 nachholen): Miniboss in Dungeon 5, schiebbare Blöcke auf Eis, begehbarer zugefrorener See.
- Test neu: `e5.py`.

- [x] Etappe 5b: Gläserne Ebene (2 Bildschirme östlich des Frostbau-Tors, Zugang per Sturmlauf über einen Abgrund, eigene Musik), Gegner Glasskorpion (Pfeile prallen ab, Sprungangriff), Spiegelgeist (spiegelt Kaels Bewegung), Sandwirbel (zieht an, unzerstörbar); Sternwarte (7 Räume: zwei Lichtstrahl-Rätsel mit drehbaren Spiegeln, Sternplatten in richtiger Reihenfolge), Spiegelschild (K hebt ihn kurz, Geschosse fliegen zurück), Boss Seraphon (Trugbilder; zurückgeworfener Zauber lässt Trugbilder platzen und betäubt den Echten).
- Offen aus Etappe 5b (in Etappe 7 nachholen): Miniboss in Dungeon 6.
- Test neu: `e5b.py`.

- [x] Etappe 6: Drei Bruchstücke der Morgenklinge (Aldric, Mira im Moor, Truhe beim Sternwarten-Tor), Brenna schmiedet die Morgenklinge (dreifacher Schaden); Tor zum Aschethron östlich vom Dorfplatz (Bildschirm 2,2), Aschethron (5 Räume: Haken über Lava plus Feuerschalen, Lichtstrahl über Abgrund plus Sturmlauf), eigene Musik; Gegner Aschegardist (Schild vorn, dreht sich langsam) und Ascheschemen (vermehrt sich); Malgrim in 3 Phasen (König: Feuerbälle per Spiegelschild zurückwerfen; Aschedrache: 3 Pfeile holen ihn herunter; Aschesturm: nur bei offenem Auge verwundbar), Aldrics Geständnis und Opfer vor Phase 3, echter Abspann danach, Aldric steht danach nicht mehr im Dorf; 7 Tagebuchseiten (6 in der Oberwelt, 1 im Aschethron) schalten eine Zusatzszene im Ende frei; Titel-Untertitel «Das Erbe der Aschewanderer».
- Offen aus Etappe 6 (in Etappe 7 nachholen): Aschethron hat nur 5 Räume und keine Rückkehr der Fürsten, kein Miniboss; Phase 2 nutzt die Hakenpfosten nur als Fluchtweg.
- Test neu: `e6.py`. `t11.py` startet den Abspann direkt.

## Nächste Schritte (der Reihe nach)

6. **Etappe 7 (Feinschliff), in dieser Reihenfolge, jeweils testen und hochladen:**
   a. [erledigt 19.12.] Drei Speicherplätze auf dem Titel (leerer Platz startet neu, Q/⇄ zweimal löscht), gewähltes Item im B-Feld, Munition im Laden gibt mit Bombentasche auch 5 Bomben. Nicht gebaut: systematisches Balancing der Schadenswerte (nur per Skript geprüft, muss von Hand gespielt werden). Ursprünglicher Text: Balancing und Komfort: Herzen und Schaden über alle Dungeons prüfen, Bomben/Pfeile im Laden kaufbar, Item-Anzeige im B-Feld des HUD, Hinweistexte von Aldric aktuell halten, 3 Speicherplätze mit Rückfrage bei «Neues Spiel».
   b. [erledigt 19.12.] 24 Herzteile (18 Oberwelt, 6 Dungeons, automatisch platziert, je 4 = 1 Herz), 6 Feenquellen (heilen, füllen Flaschen mit Feen, die einmal wiederbeleben), Flaschen vom Wirt und für alle 6 Quellen, 6 Glutaltäre mit Schnellreise-Menü, Oberweltkarte im Pausenmenü (ab Mira). Nicht gebaut: Flaschen 3 und 4 (kommen mit den Nebenquests), Tränke in Flaschen. Ursprünglicher Text: 24 Herzteile (je 4 = 1 Herz) in Oberwelt und Dungeons, 4 Flaschen (Trank, Fee), 6 Feenquellen, Schnellreise über Glutaltäre, Oberweltkarte von Mira im Pausenmenü.
   c. [erledigt 19.12.] Acht Nebenquests in 20i-quests.js: Käferkinder (Kind, 5 Käfer, Flasche 3), Miras Karten 2 bis 5 (je nach Siegel 3 bis 6, 100/150/200/300 Rubine), Fischer-Minispiel (10 Rubine pro Wurf, 5 Fische = Flasche 4), Glockenturm (Oma, 4 Glocken in Reihenfolge Ost-Nord-West-Dorf, 120 Rubine), Geisterwache (nachts auf 1,1, Kampf, 150 Rubine), Arena der Schlacke (Meister auf 3,1, 3 Wellen, 200 Rubine), Rennen gegen Mira (Fahne im Dorf bis Fahne auf 1,0 in 9 Sekunden, 100 Rubine), Frostbriefe (Bote auf 2,-1, an Lena, Wache, Bäckerin, 150 Rubine). Kacheln `4` Käferkind, `5` Glocke, `6` Startfahne, `7` Zielfahne, `8` Schatzkreuz; `placeQuest()`, `updateQuests()`, `drawQuestHud()`. Test `e7c.py`. Offen: Fischer steht nicht am Wasser; Belohnungen sind fast nur Rubine (Rüstungsstufen 2 und 3 in Schritt d an Arena und Geisterwache hängen). Ursprünglicher Text: Nebenquests: Käferkinder, Miras Karten 2 bis 5, Fischer-Minispiel, Glockenturm, Geisterwache (nachts), Arena der Schlacke, Rennen gegen Mira, Frostbriefe.
   d. [erledigt 19.12.] In 20j-nachtrag.js: Minibosse in Dungeons 3 bis 7 (`MINI`, verstärkte Gegner mit Namen und Lebensbalken, 60 Rubine), Bohrwurm (`wurm`, Moor, Wald, Höhle), Loren als rollende Hindernisse in der Schmiede (`def.lore`), 7 betretbare Häuser (DUN-Räume 70,0 bis 76,0, Biom `haus`, `enterHouse`), Rüstungsstufen 1 bis 3 (`armorUp`: Brenna, Arena, Geisterwache; Schaden geteilt durch Stufe+1, Stufe 3 längere Unverwundbarkeit), Rückkehr der Fürsten (5 Schatten nacheinander im Raum 61,2, Belohnung Herzcontainer; vereinfacht als Schattenritter, nicht die echten Bosskämpfe), Lava-Leuchten (`drawD`). Test `e7d.py`. Ursprünglicher Text: Nachgeholtes: Minibosse in Dungeons 3 bis 7, Bohrwurm, Loren in der Schmiede, betretbare Häuser, Rüstungsstufen 2 und 3, Rückkehr der Fürsten im Aschethron, Lava-Leuchten.
   e. [erledigt 19.12.] Neues Spiel+ (`startNGP`, `ngpScale`: nach dem Abspann zweimal A/J; Rubine, Rüstung, Flaschen, Amulett und Schwertstufe bleiben, Gegner +50 % Leben und +1 Schaden pro Durchgang; Stand zeigt «Spiel+» und «Sieg»), Pausenmenü zeigt alle 18 Gegenstände, Abschlusstest auf Handy hoch (390x844), Handy quer (844x390) und PC (1920x1080) mit `e7e.py`. Ursprünglicher Text: Neues Spiel+ und Abschlusstest auf Handy- und PC-Grösse; danach PLAN.md als «fertig» markieren und keine weitere Etappe einplanen.


## RUNDE 4 (Edo 19.12. 23:04: «alle nacheinander») – Rubine sinnvoll machen, dann Cutscenes
Reihenfolge fest, jeder Schritt getestet, auf GitHub und PC. Neuer Code in src/22b-runde4.js (Icons: vorschlaege/r4icons.py).
- R4a Belohnungen statt Rubine: Miras Karten 2–5 geben Zubehör (Magnetstein, Federumhang, Sturmfeder, Herzring); Minibosse geben je ein Material (Ordensstahl, Schattenpelz, Glutkern, Eiszahn, Glasstachel, Aschesiegel) + 20 Rubine; Glocken: Flasche; Bote: grosser Köcher (50 Pfeile); Geisterwache: Herzteil; Wettlauf: grosse Bombentasche (30); Arena: 50 statt 200 Rubine.
- R4b Inventar Seite 2 «Gepäck» (Q wechselt): neues Zubehör, Materialien, Tränke, Spezialpfeile, Geldbörse; dritter Zubehörplatz (kaufbar).
- R4c Brennas Schmiede: Verbesserungen gegen Rubine + Material (Bogen schneller, Haken weiter, Feuerstab schneller, Bomben grösser, ...).
- R4d Oswin: Angebot wächst mit jedem Siegel; teure Einzelstücke (dritter Platz, Geldbörse, Kraftarmband); Tränke auf Zeit, Feuer- und Eispfeile.
- R4e Fahrender Händler in wechselnden Gebieten.
- R4f Dorf aufbauen durch Spenden.
- R4n (Edo 23:24: «vor den Cutscenes») Neuzeichnen im neuen Stil (eng.py): normale Gegner, Dungeon-Objekte (Truhen, Krüge, Hebel, Fackeln, Schiebeblöcke, Spiegel, Schalter), Dorfbewohner. Gelände bleibt.
- R4g–R4m Cutscenes: Bossauftritte, Siegel erwacht, Erinnerung des Fürsten, Dungeontore, Morgenklinge schmieden, Malgrims Verwandlung, Schwertübergabe.
- R4z (Edo 23:08, «am Ende»): Wenn Brenna die Morgenklinge übergibt, hält Kael noch das Stahlschwert hoch. Es muss die Morgenklinge sein wie im HUD oben rechts (auch bei der Glutklinge prüfen, und das Schwert in der Hand beim Schlag).
STATUS: R4a, R4b, R4c, R4d ERLEDIGT (23:25). R4c: Schmiedemenü (S.forge, forgeOpen bei Brenna nach den Schwert-Aufgaben), sechs Verbesserungen in P.up (doppel, pulver, fokus, herz, schliff, luft); Zeile zeigt links das fertige Stück, rechts Rubine + Materialbild mit Bestand (Edo 23:16). R4d: SHOPITEMS erweitert (seal = nötige Siegel, after = erscheint nach Verkauf eines anderen), Tränke P.pot/P.buff (60 s), Feuer-/Eispfeile P.farrows/P.iarrows, Modus P.amode im Gepäck, Geldbörse, Ordensgürtel (3. Platz), Kraftarmband; Preisschilder am vollen Tresen nur beim Anschauen. Dazu Edo 23:15: Aschegardist neu gezeichnet mit richtigem Schild (vorschlaege/gard.py). Seite «Gepäck» wechselt mit Q. R4e ERLEDIGT (23:35): Tavin, fahrender Händler (FOLK.haendler, vorschlaege/haendler.py), Standort = HW_LOC[sealCount()%8], der Reisende im Dorf verrät ihn; allgemeines Listenmenü S.menu (menuOpen/menuUpdate/drawMenu) für R4f wiederverwenden. Schmiede: eigene Icons der sechs Stücke (UPI, vorschlaege/schmied.py), Fusszeile «Wirkung» + Herkunft des Materials (Edo 23:24). R4f ERLEDIGT (23:45): Vogt Harro auf dem Dorfplatz (ab Morgengrauen), Menü «Dorfkasse», fünf Vorhaben (Flags dorf:brunnen/laternen/garten/markt/denkmal), Bauten als Kacheln ж л г ш д über dorfApply im buildMap; Wirkungen: Heilung beim Betreten, keine Fledermäuse, Trank je Siegel, Tavin fest im Dorf, Herzcontainer. R4n Teil 1 ERLEDIGT (23:55): elf Gegnerbilder neu (Schatten, Eisspinne, Schemen, Lavaschnecke, Golem, Wolf, Skorpion, Wasserläufer, Schleim, Schneemaus x2) in neuer Datei src/22c-neuzeichnen.js (vorschlaege/gegner.py, redraw auf die bestehenden Canvas). R4n Teil 2 und 3 ERLEDIGT (00:05): Waldschrat, Pilzling, Bohrwurm, Moorhand neu (gegner2.py); Fledermaus und Spucker bleiben (waren schon fein); Irrlicht, Funke, Geist sind Lichteffekte und bleiben. 17 Dungeon-Objekte neu (objekte.py). R4n ABGESCHLOSSEN (00:15): Fledermaus und Spucker doch neu (Edo 23:49, gegner3.py). Teil 4 (Dorfbewohner, Aldric, Oswin) NICHT gemacht: Aldric und Oswin hat Edo früher selbst festgelegt und abgenommen, die Dorfbewohner (folkImg2) passen im Vergleich; nur auf Wunsch. R4g ERLEDIGT: CUTS.fuerst in neuer Datei src/23c-szenen.js (Auftritt der sechs Fürsten: Tür zu, Erscheinen mit eigenen Farben/Klängen, Name; Flag bi:<Raum>; Start über fuerstCut() nach dem Raumwechsel). R4h + R4i ERLEDIGT (00:30): CUTS.siegel (startet über siegelCheck 0,9 s nach dem Sieg über Nerida, Borvak, Ignar, Ysolde, Seraphon; Flag sc:<Raum>): Sepiabild des Fürsten mit zwei Zeilen (ERINNERUNG) und Dank, dann heilt die Siegelscheibe, Lichtsäule, Titel «Das n-te Siegel leuchtet wieder». Käfer (Morgengrauen-Szene) und Malgrim (Abschied) haben eigene Szenen. R4j, R4k, R4z ERLEDIGT (00:40): CUTS.tor (erstes Betreten jedes Dungeons, Flag tor:<n>; schon besuchte Dungeons überspringen), CUTS.schmieden (Brenna schmiedet die Morgenklinge über Nacht, danach die normale Übergabe), giveItem zeigt bei 'sword' das Icon der aktuellen Stufe (sword2/sword3). R4l + R4m ERLEDIGT (00:55): CUTS.drache (Malgrim zerfällt, Drache steigt auf; startet, sobald Phase 1 erreicht ist) und CUTS.schwert (Aldric übergibt das Schwert nach seinem Gespräch; Flag swCut). RUNDE 4: FERTIG. NÄCHSTER SCHRITT: RUNDE 5 ab R5a (neue Datei src/23d-runde5.js).


## RUNDE 5 (Edo 19.12. 23:53: «alle zusammen», nach den Cutscenes, alte Spielstände nicht blockieren)
Zwischen den Dungeons soll etwas passieren, das zur Geschichte gehört. Alles drei zusammen: A Schlüsselereignis vor jedem Tor, B neue Siedlungen mit Bewohnern/Kreaturen, C Herold als Gegenspieler. Neuer Code in src/24a-runde5.js (vor 24-main? Reihenfolge prüfen: Datei muss vor 24-main.js und 99-tail geladen sein, also z. B. 23d-runde5.js). Regel: Ist ein Dungeon schon geschafft (clear:<Bossraum>), gilt sein Ereignis als erledigt und das Tor bleibt offen.
- R5a Grundgerüst: Torsperre je Dungeon über Flag ev:<n> (zusätzlich zu den bestehenden need-Bedingungen), Anzeige am Tor, Aldric erzählt nach jedem Siegel ein Stück Vergangenheit und nennt das nächste Ziel. Herold (neue Figur, eng.py) tritt nach dem ersten Siegel erstmals auf (Szene).
- R5b Mühle: Der Müller ist verschwunden; Spur durchs Moor, Hütte von Wasser eingeschlossen; neue Siedlung Fischerdorf im Moor (2–3 Bewohner), Kreatur Moorkröte.
- R5c Höhlen: Bergarbeiter-Lager; verschütteter Stollen, Sprengmeister zum Eingang eskortieren; Kreatur Steinbock/Felsassel.
- R5d Schmiede: erloschener Hochofen, drei Glutsteine aus den Schlackebergen; erster Kampf gegen den Herold.
- R5e Frostbau: eingeschneites Kloster, drei Prüfungen der Mönche; Kreatur Schneekrähen.
- R5f Sternwarte: Karawanen-Lager in der Gläsernen Ebene, gestohlene Linsen nachts zurückholen; Kreatur Sandwurm; zweiter Kampf gegen den Herold.
- R5g Aschethron: die fünf befreiten Fürsten erscheinen als Geister und öffnen das Tor; letzter Kampf gegen den Herold davor.
- R5h Abschluss: Durchlauf-Test von Anfang bis Ende mit allen Ereignissen, Balance, Karte/Questanzeige, Bericht.
Nachtrag Edo 23:56: Siegel im Bossraum neu (sealImg/sealCracks/drawSeal in 21c-items.js).
KORREKTUR der Orte (aus den Kartendaten): Tor 1 Mühle liegt im Flüsterwald (-3,0), Tor 2 Höhlen im Moor (0,4), Tor 3 Schmiede in den Schlackebergen (4,1), Tor 4 Frostbau am Frostkamm (2,-1), Tor 5 Sternwarte auf der Gläsernen Ebene (4,-1), Tor 6 Aschethron im Tal (2,2). Die Ereignisse R5b–R5g entsprechend ansiedeln: R5b Müller im Flüsterwald (Holzfällerlager), R5c Moor (Fischerdorf, Stollen verschlammt), R5d Schlackeberge (Hochofen), R5e Frostkamm (Kloster), R5f Gläserne Ebene (Karawane), R5g Tal (Geister der Fürsten).
STATUS: R5a ERLEDIGT (01:10): src/23d-runde5.js mit EV[n] (ready=false sperrt nichts; pro Schritt auf true setzen und locked-Text + Flag ev:<n> füllen), evDone(n), enterDungeon-Hülle; Herold Varek (HEROLD, heroldDraw, vorschlaege/herold.py), Szene CUTS.herold1 beim ersten Betreten von 1,1 nach dem Morgengrauen (Flag her1). Aldric nennt das nächste Ziel bereits (bestehender Code in talk). R5b ERLEDIGT (01:25): neuer Bildschirm OVER['-2,1'] Holzfällerlager (Zugang: Öffnung unten in -2,0), Objekte Ж Zelt, Щ Holzstapel, Ю Feuerstelle; Bewohner Runa (Auftrag), Odo, Müller Tobin; neue Kreatur Dornenkrähe (Typ kraehe, eigener Erzeuger r5Ent weil spawn() unbekannte Typen nicht kann; KI kraeheAI über updateEnt-Hülle). Ablauf: Tor 1 gesperrt (Ranken sichtbar) -> Runa (ev1=1) -> vier Krähen vor dem Tor besiegen (ev1=2, Ranken verdorren) -> Tobin gibt Mühlenschlüssel (ev:1). Muster für die weiteren Ereignisse wiederverwenden. Nachtrag Edo 00:31: gesprochene Zeilen in Szenen (banner ohne title) stehen jetzt unten als Untertitel (untertitel() in 23-cutscenes.js); Titel bleiben in der Mitte. Nachtrag Edo 00:33/00:47: Ansichten der Dungeons von aussen gebaut und auf Edos Wunsch WIEDER ENTFERNT («nicht so meins, lassen wir das»); nicht erneut vorschlagen. Nachtrag Edo 00:49 ERLEDIGT: statt der Vollbild-Ansicht ist jetzt die ganze Torwand jedes Torbildschirms als Front des Dungeons gezeichnet (FAS[n] 256x40, fassadeDraw über Haken in 21-render.js Zeile mit 'D'), die Torsperre ist eine eigene Ebene im selben Stil (FASL[n]: 1 Dornen, 2 Schlamm, 3 erkaltete Schlacke und dunkle Essen, 4 Eis, 5 Sternblende, 6 Ketten mit Siegel) und erscheint, solange das Tor nicht betretbar ist (torZu: need-Bedingung oder Ereignis offen). Bei den Ereignissen R5d–R5g die Sperre passend zur Ebene erzählen. R5c ERLEDIGT (01:55): neuer Bildschirm OVER['-1,4'] Schilfhafen (Zugang: Öffnung links in 0,4, Zeilen 5/6), Objekte Ф Stelzenhütte, Ѣ Boot, Э Netzgestell; Bewohner Jorun (Auftrag), Pell; Kreaturen Moorkröte (kroete) und Krötenkönig Quorr (quorr, kleine Bossleiste) mit kroeteAI; Ablauf: Tor 2 gesperrt (Schlammwall sichtbar) -> Jorun (ev2=1) -> Quorr in 1,3 besiegen (ev2=2, Schleusenkurbel) -> Jorun öffnet die Schleuse (ev:2). NÄCHSTER SCHRITT: R5d (Schlackeberge 3,1/4,1, Tor 3 Schmiede: erloschener Hochofen, drei Glutsteine, erster Kampf gegen den Herold Varek als Gegner).


### Nachtrag 20.12. 01:00 – Fassaden überarbeitet (Edo)
- Mehr Struktur (Zinnen, Nischen mit Figuren, Säulen mit Kapitell und Sockel, Nieten, Fensterrahmen) und Bewegung je Dungeon (`fasAnim`: Fackeln, Mühlrad `FRAD` mit Rinne und Becken, Tropfen und Glühpilze, Essenglut und Lavarinne, Eisglitzern und Schnee, Sternfunkeln, wehende Banner und Glutfunken).
- Regeln: alles spiegelgleich um das Tor, Bänder/Zinnen/Nieten liegen hinter Säulen und Rohren, keine geraden Linien über runden Teilen. Ausnahme: das Mühlrad sitzt nur rechts.
- Jedes Tor hat eine eigene Form (`tor(n)` in vorschlaege/fassade.py): Ruine Rundbogen, Mühle Scheunentor mit Vordach, Höhlen rundes Maul mit Fängen, Schmiede achteckiges Ofenmaul mit Zahnrad, Frostbau Spitzbogen, Sternwarte Kielbogen mit Goldrand, Aschethron Trapez mit Dornen.
- Edo 01:04: nach jeder Etappe WARTEN, nicht selbst die nächste starten (kein send_later mehr), bis er es sagt.
- Offen, von Edo gefragt (01:01): Herzteile und Tagebuchseiten sollen nicht einfach herumliegen – Vorschlag gemacht, Antwort abwarten.


### R5d ERLEDIGT (20.12.)
- `OVER['3,0']` Schmelzerlager (Kacheln Ѳ Hochofen, Ѫ Amboss, Ѯ Erzkarre), Zugang über 3,1 oben (Spalten 5/6). Hedda (`QUEST.hedda`) und Ruk.
- Flags: `ev3` 1 = Auftrag, 2 = drei Glutsteine (`glut` zählt), 3 = Ofen entzündet, Varek kämpft, 4 = vorbei; `ev:3` öffnet das Tor; `varek1` = erster Kampf bestanden.
- Glutlinge (`glutNew`, `glutAI`): 2 in 3,1 und 1 in 4,1, solange `ev3===1`; sprühen vier Schlackebrocken, abwechselnd gerade und schräg.
- Varek als Gegner (`varekNew`, `varekAI`): 12 Leben, kleine Bossleiste, Fächer aus fünf Geschossen, ruft zwei Krähen, springt als Asche um; zieht sich bei 3 Leben zurück (`damageEnemy` begrenzt den Schaden), 50 Rubine von Hedda. Kündigt den Frostkamm an.
- Test: test/r5d.py spielt die Kette durch.
- REIHENFOLGE (Edo 01:12): R5e Frostkamm, R5f Gläserne Ebene, R5g Tal, DANN R5i Herzteile/Tagebuchseiten (Geister mit Seiten, Herzteile als Belohnungen, Miras Hinweise, Zähler pro Gebiet), zuletzt R5h Abschluss.
- NÄCHSTER SCHRITT: R5e – aber erst starten, wenn Edo es sagt (01:04: nach jeder Etappe warten).


### Nachtrag 20.12. 01:22 – grosser Hochofen (Edo)
- Schmelzerlager 3,0: die oberen vier Reihen (Spalten 3–12) sind jetzt die Ofenfront `OFEN` (320×128, vorschlaege/ofen.py), gezeichnet über `ofenDraw(m,ox,oy)` (Hook in 21-render.js nach den Toren). Kalt: Ascheflocken, Bälge stehen. Brennend (`ofenAn()`): Feuer im Maul hinter dem Rost, glühende Bullaugen, Funken und Rauch aus der Gicht, pumpende Blasebälge. Die alte Kachel Ѳ wird nicht mehr gesetzt.
- Edo 01:22: «danach nach Plan weiter» – R5e Frostkamm darf starten, weitere Etappen wieder selbständig nacheinander.
- Edo 01:24 fragte, ob die Dorfbewohner schon ein neues Design haben: nein, noch das alte; Neuzeichnen angeboten, Antwort abwarten.

## GESAMTLISTE OFFEN (Edo 20.12. 01:31: «wir machen das alles früher oder später, nichts soll vergessen gehen») – vorgeschlagene Reihenfolge
1. Geschichte fertig: R5e Frostkamm, R5f Gläserne Ebene, R5g Tal. Dabei Varek besser sichtbar machen (heller Rand/Schein), weil er noch zweimal kämpft.
2. R5i Herzteile und Tagebuchseiten einbinden (Geister tragen die Seiten, Herzteile als Belohnungen, Miras Hinweise, Zähler pro Gebiet). Erst wenn alle Orte stehen.
3. Rätsel schwerer: Spiegelräume 51,2 und 62,1, zweiter Sternraum 50,0.
4. Grafikblock: Dorfbewohner neu im Stil der neuen Figuren (auch Runa, Odo, Tobin, Jorun, Pell, Hedda, Ruk; Aldric und Oswin nur auf ausdrücklichen Wunsch), Laufanimation für die normalen Gegner, Krug und Schild sauberer.
5. Kleinigkeiten: Schwert überdeckt Altar in der Schmiedeszene, Rauch in der Drachenszene (und Szene nochmals ansehen), Schilfhafen dichter, Mühlrad einrücken, Blasebälge am Hochofen deutlicher.
6. R5h Abschluss zuletzt: Balance von Hand-nah prüfen (Bossleben gegen Schwertstufe 2/3, Schaden, neue Gegner), kompletter Durchlauf, Bericht.
Stand 01:31: kein Lauf eingeplant, Edo entscheidet über den Start.
Nachtrag Edo 01:35: Jede Siedlung vor einem Dungeon bekommt wie der Hochofen ein grosses, detailliertes, bewegtes Herzstück auf ihre Art (eigenes Bild über Hook wie ofenDraw, spiegelgleich wo es ein Bauwerk ist). Neue Orte gleich so bauen: Frostkamm = eingeschneites Kloster mit Glockenturm und Gebetsfahnen; Gläserne Ebene = Karawane mit grossem Zelt, Lasttieren und Linsenwagen; Tal = Halle der fünf Fürstenstatuen. Nachrüsten als Schritt 1b direkt nach R5g: Holzfällerlager = Sägewerk mit Wasserrad-Säge und riesigem gefälltem Stamm; Schilfhafen = grosses Pfahl-Langhaus mit Steg, Schleusenrad und schaukelnden Booten (löst auch «Schilfhafen wirkt leer»).

### R5e ERLEDIGT (20.12. 01:45)
- `OVER['1,-2']` Kloster am Frostkamm, Zugang über den Seebildschirm 1,-1 oben (Spalten 7/8). Front `KLOSTER` (320×128, vorschlaege/kloster.py) über die `ofenDraw`-Hülle: Glocke schwingt (läutet nach `ev:4`), Gebetsfahnen wehen, Fenster flackern, Kaminrauch, Schnee vom Dach.
- Abt Sevrin (`QUEST.abt`), Schwester Ylva, Bruder Halm. Flags `ev4`: 1 Mut (fünf Schneekrähen `skraehe`, weiss umgefärbte Krähen, schneller, 3 Leben), 2 Geduld (vier Gebetslampen `KL_LAMP`, jede brennt `KL_BURN`=5.6 s, alle müssen zugleich brennen), 3 Einsicht (Rätsel, drei Siegel `KL_SEAL`, richtig = SCHNEE), 4 fertig; `ev:4` + Item `taulicht`. Schneekrähen streifen bis dahin auch über See und Torbildschirm.
- Varek: nur erwähnt (ist nach Osten in die Gläserne Ebene gezogen). Er hat jetzt einen hellen Schein und ist besser zu sehen.
- Gletscherspalte: Abgründe in der Oberwelt (`drawPit`-Hülle) mit Eiswand, Eiszapfen und Schneelippe statt dunklem Kasten (Edo 01:41).
- Test: test/r5e.py.
- NÄCHSTER SCHRITT: R5f Gläserne Ebene (Torbildschirm 4,-1, Sperre = Sternblende): Karawane mit grossem Zelt, Linsenwagen und Lasttieren als Herzstück, gestohlene Linsen, Sandwurm, zweiter Kampf gegen Varek. Danach R5g Tal, 1b Herzstücke für Holzfällerlager und Schilfhafen, dann Gesamtliste Punkte 2–6.

### R5f ERLEDIGT (20.12. 01:58)
- `OVER['3,-2']` Karawanenlager, Zugang über 3,-1 oben. Herzstück `KARA` (320×128, vorschlaege/karawane.py, durchsichtiger Hintergrund, unsichtbare feste Kachel `Ѻ`): grosses gestreiftes Zelt, Sternrohr-Wagen, Vorratswagen, zwei Dünenböcke; Bewegung: Wimpel, Sonnensegel, Schweife, Laternen, Linsen leuchten je nach Stand, Lichtstrahl nach `ev:5`.
- Zahra (`QUEST.zahra`), Milo, Tarik. Flags `ev5`: 1 Auftrag, 2 zwei Linsen (`lw1` Wurm in 3,-1, `lw2` Wurm in 4,-1, `lins`), 3 Varek kämpft, 4 vorbei; `ev:5`, `varek2`; 60 Rubine.
- Sandwurm (`swurm`, `wurmNew`, `wurmAI`): wühlt unverwundbar und ohne Berührungsschaden auf Kael zu, warnt mit rotem Ring, taucht 1.9 s auf (verwundbar, spuckt drei Brocken), 5 Leben.
- Varek Stufe 2 (`varek2New`, `e.lv=2`): 16 Leben, Fächer aus sieben Geschossen doppelt hintereinander, kürzere Pausen; Rückzug bei 3 Leben, kündigt das Tal vor dem Thron an («dort gebe ich nicht mehr nach»).
- Test: test/r5f.py.
- NÄCHSTER SCHRITT: R5g Tal (Torbildschirm 2,2 Aschethron, Sperre = Ketten mit Siegel): Halle der fünf Fürstenstatuen als Herzstück, die Geister der fünf Fürsten öffnen das Tor, letzter Kampf gegen Varek (Stufe 3, diesmal endgültig, kein Rückzug). Danach 1b (Sägewerk, Schilfhafen-Langhaus), dann Gesamtliste Punkte 2–6.

### Nachtrag 20.12. 02:03 (Edo)
- ERLEDIGT: Karawanenlager dichter (kleine Zelte Ѧ/Ѯ, Glasgestelle Ѩ, Kisten Ѭ/Ѫ, Teppiche und Kissen in der ofenDraw-Hülle; vorschlaege/kara2.py).
- NEU, OFFEN – Bossleiste (als nächster eigener Lauf, VOR R5g): flackert manchmal beim Schlagen. Überarbeiten, sodass sie genau ist (Anzeige = echte Leben bzw. Treffer `bossHits`/`e.hitsN`, kein Springen durch `_lag`, Wutphase, Malgrim/Drache mit drei Gestalten, Unverwundbarkeit). Design je Dungeonboss im Thema des Dungeons: Füllung bleibt bei allen ROT, dazu Schatten und ein passender Rahmen (Ruine: bröckelnder Stein mit Käferhörnern; Mühle: Holz mit Wasserrad-Enden; Höhlen: Fels mit Kristallen/Zähnen; Schmiede: genietetes Eisen mit Zahnrädern; Frostbau: Eis mit Zapfen; Sternwarte: Gold mit Sternen; Aschethron: schwarzes Eisen mit Dornen und Krone). Minibosse und Varek behalten die kleine Leiste, ebenfalls ohne Flackern.
- Edo: «Die anderen Aufträge genau gleich machen wie geplant. Am Ende muss einfach alles gemacht sein.» Reihenfolge danach: R5g Tal, 1b Sägewerk + Schilfhafen, Gesamtliste Punkte 2–6.

### Bossleiste ERLEDIGT (20.12. 02:20)
- Ursache des Flackerns: ein Treffer zog erst den echten Schaden ab, ein Bild später setzte `updateR2` die Leben auf den Stand «Treffer von 20» zurück (im Test: rohe Leben sprangen sechsmal zurück).
- Neu `src/22d-bossleiste.js`: `bossFrac(b)` rechnet nur mit gezählten Treffern (`hitsN`, Malgrim 7+7+6 über drei Gestalten), `bossBarBig(b)` zeichnet (Aufruf in 21-render.js): Anzeige geht nie rückwärts, heller Nachlauf, ein Strich pro Treffer, goldene Marken bei Malgrims Gestaltwechsel, Wut pulsiert. Rahmen `BBAR[0..6]` mit Schatten `BBARS` (vorschlaege/bossbar.py): Stein mit Käferhörnern, Holz mit Wasserrädern, Fels mit Kristallen, Eisen mit Zahnrädern, Eis mit Zapfen, Gold mit Sternen, schwarzes Eisen mit Dornen und Krone. Füllung überall rot. `miniBar` springt ebenfalls nicht mehr zurück.
- Test: test/bar.py (jeder Bossraum, neun Treffer, Bild für Bild: Leiste 0-mal rückwärts, Endstand 11/20).
- NÄCHSTER SCHRITT: R5g Tal.

### R5g ERLEDIGT (20.12. 02:33)
- `OVER['3,2']` Tal der Fürsten (eigenes aschgraues Biom `grab`), Zugang über den Torbildschirm 2,2 rechts (Reihen 5/6). Herzstück `HALLE` (320×128, vorschlaege/halle.py): fünf Nischen mit den Statuen der Fürsten (`hallStat`, graue Abbilder der Bossfiguren), die nach der Erlösung in der Farbe des Fürsten leuchten.
- Grabwächter Corvin (`QUEST.corvin`). Flags `ev6`: 1 Auftrag, vor jede Statue treten (`gst:<name>`, Geist erscheint und spricht), 2 Varek kämpft, 3 vorbei; `ev:6`, `varek3`; 100 Rubine.
- Varek Stufe 3 (`varek3New`, `e.lv=3`): 20 Leben, doppelter Siebener-Fächer, Ring aus zwölf Geschossen nach jedem Sprung, kein Rückzug, stirbt endgültig mit eigenem Abschied.
- Test: test/r5g.py. Damit sind die Ereignisse vor allen sechs Toren gebaut (R5a–R5g).
- NÄCHSTER SCHRITT: 1b Herzstücke nachrüsten: Holzfällerlager -2,1 (Sägewerk mit Säge und riesigem Stamm) und Schilfhafen -1,4 (Pfahl-Langhaus, Steg, Schleusenrad, schaukelnde Boote). Danach Gesamtliste Punkte 2–6.
- Nachtrag 02:32 (Edo «Mach die Bossleiste noch schön») ERLEDIGT: kleine Leiste neu (`miniBar` in 22d-bossleiste.js, Rahmen `MBAR.mini` Stahl mit Rauten und Edelsteinen in Gegnerfarbe, `MBAR.varek` Asche und Knochen mit Maske; vorschlaege/minibar.py), rote Füllung mit Nachlauf, ein Strich pro Leben, Name auf dunklem Band (`nameBand`, auch bei der grossen Leiste).
- NEU, OFFEN (Edo 02:36) – Punkt 7 der Gesamtliste, NACH allem anderen (nach R5h): Textprüfung. Alle Texte der Hauptgeschichte und der Nebengeschichten durchgehen (Dialoge, Schilder, Szenen, Itemtexte, Tagebuchseiten, Questtexte, Abspann): ergibt es Sinn, ist die Grammatik richtig (Schweizer Schreibweise mit ss, echte Umlaute), passt es inhaltlich zusammen (Namen, Zeitangaben wie «dreihundert Jahre», Reihenfolge der Ereignisse, Vareks Geschichte, wer was weiss). NICHT stillschweigend ändern: Fundstellen MELDEN, je mit Vorschlag, und Edos Antwort abwarten. Hilfsmittel: Skript, das alle Textstellen aus src/*.js in eine Liste zieht.

### 1b ERLEDIGT (20.12. 02:50) – Herzstücke nachgerüstet
- Holzfällerlager -2,1: `SAEGE` (512×128 über die ganze Breite, Weg in der Mitte frei; vorschlaege/saege.py): links riesiger gefällter Stamm auf Böcken vor dem Waldrand, rechts Sägewerk-Schuppen mit Sägegatter. Bewegung: Sägeblatt und Kurbel laufen, Späne und Kaminrauch erst wenn `evDone(1)` (davor steht die Säge), fallende Blätter, Laterne.
- Schilfhafen -1,4: `HAFEN` (320×128; vorschlaege/hafen.py): Pfahl-Langhaus mit Schilfdach vor dem Schilfgürtel, Steg bis zum Dorfplatz, Schleuse links. Bewegung: zwei Boote schaukeln, Netz weht, Wasser kräuselt, Fenster flackern, ein Fisch springt; Schleusenrad dreht und Wasser läuft durchs Tor erst wenn `evDone(2)`.
- Obere vier Reihen beider Karten sind jetzt `Ѻ` (unsichtbar, fest); R5b bis Tobin und R5c bis `ev:2` per Skript nachgespielt.
- Damit ist Punkt 1 der Gesamtliste fertig. NÄCHSTER SCHRITT: Punkt 2, R5i Herzteile und Tagebuchseiten.

### R5i Teil 1 ERLEDIGT (20.12. 03:05) – Tagebuchseiten
- Neu `src/23e-seiten.js`: an jeder der sieben Seitenstellen (`def.pageAt`, sechs Oberwelt + Raum 61,2) steht jetzt ein Grabstein (Kachel `Ѥ`, überwachsen `Ѵ`; vorschlaege/grab.py) statt einer herumliegenden Seite. Erzählung: Aldric hat jede Seite als Beichte an das Grab eines Menschen gelegt, der beim Fall starb.
- `PG[n]` je Seite: Tat (`efeu` = stehen bleiben und freiräumen, `kerze` = Laterne oder Feuerstab nötig, `nacht` = nur nachts, also erst nach dem Höhlenboss), Name und Satz des Geistes (Hanne, Greta, Ulf, Bertram, Isa, Mirell, der Held ohne Namen). Geist erscheint, spricht, gibt die Seite (Flag `page:n` wie bisher, Zähler wie bisher), verblasst; die Kerze brennt danach dauerhaft. Fortschritt Freiräumen: `pd:n`.
- Alte Spielstände: gesammelte Seiten bleiben, dort brennt die Kerze schon. Test: test/seiten.py (alle sieben, je erst ohne, dann mit Voraussetzung).
- NÄCHSTER SCHRITT: R5i Teil 2, Herzteile als Belohnungen: 18 Oberwelt-Stellen (`HP_KEYS_O`, Kachel `1` über `_placeExtras`) und 6 Dungeon-Stellen (`HP_KEYS_D`) nicht mehr offen hinlegen, sondern über Gefallen der Bewohner (auch neue Siedlungen), vergrabene Stellen, Schreine mit kurzem Rätsel; Mira verkauft Hinweise (auch zu den Gräbern); Zähler pro Gebiet im Pausenmenü; Flags `hp:<area>:<key>` und Gesamtzahl 28 bleiben.

### R5i Teil 2 ERLEDIGT (20.12. 03:25) – Herzteile
- Neu `src/23f-herzteile.js` (Zeichnungen vorschlaege/herz.py). Die 24 automatisch gesetzten Herzteile liegen nicht mehr offen: `_placeExtras`-Hülle ersetzt die Kachel `1` je nach Art (`HZ[key]`) und merkt die Stelle in `def._hp`; `hzOpen()` legt das Herzteil frei (Flag `hpo:<area>:<key>`), Aufheben und `hp:`-Flags wie bisher.
  - `g` vergraben (5×, Erdhügel `Ѱ`): Bombe daneben oder vier Sekunden davor stehen und graben.
  - `s` Schrein (4×, `Ѷ`): drei Lichter fliegen aus, in neun Sekunden alle fangen (`m._ws`), sonst neuer Versuch.
  - `w` bewacht (4×): Hüter mit rotem Schein erscheinen (`hzHueter`, je Gebiet Krähen, Kröten, Glutlinge, Schneekrähen), danach liegt das Herzteil da.
  - `f` Gefallen (5×, `HZF`): Odo, Pell, Ruk, Halm, Tarik bitten, etwas zu vertreiben (`hq:<key>` 1 = Auftrag, 2 = erledigt, 3 = belohnt), Herzteil als Dank.
  - Dungeon (6×, Urne `Ѹ`): öffnet sich, wenn der Raum leer ist; in Räumen ohne Gegner nach drei Sekunden davor.
- Miras Hinweise: beim ZWEITEN Ansprechen im selben Bildschirmbesuch öffnet sich eine Liste (einmalig sagt sie das nach dem ersten Gespräch, Flag `miraTipp`) je Gebiet mit Stand «Herz x/y, Seite x/y»; für 20 Rubine nennt sie die nächste offene Stelle samt Art (`miraRows`, `miraAct`, `hzTipp`).
- Unverändert: die 4 Truhen-Herzteile hinter Rätseln, Tavins drei, Quest-Herzteile. Gesamtzahl bleibt. Test: test/herz.py (alle 24 ausgelöst und geholt).
- Damit ist Punkt 2 der Gesamtliste fertig. NÄCHSTER SCHRITT: Punkt 3, Spiegelräume 51,2 und 62,1 sowie zweiter Sternraum 50,0 schwerer.

### Nachtrag 20.12. 03:08 (Edo)
- «Gib mir ein Bild von allen Dorfbewohnern, wenn du sie neu designt hast, inklusive Oswin und Aldric.» → Punkt 4 der Gesamtliste wird VORGEZOGEN (nächster Lauf): alle Bewohner neu im Stil der neuen Figuren, jetzt ausdrücklich MIT Aldric und Oswin (ihre abgenommenen Merkmale behalten: Aldric alt, freundlich, ohne sichtbaren Mund, mit Stab; Oswin dicklich mit Bart), dazu die neuen Siedler (Runa, Odo, Tobin, Jorun, Pell, Hedda, Ruk, Sevrin, Ylva, Halm, Zahra, Milo, Tarik, Corvin) und Mira, Brenna, Vogt Harro, Tavin usw. Danach EIN Übersichtsbild mit allen, beschriftet, an Edo senden. Laufanimation der Gegner und Krug/Schild im selben oder im folgenden Lauf. Dann Punkt 3, 5, 6, 7.

### Bewohner neu ERLEDIGT (20.12. 03:45) – Teil von Punkt 4
- Neu `src/23g-bewohner.js` + Zeichner `vorschlaege/chibi.py` (eigener Figuren-Zeichner in 32×32, grosse Köpfe, klare Umrisse, automatische Licht- und Schattenkante): 29 Figuren, je zwei Bilder, jede einzeln (Körperbau, Hautton, Frisur, Kopfbedeckung, Bart, Kleidung, Werkzeug). Ersetzt die Bilder in `FOLK[k]` per redraw; `FOLK_DEF`/`folkImg2` bleiben als Rückfall.
- NICHT neu gezeichnet: Aldric (`SPR.oldman`), Oswin (`SPR.merch`) und Tavin (`FOLK.haendler`) – sie sind die Stilvorlage bzw. schon neu. Edos Satz 03:08 «inklusive Oswin und Aldric» als «im Bild mit dabei» gelesen; im Bericht nachgefragt, ob er die zwei auch neu will.
- Übersichtsbild `Bewohner-Uebersicht.png` (aus dem Spiel ausgelesen, beschriftet, 32 Figuren) an Edo gesendet.
- OFFEN aus Punkt 4: Laufanimation der normalen Gegner, Krug und Schild sauberer → nächster Lauf. Danach Punkt 3, 5, 6, 7.

### Rest von Punkt 4 ERLEDIGT (20.12. 03:58)
- Neu `src/23h-laufen.js`: 15 Gegnerbilder, die nur ein Bild hatten (Schatten, Eisspinne, Schemen, Schnecke, Golem, Wolf, Skorpion, Läufer, Blob, Pilzling, Moorhand, Spucker in vier Richtungen), bekommen ein abgeleitetes zweites Bild (`laufBild`: weich = breiter und flacher, beine = Körper wippt und Beine spreizen, schwer = Oberkörper sackt); beide wechseln 4.5-mal pro Sekunde für alle im Gleichtakt (`LAUF`). Kein von Hand gezeichnetes Laufbild: die Bewegung ist dezent.
- Krug (`P`) und Schild (`N`) sauber neu (Zeichner aus chibi.py, vorschlaege/krugschild.py).
- Punkt 4 damit fertig (bis auf Edos Antwort zu Aldric/Oswin). NÄCHSTER SCHRITT: Punkt 3, Spiegelräume 51,2 und 62,1 sowie zweiter Sternraum 50,0 schwerer.

### Nachträge 20.12. 03:41 / 03:44 (Edo)
- ERLEDIGT (03:41 «Hüte und Köpfe sehen ähnlich aus, wie ein Bauarbeiterhelm»): in chibi.py liegen Haare jetzt am Kopf an (`kappe`) statt als Kuppel, eigene Stirnlinien je Frisur (kurz, seite, wild, pony, locken, lang, zopf, bob, dutt, glatze), Kopfbedeckungen deutlich verschieden (Kopftuch mit Knoten, Hut mit hoher flacher Krone, breiter Strohhut, Zipfelmütze mit Bommel, Kochmütze, Federhut spitz, Spitzhut, Turban mit Wickellinien, Stirnreif, Blume im Haar, Kapuze, Helm nur noch bei Wache und Geisterwache). Übersichtsbild neu gesendet.
- OFFEN (03:44 «Die Aufsteh-Animation am Anfang sieht noch nicht gut aus»): Szene am Spielanfang (Kael im Bett, 18:34 vom 19.12.) ansehen: grep nach Bett/aufwachen/wake/`startOut` in src/23-cutscenes.js und 20*.js; Bild für Bild aufnehmen, dann neu: sauberes Liegen unter der Decke, Augen auf, Aufsetzen, Decke zurück, Beine über die Bettkante, Aufstehen, Strecken, mit eigenen Zwischenbildern von Kael statt Drehen/Stauchen. Als ERSTES im nächsten Lauf, vor Punkt 3.
- Edo 03:48: Aldric und Oswin BLEIBEN, wie sie sind («Lass die so»). Frage erledigt, nicht mehr nachfragen.

### Aufsteh-Animation ERLEDIGT (20.12. 04:05)
- `src/23b-anfang.js`: statt grauem Kasten auf blauer Decke und plötzlichem Erscheinen jetzt eine Bildfolge `AUFST` (sechs Bilder 32×50, zusammengesetzt aus Kaels eigenem Bild und der Bettkachel; vorschlaege/aufstehen.py): schläft und atmet (Augen zu, rote Decke wie das Bett), Augen auf beim ersten Beben mit Ausrufezeichen, setzt sich beim zweiten Beben auf, schlägt die Decke zurück und sitzt auf der Bettkante, steht auf, sieht sich um. Bett bleibt bis zum Ende der Szene aufgedeckt. Ein Versuch mit hochgestreckten Armen sah schlecht aus und ist wieder entfernt.
- NÄCHSTER SCHRITT: Punkt 3 (Spiegelräume 51,2 und 62,1, zweiter Sternraum 50,0 schwerer), dann 5, 6, 7.

### Punkt 3 ERLEDIGT (20.12. 04:20) – restliche Rätsel schwerer
- 51,2 (Eingang Sternwarte): drei Spiegel statt einem, Ziel versetzt, `noProps`. Brute-Force über 8 Stellungen: genau eine Lösung (y,y,y bei den Spiegeln 5,7 / 5,4 / 11,4).
- 62,1 (Aschethron): fünf Spiegel, zwei Quellen (`emit` '13,2' nach unten, '2,10' nach rechts), zwei Ziele, beide Strahlen kreuzen den Abgrund. Brute-Force über 32 Stellungen: genau eine Lösung (y,r,r,y,y bei 13,8 / 3,8 / 3,5 / 10,10 / 10,5).
- 50,0 (zweiter Sternraum): sieben Platten statt vier (sechs im Kreis, Nordstern oben), neuer dreiteiliger Spruch: mit der Sonne im Kreis, aber nur jeden zweiten Stern, dann die übersprungenen, Nordstern zuletzt (Reihenfolge 13,6 / 5,9 / 5,2 / 11,9 / 2,6 / 11,2 / 8,1). Fehltritt setzt zurück und kostet ein halbes Herz wie bisher.
- Tests angepasst: e6 (fünf Spiegel), r2d (neue Folge), neu test/raetsel.py. test/e5b.py ist veraltet (kommt seit den Tor-Ereignissen nicht mehr in die Sternwarte) und gehört nicht zum festen Satz.
- VORSCHLAG, wartet auf Edo (04:01 «Was ist mit Rätseln in den anderen Dungeons? Hast du da noch Ideen?»): je Dungeon ein eigenes, zum Thema passendes Rätsel – Ruine: Statuen und Schatten; Mühle: Wasserstand mit drei Schleusenhebeln; Höhlen: Kristallmelodie im Dunkeln; Schmiede: Lorenweichen und Glut zur Esse; Frostbau: Eisblöcke in richtiger Reihenfolge schmelzen; Aschethron: Prüfungsraum, der alle Mechaniken kurz kombiniert. Erst bauen, wenn Edo sagt welche.
- NÄCHSTER SCHRITT: Punkt 5 (Kleinigkeiten), dann 6, 7.

### Punkt 5 ERLEDIGT (20.12. 04:40) – Kleinigkeiten
1. Schmiedeszene: Die Morgenklinge steigt jetzt rechts neben dem Amboss auf statt darüber.
2. Drachenszene: Rauch dunkler (nicht neu angesehen, nur Farbwerte geändert).
3. Mühlrad 8 Pixel nach innen (fassade.py `WX=448`, Rad/Rinne/Becken in `fasAnim` nachgezogen).
4. Blasebälge am Hochofen grösser, helles Leder mit Falten, Messingbrett, Griff, Düse mit Luftstoss.
5. Geist an den Gräbern: erscheint zuerst gut eine Sekunde allein (`_pgh.warte`, `pageGeist2`), dann das Textfeld; grösser, heller, mit aufsteigenden Funken.
6. Erdhügel: pulsierender roter Schein und alle paar Sekunden aufspritzende Erde.
7. Aufgedecktes Bett bleibt nach der Szene (Flag `bettAuf`, Haus 75,0).
8. Kleine Bossleiste liegt auf den sechs Herzstück-Bildschirmen unten am Rand.
- Offen: Edos Antwort, welche neuen Dungeon-Rätsel gebaut werden (Vorschlag 04:01). Ohne Antwort NICHT bauen.
- NÄCHSTER SCHRITT: Punkt 6 (R5h Abschluss: Balance und Durchlauf), dann Punkt 7 (Textprüfung, nur melden).

### Edo 04:14: «Alle einbauen» – sechs neue Dungeon-Rätsel (Punkt 3b, VOR Punkt 6)
Je Lauf zwei Rätsel, jeweils als neuer Nebenraum am Dungeon (wie die Rätselräume aus Runde 2: 11,3 / 20,2 / 30,0 / 42,0 / 50,0 / 62,2 in src/20n-runde2d.js und 20r-raetsel.js: Muster für `put`, Türen, `litChest`, Belohnung) oder Umbau eines schwachen vorhandenen Raums. Belohnung je Raum: etwas Sinnvolles (Material für die Schmiede, Herzteil gibt es schon genug: lieber `schatz` oder Material). Jedes per Skript lösen und Eindeutigkeit bzw. Lösbarkeit prüfen. Neue Datei src/23i-raetsel2.js.
- Lauf A: Ruine (Statuen verschieben, bis ihre Schatten im Fackellicht auf einen versteckten Schalter zeigen) + Mühle (drei Schleusenhebel, jeder wirkt auf zwei von drei Becken; beim richtigen Wasserstand schwimmen die Planken zur Brücke).
- Lauf B: Höhlen (Kristallmelodie im Dunkeln: Kristalle klingen in einer Folge, nachschlagen, drei Runden mit 3/4/5 Tönen) + Schmiede (Weichen stellen, Lore mit Glut rollt zur Esse statt in die Lava).
- Lauf C: Frostbau (Eisblöcke mit Feuerstab in der richtigen Reihenfolge schmelzen, sie fallen auf Schalter) + Aschethron (Prüfungsraum: kurz hintereinander je ein Schritt aus allen Mechaniken).
Danach Punkt 6 (Balance, Durchlauf), dann Punkt 7 (Textprüfung).


### Punkt 3b, Lauf A: ERLEDIGT (20.12.)
Neue Datei `src/23i-raetsel2.js`, Test `test/raetsel2.py`.
- **Ruine, Raum 0,0 «Halle der Schatten»** (neue Tür im Norden von 0,1): Feuerschale in der Mitte, drei Wächtersteine (`o`). Jeder Stein wirft einen Schatten zwei Kacheln weit vom Feuer weg; nur gerade Schatten zählen, schräge sind blasser. Liegen alle drei Spitzen auf den Bodenzeichen (3,6 / 8,2 / 13,6), erscheint die Truhe: 2 STAHL (neue Truhenart `mat:<id>`). Raum neu betreten setzt die Steine zurück.
- **Mühle, Raum 12,3 «Schleusenkammer»** (neue Tür im Osten von 11,3): drei Hebel (Kachel `Ѽ`, Auslösen durch Herantreten), drei Pegel an der Wand mit goldener Zielmarke. Hebel 1 = Becken 1+2, Hebel 2 = 2+3, Hebel 3 = 1+3, je +1, nach Stufe 3 leer. Ziel 0/1/0, kürzeste Lösung 5 Züge (Breitensuche, alle 27 Stände erreichbar). Danach Steg über den Graben, Truhe `schatz`.
- Offen/ehrlich: Schattenraum ist eher leicht (je Stein 2 bis 4 Schübe). Lauf B: Höhlen + Schmiede. Lauf C: Frostbau + Aschethron.

### Punkt 3b, Lauf B: ERLEDIGT (20.12.)
- **Höhlen, Raum 20,0 «Klangkammer»** (neue Tür im Westen von 21,0): fünf farbige Kristalle spielen eine zufällige Folge vor (3, dann 4, dann 5 Töne, nie zweimal derselbe hintereinander). Nachschlagen mit Schwert, Pfeil oder Bombe (`lightCrystal`-Wrapper). Fehler oder 9 s Zögern: dieselbe Folge wird neu vorgespielt. Anzeige oben: Runden und Fortschritt. Truhe: 2 SCHATTENPELZ.
- **Schmiede, Raum 32,0 «Lorenbahn»** (neue Tür im Osten von 31,0): Glutlore, drei Weichen (rot/grün/blau, Hebel in gleicher Farbe, Pfeil zeigt die Stellung), gelber Starthebel am Tor. `loreLauf(m,st)` simuliert die Fahrt; von acht Stellungen führt nur ab/gerade/ab zur Esse, alle anderen in die Lava (Lore kommt zurück). Truhe: 2 GLUTKERN.
- Offen: Lauf C (Frostbau + Aschethron), dann Punkt 6, Punkt 7.

### Punkt 3b, Lauf C: ERLEDIGT (20.12.) – damit ist Punkt 3b ganz erledigt
- **Frostbau, Raum 40,0 «Kammer der Lasten»** (neue Tür im Westen von 41,0): fünf Eisblöcke (Kachel `Ѿ`), darin 1 bis 5 Steine sichtbar eingefroren. Mit dem Feuerstab von der leichtesten zur schwersten Last schmelzen (`lastenFeuer`, läuft vor `updateE4`); falsche Reihenfolge: alles friert wieder zu. Truhe: 2 EISZAHN.
- **Aschethron, Raum 60,2 «Halle der drei Siegel»** (neue Tür im Westen von 61,2): nacheinander Schatten (ein Stein, eine Marke), Pegel (zwei Hebel, Ziel 2/0, drei Züge), Klang (drei Kristalle, vier Töne, zufällig). Drei Siegel am Boden zeigen den Stand. Truhe: 2 ASCHESIEGEL.
- Nächstes: Punkt 6 (R5h Balance + kompletter Durchlauf; dabei Hebel am Rand der Lorenbahn aufhellen), dann Punkt 7 (Textprüfung, nur melden).

### Punkt 6 (R5h Abschluss): ERLEDIGT (20.12.)
Gemessen mit `test/balance.py` und `test/szene.py`:
- **Bosse:** vorher mit Schwertstufe 2 nur 17–18, mit Stufe 3 nur 13–15 Treffer statt 20 (ein starker Schlag tötete, bevor der Zähler voll war). GEÄNDERT: ein Treffer kann einen Boss erst töten, wenn der Zähler voll ist → alle sieben Bosse 20 Treffer auf jeder Stufe, Malgrim 7+7+6.
- **Varek:** Leben 12 / 16 / 20; mit Stufe 3 wären das 4 / 6 / 7 Schläge gewesen. GEÄNDERT: jeder Treffer zählt eins → 12 / 16 / 20 Treffer (Krafttrank verdoppelt weiterhin).
- **Neue Gegner:** Glutling 3 Leben / 1 Schaden, Schneekrähe 3 / 1, Sandwurm 5 / 2. Unverändert.
- **Lampenprüfung:** Lauftempo 84 px/s, Weg über alle vier Lampen 372 px = 4,4 s bei 5,6 s Brenndauer → 1,2 s Luft. Unverändert (eher hart, machbar).
- **Alle Karten:** 27 Oberwelt- und 69 Dungeon-Karten einzeln geladen, keine Fehler. t11 (ganzes Spiel) und alle Einzeltests ohne Fehler.
- **Lorenbahn:** Weichenhebel 1 vom Gleis weg (7,5), Truhe auf 7,7, Lichtschein über allen vier Hebeln; weiterhin genau eine richtige Stellung.
- **Szenen angesehen:** Schmieden und Drache laufen; der Rauch beim Drachen ist im Standbild hellgrau statt dunkelrot (offen, falls Edo es dunkler will). Das aufsteigende Schwert war in den Standbildern nicht zu sehen (Zeitpunkt nicht getroffen).
- Nicht von Hand gespielt: alles oben ist Skript-Messung.
- Nächstes und Letztes: Punkt 7 (Textprüfung, nur melden).

### Punkt 7 (Textprüfung): Funde gemeldet, WARTE AUF EDO (20.12.)
30 Funde mit Vorschlag in `TEXTPRUEFUNG.md` (A Inhalt 1–13, B Namen 14–20, C Grammatik 21–27, D Mechanik 28–30). Nichts geändert. Erst nach Edos Antwort pro Nummer umsetzen. Kein weiterer Lauf eingeplant.

### Edo 20.12. 11:07: Textfunde, Feenquelle, Teleporter: ERLEDIGT
- **Textprüfung umgesetzt:** Funde 1–27, 29 und 30 aus `TEXTPRUEFUNG.md` wie vorgeschlagen eingebaut. Fund 28 nachgezogen (Edo 11:33 «Ja»): Glutklinge und Morgenklinge «ausser bei Fürsten und ihrem Herold», Krafttrank «ausser bei Fürsten». Fund 30 war echt (Aldric grüsste doppelt), alter Anfangssatz gestrichen.
- **Feenquelle (`2`) neu:** Steinbecken mit Moos, leuchtendes Wasser, Rosenkristall-Blüte, zwei kreisende Feen, Funken (`src/23j-quelle.js`). Sprite 24×28, fest (SOLID).
- **Rückkehr-Teleporter (`%`) neu:** Steinsockel mit sieben Runenkerben und Goldringen, schwebender drehender Siegelkristall in der Siegelfarbe des Dungeons, Lichtsäule, sieben umlaufende Runenlichter. Fest.
- **Beide nur noch aktiv:** davorstellen und J / A / Klick (`tryInteract`-Wrapper: `quelleNutzen`, `siegelReise`); Drauflaufen löst nichts mehr aus. Sprechblase mit Taste, sobald Kael davorsteht. Erscheint der Teleporter unter Kael, wird Kael daneben gesetzt.
- `21-render.js`: Objektbilder dürfen jetzt auch seitlich versetzt sein (`_ox2`).
- Test `test/quelle.py`. Alle Tests ohne Fehler.

### Edo 20.12. 11:39 «Mach das»: Feenquelle und Teleporter zweite Fassung: ERLEDIGT
- **Feenquelle:** grosses Becken (40×44, drei Kacheln breit fest) mit Stufe, Moos, Blumenkranz; in der Mitte eine Feenstatue aus hellem Stein mit Rosenkristall-Flügeln und goldener Schale, aus der Wasser ins Becken rinnt. Zwei Feen sitzen auf dem Rand und fliegen auf, wenn Kael näher kommt. Benutzen = Szene `CUTS.quelle`: Herzen füllen sich einzeln mit Ton, Feen umkreisen Kael und schlüpfen in die Flaschen, danach der Text.
- **Teleporter:** kein eigenes Objekt mehr. Das Bodensiegel des Bossraums selbst ist der Teleporter (`siegelOrt`, `siegelDrin`): nach der Erinnerungsszene brennen sich sieben Runen nacheinander ein, in der Mitte das Zeichen des Fürsten (Sechseck, Welle, Bohrer, Flamme, Eiskristall, Stern), Lichtsäule sobald Kael im Kreis steht. Taste = Szene `CUTS.siegelreise` (Kael wird in die Mitte gezogen, Säule wächst, weisser Blitz), Ankunft am Eingang mit verblassendem Kreis.
- Offen aus den Vorschlägen: Quelle je Gebiet in eigener Fassung (4), nachts stärker leuchten (5), mattes Gegenstück-Siegel am Eingang (5).

### Edo 20.12. 12:01: direkt umgesetzt + Vorschlag
- ERLEDIGT: Quelle leuchtet nachts deutlich stärker (`nt` in der Überlagerung). Mattes Gegenstück-Siegel am Ankunftsort im Eingangsraum (`eingangSiegel`, gezeichnet über `ofenDraw`-Wrapper), leuchtet in der Siegelfarbe, sobald der Fürst besiegt ist. Lichtsäule der Reise weich statt eckig.
- VORSCHLAG, WARTE AUF EDO: sechs Fassungen der Feenquelle je Gebiet (`QTHEMA`, `quelleImg(name)`: tal, wald, moor, schlacke, frost, glas), Bild `Vorschlag-Feenquellen.png`. Im Spiel ist überall noch `tal` aktiv. Bekannte Schwächen im Vorschlag: Eiszapfen beim Frost und Schilfkonturen beim Moor noch unsauber.
- 12:11 Edo: Statuen sahen aus, als trügen sie Hüte → Haarknoten und dunkle Kappe entfernt, stattdessen runder Kopf mit langen Strähnen und kleinem Goldreif (alle sechs Fassungen).

### Edo 20.12. 12:19 «Einbauen»: sechs Feenquellen je Gebiet: ERLEDIGT
`QORT` ordnet jede Quelle ihrem Thema zu (0,1 tal · -2,0 wald · 1,4 moor · 3,1 schlacke · 1,-1 frost · 3,-1 glas); `loadScreen` setzt das passende Bild, `QLICHT` die Lichtfarben. Zusatzeffekte: Moor Glühwürmchen, Schlacke Dampf und Funken, Frost Schneeflimmern, Glas Lichtblitze auf dem Rand, Wald schwebende Sporen. Eiszapfen und Schilf sauber gezeichnet. Vorschau `Vorschau-Feenquellen.png`.

### Edo 20.12. 12:30: Tavin neues Gesicht: ERLEDIGT
Kopf grösser, Hut höher gesetzt, Bartfläche weg; Gesicht von Hand gepixelt (`gesicht()` in vorschlaege/haendler.py): hochgezogene Brauen, Augen mit Glanzpunkt, rote Wangen, Nase, Schnurrbart, lachender Mund mit Zähnen, Ohren, Feder am Hut.

### Edo 20.12. 12:36: Titelmusik und Musikübersicht: ERLEDIGT
- `src/23k-titelmusik.js`: `SONGS.titel` (88 BPM, a-Moll, 64 Schritte, tiefes Echo, leiser Puls); `musicTick`-Wrapper setzt sie im Modus `title`. Ton startet erst nach der ersten Eingabe (Browser-Regel).
- `Musik.html` (im Repo-Stamm und auf dem PC): alle 25 Stücke zum Anhören, gleiche Klangerzeugung wie im Spiel. Erzeugt mit `test/songs.py` (liest `SONGS` aus dem gebauten Spiel) + Skript; bei neuen Stücken neu erzeugen.

### Edo 20.12. 12:47 «klingt alles gleich, ohne Tiefe und Wiedererkennungswert, mach alles neu»: ERLEDIGT (Urteil liegt bei Edo, Claude kann nicht hören)
- `src/23k-musik2.js` ersetzt die ganze Musik: neues Klangwerk `M2` (Melodie, zweite Stimme, Bass-Muster, Akkordfläche, Arpeggio, Schlagwerk; Hüllkurven, Vibrato, Pulswellen 25 %/12,5 %, verstimmte Doppeloszillatoren, Tiefpass, Echo mit Rückkopplung, Stereo). Stücke als Text: Akkorde je Takt + Melodie `Note/Länge` in Sechzehnteln, Teile A/B mit Reihenfolge; jeder Takt wird beim Übersetzen geprüft.
- 25 Stücke neu, je eigene Tonart/Taktart/Besetzung (Liste mit Beschreibung in `Musik.html`). Leitmotive: `TH_ASH` (Ashfold-Thema: Titel, Abspann, Abschied), `TH_TAL` (Tal-Thema: Oberwelt, Abspann, Heimkehr in G-Dur), `TH_MAL` (Malgrim: Aschethron, als zweite Stimme im Endkampf, angedeutet im Titel).
- Längen 24–63 s statt 10–29 s. Pegel offline gemessen (Spitze 0,04–0,16, kein Übersteuern).
- `Musik.html` neu erzeugt mit `test/mkmusik.py` (bettet die Datei 23k-musik2.js ein). `23k-titelmusik.js` ist nur noch ein Platzhalter.
- 13:02 Edo: Heimkehr emotionaler und epischer (Vorbild im Stil: «Shutsujin» von Yasuharu Takanashi, nichts übernommen). Neu in a-Moll, fünf Teile `IAQBD`: leise Flöte (Ankunft) → Trommeln und Thema → stiller Teil (Kael hebt den Stab, ca. 21–31 s) → Höhepunkt mit zweiter Stimme und vollem Schlagwerk (Trieb, Feuer, ab ca. 31 s) → Tal-Thema in C-Dur. Klangwerk: Melodie-Instrument je Teil (`li`,`lv`), Bass je Teil abschaltbar.
- 13:09 Edo: Bossmusik nicht zu fröhlich, lauter, angespannt. Alle sieben Bossstücke: Dur-Akkorde in den Fortgängen durch Moll, Dominante und verminderte Akkorde ersetzt (Melodietakte angepasst), pochender Sechzehntel-Puls auf dem Grundton (`AP.puls`), Paukenschlag auf die Eins, `vol:1.5` (gemessen rund doppelt so laut wie die übrige Musik, Spitze höchstens 0,35).
- 13:11 Edo: alle Stücke so ausgearbeitet wie die Heimkehr. Klangwerk: abgeleitete Teile (`aus`, `takte`, `tr`), stumme Teile, automatische zweite Stimme (`zwei:'auto'`), Trommelwirbel am Teilende. Tabelle `AUFBAU`: jedes Stück hat Auftakt, Thema, (zweites Thema), Höhepunkt mit zweiter Stimme und vollerem Schlagwerk und meist einen ruhigen Teil; Bosse beginnen mit vier Takten Spannung ohne Melodie. Längen jetzt 29–112 s.
- 13:21 Edo: Musik.html zeigt jetzt unten eine Leiste mit den Teilen des Stücks, Zeiger, Zeit, Runde und dem Hinweis «beginnt von vorne» (`compile` liefert dafür `teile`).

### Edo 20.12. 13:40 «mach alles, was du vorgeschlagen hast»: ERLEDIGT bis auf das Durchspielen von Hand
- **Von Hand ausgeschrieben:** Titel (Glocken-Auftakt, ruhiger Flötenteil mit Gegenstimme, Höhepunkt mit eigener zweiter Stimme), Tal von Ashfold (Flöten-Auftakt, Höhepunkt mit tiefer Terzstimme), Aschethron (Flötenklage, Höhepunkt mit Orgel in Gegenbewegung), Malgrim (eigener Höhepunkt mit neuem Thema über seinem Motiv).
- **Kampfstufen:** `M2.stufe` (0/1, bei Malgrim 0/1/2 nach `phase`): ab halber Lebensenergie kommen zweite Stimme, schnelle Becken und Pauke dazu; bei Malgrim in Phase 3 zusätzlich die Melodie eine Oktave höher und Pauke auf jeden Schlag.
- **Neue Stücke:** `lager` (Holzfällerlager, Schilfhafen, Schmelzerlager, Karawane; `MUSIK_ORT`), `kloster`, `grab` (Tal der Fürsten), `varek` (Kampfmusik, schaltet sich ein, solange Varek da ist). Jetzt 29 Stücke.
- **Vareks Motiv** (`TH_VAR`) als Einwurf bei jedem Auftritt (`M2.einwurf`).
- **Überblenden** beim Stückwechsel (alt 0,7 s aus, neu 0,35 s ein). **Leise Stücke lauter** (Moor, Höhlen, Frostbau, Sternwarte).
- **Soundeffekte:** `tone` für Effekte neu (Pulswelle, weicher Anschlag, kurzer Hall, Unterton bei tiefen Schlägen). `noise` unverändert.
- **Kael:** duckt sich an der Quelle (Stauchung, keine eigene Pose gezeichnet), hebt beim Siegel ab und verblasst.
- **Musik.html:** auf die Leiste klicken zum Springen, Teil zurück/vor, ±10 s, von vorne, «Teil wiederholen», bei Bossstücken Knöpfe für die Kampfstufen.
- **Berichtigung:** Die Lager spielten vorher nicht das Tal-Thema, sondern die Musik ihres Gebiets; nur das Tal der Fürsten fiel auf das Tal-Thema zurück.
- **Nicht gemacht:** Durchspielen von Hand (kann Claude nicht; Skript-Durchlauf t11 läuft).

### Edo 20.12. 14:04: Gegenstände sehen im Einsatz aus wie ihr Bild: ERLEDIGT
`src/23m-itemanim.js`: `itemZeig(img,cx,cy,ang,len)` dreht ein Item-Bild in eine Richtung. Schwertschwung zeichnet jetzt `SWICON[Stufe]` statt der alten Pixel-Linie (alle drei Klingen), Feuerstab zeigt in Schussrichtung (`21-render.js`), am Ende der Enterhaken-Kette fliegt das Hakenbild. Bogen, Bombe, Spiegelschild und Pfeil nutzten schon ihr Bild. Vorschau `Vorschau-Itemanim.png` (Schwert Stufe 1–3 und Feuerstab in vier Richtungen); Enterhaken nicht einzeln angesehen.

## Edo 20.12. 14:09–14:25: sechs Wünsche in einem Schritt: ERLEDIGT
- **Menüs mit der Maus** (14:09): Listenmenüs (Händler, Dorfausbau usw.), Schmiede, Spielstände im Titelbild und Gepäck lassen sich mit der Maus überfahren und anklicken; Tasten gehen weiter. Linksklick schliesst das Gepäck nicht mehr (Rechtsklick/Enter). `src/23n-mausmenue.js`.
- **Morgenklinge** (14:10): spiegelsymmetrisch neu gezeichnet, dazu die drei Teile (Griff, Parierstange, Klinge); der Schwung nutzt automatisch das neue Bild. `vorschlaege/morgen.py`.
- **Schreine, Erdhaufen, Urnen** (14:12): sprechen Kael nicht mehr von selbst an, man muss sie mit der Aktionstaste ansprechen (Tastenblase zeigt es).
- **Untere Dungeonwand** (14:13): die unterste Mauerreihe wird über den Figuren gezeichnet, nichts ragt mehr unten heraus.
- **Skelette** (14:14, 14:20): neu gezeichnet (Eisenreif, glühende Augen, Holzschild, zwei Laufbilder), Waffe ist ein gezeichnetes schartiges Kurzschwert statt einer Punktreihe. `vorschlaege/skelett.py`, `src/23o-skelett.js`.
- **Halle der Schatten** (14:17): statt Kreis und Kreuz in den Boden eingelassene Sonnenplatten, die aufglühen, wenn ein Schatten darauf endet (auch im Aschethron); Rätseltext sagt jetzt klar, was zu tun ist.
- **Sägewerk** (14:25): Stämme haben saubere Schnittflächen vorn und ein gerades Ende hinten; statt des drehenden Kreuzes ein Eisenrad mit Kurbelzapfen und Pleuel zum Sägeblatt.

## Edo 20.12. 14:33–14:35: Rätseloptik, Bedienungstexte, Reisesiegel: ERLEDIGT
- **Rätseloptik** (`src/23p-raetseloptik.js`): alle sechs neuen Rätsel angeschaut. Neu als Pixelgrafik: Pegelgläser mit Messingrahmen, Skala und goldenem Zeiger (Schleusenkammer, Aschethron), Farbsteine in Eisenfassung statt bunter Quadrate (Schleusenkammer, Lorenbahn), Gleise mit Schwellen, Drehscheiben-Weichen mit Messingpfeil, Prüfsiegel als Steinmedaillons (Sonne, Welle, Note), Fortschrittssteine (Klangkammer, Frostbau). Frostbau und Klangkammer passten sonst schon.
- **Bedienungstexte** (`src/23q-bedienung.js`): Platzhalter {A} {B} {Q} in Texten; am PC «Linksklick (oder J)» / «Rechtsklick (oder K)», auf Touch A / B / ⇄. Alle Item-Texte, Starthinweis, Überspringen, Schmiede, Gepäck, Abspann angepasst. Hinweisblase zeigt am PC eine kleine Maus statt «J».
- **Reisesiegel**: keine Tastenblase mehr über Kael; das Siegel leuchtet selbst auf (zweiter Runenring, heller Kern), unten steht «Linksklick oder J: zum Eingang reisen».

## Edo 20.12. 15:15–15:28: ERLEDIGT
- **Besiegte bleiben besiegt, bis du rastest** (`src/23r-rast.js`): jeder einzelne besiegte Gegner bleibt weg (draussen und im Dungeon), zurück erst nach Heilen an einer Feenquelle oder nach dem Tod. Ein Bett zum Schlafen gibt es im Spiel nicht. Bosse und geräumte Dungeonräume wie bisher. Merker `tot:` in den Flags, wird gespeichert.
- **Bohrwurm angreifbar** (15:18): Fehler behoben – der Sternwarten-Wurm hatte dieselbe Funktion `wurmAI` und überschrieb den Bohrwurm (keine Trefferfläche). Sternwurm heisst jetzt `swurmAI`.
- **Bauten einbinden, Punkt 1 und 2** (`src/23s-bauanker.js`): Sägewerk und Schilfhafen ohne eigenen Hintergrund; Wald bzw. Wasser liefert die Karte; Schlagschatten, Grasbüschel am Sockel, Wellen an den Pfählen.
- **Punkt 3 als Muster** (`vorschlaege/stil.py`): Sägewerk auf feste Palette mit dunkler Kontur umgerechnet, nur als Vergleichsbild, NICHT im Spiel. Wartet auf Edos Urteil.
- **Erinnerungsbilder (Sepia)** (15:28): bleiben stehen, bis der Spieler weiterdrückt; ein früher Druck blendet nur den restlichen Text ein.

## Edo 20.12. 15:38–15:41: alle grossen Bauten eingebunden und im Kartenstil: ERLEDIGT
- Edo: «jo» zu Punkt 3 und zum Übertragen; dazu Hochofen, Karawane, Kloster prüfen.
- **Hochofen, Kloster, Ahnenhalle** hatten dasselbe Problem (eigenes Mauerrechteck als Hintergrund): entfernt, die Felswand der Karte scheint durch. **Karawane** hatte keinen Hintergrund, bekam nur Schlagschatten.
- **Punkt 3 im Spiel** für alle sechs Bauten (Sägewerk, Schilfhafen, Hochofen, Kloster, Karawane, Ahnenhalle): farbtreue Stufung (Helligkeit 9 Stufen, Sättigung 6, Farbton bleibt) und dunkle Kontur. `vorschlaege/stil.py`, `vorschlaege/einbauen.py` baut alle Bilder neu ein.
- Schlagschatten und Bodenbüschel an allen Sockeln (`src/23s-bauanker.js`).
- **Blasebälge** (15:41) neu: Lederbalg mit drei Falten, beschlagenes Deckbrett, Griffbügel mit Kette, Messingdüse (`blasebalg()`).
- Dungeon-Fassaden angeschaut: sie laufen über die ganze Feldbreite und haben keine Rechteckkante; unverändert gelassen.

## Edo 20.12. 15:50: Softlock beim Schlackekoloss: ERLEDIGT
- Golems sind nur mit Bomben verwundbar, der Raum ist verriegelt, Bomben gab es dort keine. Neu: Notvorrat – steht ein Golem im Feld und Kael hat keine Bombe mehr, kommt nach gut 2 Sekunden ein Bombensack mit 3 Bomben (überall, wo Golems vorkommen). `src/23r-rast.js`.

## Edo 20.12. 15:53: Lorenbahn-Raum: ERLEDIGT
- Gleise, Weichen und Farbsteine werden vor den Figuren gezeichnet (Kael läuft über die Schienen, nicht darunter). Eigene Bogenstücke in den Kurven, Prellbock am Anfang, abgebrochene glühende Enden über der Lava. Esse neu: gemauerter Herd mit Bogenöffnung, Haube und Rauchfang, brennt und raucht, sobald die Glut ankommt. `src/23p-raetseloptik.js` (`bahnBoden`, `esseBild`).

## Edo 20.12. 22:39: Dungeon betreten ohne «Teleport»: ERLEDIGT
- Offenes Tor: Szene `eintritt` (0,8 s) – Kael läuft von seinem Standort in die Türöffnung und verschwindet im Dunkel, dann Abblende. Erstes Öffnen (`tor`): Kael geht an seinen Platz statt zu springen und läuft nach dem Aufgehen hinein. `src/23t-eintritt.js`.

## Edo 20.12. 22:47: App-Symbol fürs Handy: ERLEDIGT
- Symbol aus Kaels Spielfigur vor der Glutsonne (64er-Pixelraster): `icon-1024.png`, `icon-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon-32.png`, dazu `manifest.json` und die Verweise im Seitenkopf. Über «Zum Startbildschirm hinzufügen» erscheint Ashfold mit Symbol und startet im Vollbild quer.

## Edo 21.12. 10:22: Handyformat (quer): ERLEDIGT – am PC bleibt alles gleich (Edo 10:25: wichtig!)
- Handy quer (ab Seitenverhältnis 1,95): Breitformat, das Spiel füllt die ganze Bildhöhe; kompakte Anzeige oben in den Seitenfeldern (`src/23u-handy.js`), Knöpfe über den Seitenfeldern, Vollbild/Pause zwischen Anzeige und Steuerkreuz.
- Alle Änderungen gelten nur bei Touch-Bedienung (`isTouch`, CSS `.touch.breit`). PC-Ansicht unverändert, geprüft.
- Hochformat und schmalere Geräte (unter 1,95) behalten die bisherige Ansicht.

## Edo 21.12. 10:28: Joystick und alle Touch-Knöpfe im Spielstil: ERLEDIGT
- `src/23v-knoepfe.js`: Steuerkreuz als Steinscheibe mit goldenen Pfeilen, Knauf mit Glutstein, A/B als roter und blauer Edelstein in Eisenfassung, Wechseln/Pause/Vollbild als Steinknöpfe mit gezeichneten Symbolen. Nur bei Touch sichtbar, PC unverändert.

## Edo 21.12. 10:33: Touch-Knöpfe verschwinden in Szenen: ERLEDIGT
- In Szenen mit Balken und im Abspann werden Steuerkreuz und alle Knöpfe ausgeblendet (Klasse `szene`). Tippen aufs Bild zählt in Szenen und Dialogen als A; Hinweise heissen auf Touch «Tippen: überspringen/weiter». Nur Touch, PC unverändert.

## Edo 21.12. 10:38: Knöpfe ragen nie ins Spielfeld/in Textboxen: ERLEDIGT
- Der freie Rand neben dem Spielfeld wird gemessen; ist er schmaler als die Knopfgruppe, werden Steuerkreuz und Knöpfe samt Abständen verkleinert (CSS zoom, min. 0,55). Gemessen mit offener Textbox auf 844×390, 740×360, 640×360, 932×430: überall frei. `src/23u-handy.js`.

## Edo 21.12. 10:50 (Bild vom iPhone): Knöpfe ragten über den Rand: ERLEDIGT
- Ursache: Sicherheitsabstand für Notch/runde Ecken schob die Knöpfe nach innen. Quer sitzen sie jetzt ganz aussen (ohne diesen Abstand); zusätzlich wird am echten Bildschirm nachgemessen und nötigenfalls verkleinert. Vollbild/Pause im Breitformat leicht eingerückt (Kamera-Insel). `src/23u-handy.js`.

## Edo 21.12. 10:57 (Bild vom iPhone): Herz angeschnitten, A unter der Kamera: ERLEDIGT
- Handy-Anzeige links eingerückt (runde Ecken), A-Knopf tiefer und schräg neben B, Wechselknopf darüber. `src/23u-handy.js`.
- Bekannt: auf sehr schmalen Handys (740×360) mit vielen Herzen und vollem Inventar berühren Vollbild/Pause die unterste Anzeigezeile.

## Edo 21.12. 11:01 (Bild vom iPhone): Tippfläche lag unter dem Knopf, Schrift im Pausemenü überlappte: ERLEDIGT
- Ursache Tippfläche: CSS `zoom` (Safari). Neu setzt `src/23u-handy.js` Lage und Grösse jedes Knopfs als echte Pixelwerte, ohne zoom/transform. Joystick-Ausschlag skaliert mit. Getestet per Tippen auf vier Grössen inkl. Hochformat.
- Pausemenü Touch: «A Schwert, wählen» (kürzer, überlappt nicht mehr); Hinweis «A legt ihn auf B» statt «J/A» (PC: «Klick oder J»).

## Edo 21.12. 11:06: Hinweis «Handy drehen» im Hochformat: ERLEDIGT
- Nur Touch + Hochformat: Überblendung mit gezeichnetem, sich drehendem Handy und Text; Knopf «Hochkant weiterspielen» blendet sie aus, bis das Handy erneut gedreht wird. `src/23u-handy.js`.

## Edo 21.12. 11:09: Angeln neu: ERLEDIGT
- `src/23w-angeln.js`: Unterwasserbild mit Steg, Kael, Schilf, Pflanzen, Blasen; Haken führen (halten = hoch, loslassen = sinken), Biss, Drill mit grünem Feld und Fortschritt zum Steg, Fangbild mit Name, Länge und Rekord. Arten: Moorgrundel, Schilfbarsch, Aschkarpfen, Goldschuppe (selten), Alter Stiefel. Lohn nach Art und Grösse; Flasche nach 5 Fischen bleibt. Automatisch durchgespielt (Bot fängt).

## Edo 21.12. 11:16: Fische schöner, Titelbild auf dem Handy ohne Knöpfe: ERLEDIGT
- Fische neu gezeichnet (`vorschlaege/fische.py`): Schuppen, Flossenstrahlen, Kiemendeckel, Glanzauge, gegabelter Schwanz; Barsch mit Querbinden und roten Flossen, Karpfen mit Barteln, Goldschuppe mit Glitzern, Grundel schlank; Stiefel mit Schnürung und Algenfaden.
- Titelbild Touch: Knöpfe ausgeblendet; Stand antippen = wählen, nochmals = starten; «Löschen» zum Antippen über der Liste (zweimal). Fehler behoben: Ausblenden griff im Titel nicht, weil vor Spielstart noch kein Spielzustand existiert.

## Edo 21.12. 11:34: Touchflächen auf dem iPhone immer noch versetzt: DREI MASSNAHMEN, WARTET AUF EDOS RÜCKMELDUNG
- `src/23x-tippen.js` + Seitenkopf: (1) `apple-mobile-web-app-status-bar-style: black-translucent` (bekannter iOS-Versatz bei Startbildschirm-Apps im Querformat; wirkt erst nach Entfernen und Neu-Hinzufügen der App); (2) Seite fest verankert, Verschieben wird zurückgesetzt; (3) Knöpfe nehmen keine Berührungen mehr an, jede Berührung wird zentral nach Lage ausgewertet (Kreis um Knopfmitte + 9 px, Steuerkreuz + 16 px).
- Prüfhilfe: Drei-Finger-Tipp blendet Messwerte und Berührpunkt ein. Falls es weiter versetzt ist: Edo um Bildschirmfoto mit Prüfhilfe bitten.
- Am echten iPhone NICHT nachstellbar; im nachgestellten Handy funktionieren alle Knöpfe und das Steuerkreuz.

## Edo 21.12. 11:55: Makeover, alle 19 Kandidaten: ERLEDIGT
- Gegner neu gezeichnet: Schleim, Wolf, Krähe (2 Flügelbilder), Irrlicht (Flämmchen, 2 Bilder), Glutling (2), Bohrwurm (Segmente, Zahnkranz, 2), Läufer, Schemen (Kapuzengestalt), Fledermaus (3 Flügelbilder); Sandwirbel feiner und rund schattiert.
- Objekte/Gegenstände neu: Steinkopf-Block, Ofen im Haus, Kohlehaufen, Felsbrocken, Kreuz-Markierung, Grube, Heuballen, Klingenscherbe, Kohle.
- `vorschlaege/makeover.py`, `src/23y-makeover.js`. Verhalten, Grösse, Trefferflächen unverändert.

## Edo 21.12. 12:17: Sammelsymbole sinnvoll: ERLEDIGT
- Morgenklinge: Sammelsymbol setzt sich aus den drei echten Teilen zusammen (gefunden farbig, fehlend als Umriss), Anzeige «n/3». Mein allgemeines Scherbenbild vom Makeover ist wieder entfernt (es hätte das zusammengesetzte Symbol nach dem Laden überschrieben).
- Herzteile: Herz aus vier Vierteln, so viele rot wie gesammelt (n/4). `src/23y-makeover.js`.

## Edo 21.12. 12:43: Herzteil-Symbol neu: ERLEDIGT
- Basis ist jetzt das echte Herzbild des Spiels (`SPR.hc`), in vier Viertel geteilt; fehlende Viertel grau, gesammelte rot. `src/23y-makeover.js`.

## Edo 21.12. 12:52: Herzteil-Symbol = Glasherz (Variante J): ERLEDIGT
- Glasherz füllt sich mit roter Flüssigkeit, Pegel nach Fläche. Nach dem vierten Teil ganz voll und «4/4» im Pausemenü, bis das nächste Teil kommt.

## Edo 21.12. 12:58: Glasherz angeglichen, leeres Herz ab Spielbeginn: ERLEDIGT
- Glasrand gedämpftes Graublau (oben links heller), Flüssigkeit feiner schattiert; Feld im Pausemenü immer sichtbar, anfangs leeres Glas mit «0/4».

## Edo 21.12. 21:36: Geschichte erweitert (Emrik, Schal, Fürsten, Mira, Grab): ERLEDIGT
- Der Held von damals heisst Emrik. Den Namen spricht erst Aldric im Finale aus; Mira deutet vorher nur an («beginnt mit E»).
- Kael startet ohne Schal. Nach dem 1. Dungeon gibt Aldric ihm den Schal der Aschewanderer: Es ist Vareks alter Schal, den er in der Nacht des Banns weggeworfen hat. Vareks erster Auftritt kommt erst danach, er erkennt den Schal. Alte Spielstände nach Dungeon 1 haben den Schal automatisch.
- Wie die Fürsten zu Fürsten wurden: In der ersten Halle jedes Fürsten-Dungeons hängt rechts vom Tor eine Erlass-Tafel (Wunsch gegen Kette, «überbracht und bezeugt von Varek, Herold»).
- Mira: gestufte Gespräche nach 3, 4 und 5 Siegeln, nach 5 Tagebuchseiten und das Geständnis nach dem 6. Siegel (Parierstange ist Familienerbstück, ihre Urahnin war Kartografin des Ordens). Ein «!» über ihr zeigt ein neues Gespräch an.
- Stiller Hain (Bildschirm 9,9): hinter der Dornenhecke am Ostrand des Dorfes. Öffnet sich erst nach Miras Geständnis, der 7. Tagebuchseite oder dem Ende. Dort liegt Emriks Grab mit Aldrics Schal; nach dem Ende steht der Name auf dem Stein.
- Stein im Thronsaal ist jetzt die Stelle, an der Emrik fiel (kein Grab mehr).
- Datei: src/23z-geschichte.js, Bilder aus vorschlaege/geschichte.py.

## Edo 21.12. 22:45–22:59: Feinschliff und versperrte Wege: ERLEDIGT
- Aldrics Stab (nach dem Ende im Dorf-Süden) hat einen festen Fuss, richtige Tiefe und lässt sich ansehen.
- Enterhaken neu gezeichnet (Wurfanker mit drei Krallen, vorschlaege/haken.py).
- Schiebestein auf Druckplatte: Platte bleibt sichtbar, sinkt mit Klick, Funken und Lichtring ein, danach goldener Rand.
- Moor 1,4: Grab war nur über Oswins Wagen erreichbar. Durchgang unter dem Wagen geöffnet, Oswin steht jetzt links neben dem Wagen. Kerze an den Gräbern neu (Kerze auf Messingteller, kleine Flamme direkt am Docht).
- Frostkamm 1,-1: Weg zum Kloster im Norden war zu. See lässt sich jetzt links und rechts umgehen.
- Ursache dahinter: Quellen, Leuchtfeuer und Herzteil-Verstecke wurden automatisch gesetzt und konnten Wege abschneiden oder auf einem Grab landen. Jetzt nur noch auf Feldern, die keinen Weg trennen (gilt für Oberwelt und Dungeons). Prüfwerkzeug: test teil.py (zusammenhängende Flächen je Bildschirm).

## Edo 21.12. 23:09: Siegel im Haus, Schalter auf Siegel, Anzeige, «R2»: ERLEDIGT
- Das Gegenstück-Siegel wurde in jedem betretenen Innenraum gezeichnet, auch im eigenen Haus. Jetzt nur noch in Dungeon-Eingangshallen.
- Frostbau-Eingangshalle: Kristallschalter stand auf dem Rand des Siegels, zwei Felder weggerückt.
- Seitenanzeige: Zubehör-Bilder weichen der Zeile «Fee x/y» aus (bei vielen Herzen überlappte es).
- Glutaltar: Flammen sitzen jetzt in der Schale (kleine Lücke geschlossen).
- «Schild mit R2» war die Rüstung im Pausemenü. Eigenes Bild je Stufe (vorschlaege/ruestung.py), Infotext nennt Name und Stufe.

## Edo 21.12. 23:18 «alles umsetzen plus das im Plan»: ERLEDIGT
- Bosse: Rüstung zieht 25/40/50 % ab statt zu teilen; Boss-Schaden steigt je Dungeon (x1, x1, x1.5, x2, x2.5, x3, x3); Schonzeit immer 1,1 s; pro Bosskampf belebt nur eine Fee; unter 30 % Leben Raserei (30 % schneller, roter Schein). Malgrim: Raserei in der letzten Phase ab halber Trefferzahl.
- Notizbuch im Pausemenü (Taste N oder «Notizbuch» oben rechts anklicken/antippen): nächstes Ziel, Schal, Erlasse, Mira, Gräber, Hain.
- Erlass-Tafeln glimmen, bis sie gelesen sind.
- Kammer der Lasten (Frostbau 40,0): Steine als gestapelte Feldsteine, goldene Punkte zählen sie, einmaliger Hinweis beim Betreten.
- Aschefeld: Bildschirm 2,2 vor dem Aschethron ist grau verascht mit Ascheregen; nach Malgrims Fall wieder grün.
- Teppiche und Kissen im Karawanenlager gewebt (vorschlaege/teppich.py).
- Kaels Haus nach dem Ende: Zweig von Aldrics Stab im Topf, Korb vom Dorf, Aldrics Brief auf dem Tisch.
- Häuser: je Haus ein grosser Teppich und eine Türmatte; Schädel-Bodendeko in Häusern entfernt. (Aussenansicht der Häuser unverändert.)
- Glaswurm der Gläsernen Ebene neu gezeichnet (vorschlaege/glaswurm.py).
- Dungeons geprüft: Türen jedes Raums erreichen einander; gesetzte Dinge trennen nichts.
- Edo 23:46: Steine der Kammer der Lasten als richtige Pixelbilder (Feldsteinhaufen auf Steinplatte, im Eis eingefroren; vorschlaege/lasten.py).

- Edo 23:48: Häuser von aussen neu, jedes mit eigenem Gesicht (vorschlaege/haeuser.py): Oswins Laden, Aldrics Haus, Schmiede (Stein, Schieferdach), Gasthaus, Kartenstube, Bäckerei, Bauernhof (Strohdach, Holzwand), Kaels Hütte. Grösse und Tür unverändert.
- Edo 23:50: Statuen vor jedem Dungeon zeigen den Fürsten darin (nach Tor statt nach Gebiet); vor dem Aschethron steht Malgrim.

## Edo 22.12. 09:03: Neue Lieder für die neuen Stellen der Geschichte: ERLEDIGT
- src/23zc-musik3.js: schal (Aldric überreicht den Schal), mira (Miras Gespräche), hain (stiller Hain), emrik (Hain nach dem Ende), asche (Aschefeld vor dem Thron).
- Schal und Mira spielen nur während der Szene, danach kehrt das Stück von vorher zurück. Beim Lesen einer Erlass-Tafel erklingt Malgrims Motiv kurz auf der Glocke.
- Musik.html: neue Gruppe «Neue Geschichte» mit allen fünf Stücken.

## Edo 22.12. 09:54 «Gerne, alles nacheinander» (sechs Optimierungen)
- 1) Schwierigkeit: Schaden gewöhnlicher Gegner steigt je Gebiet (Moor x1.5, Schlacke x2, Frost x2.5, Glas x3, Asche x3.5; Dungeons 2 bis 6 gleich gestaffelt). Bosse nachgezogen (x1, x1, x1.5, x2.5, x3, x3.5, x4). Werte: GEBIET_MAL, DUN_MAL, BOSS_MAL in src/23za-feinschliff.js.

- 2) Spielstände sichern: Titelbild unten links «Spielstände sichern» (src/23zd-sichern.js). Als Datei speichern oder Code kopieren; einlesen per Datei oder Code. Alle Schlüssel, die mit «ashfold» beginnen.
- 3) Sauberer Start (src/23ze-start.js): dunkler Vorhang für gut eine Sekunde, bis alle nachträglich gemalten Bilder fertig sind.

- 4) Raumhilfe (src/23zf-raumhilfe.js): nach 75 s im selben Dungeon-Raum erscheint oben rechts «Tipp: H» (Handy: antippen). Der Tipp nennt nur, worum es im Raum geht.

- 5) Handy: Titelbild mit mehr Zeilenabstand, «Löschen» höher, «Spielstände sichern» oben links; Notizbuch mit grösserem Zeilenabstand, Antippen blättert nicht mehr doppelt; Offline-Modus über sw.js (zuerst Netz, ohne Netz die letzte Fassung). Die kleine Anzeige überlappt auf 740x360 nicht mehr.

- 6) Kleinigkeiten: Beim Betreten eines Dorfhauses läuft Kael in die Tür und verschwindet im Dunkel (CUTS.hauseintritt). Abgeschlossene Inseln aus höchstens zwei freien Feldern werden beim Laden mit Baum, Wasser oder Fels gefüllt. Mira spricht in der Heimkehr-Szene bereits («Kael ... wo ist Aldric?»), dort war nichts zu tun.

## Edo 22.12. 11:33 (Einstellungen, Rätsel durchrechnen, aufräumen)
- Einstellungen (src/23zg-einstellungen.js): Musik und Geräusche getrennt 0 bis 100 %, gespeichert unter ashfold_einst. Titelbild «Einstellungen», Pausemenü oben links (Taste E).

- Steuerung aus dem Pausemenü entfernt (Edo 11:36) und als Reiter «Steuerung» in die Einstellungen gelegt (PC: Maus und Tastatur, Handy: Knöpfe). Im Pausemenü steht dort jetzt die Beschreibung des gewählten Gegenstands.
- Schieberätsel durchgerechnet (vorschlaege/raetsel-loeser.py): 30,2 lösbar in 8 Schüben, 11,3 in 10, 30,0 in 7; 62,2 lösbar, sobald man per Enterhaken über die Gruben ist (3 nach rechts, 3 nach unten). Ein Raum setzt sich beim Neubetreten zurück, Sackgassen sind also nie endgültig; die Raumhilfe sagt das jetzt.

- Aufräumen: 28 frühere Fassungen von 23 Funktionen entfernt, die später neu deklariert wurden und nie liefen (17 000 Zeichen), dazu zwei leere Hüllen. Geprüft mit Fingerabdruck vorher/nachher (vorschlaege/snap.py): alle 605 Funktionen und alle 97 Bildschirme unverändert, einzige Abweichung die entfernte leere Hülle um drawMap. AUFBAU.md beschreibt jede Quelldatei und was sie umhüllt.
- README.md beschrieb noch den Prototyp («Die Ruine des Panzerkäfers», 6 Bildschirme); neu auf dem Stand des Vollspiels. Die Kurzbeschreibung des Repos (About) kann Claude nicht setzen, Edo muss sie selbst eintragen.

### 22.12. 12:40 – Grammatik-Durchsicht aller Spieltexte
- Alle 1257 Textstellen gelesen. Korrigiert: Einzahl/Mehrzahl bei gezählten Sätzen (Briefe, Statuen, fehlende Rubine), Komma statt Punkt bei Sekunden, «auf der Gläsernen Ebene» einheitlich, «wehtun», fehlendes Komma (Stiefel), unvollständige Sätze (Schutzamulett, Raumhilfe, Hain), Befehlsformen einheitlich kurz (Verlass, kehr), Tastenhinweise einheitlich klein (weiter, kaufen, nein).
- Inhaltlich: Abspann-Untertitel jetzt «Das Erbe der Aschewanderer»; Grossmutter und Geisterwache reden nicht mehr vom Schal, bevor Kael ihn hat; Runentor-Text ohne «Tempel» und «Bosstor».


### 22.12. 13:10 – Der alte Orden (Edos Wunsch 12:33, Ja zu den Entwürfen 12:56)
- Drei Geister, nur nachts, Duell, danach Name und Geschichte: Ansgar vor dem Aschethron (2,2), Edda am gefrorenen See (1,-1), Falk = bisherige Geisterwache (1,1, Belohnung wie bisher). Ansgar und Edda geben je 40 Rubine und erscheinen erst mit dem Schal.
- Schals in Kaels Farben (Edo 12:52).
- Ordenshalle (Raum 77,0): Falltür in Aldrics Haus ab dem Schal, 14 Haken mit Schildern, Schwurbuch auf dem Pult. Nach dem Ende: Schild KAEL, erstes Schild wieder EMRIK.
- Ende (Fassung mit sieben Seiten): Emrik, Aldric und der Orden als Lichtgestalten; besiegte Geister sind erkennbar.
- Notizbuch: Seite «Der Orden».
- Entscheid: Der Name Emrik fällt bei Ansgar und in der Halle nicht vor dem Ende (Ansgar sagt «der Beste von uns», erstes Schild zeigt nur ein E).


### 22.12. 15:05 – Lücken der Geschichte geschlossen (Edo 14:50)
- Varek: Aldric sagt neu «Als Malgrim das Land verbrannte, kniete er als Erster vor ihm» (vorher «in der Nacht des Banns», das widersprach den Tafeln). Notizbuch angepasst.
- Edda: «die Tore der Siegel», «zum siebten Tor ging er nie» (das Tor des Aschethrons war nie offen).
- Schwurbuch: zwei neue Seiten (einer blieb übrig und gründete den Orden neu; das Tal vergass, wovor der Orden wacht).
- Mira nach dem Ende: Sie hat die Antwort an den Kartenrand geschrieben (einmalig, mit Ausrufezeichen, Notizbuch «Miras Karte»).
- Falks Grab: kleiner Stein am Wegrand auf 1,1 (Feld 6,4).


### 22.12. 15:20 – Kaels Herkunft, Fassung A (Edo 14:59)
- Gewöhnliches Waisenkind, kein besonderes Blut: Eltern Ines und Tamo blieben im Nebel über dem Moor. Aldric nahm ihn auf («Ich habe Zeit.») und zog ihn in der Hütte der Eltern gross.
- Grossmutter am Dorfplatz erzählt es einmalig, sobald Kael den Schal trägt (Ausrufezeichen).
- Kaels Hütte: Bord mit drei Bechern (I, T, K) an der Rückwand.
- Aldrics Abschiedsbrief: eine Zeile dazu. Notizbuch: «Woher du kommst».


### 22.12. 17:35 – Krähen am Anfang (Edo 17:28, Ja zu Punkt 1 und 2)
- Ursache: Herzteil-Wächter auf der Dorfwiese (0,2) und nördlich (1,0): drei Krähen mit je 4 Treffern, schon ohne Schwert.
- Neu: Wächter erscheinen erst mit Schwert; im Tal zwei Krähen mit je 2 Treffern. Andere Gebiete unverändert. Punkt 3 (längere Warnung, langsamerer Sturzflug) wollte Edo nicht.


### 22.12. 18:20 – Touch-Steuerung und Texte auf dem Handy geprüft (Edo 17:33)
- Geprüft auf 852x393, 740x360, 667x375 und 568x320 (simuliert): alle Bildschirme abfotografiert, alle Knöpfe und Tipp-Bereiche durchgespielt (vorschlaege/handy-test.py).
- Fehler behoben: Pausemenü liess sich auf dem Handy nicht bedienen (Steuerkreuz bewegte die Auswahl nicht, Felder nicht antippbar, jedes Tippen zählte als A). Laden/Schmiede/Glutaltar: Zeilen antippbar. Schlussbild: A und B fehlten, jedes Tippen zählte als «Neues Spiel+».
- Überlappungen behoben (grosse Schrift auf kleinen Bildschirmen): «Fee x/y» im Seitenfeld, Zahlen im Inventar, «Einstellungen, Steuerung» gegen «Pause», Titel der Schmiede gegen Rubine, Werte im Schlussbild, Hinweiszeile auf dem Titelbild (16:9-Handys).
- Fenster Einstellungen/Spielstände: kompakter, rollbar, «Fertig»/«Schliessen» bleibt sichtbar.
- Am PC unverändert (alles an Berührung oder an die grosse Schrift gebunden).


### 22.12. 18:55 – Schal in der Sterbe-Drehung (Edo 18:50)
- Ursache: hatSchal() gab ausserhalb von Spiel und Pause immer wahr zurück, also auch bei «Game Over», wo sich Kael weiterdreht. Jetzt gilt das nur noch fürs Titelbild.


### 22.12. 19:40 – Leere Felder im Pausemenü (Edo 19:37, Bild)
- Leere Ausrüstungsfelder zeigten in der Beschreibung trotzdem den Gegenstand (z. B. «Pegasusstiefel: A legt sie auf B.»). Jetzt «Platz, noch leer».


### 22.12. 19:50 – Schwertübergabe (Edo 19:40)
- Vorher: Kael hielt das Schwert schon während Aldrics Rede hoch und hatte es bereits, danach kam die Übergabe-Szene und er hielt es nochmals hoch.
- Neu: Rede ohne Schwert, dann Szene «schwert», erst an deren Ende bekommt Kael das Schwert und hält es einmal hoch.


### 22.12. 20:00 – Weitere Fehler dieser Art gesucht (Edo 19:44)
- Aufwach-Szene: in zwei Bildern (aufsetzen, Beine über die Kante) trug Kael schon den Schal; übermalt.
- Mira begrüsste Kael mit «der Schal verrät dich», auch wenn er noch keinen trägt; ohne Schal jetzt anderer Satz.
- Grossmutter sagt nach meiner Korrektur von heute «Ich habe nie einen gesehen», auch wenn Kael den Schal trägt; der Satz wechselt jetzt.
- Geprüft und in Ordnung: Morgen-Szene nach der Ruine, Game Over, Titelbild (dort absichtlich mit Schal), übrige Schal-Texte (kommen erst nach dem Schal), keine weitere doppelte Übergabe.


### 22.12. 20:15 – Feenquellen kleiner (Edo 20:01)
- Quelle auf 75 % (30x33 statt 40x44), alle sechs Fassungen. Leuchten, Wasser, Funken, Feen und Tastenhinweis skalieren mit (QS in 23j-quelle.js).
- Feste Fläche: nur noch das Becken selbst statt der ganzen Nachbarfelder; von der Seite weiterhin ansprechbar.


### 22.12. 20:40 – Ausrufezeichen über Aldric (Edo 20:34)
- Erscheint vor der Schwertübergabe, für den Schal, nach jedem neuen Siegel und wenn die Morgenklinge geschmiedet ist; verschwindet, sobald man ihn in dieser Stufe angesprochen hat. Das Fragezeichen für den Griff bleibt.


### 22.12. 20:45 – «Esse» ersetzt (Edo 20:37/20:39)
- In allen zehn sichtbaren Texten: «Schmiedefeuer» (Brenna, Ignar, Tafel, Notizbuch, Tor der Schmiede), beim Lorenrätsel «Schmiedeofen». In Programmkommentaren steht das Wort noch.


### 22.12. 21:00 – Gegnerdichte (Edo 20:46–20:50, Ja zu allen vier Punkten)
- Gezählt: Moor 4,5 pro Feld (bis 7), Wald 4,0 (bis 6), Ruine 2,9 pro Raum (bis 5).
- Neu: Moor höchstens 3, Wald höchstens 4, Ruine höchstens 4 gewöhnliche Gegner (23zk-dichte.js). Besiegte rücken nicht nach.
- Herzteil-Wächter: Moor 1 Kröte mit 6 Treffern (vorher 2 mit 5), Gläserne Ebene 2 Krähen (vorher 3).
- Schaden der Gebiete unverändert. Späte Dungeons unverändert.


### 22.12. 21:25 – Varek im Hochofen (Edo 21:14)
- Varek wählte sein nächstes Feld nur nach dem Boden, nicht nach Aufbauten; im Schmelzerlager landete er in rund 12 % der Fälle im oder hinter dem Hochofen.
- Neu: Er erscheint nur auf Feldern, die Kael vom eigenen Standort aus zu Fuss erreicht (varekFelder in 23d-runde5.js). Gilt für alle drei Kämpfe.


### 22.12. 21:30 – Vareks Krähen (Edo 21:17)
- Vorher rief er jedes dritte Mal zwei Krähen, solange weniger als zwei da waren. Jetzt eine, und nur wenn keine mehr lebt. Gilt für alle drei Kämpfe.


### 22.12. 21:45 – Mira öfter sehen (Edo 21:29/21:31, «so wie du denkst»)
- Fassung A: Nach der ersten Schatzkarte steht Mira vor ihrer Kartenstube am Dorfplatz (1,2, Feld 9,9); alle weiteren Karten und Erzählstufen dort. Erstes Treffen bleibt im Moor.
- Im Moor steht an ihrem Platz ein Pflock mit Zettel.
- Hat sie etwas zu sagen: Aldric erwähnt es einmal je Stufe, Notizbuch-Eintrag «Mira». Ausrufezeichen gab es schon, neu auch für den Umzug.
- Aldrics Satz «Mira im Moor» heisst jetzt «Mira, die Kartografin».


### 22.12. 21:50 – Geister an den Gräbern mit Schal (Edo 21:33)
- Ursache: Die Grabgeister nutzten das Bild der Geisterwache, das seit heute Falk mit Schal zeigt. Sie haben das frühere Bild unter eigenem Namen zurück (FOLK.grabgeist).


### 22.12. 22:00 – Lampen beim Kloster (Edo 21:35)
- Vier Gebetslampen neu gezeichnet: Sockel, Säule, Lichthaus, geschwungenes rotes Dach, Schneehaube, Goldknauf; an und aus. Rätsel unverändert.


### 22.12. 22:10 – Irrlichter (Edo 22:05)
- Bisher nur mit Pfeil oder Bombe verwundbar, jetzt auch mit dem Feuerstab (eine Flamme genügt).


### 22.12. 22:35 – Fehler mit dem Spiegelschliff (Edo 22:29)
- Mit dem Spiegelschliff dauert der Schild 1,3 statt 0,7 Sekunden. Die Zeichnung rechnete noch mit 0,7, bekam eine negative Grösse und brach ab: Herzen, Waffen und Leiste verschwanden, das Spiel ruckelte. Behoben in 21a-optik.js.
- Sicherheitsnetz in 24-main.js: Nach einem Zeichenfehler werden offene Zeichenzustände geschlossen, damit ein einzelner Fehler nie wieder das ganze Bild mitreisst.


### 22.12. 22:50 – Ende (Edo 22:39 und 22:43)
- Abschied (nach Malgrim) und Heimkehr (Dorf): Jede Textzeile bleibt stehen, bis man selbst weiterdrückt (Hinweis «Klick oder J: weiter»). Diese beiden Szenen lassen sich nicht mehr mit einem Druck überspringen.
- Aldric steht im letzten Kampf deutlich sichtbar neben dem Siegel. In der Abschiedsszene sagt er letzte Worte («Es hält, Kael …») und vergeht im Licht; sein Stab liegt genau dort, wo er stand. Der besiegte Malgrim bleibt nicht mehr als weisse Figur stehen.
- Schlussbild: echte Spielzeit (zählt in S.flags.zeit, wird gespeichert; alte Stände zählen ab jetzt und zeigen ein «+»). Vorher stand dort die Tageszeit-Uhr.
- Schlussbild: «Enter oder K: zurück zum Titel» und «Neues Spiel+» stehen fest als zwei Zeilen da.


### 22.12. 23:00 – Malgrims letzte Phase entschärft (Edo 22:55, Vorschlag 1–3 angenommen)
- Aldric heilt Kael beim Wechsel in die letzte Phase vollständig (neue Textzeile).
- Schaden in der letzten Phase doppelt statt vierfach (bossSchaden in 23za-feinschliff.js).
- In der Raserei wird der Sturm nur noch schneller, schiesst aber nicht mehr zusätzlich dichter.
- Noch nicht gemacht, falls es weiter zu mühsam ist: längeres offenes Fenster (2,4 statt 1,6 s), schwächerer Sog.


### 22.12. 23:15 – Hauseintritt und Feststecken (Edo 22:57, 22:58)
- Hauseintritt: Kael lief unter dem Hausbild durch. Er wird in dieser Szene jetzt über dem Haus gezeichnet und verblasst in der Tür.
- Raumwechsel im Dungeon: Ist der Landeplatz hinter dem Eingang belegt, landet Kael auf dem nächsten freien Fleck daneben.
- Sicherheitsnetz: Steckt Kael im Dungeon länger als eine Viertelsekunde in etwas Festem, setzt ihn das Spiel frei.
- Offen: Ich konnte das Feststecken nicht gezielt nachstellen (909 Tür-Durchgänge geprüft, nur einer war knapp). Edo nach dem genauen Raum fragen.


### 22.12. 23:35 – Aufräumen zum Tagesabschluss (Edo 23:09)
- Doppelte Funktionen: keine mehr vorhanden (620 Funktionen geprüft, vorschlaege/dup.js).
- Acht unbenutzte Deklarationen entfernt (1260 Zeichen): treeTall(), fontUnits(), FONT, KB, KT, SAVE_KEY, PROP_CHARS, isIce. Ihr Name kam sonst nirgends im Quelltext vor (vorschlaege/unbenutzt.js).
- Fingerabdruck vorher/nachher (vorschlaege/snap.py): alle übrigen 618 Funktionen, alle 98 Bildschirme und alle Listen unverändert.
- Geprüft: Jede Quelldatei steht in AUFBAU.md, Quelltext und Repo sind gleich, im PC-Ordner liegt nichts Überzähliges.


### 22.12. 23:40 – Nerida (Edo 23:28)
- Betäubung nach dem Herausziehen mit dem Enterhaken: 2,2 statt 3,4 Sekunden (src/20a-etappe2.js).


### 23.12. 07:20 – Falks Grabstein neu (Edo 07:13, Entwurf A gewählt)
- Vier Entwürfe gezeigt (vorschlaege/falkgrab.py, Vorschau/Vorschau-Falks-Grab.png); Edo wählte A: Grabstein mit eingeritztem Schwert, Wachhelm obenauf, Moos. Im Spiel 16x24 statt 16x16.
- Text am Grab angepasst (Helm und Moos erwähnt). Der Stein bleibt am Wegrand nördlich des Dorfplatzes (Edo 07:12: nicht neben Emriks Grab).


### 23.12. 10:55 – Miras Weltkarte (Edo 10:33, Vorschau gezeigt, 10:50 «der Tisch passt so»)
- Kartentisch 12x6 Felder mitten in Miras Kartenstube (Raum 72,0); rundherum ein Feld Laufweg. Gezeichnet aus den echten 27 Bildschirmen der Oberwelt (vorschlaege/weltkarte.py, weltkarte_einbauen.py). Der stille Hain fehlt absichtlich.
- Sieben Tore rot eingekreist, erledigte werden durchgestrichen; Text am Tisch nennt die Zahl, nach dem Ende Miras Satz am Rand.
- Alte Kartentische, Teppich und zweiter Globus entfernt; Bett, Globus, Krug an der Wand.
- Wenn neue Oberwelt-Bildschirme dazukommen: test/ov.py, dann weltkarte.py und weltkarte_einbauen.py neu laufen lassen.

### Angenommen, noch zu bauen (Edo 23.12. 10:33) – jeweils Vorschlag zuerst
- Tauschkette durchs Tal (Idee 2).
- Gesichter in Gesprächen für die Hauptfiguren (Idee 7).


### 23.12. 11:20 – Tauschkette und Zeichenfarben (Edo 10:54 «oke passt», 11:10, 11:17 «Ja gerne»)
- Tauschkette «Das Erbstück» (src/23zq-tausch.js, erzeugt von vorschlaege/tausch_einbauen.py, Bilder vorschlaege/tausch.py): Grossmutter (ab dem ersten Siegel) → Bäckerin → Fischer → Odo (Holzfällerlager) → Ylva (Kloster) → Tarik (Karawane) → Hedda (Schmelzerlager) → Brenna. Stand in S.flags.tausch (0–8).
- Belohnung: Schalnadel der Aschewanderer (S.flags.nadel), sichtbar am Schal; jeder Treffer ein halbes Herz weniger, mindestens ein halbes (hurtPlayer in 20-logik.js).
- Hinweise: Satz beim Erhalten, Notizbuch «Tauschhandel», Pause unten links.
- Zeichen über den Köpfen (src/23zr-zeichen.js): Gelb = Hauptgeschichte, Grün = Nebenaufträge; das blaue Fragezeichen entfällt. Tauschkette: grünes Ausrufezeichen (Edo wollte keine Pfeile). Neue Figuren in QF_TORLEUTE bzw. qHaupt eintragen, sonst sind sie grün.
- Pause: echte Spielzeit statt Tagesuhr.
- Noch zu bauen: Gesichter in Gesprächen (Idee 7), Entwürfe zuerst zeigen.


### 23.12. 12:35 – Gesichter in Gesprächen (Idee 7; Edo 12:30 «Oke so einbauen»)
- 37 Brustbilder (64x64 px, im Spiel 32x32), eines je Figur: zehn Hauptfiguren von Hand (vorschlaege/gesichter2.py, gesichter3.py), alle übrigen aus dem Baukasten in gesichter4.py, eingestellt nach den kleinen Spielfiguren. Einbau: gesichter_einbauen.py → src/23zs-gesichter.js.
- Edos Vorgaben aus den Runden: realistischer und zur Spielfigur passend; nicht kantig; eigene Augen und Charakterzüge je Figur; Gegenstände nur, wo die Figur wirklich einen trägt, und eindeutig vorne (in der Hand, mit Faust) oder hinten (Tavins Rucksack, Falks Schwert); Falk als alter Wächter mit Bart und Schwert auf dem Rücken; Grabgeist ohne Halsband; Varek mit Plattenpanzer, Stachelschultern, Banner, Dorn mitten auf dem Schädel; Grossmutter mit rundem Dutt.
- Im Spiel steht das Bild links NEBEN dem Text (Text ab x=51, Umbruch 188 statt 224), Name darunter. Erzähltext ohne Sprecher bleibt ohne Bild in voller Breite. «VAREK: …» am Seitenanfang wählt das Gesicht, der Name wird entfernt.
- Offen: Texte in Zwischen- und Schluss-Szenen haben noch kein Gesicht; Kaels Gesicht wird nirgends gezeigt (er spricht nie); Falks kleine Spielfigur hat noch Struppelhaar ohne Bart.


### 23.12. 12:45 – Falks Spielfigur (Edo 12:37)
- Falks kleine Figur an sein Gesicht angeglichen (vorschlaege/geister.py): kurzes Haar mit Stirnband, Vollbart (über dem Schal gezeichnet), Narbe, Schwert schräg auf dem Rücken statt in der Hand. Gilt auch für seine Lichtgestalt am Ende (ordenshalle.py).
- ordenshalle.py nimmt für den Grabstein jetzt items/falkgrab_A.png, damit ein Neulauf den neuen Stein nicht überschreibt.


### 23.12. 13:30 – Aldrics Stab (Edo 13:22, Weg 1 gewählt)
- Der zurückgelassene Stab (Abschiedsszene, Dorf-Süden nach dem Ende) hatte einen goldenen Krummkopf, Aldric trägt aber einen Stab mit grünem Kristall in Goldfassung. Der Stab am Ende sieht jetzt gleich aus (src/23zt-stab.js, vorschlaege/aldricstab.py), das Leuchten ist grün statt golden.


### 23.12. 13:35 – Aldrics Stab, zweite Runde (Edo 13:25)
- Der grosse Stab ist jetzt gewellt wie in Aldrics Hand und besser schattiert: Schaft in vier Holztönen mit Astringen und Glanzpunkten, Goldfassung mit Licht- und Schattenkante, Kristall mit Facetten.
- Offen: Auf Aldrics Gesicht im Gespräch ist der Stab noch gerade.


### 23.12. 13:40 – Aldrics Stab, dritte Runde (Edo 13:26 «findest du die sehen gleich aus?»)
- Nein, sie sahen nicht gleich aus (eckiger Kristall, breites Goldband, zu dicker, zu stark gewellter Schaft). Jetzt Pixel für Pixel von der Figur abgenommen und vergrössert: eiförmiger Kristall (oben links weiss, unten rechts grün), Goldrand rechts, kleiner Goldkelch, schlanker Schaft mit denselben leichten Versätzen und hellen Astpunkten.


### 23.12. 13:45 – Aldrics Stab kommt an Emriks Grab (Edo 13:29, 13:31: Platz 3, «kombiniert wie man ihn dahinbringt»)
- Nach dem Ende steht der Stab wie bisher auf dem Dorfplatz. Erstes Ansprechen: Hinweis, wohin er gehört (mit Wegbeschreibung zur Dornenhecke, falls man den Hain nie betreten hat). Zweites Ansprechen: Kael nimmt ihn mit und trägt ihn sichtbar.
- Am Grab im stillen Hain (9,9) stellt er ihn neben Emriks Stein; kurzer Text, der Stab bleibt dort stehen und lässt sich ansehen.
- Auf dem Dorfplatz bleibt der junge Trieb zurück. Notizbuch-Eintrag «Aldrics Stab».
- Die Heimkehr-Szene (Brenna: «Mitten unter uns») bleibt unverändert; der Trieb erfüllt ihren Satz.


### 23.12. 13:55 – Der Stab kommt in der Heimkehr-Szene ans Grab (Edo 13:38: «so meinte ich das nicht»)
- Die Fassung von 13:45 (Stab selbst hintragen) ist entfernt. Gemeint war: Kael hat den Stab bei der Rückkehr, und das versammelte Dorf bringt ihn gemeinsam zum Grab.
- Heimkehr-Szene jetzt in zwei Teilen: Dorfplatz wie bisher bis «Kael hält den Stab hoch»; Brenna: «Dann bringen wir ihn dorthin, wo er hingehört.»; Mira kennt den Ort; Blende; stiller Hain (9,9) mit allen Dorfleuten im Halbkreis; Kael stellt den Stab neben Emriks Stein, der Trieb wächst dort; Grossmutter: «Jetzt sind sie wieder beieinander.»; Schlusssatz. Dauer 59 s, jede Zeile wartet weiter auf einen Druck.
- Wer den Hain nie betreten hat, sieht ihn hier zum ersten Mal (hainDa wird gesetzt).
- Nach dem Ende steht der Stab im Hain (ansehbar), der Dorfplatz ist frei. Notizbuch «Aldrics Stab».


### 23.12. 16:05 – Aufräumen nach den Umbauten (Edo 15:54/15:56)
- Alter Stab auf dem Dorfplatz entfernt (Zeichnen, Anstossen, Ansehen in 23za-feinschliff.js und 23a-ende.js); die Notschalter in 23zu-stabgang.js sind damit auch weg.
- Die Heimkehr-Szene steht jetzt vollständig in 23zu-stabgang.js; die alte Fassung in 23a-ende.js und der wirkungslose Hüpf-Zusatz in 23zn-ende.js sind entfernt.
- Tauschpfeil-Bild entfernt (tausch.py, 23zq-tausch.js).
- Fingerabdruck vorher/nachher: alle 98 Bildschirme und alle Listen gleich; geändert nur drawStab und ofenDraw (weniger Zusätze), entfernt stabDa und stabVorn. Keine doppelten, keine unbenutzten Deklarationen.
- Absichtlich geblieben: Kaels Gesicht ist eingebettet, wird aber noch nirgends gezeigt (offener Punkt).


### 23.12. 16:20 – Kaels Bild in Aldrics Haus (Edo 16:13)
- Kaels Gesicht hängt als gerahmtes Bild an der Wand in Aldrics Haus (76,0), links neben dem Kamin; ansehbar, der Text hängt davon ab, ob Kael den Schal schon trägt. Damit ist der offene Punkt «Kaels Gesicht wird nirgends gezeigt» erledigt (in vorschlaege/gesichter_einbauen.py).


### 23.12. 16:30 – Kaels Bild, zweite Runde (Edo 16:17, 16:18)
- Das verkleinerte Gesicht sah an der Wand unsauber aus, ein eigens gezeichnetes Bild noch pixeliger. Edo: «mach es doch so wie der Charakter aussieht». Im Rahmen steht jetzt Kaels eigene Spielfigur (Blick nach vorn, mit Schal) in Spielgrösse, Ausschnitt Kopf bis Schal; schmaler Goldrahmen, weil von der Wand nur etwa 11 Pixel sichtbar sind.


### 23.12. 19:30 – Inneneinrichtung der Häuser (Edos Wunsch 16:23)
- Alle sieben Häuser und Oswins Laden sind eingerichtet (src/23zv-einrichtung.js, erzeugt): Schmiede (Esse nach dem Hochofen, Blasebalg, Amboss, Schleifstein, Werkbank, Tresen), Gasthaus (Fasswand, Theke, Kochkamin, lange Tafel, Treppe, Gästenische), Kartenstube (Rückwand und Türstreifen um den Kartentisch), Bäckerei (Backofen, Knettisch, Brotregale, Backtrog), Bauernhof (Heuberg, Hühnergehege, Spinnrad, Butterfass), Kaels Hütte, Aldrics Haus (Bücherwand, Siegeltisch, Schreibtisch mit Brief), Laden (Warentische, Lager).
- Stil wie Sägewerk und Hochofen (Zeichenmaschine eng.py), Schlagschatten für Tiefe; Edo hat die Beispiele um 19:28 freigegeben.
- Teppiche neu gewebt, je Raum eigenes Muster: Laden (Rautenfeld), Gasthaus (Zickzackbänder), Kaels Hütte (Rautengitter, Sternreihe), Aldrics Haus (Rundmedaillon mit sieben Punkten).
- Unverändert an ihrem Platz: Türen, Truhen, Kaels Bett und Schal-Haken, Becher/Zweig/Korb/Brief in der Hütte, Kaels Bild und Falltür bei Aldric, Theke/Regale/Preise im Laden, Miras Kartentisch.
- In den Häusern gibt es keine Krüge mehr zum Zerschlagen und oben keine Fackeln; Esse, Kamine und Kerzen leuchten selbst.
- Geprüft: Durchlauf t11 bis Abspann, e3, e6, szene, seiten, Handy 852x393; in allen acht Räumen Platz hinter der Tür frei, alle Ansehtexte und alle Story-Plätze erreichbar.
- Noch offen dazu: Fussmatten vor den Türen im neuen Teppichstil (angeboten, nicht bestellt); Kaels Bett ist noch die alte kleine Kachel; Stroh im Hühnergehege und Heugabel schöner; Kartenstube-Türstreifen hat nur kleine Stücke; Aldrics Teppichmedaillon wird vom Tisch verdeckt.


### 23.12. 20:20 – Truhen neu (Edos Wunsch 19:47, Wahl 20:05: A, A, C)
- Drei Truhenarten statt einer (src/23zw-truhen.js, erzeugt): gewöhnlich A (Holz, Eisenbänder, Goldschloss) für kleine Schlüssel, Rubine, Schätze, Material, Herzteile und Häuser; Boss-Schlüssel A (dunkles Eisen, Goldbänder, Hörner, Rubin); Gegenstand C (heller Stein, Gold, Siegelscheibe, Sockel) für Bogen, Haken, Bomben, Feuerstab, Stiefel, Spiegelschild, Kohle.
- Bänder symmetrisch; offene Truhen mit nach hinten geklapptem Deckel und Blick in den Kasten.
- Boss- und Gegenstandstruhe leuchten schwach rot bzw. türkis, solange sie zu sind.
- Geprüft: Durchlauf t11 bis Abspann, Truhen in fünf Dungeonräumen angesehen.


### 24.12. 15:50 – Nacharbeit an der Einrichtung und Gesichter in Szenen (Edo 14:57, freigegeben 15:46)
- Kaels Bett neu im Stil der Möbel (gleiches Feld, gleiche Grösse); die sechs Bilder des Aufstehens sind mit dem neuen Bett neu zusammengesetzt (vorschlaege/bett.py, src/23zx-bett.js).
- Bauernhof: Stroh im Gehege als Büschel mit Halmen statt Scheibe, Heugabel steckt sichtbar im Heu.
- Kartenstube: vor der Tür ein breiter Planschrank und ein Gestell mit Kartenköchern samt Messgerät.
- Aldrics Teppich grösser, das Medaillon liegt als Ring um den Siegeltisch.
- Fussmatten in allen sieben Häusern im Teppichstil, je Haus eigene Farbe; die alte Matte entfällt dort.
- Gesichter jetzt auch bei gesprochenen Texten in Zwischen- und Schlussszenen (src/23a-ende.js).
- Kael hat ein Gesicht ohne Schal (kael0); es gilt, bis er den Schal bekommt (gsBild in 23zs).
- Truhendeckel: nichts geändert. Der Deckel verdeckt Kaels Füsse nur, wenn er hinter der Truhe steht, das ist räumlich richtig.
- Geprüft: Durchlauf t11 bis Abspann, e3, szene; fünf neu gemalte Räume (Tür frei, Texte erreichbar); Aufsteh-Szene angesehen.


### 24.12. 16:05 – Controller-Unterstützung (Edos Wunsch 15:50)
- Neuer Baustein src/23zy-controller.js: Stick oder Steuerkreuz bewegen, A Schwert/ansprechen/bestätigen, B oder X Gegenstand, Y/LB/RB Gegenstand wechseln, Start Pause, Back Tipp (in der Pause Notizbuch). Geht im Spiel, in Menüs, im Laden und auf dem Titelbild.
- Belegung steht in den Einstellungen im Reiter «Steuerung»; beim ersten Knopfdruck erscheint kurz «Controller erkannt».
- Tastatur, Maus und Handy unverändert.
- Geprüft mit nachgestelltem Controller im Testbrowser (alle Knöpfe, Stick mit Totzone, schräg laufen, Dialog, Pause, Notizbuch), dazu t11 und Handy-Test. Nicht geprüft: echter Controller.


### 24.12. 16:25 – Ganz mit Controller spielbar (Edos Wunsch 15:58)
- Bedienhinweise: alle 35 Stellen laufen über hw(handy,tastatur) und nennen Controller-Knöpfe, solange zuletzt der Controller benutzt wurde (z. B. «A: weiter», «Y», «Start: weiter»). Echte Taste, Maus oder Finger schaltet zurück.
- Fenster über dem Spiel: Einstellungen (im Pausemenü mit X) und «Spielstände sichern» (auf dem Titelbild mit Back) lassen sich bedienen: Stick wählt, links/rechts stellt Regler, A drückt, B oder Start schliesst.
- Freies Zielen: rechter Stick gibt die Richtung für Bogen, Enterhaken und Feuerstab, Zielmarke neben Kael, B/X/RT löst aus.
- Titelbild: A startet den gewählten Stand (wie Start).
- Vollbild-Ablehnung des Browsers ohne echte Geste wird still hingenommen.
- Geprüft mit nachgestelltem Controller: Hinweise auf Titel und in Szene angesehen, Einstellungen (Regler 100 -> 90), Sichern-Fenster auf/zu, Zielschuss schräg, t11, Handy-Test. Nicht geprüft: echter Controller, Tablet.


### 24.12. 16:45 – Drei Meldungen von Edo aus dem Spieltest mit Controller
- 16:13 «triggert immer den Text der Beschreibung, meeega nervig, und es kommt das Maussymbol»: Erdhügel, Schrein und Urne reagieren nur noch, wenn Kael davorsteht, hinschaut und kein Gegner mehr im Raum lebt (hzVor in 23f-herzteile.js). Vorher reichte Nähe. Die Blase zeigt mit Controller den A-Knopf statt der Maus.
- 16:15/16:20 Zielen: rechter Stick zielt, RT schiesst (Druck auf den Stick kurz eingebaut und wieder entfernt, Edo: «doch nicht gut»). Rechter Stick wird auch bei Controllern ohne Standard-Belegung gesucht.
- 16:18 «Boss besiegt und im selben Moment gestorben, Herz despawnt»: Herzcontainer wird im Spielstand gemerkt und liegt beim nächsten Betreten des Raums wieder da (src/23zz-herzcontainer.js). Stände, denen genau ein oder zwei solche Herzen fehlen, bekommen sie einmalig nachgeliefert.
- Geprüft: Herzteil-Test (alle 20 Stellen weiter holbar), Herzcontainer-Test (liegt nach Raumwechsel wieder da, nach Aufheben nicht mehr, Nachlieferung 8 -> 10), t11, e3, e6, szene, Controller-Test.


### 24.12. 16:40 – Zielmarke (Edo 16:30: «man kann zielen und schiessen, aber man sieht nicht wohin»)
- Ursache: Die Marke hing an der Gegenstandswahl und fehlte beim Bogen (der gilt als gewählt, wenn nichts anderes gewählt ist). Jetzt erscheint sie immer, sobald der rechte Stick ausgelenkt ist: grösseres Kreuz mit Punktlinie von Kael aus, je weiter der Stick, desto weiter draussen.
- Geprüft mit nachgestelltem Controller und Bogen als Standardwahl (zwei Richtungen angesehen, Schuss schräg).


### 24.12. 16:50 – A-Blase (Edo 16:32: «der A-Buchstabe ist etwas gross geraten»)
- Das A in der Hinweisblase ist kleiner und sitzt im roten Knopf, am PC mit Controller und am Handy gleich (src/23q-bedienung.js). Am Handy ragte es im Test ebenfalls über den Knopf hinaus.


### 24.12. 16:55 – Zielmarke dezenter (Edo 16:39)
- Zielmarke ist jetzt ein kleines, halb durchsichtiges Kreuz mit feinen Punkten, ohne Pulsieren («eine Hilfe, nicht im Fokus»).
- Solange der Controller benutzt wird, sind das Mauskreuz und der Mauszeiger ausgeblendet; Mausbewegung, Klick oder Taste holt sie zurück.
- Angeboten, nicht bestellt: Zielen am Handy (B halten und ziehen).


### 24.12. 17:05 – Zielen am Handy und Feldbeschriftung (Edo 16:47)
- Handy/Tablet: Ist Bogen, Enterhaken oder Feuerstab gewählt, schiesst ein Tipp aufs Spielbild genau dorthin (Edos Wahl «2. aufs Bild tippen»). B schiesst weiter in Blickrichtung. Kurze dezente Marke an der getippten Stelle. In Gesprächen, Menüs und mit anderen Gegenständen tut der Tipp nichts Neues.
- Die Beschriftung über den zwei Gegenstandsfeldern passt zum Eingabegerät (slotLab): Maus «L-Klick»/«R-Klick», Finger «A»/«B», Controller «A»/«RT», auch mit Controller am Handy oder Tablet.
- Beim Fund von Bogen, Haken und Feuerstab steht am Handy und mit Controller ein Satz dabei, wie man zielt; in den Einstellungen unter «Steuerung» ebenfalls.
- Geprüft: Tipp-Schuss in zwei Richtungen, kein Schuss mit Bomben oder im Gespräch, Beschriftung in allen drei Arten angesehen, t11, Handy-Test, Controller-Test. Nicht geprüft: echtes Handy.


### 24.12. 17:15 – Tal der Fürsten (Edo 16:54)
- Das Gras am Fuss der Halle ist aschgrau-violett statt grün (bauGrasBild kennt jetzt das Gebiet «grab»).
- Corvin, der Grabwächter, sagt nicht mehr immer «Du hast sie erlöst». Sein Satz richtet sich danach, wie viele der fünf Fürsten besiegt sind: keiner («Noch hängt jeder von ihnen an seiner Kette …»), einige («Zwei von ihnen hast du schon erlöst …»), alle fünf (wie bisher). Auch die Folgezeile passt dazu.
- Geprüft: drei Fälle (0, 2, 5 Fürsten) gelesen, Bild angesehen, t11, e6.


### 24.12. 17:35 – Varek und Aldrics Schal (Edo 16:56)
- Varek lässt sich im Kampf nicht mehr in Felsen, Bäume, Zäune oder Falks Grab stossen; er bleibt an seinem letzten freien Platz (src/23zzb-varek.js).
- Steht Varek hinter Falks Grab, liegt der Stein jetzt vor ihm.
- Vareks Thema spielt, sobald er erscheint: in der Auftrittsszene von Anfang an, im Gespräch direkt danach und im Kampf. Erst nach dem Gespräch kommt die Ortsmusik zurück.
- Aldric sagt beim Schal nicht mehr «Frag mich nicht, wem. Noch nicht.», um es Sekunden später doch zu sagen. Neu: «Wem, das wollte ich dir in Ruhe erzählen. Dafür ist später Zeit.» Nach Vareks Auftritt: «So viel zu später, Kael: Der Schal, den du trägst, war einmal seiner.»
- Geprüft: Musik in Szene/Gespräch/danach, Stoss ins Grab, Bild Varek hinter dem Grab, t11, e3, e6, szene.


### 24.12. 17:40 – Aldrics Satz (Edo 17:06)
- Statt «So viel zu später, Kael:» sagt Aldric nach Vareks Auftritt: «Das ging schneller, als ich dachte. Der Schal, den du trägst, war einmal seiner.»


### 24.12. 17:50 – Mühlen-Quest nicht mehr überspringbar (Edo 17:25/17:28)
- Die Dornenkrähen vor dem Mühlentor erscheinen erst, wenn man mit Runa im Holzfällerlager gesprochen hat (vorher: von Anfang an, Runa liess sich überspringen). Gleiche Regel wie bei Quorr, Glutlingen und Sandwürmern.
- Tobin schickt einen vorher zu Runa.
- Geprüft: t11, mk.py. Alte Spielstände mit schon besiegten Krähen bleiben gültig.


### 24.12. 18:25 – Easteregg: geheime Abspann-Szene (Edo 17:36 bis 18:18)
- Wer auf dem Ende-Bild 27 Sekunden nichts drückt: Bild wird dunkel, 27 Glutfunken, Kael läuft mit Schal herein, winkt (neuer Arm, zwei Stellungen) und sagt «Du bist geblieben.» / «Danke fürs Spielen!». Erste Taste schliesst nur die Szene.
- Geprüft: gh2.py (Zeit, Taste), t11. Nicht geprüft: am Handy.
- Easteregg-Ideen, noch nicht bestellt: Zahl 27 an sechs Stellen (Kaels Truhe, Kartenstube Band 27, Ladenpreis, Tobins 27 Rubine, Grabstein, Fass im Gasthaus), Hühnerschwarm, Töpfe-Schimpfen, alter Mann in der Höhle, Grabstein-Sprüche, Bücherregal, Anspielung auf NULLSTORM/NOVA STRIKE, Entwickler-Raum, Tastencode mit geheimem Musikstück, seltene Zufälle.


## OFFEN
- Balance: nach Edos Spieltest nachstellen (Werte stehen in BOSS_MAL in src/23za-feinschliff.js).
- Balance Malgrim, Reserve: offenes Fenster 2.4 s, schwächerer Sog.
- Falls Kael wieder in einem Raum hängen bleibt: genauen Raum notieren.
- Angeboten, nicht bestellt: Schlussszenen in Neues Spiel+ überspringbar (halten), Hinweis im Eisraum, Blume auf Falks Grab.
- Controller: mit echtem Controller von Edo testen lassen (PC und Tablet). Nicht mit Controller möglich: Code eintippen und Datei wählen im Fenster «Spielstände sichern», Vollbild umschalten. Angeboten: Bildschirmknöpfe am Tablet ausblenden, sobald ein Controller erkannt ist.
- Noch nicht geprüft: Schlussszenen am Handy durchtippen, alter Spielstand, Handy hochkant, Vollbildknopf, Einkaufen im Laden von Hand.
- Edo selbst: GitHub-Beschreibung («About») setzen.
