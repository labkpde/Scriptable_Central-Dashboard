# Änderungsprotokoll

[English](CHANGELOG.md) · **Deutsch**

Alle wichtigen Änderungen am Central Dashboard, die neueste Version zuerst. Das Skript zeigt dieselben Hinweise einmal nach einem Update und später unter Einstellungen.

## 1.17.0 – 2026-12-26

- Suche über alles: Das Suchfeld auf der Übersicht findet Clients, Access Points, Switches, Gateways und Sites des ganzen Kontos nach Name, MAC, IP, Seriennummer, Modell oder SSID. Ein Treffer an einer anderen Site wechselt das Dashboard dorthin
- Was hat sich geändert: Eine Leiste auf der Übersicht zeigt, was seit deinem letzten Besuch der Site anders ist, zum Beispiel neue oder fehlende Geräte, offline, andere Firmware, Neustarts oder ein anderer Uplink. Ohne Änderungen bleibt sie ausgeblendet
- Stacks: Die Kachel „Devices“ zeigt jedes Mitglied als eigenes Chassis, in den Switch-Listen tragen Stacks ein Kennzeichen und lassen sich herausfiltern
- Die kleine Topologie bündelt Geräte so weit, dass sie ganz in die Kachel passt, und auf dem iPad im Hochformat ist der Name der Site wieder lesbar

## 1.16.1 – 2026-12-26

- Switch-Stacks: Antwortet Central bei den Ports mit 404, fragt das Dashboard mit den übrigen Kennungen des Stacks nach (Stack-ID, Conductor, Mitglieder) und merkt sich die passende

## 1.16.0 – 2026-12-26

- Topologie: Suche nach Name, Modell, IP-Adresse, MAC-Adresse oder Seriennummer. Treffer leuchten in der Grafik, Antippen klappt das Bündel auf und springt zum Gerät

## 1.15.0 – 2026-12-26

- Deutlich weniger Aufrufe an Central, vor allem in großen Netzen: Einzelheiten zu Ports, Access Points, VLANs und AirMatch werden erst beim Öffnen abgefragt
- Aufrufe laufen gleichmäßig verteilt, im Schnitt höchstens 4 je Sekunde. Central erlaubt 10 für das ganze Konto
- Bremst Central trotzdem (429), wartet das Dashboard kurz, zeigt solange den letzten Stand und lädt Fehlendes selbst nach
- Die Übersicht erneuert sich alle 2 Minuten, in großen Netzen alle 3, und pausiert, solange eine andere Ansicht offen ist. „Aktualisieren“ holt jederzeit neue Werte
- Topologie in großen Netzen: VLANs lädt jetzt der Knopf „VLANs laden“

## 1.14.0 – 2026-12-26

- Stacks: Die Port-Ansicht zeigt jedes Mitglied als eigenes Gehäuse mit Rolle, Modell, Seriennummer, aktiven Ports und PoE. Die Angaben zu einem Port erscheinen direkt unter seinem Gehäuse
- Die Port-Liste eines Stacks lässt sich nach Mitglied filtern
- Topologie lässt sich zoomen: mit zwei Fingern oder über die Knöpfe an der Grafik. „Ganz zeigen“ passt das ganze Netz ein, ein Gerät antippen holt es wieder heran
- Lange Gerätenamen stehen in der Topologie vollständig auf zwei Zeilen

## 1.13.0 – 2026-12-26

- Mehrere Tenants: einmal mit Namen speichern und danach per Antippen wechseln, unter Einstellungen → Tenants oder über den Knopf „Site“
- Der bisherige Zugang bleibt erhalten und wird automatisch zum ersten Tenant
- Zugangsdaten, Site, Favoriten, Verlauf und Benachrichtigungen sind je Tenant getrennt
- Widgets: Der Name eines Tenants als Widget-Parameter legt fest, welches Konto das Widget zeigt; ohne Parameter folgt es dem gewählten Tenant

## 1.12.1 – 2026-12-26

- Switch-Port ohne eigene Messwerte: Hängt ein Access Point daran, misst das Dashboard jetzt an dessen LAN-Port, also am anderen Ende derselben Leitung
- Link-Leiste am Port zeigt jetzt auch „Up“, soweit es sich aus Portstatus, Events und Laufzeit des Switches ergibt
- Die Meldung von Central zum Port-Verlauf ist lesbar und sagt, ob nur der Port oder der ganze Switch ohne Messwerte ist

## 1.12.0 – 2026-12-26

- Client: Datenverkehr im Verlauf mit Datenrate, Datenmenge und Spitze, im Reiter „Verlauf“
- Switch-Port: Datenverkehr im Verlauf, Spitze im Verhältnis zur Leitung sowie Fehler und verworfene Pakete
- Liefert Central für einen Port keine Messwerte, zeigt das Dashboard ersatzweise den Verkehr des angeschlossenen Access Points oder der LAN-Clients und nennt die Meldung von Central

## 1.11.1 – 2026-12-26

- AirMatch zeigt jetzt je Funkmodul den aktuellen Stand und die letzte bekannte Änderung mit Datum, auch wenn im gewählten Zeitraum nichts passiert ist
- Der Grund einer Änderung steht in Klartext da, übernommene Kanalpläne zählen mit und erscheinen auch in der Zeitleiste
- Zeitachse über 7 Tage: kein Tag wird mehr übersprungen
- Lange AirMatch-Verläufe werden vollständig gelesen, nicht nur die ersten 100 Einträge

## 1.11.0 – 2026-12-26

- Neue Ansicht „Funk“, erreichbar über die Kachel „Kanalauslastung“: Kanalplan je Band mit allen eigenen Access Points, ihrer Kanalbreite und Auslastung
- Kanalauslastung im Verlauf für jedes Funkmodul der Site, auch direkt beim Access Point
- AirMatch: automatische Änderungen an Kanal, Kanalbreite und Sendeleistung mit Zeitpunkt und Grund, dazu eine eigene Spur in der Zeitleiste
- Access Points und Switches haben jetzt einen direkten Weg in ihre Zeitleiste

## 1.10.0 – 2026-12-26

- Applikationen: eigene Karte auf der Übersicht mit den meistgenutzten Applikationen der Site. Erkennt Central keine, bleibt sie ausgeblendet
- Ansicht „Applikationen“ mit Datenmenge, Kategorien, Risiko und Zielländern. Antippen zeigt Details
- Neuer Reiter „Applikationen“ beim Client
- Bericht: In der Topologie steht jeder Port jetzt direkt an seinem Gerät, die Geschwindigkeit dazwischen

## 1.9.0 – 2026-12-26

- Verbindungspfad beim Client: vom Gerät über SSID, Band und Kanal zum Access Point, weiter über die Switches mit beiden Ports bis ins Internet. LAN-Clients starten am Switch-Port
- Ist ein Client getrennt, steht dort der letzte bekannte Pfad

## 1.8.0 – 2026-12-26

- Topologie mit VLAN-Ansicht: VLAN über der Karte wählen und sehen, über welche Verbindungen es läuft (tagged oder untagged) und welche Geräte, SSIDs und Clients es nutzen
- Karte „Devices“: Access Points zeigen ihre Funkmodule mit Band, Kanal und Auslastung und die Zahl der SSIDs
- Führt nur eine Seite einer Verbindung das VLAN oder fehlt es am Switch-Port eines Access Points, weist die Ansicht darauf hin
- Neue Tabelle „VLANs dieser Site“ mit Namen, SSIDs, Ports, Clients und Geräten

## 1.7.0 – 2026-12-26

- Karte „Devices“ aufgeräumt: gleich aufgebaute Abschnitte für Switches, Access Points und Gateways, offline und auffällige Geräte stehen oben
- Die kleine Switch-Ansicht nutzt die ganze Breite. Ein Pfeil markiert den Uplink, ein Blitz die Ports mit PoE
- Topologie: Jede Verbindung zeigt beide Ports, jeden bei seinem Gerät, dazwischen die Geschwindigkeit. Der PDF-Bericht ebenso

## 1.6.0 – 2026-12-26

- Neue Übersicht: Alarme und Insights haben eigene Karten. Gibt es keine Insights, verschwindet die Karte und die Zeitleiste nutzt den Platz
- Karte „Devices“ statt „Access Points“: Switches mit kleiner Frontansicht der Ports, darunter Access Points und Gateways
- Die Zeitleiste steht direkt auf der Übersicht: Alarme, Geräte- und Client-Events der letzten 24 Stunden. Antippen öffnet die große Zeitleiste an dieser Stelle
- Die Karte „Sites“ entfällt, alle Sites erreichst du über den Knopf „Site“ oben

## 1.5.0 – 2026-12-26

- Der PoE-Standard (802.3af, at oder bt) steht jetzt beim Access Point, beim Switch-Port, in der PoE-Liste und im PDF-Bericht, dazu die PoE-Klasse und die höchste Leistung der Klasse
- Läuft ein Access Point am Netzteil, steht das dabei

## 1.4.2 – 2026-12-26

- PoE: Der Status „Drawing Watts“ wird als aktiver Verbraucher erkannt. Nennt Central keine Wattwerte des Switches, zählen Ansicht und PDF-Bericht den Verbrauch, den die Access Points selbst melden, gekennzeichnet mit „laut AP“

## 1.4.1 – 2026-12-26

- PoE korrigiert: Switches, die einen versorgten Port als „Up“ statt „Delivering“ melden, zeigten fälschlich keine PoE-Verbraucher. Verbrauch und Budget kommen jetzt auch aus den Gesamtwerten des Switches
- Meldet der Switch an einem Access Point kein PoE, obwohl dieser einen Verbrauch nennt, weist die Ansicht darauf hin

## 1.4.0 – 2026-12-26

- Links in Insights und Alarmen lassen sich antippen und öffnen in Safari, zum Beispiel die Release Notes einer empfohlenen Firmware
- Insights zeigen Empfehlung und Ursache zuerst. Interne Kennungen stehen eingeklappt unter „Technische Angaben“
- Der PDF-Bericht enthält die Topologie: gezeichneter Netzplan und je Gerät Uplink, Ports und Geschwindigkeit

## 1.3.0 – 2026-12-26

- Insights von Central: Hinweise zur Site stehen in der Karte „Alarme“, aber nur, wenn es welche gibt. Antippen zeigt Erklärung, betroffene Geräte und Einzelheiten, dazu eine Liste für alle Sites
- Alarme zeigen mögliche Ursache und Empfehlung, wenn Central sie mitliefert

## 1.2.0 – 2026-12-26

- Die Topologie hat jetzt eine eigene Karte mit kleiner Netzkarte oben auf der Übersicht. Gerät antippen öffnet die große Ansicht. Die Switch-Liste liegt hinter der Kachel „Switches“
- Alarme ohne Inhalt werden nicht mehr angezeigt oder mitgezählt, auch nicht bei den anderen Sites und in den Widgets
- Meldet Central für eine Site einen Grund wie „Device Offline“, steht er direkt bei der Site

## 1.1.0 – 2026-12-26

- Neue Ansicht „Topologie“: alle Geräte der Site mit ihren Verbindungen und dem erkannten Weg ins Internet, erreichbar über die Karte „Switches“, die Gerätelisten und jedes Gerät
- Offene Alarme werden gezielt abgefragt. Zählt Central an der Site mehr Alarme, als die Alarmliste enthält, steht das jetzt in der Kachel und unter „Alarme“
- Zählt Central an der Site weitere Geräte neben Access Points, Switches und Gateways, werden sie genannt
- Kacheln: Beschriftung und Pfeil werden nicht mehr abgeschnitten

## 1.0.0 – 2026-12-26

- Erste Version: Übersicht einer Site mit Access Points, Switches, Gateways, Clients, Events, Alarmen und Kanalauslastung
- WLAN- und LAN-Clients mit Suche und Filtern, dazu Geräte, deren Verbindung fehlgeschlagen ist
- Access Points mit Funkmodulen, SSIDs und Clients; Switches mit Frontansicht, VLANs, PoE und LLDP-Nachbarn
- Events mit Erklärung und Zeitleiste, alle Sites auf einen Blick, Widgets, Favoriten, Benachrichtigungen und PDF-Bericht
- Demo-Modus mit Tour, Deutsch und Englisch, hell und dunkel, anonymer Modus
