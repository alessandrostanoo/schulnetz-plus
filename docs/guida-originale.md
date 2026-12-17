# Schulnetz Plus · Minimal 2.1

Inoffizielle, lokale Browser-Erweiterung für Chrome und Edge (Manifest V3). Deutschsprachige, an Apple-Systemoberflächen angelehnte Darstellung. Keine Verbindung zu Apple oder Centerboard.

## Installation
1. ZIP entpacken.
2. `chrome://extensions` oder `edge://extensions` öffnen.
3. Frühere Schulnetz-Plus-Version deaktivieren oder entfernen. Entwicklermodus aktivieren.
4. «Entpackte Erweiterung laden» wählen und den Ordner `SchulnetzPlus_Minimal` auswählen.
5. Auf dem Schulportal anmelden und die Notenübersicht neu laden. Auf `*.schul-netz.com` startet die Erweiterung automatisch, sobald eine passende Tabelle erkannt wird. Kein Popup erforderlich.
6. «Details anzeigen» öffnen und im integrierten Bereich «Einstellungen» Notenskala, Region, Rundung und ggf. Reglement wählen. Für KMS Uri das passende Eintrittsjahr auswählen; die 19-Punkte-Regel ist separat schaltbar.

## Weitere Schulportale
In der Browser-Erweiterungsverwaltung unter «Details → Erweiterungsoptionen» die HTTPS-Adresse des Schulportals eingeben und den Zugriff ausdrücklich erlauben. Danach die Notenübersicht neu laden. Die Freigabe gilt für diese Domain, nicht für sämtliche Websites. Bei Bedarf die Freigabe in den Optionen wieder entfernen.

Der generische Adapter erkennt einfache HTML-Tabellen mit Fach-/Kurs- und Durchschnittsspalten (auch einige französische, italienische und englische Bezeichnungen). Er importiert keine beliebigen Apps, PDFs, Canvas-Ansichten oder unbekannte Tabellen. Einzelprüfungen und Gewichte werden nur aus der bekannten schulNetz-Detailstruktur gelesen. Zielnotenberechnung ist ohne bekannte Gesamtgewichtung nicht möglich. Fehlende Daten werden nicht als Note 0 behandelt (ausser wenn 0 ausdrücklich in einer 15-Punkte-Tabelle steht).

## Regionale Unterstützung
- Schweiz: alle 26 Kantone auswählbar, Skala 1–6 (6 beste Note).
- Deutschland: alle 16 Bundesländer auswählbar; Skala 1–6 (1 beste Note), 0–15 Punkte (15 beste Leistung; 5 Punkte als allgemeiner Richtwert, nicht als verbindliche Aufstiegsregel).
- Österreich: alle 9 Bundesländer auswählbar, Skala 1–5 (1 beste Note).

Die Auswahl einer Region ist KEIN geprüftes, vollständiges Promotionsreglement. Regeln unterscheiden sich nach Schule, Stufe, Bildungsgang, Kohorte und teils Semester. Nur die beiden aus der Vorgängerversion übernommenen KMS-Uri-Profile sind voreingestellt auswählbar. Alle anderen Regionen nutzen benutzerdefinierte Kriterien. Keine verbindliche Promotionsaussage. Ohne aktivierte Kriterien wird kein Bestehensstatus angezeigt. Skala auf unbekannten Portalen bestätigen. Die 19-Punkte-Regel ist nur bei der Schweizer Skala verfügbar.

Quellen für die Einordnung: https://www.edk.ch/de/bildungssystem/kantonale-schulorganisation/bildungsgesetze ; https://www.kmsu.ch/schulalltag/pruefungen-promotion/ ; https://www.kmk.org/ ; https://www.oesterreich.gv.at/ .

## Funktionen
Standardmässig eingeklappte, kompakte Notenleiste ohne Popup. In der Originaltabelle eine dezente Prognose und ein Simulationslink pro Fach. Erweiterte Funktionen nur auf Wunsch: Fächerübersicht, gewichtete Durchschnittsberechnung, provisorische Rundung, Einzelprüfungen (wenn erkannt), Verlaufsgrafik, hypothetische Prüfungen, Zielnoten, frei konfigurierbare Promotionskriterien, Punkte-Noten-Rechner (lineare Beispielskala), CH/DE-Umrechnung (unverbindlich), frei gewichtete Abschlussnoten, manuelle Durchschnittsberechnung, CSV-Export, Hell-/Dunkelmodus, Systemdesign. Alle Prognosen sind lokale Beispiele, keine amtlichen Noten.

## Datenschutz
Keine Zugangsdaten, keine Cookies, keine externen Anfragen durch die Erweiterung. Nur Einstellungen werden in chrome.storage.local gespeichert; Noten und Simulationen verbleiben im Arbeitsspeicher der Seite. CSV-Export erfolgt auf ausdrückliche Aktion. Offizielle Schulnetz-Daten werden nicht geändert. Die Freigabe einer zusätzlichen Domain ermöglicht das Lesen der dortigen HTML-Ansicht.

## Tests und Grenzen
- Syntaxprüfung aller JavaScript-Dateien sowie Manifest- und ZIP-Prüfung.
- Arithmetische Regressionstests: `node test-math.cjs`.
- Chromium-Tests mit lokaler Kopie der bereitgestellten Altdorf-HTML (14 Fächer), simuliertem Erweiterungsspeicher und künstlichen Tabellen für DE, DE15, AT sowie französische und italienische Schweizer Spaltennamen: kompakte Standardansicht, Fachsimulation, Prognose, Profile, 19-Punkte-Schalter, Hell-/Dunkelmodus-Einstellung, CSV, Rechner, dynamische Änderungen, erneutes Laden, gespeicherte Einstellungen und schmale Ansichten. Originalnoten blieben unverändert.
- Der Versuch einer Navigation mit tatsächlich geladener MV3-Erweiterung wurde durch die Browserumgebung blockiert. Kein Login auf echten Schulportalen. Die Domain-Freigabe und die Installation im normalen Browser sind nicht vollständig verifiziert.
- Alle 51 Regionen sind auswählbar; nicht alle Portale oder kantonalen Reglemente sind geprüft. Keine Garantie universeller Kompatibilität. Bei fehlenden oder widersprüchlichen Prüfungsgewichten ist die Zielnote nicht zuverlässig berechenbar. Simulationen werden nicht dauerhaft gespeichert.
