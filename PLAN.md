# RUNDE 3 (Edos Liste vom 19.12.2026, 18:03) – STATUS: IN ARBEIT
# Arbeitsweise wie Runde 2 (bauen, testen, Vorschau ansehen, PLAN.md, GitHub UND C:\Users\jonah\Documents\Ashfold, Bericht, nächsten Lauf mit send_later). Nach R3h: «fertig», kein weiterer Lauf.
# Edos Vorgaben: Detailgrad wie Bosse in A Link to the Past (Referenzbild: grosser gepanzerter Boss mit Stacheln, Schwanz, leuchtendem Kern; nur als Massstab für Detail, nicht kopieren); Rätsel wie Zelda-Tempel.
#  R3a [erledigt 19.12.] Sofortfehler: Glutaltar-Menü reagiert zuverlässig auf W/S und Pfeile (eigene Tastenerkennung), zurückgeworfene Geschosse bleiben Lichtkugeln statt Pfeile.
#  R3b [erledigt 19.12.] src/20q-runde3b.js + Posen in 20o: je Boss ein Angriffsbild (NERIDA[2], BORVAK[2], IGNAR[2], YSOLDE[2], SERA_ATK/SERA_STUN, MALG_ATK/MALG_STUN), `bossPose` (Atmen, Ausholen, Neigen im Sturm, Taumeln) für alle `_boss`-Sprites, Gefahrenfelder `haz`/`updateHaz`/`drawHaz`, `bossAbility`: Käfer Steinschlag nach Wandtreffer, Nerida Geysire, Borvak Raketenfaust, Ignar Flammenspur, Ysolde Frostring (friert ein), Seraphon Lichtstrahlen, Malgrim Kreuzschlag; Drache neu mit Flügelschlag (DRACHE2), dritte Gestalt als Aschenherz mit Auge (HERZ, neues drawMalgrim). Test r3b.py. Offen aus R3b: Gesichter nur leicht angepasst.
#  Nachtrag 18:20: `detailPass` in 20o (Flächenmuster je Boss: Schuppen, Nieten, Risse, Runen, Platten, Frost; Kantenlicht, Schatten, Glanzpunkte) und Stacheln mit orangen Spitzen (`spikes`) für Borvak, Ignar, Ysolde, Malgrim; Drache mit Schuppen.
#  R3c [erledigt 19.12.] in src/21a-optik.js: drei Schwerter (`SWLV`: Stahl, Glutklinge mit Flammenschweif und Funken, Morgenklinge golden, länger, mit Leuchten; Icons `swordIcon`), Spiegelschild-Einsatz `drawMirrorUse` (Schild mit Glanz und Lichtbögen), Sprint-Nachbilder `drawDashFx`, Geschossformen je Gebiet `shotShape` (Tropfen, Dornenkugel, Flamme, Eissplitter, Stern, Schädelkugel), Blöcke gleiten (`pushAnim`, Staub). Test r3c.py.
#  R3d [erledigt 19.12.] Welt: Dungeons und Dungeon-Eingänge individueller und mit mehr Tiefe (Wände, Höhenstufen, Schatten, eigene Architektur je Dungeon), Glutaltar (Teleporter) schöner, Sandstürme besser gekennzeichnet und in Bewegung, Siegel im Bossraum sichtbar und nach dem Sieg verändert. → src/21b-welt.js: eigene Wand-/Bodenkacheln für Mühle, Höhlen, Schmiede, Frostbau, Sternwarte, Aschethron; gateFx je Tor; neuer Glutaltar + altarFx; Sandstürme wandern (wirbelMove) mit Sogkreis; drawSeal im Bossraum (matt/gerissen vor, leuchtend/drehend nach dem Sieg). Test r3d.py.
#  R3e [erledigt 19.12.] Rätsel deutlich schwerer und grösser, an Zelda-Tempel angelehnt (raumübergreifend: Schalter, Schlüsselketten, Blöcke, Wasserstand/Feuer/Eis/Licht je Dungeon), bestehende Räume überarbeiten. → src/20r-raetsel.js: Kristallschalter Ω (Schwert/Pfeil) wechselt tempelweit rote/blaue Sperren (я/Я, б/Б, Zustand S.flags["sw:<nr>"]), Runensteine Σ/σ (3 je Tempel, 4 im Aschethron), Runentor Γ vor jedem Bosstor (Dungeon 2–7), Insel-Schalter nur per Pfeil, Zäune an Türen; Platzierung per put/ring/isl/fen (prüft freie Felder, RBAD muss leer sein), rUnstick, Runenanzeige. Tests r3e.py (Löser: alle Runen erreichbar, keine Sackgasse), r3e2.py. Nachtrag Edo 19:11: Schädel ohne eigenen Hintergrund (SKULLS), natürlichere Bodenrisse (crackArt) in 21b-welt.js. Der erste Dungeon (Panzerkäfer) bleibt bewusst unverändert als Einstieg.
#  R3f [offen] Ende und Musik: Bossmusik je Boss neu komponiert und wiedererkennbar; nach dem Endsieg kein abruptes Ende, sondern emotionale Schlussszene und Rückkehr ins Dorf, wo die anderen warten.
#  R3g [offen] Edo 18:34: Neuer Spielbeginn. Kael liegt im eigenen Haus im Bett und wird vom Beben geweckt (ein paar Dialoge). Dann muss man zuerst Aldric finden; er gibt den Auftrag und erzählt die Geschichte (wie, wo, warum, was). Bestehenden Prolog/Intro entsprechend umbauen.
#  R3h [offen] Edo 18:42: NACH allem Bisherigen pro Boss 3 weitere Aussehens-Varianten als Vorschlag schicken (7 Bosse × 3, dürfen stark vom jetzigen abweichen, noch mehr Details, beste Mühe, eigene Referenzen suchen: per WebSearch Stilrichtungen/Bossdesigns recherchieren, nichts kopieren). Nur Vorschlagsblatt (PNG, gross, beschriftet), NICHT ins Spiel einbauen; Edo wählt danach aus.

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
