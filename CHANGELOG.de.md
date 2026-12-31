# Änderungsprotokoll

[English](CHANGELOG.md) · **Deutsch**

Alle wichtigen Änderungen am Central Dashboard, die neueste Version zuerst. Das Skript zeigt dieselben Hinweise einmal nach einem Update und später unter Einstellungen.

## 1.33.0 – 2026-12-31

- Neu: Netzwerkdokumentation als PDF (Beta), zu finden unter „PDF-Bericht erstellen“. Seite 1 zeigt den Netzplan der Switches mit IP-Adressen, Seriennummern und den verbundenen Ports, bei Stacks die Seriennummer jedes Mitglieds
- Dahinter stehen die Ports je Switch als Frontansicht mit Status, Geschwindigkeit und VLAN. Ein Schloss zeigt 802.1X oder MAC-Auth, wo die Konfiguration in Central es belegt
- Auf Wunsch folgt unter jedem Switch eine Tabelle der LLDP-Geräte, die keine von Central verwalteten Switches sind
- Dieselbe Dokumentation enthält das WLAN: alle WLANs mit Band, Sicherheit, VLAN und RADIUS-Servern, danach jeden Access Point in einer Zeile mit IP-Adresse, Seriennummer, Switch-Port und WLANs
- Eine Übersicht der VLANs nennt IP-Netz, Gateway, DHCP- und DNS-Server, soweit Central sie liefert, zum Beispiel über VLAN-Interfaces oder DHCP-Events der Clients
- Die Cloud-Auth-Richtlinien aus dem neuen Central stehen mit Bedingungen und Ergebnis darin: Anmeldeprofile, Regeln, Rolle und VLAN. Zu Static Tags nennt das PDF Namen und registrierte Geräte
- „PDF-Bericht erstellen“ ist jetzt ein Dialog für alles: Die Vorlagen Zustandsbericht, Security-Bericht und Dokumentation stellen die Schalter ein, danach lässt sich jeder Teil einzeln wählen. Die letzte Wahl bleibt je Site gemerkt
- Neuer Teil „Optimierungspotenzial“ mit den Insights von Central samt Empfehlungen. Die Dokumentation nennt jetzt auch die Firmware jedes Geräts
- Der Dialog zeigt vorab, wie viele Abfragen es ungefähr werden
- Bei mehreren Sites: „Alle Sites“ schreibt alle in ein PDF, mit einem Verzeichnis am Anfang (Beta)
- Lange drücken kopiert: MAC-Adresse, IP-Adresse, Name, Seriennummer und andere Angaben auf der Seite eines Clients oder Geräts. In Listen und in der Topologie wählst du aus, was kopiert wird

## 1.32.0 – 2026-12-29

- Neu: „SSIDs je Access Point“ unter Devices → Access Points. Eine Tabelle zeigt auf einen Blick, welcher Access Point welche SSID ausstrahlt, dazu die Sendeleistung je Band
- Unter jedem Punkt steht, ob die SSID von Global, Site oder Gruppe geerbt oder direkt am Gerät zugeordnet ist
- Die Access Points sind nach Gerätegruppe geordnet, wahlweise nach Name. Gruppen lassen sich über das Dreieck einklappen, dann steht je SSID die Anzahl da. Antippen öffnet den Access Point
- Die Kachel „Alle Sites“ heißt jetzt „Sites OK“, auch im Widget. Sie zählt die Sites ohne Probleme

## 1.31.0 – 2026-12-29

- Konfigurationsvergleich: Zwei Sites oder Geräte stehen jetzt mit denselben Punkten nebeneinander wie in der Übersicht aller Sites. Antippen eines Profils klappt auf, was darin steht und was abweicht
- „Auch gleiche Profile“ zeigt zusätzlich alles, was übereinstimmt
- Die Überschriften der Tabellen bleiben beim Blättern stehen
- PDF-Bericht (Beta): ebenfalls mit Punkten. Die abweichenden Einstellungen kommen nur auf Wunsch dazu

## 1.30.0 – 2026-12-29

- Neu: Konfigurationsvergleich unter Einstellungen → Verwaltung. Er zeigt, welche Konfigurationsprofile an welcher Site hängen, Unterschiede zuerst
- Zwei Sites, zwei Geräte oder ein Gerät mit einer Site lassen sich direkt vergleichen. Antippen einer Profilart zeigt, in welchen Einstellungen sie sich unterscheiden
- Zu jedem Vergleich und für alle Sites zusammen gibt es einen PDF-Bericht (Beta). Seine Darstellung wird noch überarbeitet
- Verglichen werden Geräte, die im neuen Central konfiguriert sind. Kennwörter und Schlüssel werden nie angezeigt

## 1.29.0 – 2026-12-29

- Neues Info-Symbol an Alarmen, Offline-Geräten, in Geräte- und Switch-Listen, an Ports, Port-Authentifizierung und Firmware: Antippen zeigt, warum ein Problem noch besteht. Der Text kommt aus deinen bekannten Themen
- Alarme zeigen, wer sie in Central zurückgestellt oder erledigt hat und mit welchem Grund. Der Filter „In Central bearbeitet“ sammelt sie, der Bericht hat dafür einen eigenen Abschnitt
- Fragen vor dem Security-Bericht: Themen zu Switch-Ports lassen sich für alle Switches zusammen oder je Switch beantworten. Jedes Thema zeigt die Einzelheiten, z. B. Hinweistext und Nachbar je Port, Antippen öffnet Port, Gerät oder Alarm. Vorhandene Antworten werden übernommen
- iPhone: Auswahlfenster, z. B. für den PDF-Bericht, erscheinen mittig statt als schmale Sprechblase

## 1.28.0 – 2026-12-28

- Bekannte Themen: Kommentare und Review-Daten liegen jetzt auch in iCloud (Scriptable-Ordner „Central Dashboard“). iPad und iPhone nutzen so dieselben Antworten
- Vorhandene Antworten werden übernommen. Je Thema gilt die neueste Antwort, ohne iCloud bleibt alles auf dem Gerät

## 1.27.0 – 2026-12-28

- Security-Bericht: Vor dem Erstellen fragt das Dashboard, welche Themen schon bekannt sind. Bekannte Themen bekommen einen Kommentar und ein Review-Datum
- Bis zum Review steht der Kommentar in jedem neuen Bericht beim Thema, ohne neue Frage. Gefragt wird wieder ab dem Review-Datum oder wenn ein Thema größer wird, z. B. durch weitere betroffene Geräte
- Berichte nennen offene Punkte zuerst und bekannte darunter. Empfohlene Sicherheits-Updates sind nach Modell getrennt
- Einstellungen > Bekannte Themen: Kommentare und Review-Daten ändern oder löschen

## 1.26.0 – 2026-12-27

- Alarme zu Clients: „Mögliche betroffene Clients suchen“ listet in den Details, wer kurz vor und während des Alarms passende Events hatte, z. B. Roaming in der genannten SSID
- Central selbst nennt nur die Anzahl der Betroffenen. Die Liste ist deshalb eine Eingrenzung
- Zeitleiste: Kurze Ausschnitte bis jetzt zeigen immer ihre eigenen Events

## 1.25.1 – 2026-12-27

- Zeitleiste in großen Netzen: Client-Events erscheinen als Balken über den ganzen Zeitraum, je Stunde bzw. bei 7 Tagen je 6 Stunden, Fehler in Rot. Bisher reichten 1.000 Events oft nur für wenige Minuten und fielen auf einen Punkt zusammen
- Ziehst du im Diagramm über einen Zeitraum, lädt das Dashboard dessen Events nach
- Geräte-Events werden getrennt abgefragt und gehen nicht mehr zwischen den Client-Events verloren

## 1.25.0 – 2026-12-27

- Neue Kachel „Events“ oben auf der Übersicht: Antippen öffnet direkt die Ereignis-Zeitleiste. Sie zeigt die Events der letzten 24 Stunden und die Zahl der Verbindungsfehler
- Die Auswertung der Verbindungsfehler erreichst du in der Zeitleiste über „Fehler nach Art“

## 1.24.0 – 2026-12-27

- Subscriptions: Unter Einstellungen → Verwaltung siehst du Lizenzen je Typ mit Auslastung und alle Abonnements mit Ablaufdatum
- Läuft eine Lizenz in den nächsten 90 Tagen ab oder ist sie gerade abgelaufen, steht das als Hinweis auf der Übersicht
- Die Daten kommen aus HPE GreenLake. Fehlt dem API-Client dort das Leserecht, zeigt das Dashboard die Ablaufübersicht aus Central

## 1.23.1 – 2026-12-27

- 5G Bridges werden zuverlässiger erkannt: auch wenn Central sie nicht zur Gerätezahl der Site rechnet, keinen Status nennt oder sie nur in der Topologie führt
- Ohne Meldung von Central steht „Status unbekannt“ statt „offline“
- Geräte, die sich keiner Art zuordnen lassen, stehen in der Kachel „Devices“ unter „Weitere Geräte“ mit der Bezeichnung aus Central

## 1.23.0 – 2026-12-27

- 5G Bridges sind jetzt als eigene Geräteart dabei: in der Kachel „Devices“, in der Geräteliste mit eigener Detailseite, in der Suche, in der Topologie, in Mitteilungen und im Bericht. Ohne Gateway zeigt die Gateway-Kachel oben die 5G Bridges
- Topologie: Nennt Central keinen Nachbarn einer 5G Bridge, steht sie unter „Ohne erkannte Verbindung“

## 1.22.0 – 2026-12-27

- Topologie: zeigt jetzt nur noch die von Central verwalteten Geräte und den Weg ins Internet. Fremde Geräte wie Telefone oder Drucker blendest du mit „Auch fremde“ ein
- Fremde Geräte bleiben sichtbar, wenn der Weg ins Internet oder die Verbindung zwischen verwalteten Geräten über sie läuft
- Kachel „Devices“: Die Kopfzeile ragt nicht mehr heraus, und bei wenig Platz bleiben die Access Points sichtbar
- Firmware: Ein fehlgeschlagenes Update zählt nur noch, solange die empfohlene Version aussteht. Central meldet alte Fehlschläge 14 Tage lang

## 1.21.2 – 2026-12-27

- Suche: Antippen der Lupe fährt das Suchfeld direkt auf der Übersicht aus, ohne neue Seite. Die Treffer erscheinen darunter, Tippen daneben schließt die Suche

## 1.21.1 – 2026-12-27

- Der Tenant-Name steht jetzt immer oben unter dem Site-Namen, auf iPhone und iPad in jeder Ausrichtung
- Die Suche sitzt oben hinter einer Lupe

## 1.21.0 – 2026-12-27

- PDF-Bericht: Beim Erstellen wählst du zwischen Zustandsbericht und Security-Bericht. Der Security-Bericht enthält alles aus dem Zustandsbericht, dazu die Geräte mit Sicherheits-Updates und die Port-Authentifizierung
- PDF-Bericht: neues Kapitel „Firmware“ mit installierter und empfohlener Version samt Grund, in beiden Berichten
- Knopf „Topologie“ oben neben „Suchen“

## 1.20.0 – 2026-12-27

- Firmware-Überblick: installierte und von Central empfohlene Version für Access Points, Switches und Gateways, mit Grund (Sicherheit, Fehlerbehebung, Verbesserung), für diese Site oder alle Sites
- Die Karte „Devices“ nennt die Zahl der empfohlenen Firmware-Updates, Antippen öffnet den Überblick. Die Geräteansicht zeigt die empfohlene Version neben der installierten
- Bei CX-Switches führt ein Link zum AOS-CX Feature Navigator von HPE

## 1.19.7 – 2026-12-27

- Übersicht, Karte „Devices“: Die Ports sind bei allen Switches gleich große Quadrate, unabhängig von der Portzahl

## 1.19.6 – 2026-12-27

- PDF-Bericht, Topologie: eingerückter Baum mit einer Zeile je Switch, vollem Namen, Modell, Ports und Geschwindigkeit. Zusammengefasst werden nur noch Access Points und fremde Geräte
- PDF-Bericht: Lange Namen in Tabellen brechen um und werden nicht mehr abgeschnitten

## 1.19.5 – 2026-12-26

- PDF-Bericht, Port-Authentifizierung: Die Tabelle zählt jetzt alle Ports eines Switches. Ports zu anderen Switches, weitere Uplinks und Stack-Verbindungen stehen mit unter „NAC aktiv“ oder „NAC nicht aktiv“
- PDF-Bericht: Die letzte Spalte heißt „davon aktive Ports zu anderen Switches“. Die eigene Liste dieser Ports entfällt

## 1.19.4 – 2026-12-26

- PDF-Bericht, Port-Authentifizierung: „NAC aktiv“ zählt Ports, an denen 802.1X und MAC-Auth eingeschaltet sind. Ports mit nur einer Methode bekommen eine eigene Spalte, falls es sie gibt
- PDF-Bericht: Die letzte Spalte heißt „Aktive Ports zu anderen Switches“ und zählt nur aktive Ports

## 1.19.3 – 2026-12-26

- PDF-Bericht: Beim Erstellen wählst du, ob das Kapitel „Port-Authentifizierung“ dabei ist. Nutzt eine Site weder 802.1X noch MAC-Auth, entfällt es von selbst
- PDF-Bericht, Port-Authentifizierung: Die Tabelle zeigt je Switch nur noch „NAC aktiv“, „NAC nicht aktiv“ und die Ports zu anderen Switches. Eine Liste nennt dazu, welcher Port zu welchem Switch führt
- Ansicht „Port-Authentifizierung“: Die Liste der Uplinks nennt zu jedem Port die Gegenstelle

## 1.19.2 – 2026-12-26

- Switch-Stacks zählen überall als ein Gerät, auch wenn Central jedes Mitglied einzeln liefert. Bisher standen sie mehrfach in Listen, Bericht und Summen
- Uplinks: Ports, die Stack-Mitglieder untereinander verbinden (VSF), zählen nicht mehr als Uplink
- Hinweise zu Switch-Ports in Klartext statt als Kürzel, im PDF-Bericht ungekürzt

## 1.19.1 – 2026-12-26

- PDF-Bericht, Topologie: Von Central verwaltete und fremde Geräte stehen in getrennten Tabellen, in der Grafik haben fremde Geräte einen gestrichelten Rand
- PDF-Bericht, aktive Ports ohne Authentifizierung: eine Zeile je Switch mit Anzahl und Portbereichen statt einer Zeile je Port. So fehlt auch bei vielen Ports nichts
- PDF-Bericht, Switches: Wo keine Port-Daten abgefragt wurden, steht „–“ statt „0 / 0“

## 1.19.0 – 2026-12-26

- PDF-Bericht mit dem Kapitel „Port-Authentifizierung“: Zahlen je Switch, normale Ports und Uplinks getrennt, dazu eine eigene Sektion für vorbereitete, aber nicht eingeschaltete Ports und eine Liste der aktiven Ports ohne Authentifizierung
- Neue Art „Vorbereitet, nicht eingeschaltet“: Server sind am Port eingetragen, aber weder 802.1X noch MAC-Auth ist an. Sie steht in der Ansicht und im Bericht

## 1.18.4 – 2026-12-26

- Port-Authentifizierung: Ports mit eigenen Einstellungen, in denen weder 802.1X noch MAC-Auth eingeschaltet ist, zählen jetzt als „ohne“. Die Details nennen das Port-Profil, von dem sie abweichen
- Frontansicht im Hochformat: Alle Ports eines Switches passen auf dem iPad in die Breite

## 1.18.3 – 2026-12-26

- Port-Authentifizierung: Ein AAA-Profil direkt am Port wird jetzt ausgewertet, das Feld „interface-profile“ dient als Hinweis auf das Port-Profil
- Bei weiter unklaren Ports lassen sich in den Details die Rohangaben aus Central aufklappen
- Portdetails zeigen verbundene Clients und deren Rolle, soweit geladen

## 1.18.2 – 2026-12-26

- Port-Authentifizierung: Der Switch erscheint jetzt als Frontansicht mit Buchsen und Portnummern wie im Reiter „Ports“, bei Stacks mit einem Gehäuse je Mitglied. Die Leuchte zeigt den Link, das Farbfeld die Authentifizierung
- Bei Sites mit vielen Switches bleibt die Liste kompakt, ein Tipp auf den Namen öffnet die große Ansicht
- Details zu unklaren Ports zeigen, was Central am Port hinterlegt hat

## 1.18.1 – 2026-12-26

- Die Kachel „Switches“ und der Punkt „Switches“ in der Karte „Devices“ öffnen jetzt dieselbe Liste. PoE, auffällige Ports und Port-Authentifizierung erreichst du dort über die Knöpfe oben
- Port-Authentifizierung: Ports, die Central nicht oder widersprüchlich aufführt, stehen jetzt als „nicht sicher bekannt“ da statt als „ohne“. Der Grund steht in den Portdetails
- Port-Authentifizierung: Port-Profile, die über ein Interface-Profil zugeordnet sind, werden jetzt ausgewertet

## 1.18.0 – 2026-12-26

- Port-Authentifizierung: Eine neue Ansicht zeigt alle Switches der Site mit ihren Ports, getrennt nach 802.1X, MAC-Auth, beidem und ohne. Uplinks sind eigens markiert, Antippen eines Ports zeigt Servergruppe und Profil
- Die Angaben stammen aus der Konfiguration in Central und sind nur bei Switches garantiert, die im neuen Central konfiguriert sind. Bei anderen steht „nicht sicher bekannt“ statt „ohne“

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
