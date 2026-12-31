# Scriptable Central-Dashboard

[English](README.md) · **Deutsch**

Ein Monitoring-Dashboard für eine Site in HPE Aruba Networking Central, das vollständig auf dem iPhone oder iPad in der App [Scriptable](https://scriptable.app) läuft. Es ist für das iPad Pro im Querformat optimiert und funktioniert auch auf dem iPhone und als Home-Screen-Widget.

**Aktuelle Version:** 1.33.0 · [Änderungsprotokoll](CHANGELOG.de.md) · [Releases](https://github.com/labkpde/Scriptable_Central-Dashboard/releases)

![Übersicht im Demo-Modus](images/overview-de.png)

*Alle Bilder zeigen den eingebauten Demo-Modus mit erfundenen Daten.*

## Funktionen

- **Übersicht:** Access Points, Switches, Gateways, Clients, Events, offene Alarme und Kanalauslastung. Jede Kachel lässt sich antippen und führt zu den Details.
- **Suche über alles:** findet Clients, Access Points, Switches, Gateways und Sites des ganzen Kontos nach Name, MAC, IP, Seriennummer, Modell oder SSID.
- **Was hat sich geändert:** Eine Leiste zeigt, was seit deinem letzten Besuch der Site anders ist, zum Beispiel neue, fehlende oder ausgefallene Geräte, Firmware, Neustarts und Uplinks.
- **Topologie:** Netzkarte der Site mit beiden Ports und der Geschwindigkeit jeder Verbindung, Uplink-Erkennung, Zoom, Suche (ab 13 Geräten) und VLAN-Ansicht. Fremde Geräte wie Telefone oder Drucker sind ausgeblendet und lassen sich per Antippen einblenden.
- **Clients:** WLAN-, LAN- und fehlgeschlagene Clients mit Suche und Filtern. Die Detailansicht zeigt den Verbindungspfad vom Gerät bis ins Internet, Verlauf und Applikationen.
- **Geräte:** Access Points (Funkmodule, SSIDs, Clients, Events), Switches (Frontansicht der Ports, Stacks mit jedem Mitglied als eigenem Gehäuse, PoE, LLDP-Nachbarn, VLANs, Events), Gateways und 5G Bridges.
- **Port-Authentifizierung:** zeigt für jeden Switch-Port, ob 802.1X, MAC-Auth, beides oder nichts davon eingeschaltet ist, als Frontansicht und mit markierten Uplinks.
- **Firmware:** installierte und von Central empfohlene Version mit Grund, für eine oder alle Sites. Bei CX-Switches gibt es einen Link zum AOS-CX Feature Navigator von HPE.
- **Subscriptions:** Lizenzen je Typ mit Auslastung und alle Abonnements mit Ablaufdatum. Laufen Lizenzen in den nächsten 90 Tagen ab, erscheint ein Hinweis auf der Übersicht.
- **Funk:** Kanalplan je Band, Kanalauslastung im Verlauf und Änderungen durch AirMatch.
- **Alarme, Insights und Events:** mit Details und einer Ereignis-Zeitleiste, direkt erreichbar über die Kachel „Events“. In großen Netzen erscheinen Client-Events als Balken, und Ziehen über einen Zeitraum lädt dessen Events nach. Bei Client-Alarmen sucht das Dashboard auf Wunsch mögliche betroffene Clients. Alarme zeigen, wer sie in Central zurückgestellt oder erledigt hat und mit welchem Grund.
- **Applikationen:** die meistgenutzten Applikationen der Site oder eines Clients.
- **PDF-Bericht:** Drei Vorlagen (Zustandsbericht, Security-Bericht und Dokumentation) stellen die Schalter ein, danach wählst du jeden Teil einzeln: Kennzahlen und Alarme, Firmware, Sicherheits-Updates, Port-Authentifizierung, Optimierungspotenzial, Switches und PoE, Funk und Clients. Der Dialog zeigt, wie viele Abfragen an Central es ungefähr werden. Bei mehreren Sites schreibt „Alle Sites“ (Beta) alle in ein PDF.
- **Netzwerkdokumentation (Beta):** ein PDF für den Notfall ohne Zugriff auf Central: Netzplan der Switches mit IP-Adressen und Seriennummern, VLANs und IP-Netze, Ports als Frontansicht, WLANs und RADIUS-Server, Cloud-Auth-Richtlinien und Access Points.
- **Lange drücken kopiert:** MAC-Adresse, IP-Adresse, Name, Seriennummer und andere Angaben auf der Seite eines Clients oder Geräts, in Listen und in der Topologie.
- **Bekannte Themen:** Vor dem Security-Bericht fragt das Dashboard, welche Themen schon bekannt sind. Sie bekommen einen Kommentar und ein Review-Datum und stehen bis dahin mit Kommentar in jedem Bericht. iPad und iPhone teilen sich die Antworten über iCloud. Themen zu Switch-Ports lassen sich je Switch beantworten, und ein Info-Symbol zeigt die Erklärung auch direkt im Dashboard.
- **SSIDs je Access Point:** Eine Tabelle zeigt, welcher Access Point welche SSID ausstrahlt, von welcher Ebene er sie erbt und mit welcher Leistung er je Band sendet. Die Access Points sind nach Gerätegruppe geordnet, Gruppen lassen sich einklappen.
- **Konfigurationsvergleich:** zeigt unter Einstellungen → Verwaltung, welche Konfigurationsprofile an welcher Site hängen. Zwei Sites, zwei Geräte oder ein Gerät mit einer Site lassen sich direkt vergleichen: Punkte zeigen nebeneinander, welche Seite welches Profil hat, Antippen zeigt die abweichenden Einstellungen. Der PDF-Bericht dazu ist noch Beta.
- **Mehrere Tenants:** mehrere Central-Konten mit Namen speichern und per Antippen wechseln.
- **Widget:** zeigt die Site-Übersicht. Mit dem Widget-Parameter `sites` (oder `ampel`) zeigt es stattdessen eine Ampel über alle Sites.
- **Demo-Modus mit geführter Tour:** läuft mit erfundenen Testdaten, ganz ohne Central-Zugang.
- **Weiteres:** Favoriten, Mitteilungen, Hell- und Dunkelmodus, Deutsch und Englisch, ein Modus für Rot-Grün-Schwäche und ein anonymer Modus für Screenshots.

| Topologie | Client mit Verbindungspfad |
|---|---|
| ![Topologie](images/topology-de.png) | ![Client](images/client-de.png) |

![Switch-Stack mit drei Mitgliedern](images/stack-de.png)

![Ereignis-Zeitleiste](images/timeline-de.png)

![Port-Authentifizierung je Switch-Port](images/port-auth-de.png)

![Firmware-Überblick](images/firmware-de.png)

![SSIDs je Access Point](images/ssids-de.png)

![Themen vor dem Security-Bericht](images/known-topics-de.png)

![Subscriptions](images/subscriptions-de.png)

<img src="images/overview-iphone-de.png" alt="Übersicht auf dem iPhone" width="280">

## Voraussetzungen

- iPhone oder iPad mit der kostenlosen App **Scriptable**.
- Das **neue HPE Aruba Networking Central** (API-Adresse `….api.central.arubanetworks.com`). Classic Central wird nicht unterstützt.
- Ein **API-Client** (Client-ID und Client-Secret) aus HPE GreenLake, dort unter „Personal API clients“. Eine Leserolle genügt.

## Installation

1. Scriptable aus dem App Store installieren.
2. Den Inhalt von [`Central_Dashboard.js`](Central_Dashboard.js) kopieren. Am einfachsten geht das über die Ansicht „Raw“ auf GitHub.
3. In Scriptable mit **+** ein neues Skript anlegen, den Inhalt einfügen und das Skript zum Beispiel „Central Dashboard“ nennen.
   Alternativ die Datei direkt in den Ordner *iCloud Drive → Scriptable* legen.
4. Das Skript starten.

## Erster Start

Beim ersten Start fragt das Skript, ob es sich mit Central verbinden oder die Demo zeigen soll. Zum Verbinden:

1. den Central-Cluster wählen (z. B. `de1` = `https://de1.api.central.arubanetworks.com`),
2. Client-ID und Client-Secret eingeben,
3. die Site wählen.

Die Zugangsdaten werden ausschließlich in der **iOS-Keychain** gespeichert, nicht im Skript. Cluster, Zugangsdaten und Site lassen sich später in den Einstellungen ändern.

## Mehrere Tenants

Unter Einstellungen → Tenants lassen sich weitere Central-Konten mit eigenem Namen hinzufügen. Gewechselt wird dort oder über den Knopf „Site“ oben. Zugangsdaten, Site, Favoriten, Verlauf und Benachrichtigungen sind je Tenant getrennt.

Benachrichtigungen gibt es nur für den Tenant, der im Dashboard geöffnet ist oder in einem Widget angezeigt wird.

## Widget einrichten

1. Auf dem Home-Screen ein Scriptable-Widget hinzufügen.
2. Das Widget bearbeiten und als Skript „Central Dashboard“ wählen.
3. Optional einen Parameter eintragen:

| Parameter | Das Widget zeigt |
|---|---|
| leer | die Übersicht des gewählten Tenants |
| `sites` | die Ampel über alle Sites |
| Name eines Tenants, z. B. `Kunde A` | die Übersicht dieses Tenants |
| beides, z. B. `sites, Kunde A` | die Ampel über alle Sites dieses Tenants |

## Konfiguration

Oben im Skript steht der Block `CONFIG`. Normalerweise muss dort nichts geändert werden. Die wichtigsten Einstellungen:

| Einstellung | Bedeutung |
|---|---|
| `API_BASE`, `SITE_ID` | leer lassen: Sie werden beim ersten Start abgefragt. |
| `REFRESH_SEC` | Intervall der automatischen Aktualisierung der Übersicht in Sekunden (Standard 120, mindestens 60). In großen Netzen (mehr als 4 Switches oder 8 Access Points online) wartet das Skript 1,5-mal so lange. |
| `HISTORY_HOURS` | wie lange der Client-Verlauf fürs Widget lokal gespeichert wird (Standard 24). |
| `RESET` | `true` fragt beim nächsten Start Cluster, Zugangsdaten und Site des gewählten Tenants neu ab. Danach wieder auf `false` stellen. |
| `ANON_WORDS` | zusätzliche Begriffe, die der anonyme Modus durch „Demo“ ersetzt. |

## Aktualisieren

Den Inhalt des Skripts in Scriptable durch die neue Fassung von `Central_Dashboard.js` ersetzen. Zugangsdaten und Einstellungen bleiben in der Keychain erhalten. Was sich in jeder Version geändert hat, steht im [Änderungsprotokoll](CHANGELOG.de.md).

## Datenschutz

- Das Dashboard fragt die Central-API und für die Subscriptions die API von HPE GreenLake nur lesend (GET) ab. Die einzige POST-Anfrage ist die OAuth-Anmeldung bei HPE.
- Das Skript sendet Daten nur an HPE. Es gibt keinen eigenen Server.
- Kommentare und Review-Daten zu bekannten Themen liegen im Scriptable-Ordner deines iCloud Drive (Unterordner „Central Dashboard“), mit Gerätenamen und Seriennummern im Klartext, auch im anonymen Modus. Ohne iCloud bleiben sie auf dem Gerät.
- Was du selbst weitergibst, zum Beispiel einen PDF-Bericht, liegt bei dir.

## API-Aufrufe

Central erlaubt 10 API-Aufrufe pro Sekunde für das ganze Konto. Das Dashboard verteilt seine Aufrufe gleichmäßig, im Schnitt höchstens 4 pro Sekunde, und fragt Einzelheiten erst beim Öffnen ab. Bremst Central trotzdem, wartet es kurz und lädt Fehlendes selbst nach.

## Bekannte Grenzen

- Das Skript wurde bisher an wenigen Central-Umgebungen und mit Demo-Daten getestet. In anderen Umgebungen können einzelne Ansichten anders aussehen oder leer bleiben.
- Das Dashboard kann nur zeigen, was Central liefert. Manche Switches haben dort zum Beispiel keinen Port-Verlauf.
- Die Port-Authentifizierung stammt aus der Konfiguration in Central. Garantiert ist sie nur bei Switches, die im neuen Central konfiguriert sind. Bei anderen zeigt das Dashboard „nicht sicher bekannt“.
- Die Firmware-Empfehlungen kommen von Central. Es nennt den Grund, aber keine einzelnen Schwachstellen (CVE).
- Die Subscriptions kommen aus HPE GreenLake. Der API-Client braucht dort das Leserecht für „Devices and Subscription Service“. Ohne dieses Recht zeigt das Dashboard nur die Ablaufübersicht aus Central.
- Bei 5G Bridges zeigt das Dashboard Status, IP-Adresse, Events und Firmware. Eine Schnittstelle für Signalstärke oder Mobilfunkbetreiber beschreibt HPE nicht.
- Zu einem Client-Alarm nennt Central nur die Anzahl der Betroffenen. Die Suche nach möglichen betroffenen Clients ist deshalb eine Eingrenzung.
- Central liefert höchstens 1.000 Events je Abfrage. Enthält ein gewählter Zeitraum mehr, listet die Zeitleiste nicht alle auf. Die Balken zählen trotzdem den ganzen Zeitraum.
- In der Tabelle „SSIDs je Access Point“ gilt eine SSID als ausgestrahlt, wenn sie am Funkmodul eingerichtet ist und das Funkmodul läuft. Central meldet die Ausstrahlung nicht direkt. Die Herkunft steht nur bei Access Points, die im neuen Central konfiguriert sind.
- Der Konfigurationsvergleich umfasst nur Geräte, die im neuen Central konfiguriert sind. Der PDF-Bericht dazu ist Beta: Seine Darstellung kann sich noch ändern, und Einstellungen vergleicht er für höchstens 25 Profilarten.
- Verbindungen zu anderen Switches zählen nur, wenn Central die Gegenstelle erkennt. Bitte prüfe die Uplink-Ports im PDF-Bericht zusätzlich von Hand.
- Die Netzwerkdokumentation zeigt nur, was Central liefert. IP-Netz, Gateway, DHCP- und DNS-Server können deshalb bei einzelnen VLANs fehlen. In Classic Central angelegte Cloud-Auth-Richtlinien sind möglicherweise nicht abrufbar.

## Lizenz

[MIT](LICENSE). Die Symbole stammen von [Lucide](https://lucide.dev), siehe [THIRD-PARTY-LICENSES.txt](THIRD-PARTY-LICENSES.txt).

Dies ist ein privates Projekt und steht in keiner Verbindung zu Hewlett Packard Enterprise. „HPE“, „Aruba“ und „Aruba Central“ sind Marken ihrer jeweiligen Inhaber.
