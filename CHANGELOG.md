# Änderungen

Die neueste Version steht oben. Der Abschnitt einer Version wird beim Veröffentlichen automatisch als Release-Text übernommen und auf der Startseite des Repos angezeigt.

## 1.9.3 · 07.12.2026 · Credits und Lizenzen

- „Credits und Lizenzen“ ist im Systemmenü und im Tray verfügbar. Dort stehen die Quellen von Grafiken, Musik, Soundeffekten und Schriften sowie die mitgelieferten Lizenztexte.
- Dialoge und Menüs verwenden eigene Begriffe für die Stadt, den Drohnenkampf und das Dojo.

## 1.9.2 · 07.12.2026 · Bedienung nach dem Spielmodus

- Sobald ein Spiel oder ein als Spiel gemerktes Programm endet, lassen sich das Menü wieder anklicken und Shadepi und Raven wieder greifen.
- Die Trefferprüfung berücksichtigt alle Monitore. So gehen Klicks auf freie Desktop-Flächen durch und Figuren lassen sich über Monitorgrenzen ziehen.

## 1.9.1 · 19.11.2026 · Richtig laufen

- **Laufanimation neu:** Die Kämpfer haben jetzt echte Zwischenschritte. Bisher gab es nur zwei Ausfallschritte – Shadepi glitt im Dojo mit gespreizten Beinen über den Boden und wechselte dann ruckartig das Bein. Neu: Schritt → Zwischenschritt (Beine unter dem Körper) → Schritt → Zwischenschritt, mit leichtem Heben und Senken des Körpers. Die Zwischenschritte entstehen beim Bauen der Grafiken aus Oberkörper des Schrittbilds und Beinen der Bereitpose (`tools/build_walk.py`).
- Langsame Figuren laufen mit Mindesttempo weiter, statt im Ausfallschritt stehen zu bleiben.

## 1.9.0 · 19.11.2026 · Der Weg des Drachen

- **The Real Dragon deutlich schwerer:** Auf **Mittel** hat Shadepi mehr Leben, trifft härter, reagiert schneller, feuert mehr Ki-Kugeln und die Drachenwelle öfter; im Finale musst du schneller hämmern.
- **Schwer ist jetzt gnadenlos:** Ausdauerleiste (Angriffe und Ausweichen kosten Ausdauer, geblockte Treffer auch – leer heißt Deckung gebrochen), verzögerte Angriffe gegen stures Parieren, kleineres Paradefenster, nur halbe Heilung zwischen den Runden. Wer fällt, sieht **GEFALLEN**.
- **Kein Wehrlos-Prügeln mehr (ab Mittel, auch im Training):** Wer Shadepi mit Angriffen eindeckt, löst einen **Durchbruch** aus – er blockt kurz, teleportiert sich hinter dich und kontert.
- **Teleports auf Schwer ab Runde 3:** Shadepi weicht per Schattensprung aus, taucht hinter dir auf und überbrückt Abstand blitzschnell.
- **Geheimes Finish:** Wer The Real Dragon auf Schwer besiegt, bekommt eine besondere Chance … Den Weg musst du selbst finden – oder auf Raven hören.
- **Shadepi als Kämpfer freischaltbar:** Nach dem Sieg auf Schwer erscheint er in der Auswahl (Spezialtechnik **Schattenschnitt**) und kämpft gegen seinen eigenen Schatten.
- **Neue Laufanimation:** Die Figuren humpeln nicht mehr. Schrittbilder werden am Körper ausgerichtet, der Schritt-Takt richtet sich nach dem Laufweg, dazu ein leichtes Wippen – im Dojo, bei Gegnern und bei Shadepi und Raven im Kampfstil.

## 1.8.0 · 18.11.2026 · The Real Dragon

- **Neuer Dojo-Modus „The Real Dragon“:** Shadepi wird Runde für Runde stärker, eine verlorene Runde beendet den Versuch. Wählbar im Dojo unter Modus (M bzw. Controller Y), im Menü unter Szenen und im Tray.
- **Rote Aura:** Nach Runde 3 steht er wieder auf – Lebensanzeige füllt sich, rote Flammenaura, Ki-Kugeln, und bei Sprüngen und Landungen bersten Boden und Taskleiste.
- **Macht des Drachen:** Wutschrei, weiß leuchtende Flammenaura, rot glühende Augen, Gelächter – *„Nun spürst du die Macht des Drachen in mir.“* Jeder Einschlag reißt den Desktop auf und löst Ki-Explosionen aus; die **Drachenwelle** mit Energiedrachen weichst du mit einem gezielten Sprung aus.
- **Finale:** Shadepi schwebt im Schutzschild, Naniten fesseln dich, über ihm wächst eine riesige Energiekugel. Schlagtaste hämmern zum Befreien, Aktionstaste hämmern für die eigene Kugel – die Tasten werden eingeblendet. Sieg: Titel **Dragonking**. Niederlage: Der ganze Bildschirm zerspringt.
- Eigene Ergebnisanzeige mit erreichter Stufe; Dragonking-Titel, beste Stufe und Versuche werden gespeichert.

## 1.7.0 · 18.11.2026 · News & Autostart

- **Gaming-News:** Shadepi ruft ab und zu ein Ordens-Hologramm auf und liest die neuesten Schlagzeilen großer Spieleseiten vor (Mein-MMO, PC Games, GameStar, GamePro, PCGH, Gamereactor – oder englisch PC Gamer, IGN, Polygon, Kotaku, Rock Paper Shotgun, Eurogamer). Er kommentiert sie, Raven gibt ihren Senf dazu, und „Artikel öffnen“ bringt dich direkt zum Artikel. Neuer Menüreiter **NEWS** mit allen Meldungen, Sprache und Häufigkeit.
- **Autostart:** „Mit Windows starten“ jetzt auch im Menü unter System; beim ersten Start fragen Shadepi bzw. Raven einmal nach. Nach dem automatischen Start gibt es eine eigene Begrüßung.
- **Mehr Gespräche:** über 20 neue Dialoge zwischen Shadepi und Raven, dazu passende Gespräche nachts, morgens, nach Kämpfen, über den zweiten Monitor, das Dojo, dein zuletzt gespieltes Spiel und die News.
- **Menü als Fenster:** Das Menü lässt sich an der Kopfzeile verschieben, bleibt dann an seinem Platz und schließt nicht mehr von selbst. Doppelklick auf die Kopfzeile öffnet es wieder am Mauszeiger.

## 1.6.0 · 18.11.2026 · NEON KOMBAT

- **Dojo mit 13 Kämpfern:** neben den vier Ordensbrüdern jetzt auch Raven, Kenzō, Chrome Jackal, Punk Rot/Grün/Violett/Ocker und Wache Violett/Cyan – jeweils mit eigener Spezialtechnik (Hack-Impuls, Drachenhagel, Chromfaust, Violettplasma, Salve …).
- **Shadepi kämpft im Dojo mit seinen neuen Arcade-Posen:** Block, Tritt, Spezialangriff, Siegerpose und liegender K.O.
- **Neue Kämpferauswahl** mit großer, animierter Vorschau; Schwierigkeit per Q/Tab bzw. LB/RB.
- **Desktop im NEON-KOMBAT-Stil:** Shadepi und Raven nehmen im Kampf die neuen Posen ein; Punks, Wachen und Jackal schlagen, treten, blocken, setzen Spezialtechniken ein und gehen richtig K.O.
- **Begleiter:** Ravens Drohne schießt mit, Shadepis Nanitenschwarm kreist um ihn und sticht zu.
- **Neues Ereignis:** Kenzō fordert Shadepi zum Sparring heraus.
- Treffer- und EMP-Effekte aus dem neuen Effektblatt; Arcade-Stil und Begleiter lassen sich abschalten.

## 1.5.0 · 09.11.2026 · Mehrere Monitore

- Shadepi und Raven laufen über **alle Monitore**, wechseln über die Taskleiste, springen auf höhere Böden und lassen sich mit der Maus hinüberziehen.
- Animation bleibt nach der **Bildschirmsperre** nicht mehr stehen.
- Figuren hängen nicht mehr am **Bildschirmrand** fest.

## 1.4.1 · 09.11.2026

- Menü ist nach dem Spielmodus wieder bedienbar.

## 1.4.0 · 08.11.2026 · Dojo

- **Dojo:** selbst gegen Shadepi kämpfen – mit Tastatur, Maus oder Controller, als einer seiner vier Ordensbrüder, mit Sprüchen, Lob und Wertung.

## 1.3.1 · 08.11.2026

- Temperaturfühler startet unter Windows zuverlässig.

## 1.3.0 · 08.11.2026

- **Ravens Systembericht** (CPU, GPU, Netzwerk, Speicher), verliebte Blicke mit Herzen und Shadepis Lichtblüte.

## 1.2.1 · 08.11.2026

- Bastel-Kletteranimation entfernt; Grundlage für echte Kletterbilder.

## 1.2.0 · 08.11.2026

- **Spielmodus:** Das Maskottchen pausiert, solange ein Spiel läuft.

## 1.1.0 · 08.11.2026

- Automatische Updates, Wecker, Timer und Erinnerungen, viele Extras.
