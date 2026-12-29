// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: sf:gauge.with.dots.needle.67percent;

/* =====================================================================
   Central Dashboard – Monitoring einer Site in HPE Aruba Networking Central
   Optimiert für iPad Pro im Querformat und iPhone · läuft komplett auf dem Gerät (Scriptable)
   ---------------------------------------------------------------------
   Erster Start: Cluster wählen → API-Client (Client-ID und Client-Secret,
   liegt in der iOS-Keychain) → Site wählen.

   Übersicht: Alarme, Topologie, Devices, Insights, Zeitleiste und Clients.
   Alles ist antippbar und führt tiefer:
     Clients  → WLAN, LAN und fehlgeschlagene Verbindungen → einzelner Client
     Geräte   → Access Point (Funkmodule, SSIDs, Clients, Events), SSIDs je Access Point bzw.
                Switch (Ports, PoE, LLDP-Nachbarn, VLANs, Events)
     Alarme   → Liste mit Details · Events → Client- und Geräte-Events, Zeitleiste
     Topologie → Geräte, Verbindungen und Weg ins Internet
     Sites    → alle Sites mit Zustand, Antippen wechselt die Site
   Tenants  → mehrere Central-Konten speichern und wechseln (Einstellungen → Tenants).
              Widget-Parameter: Name des Tenants, „sites“ oder beides („sites, Kunde A“)
   Nur lesend: Das Script verändert in Central nichts (nur GET, dazu die
   Anmeldung per OAuth). Für den API-Client genügt eine Leserolle.
   Lizenz: MIT (siehe LICENSE). Symbole: Lucide (ISC).
   Nutzt das neue Central (…api.central.arubanetworks.com), nicht Classic Central.
   ===================================================================== */

const VERSION = "1.32.0";
// Neueste Version zuerst. Wird nach einem Update einmal als „Was ist neu“ gezeigt.
const RELEASE_NOTES = [
  { v: "1.32.0", date: "2026-12-29",
    de: ["Neu: „SSIDs je Access Point“ unter Devices → Access Points. Eine Tabelle zeigt auf einen Blick, welcher Access Point welche SSID ausstrahlt, dazu die Sendeleistung je Band", "Unter jedem Punkt steht, ob die SSID von Global, Site oder Gruppe geerbt oder direkt am Gerät zugeordnet ist", "Die Access Points sind nach Gerätegruppe geordnet, wahlweise nach Name. Gruppen lassen sich über das Dreieck einklappen, dann steht je SSID die Anzahl da. Antippen öffnet den Access Point", "Die Kachel „Alle Sites“ heißt jetzt „Sites OK“, auch im Widget. Sie zählt die Sites ohne Probleme"],
    en: ["New: “SSIDs per access point” under Devices → Access Points. One table shows which access point broadcasts which SSID, plus the transmit power per band", "Below each dot you see whether the SSID is inherited from Global, site or group, or assigned directly to the device", "Access points are arranged by device group, or by name if you prefer. Groups can be collapsed with the triangle and then show the count per SSID. Tap an access point to open it", "The “All sites” tile is now called “Sites OK”, also in the widget. It counts the sites without problems"] },
  { v: "1.31.0", date: "2026-12-29",
    de: ["Konfigurationsvergleich: Zwei Sites oder Geräte stehen jetzt mit denselben Punkten nebeneinander wie in der Übersicht aller Sites. Antippen eines Profils klappt auf, was darin steht und was abweicht", "„Auch gleiche Profile“ zeigt zusätzlich alles, was übereinstimmt", "Die Überschriften der Tabellen bleiben beim Blättern stehen", "PDF-Bericht (Beta): ebenfalls mit Punkten. Die abweichenden Einstellungen kommen nur auf Wunsch dazu"],
    en: ["Configuration comparison: two sites or devices are now shown side by side with the same dots as in the overview of all sites. Tap a profile to expand its settings and see what differs", "“Identical profiles too” also shows everything that matches", "Table headings stay in place while you scroll", "PDF report (beta): now uses the dots as well. Differing settings are only added if you ask for them"] },
  { v: "1.30.0", date: "2026-12-29",
    de: ["Neu: Konfigurationsvergleich unter Einstellungen → Verwaltung. Er zeigt, welche Konfigurationsprofile an welcher Site hängen, Unterschiede zuerst", "Zwei Sites, zwei Geräte oder ein Gerät mit einer Site lassen sich direkt vergleichen. Antippen einer Profilart zeigt, in welchen Einstellungen sie sich unterscheiden", "Zu jedem Vergleich und für alle Sites zusammen gibt es einen PDF-Bericht (Beta). Seine Darstellung wird noch überarbeitet", "Verglichen werden Geräte, die im neuen Central konfiguriert sind. Kennwörter und Schlüssel werden nie angezeigt"],
    en: ["New: configuration comparison under Settings → Administration. It shows which configuration profiles are assigned to which site, differences first", "Compare two sites, two devices or a device with a site directly. Tap a profile type to see which settings differ", "A PDF report (beta) is available for each comparison and for all sites together. Its layout is still being revised", "Only devices configured in new Central are compared. Passwords and keys are never shown"] },
  { v: "1.29.0", date: "2026-12-29",
    de: ["Neues Info-Symbol an Alarmen, Offline-Geräten, in Geräte- und Switch-Listen, an Ports, Port-Authentifizierung und Firmware: Antippen zeigt, warum ein Problem noch besteht. Der Text kommt aus deinen bekannten Themen", "Alarme zeigen, wer sie in Central zurückgestellt oder erledigt hat und mit welchem Grund. Der Filter „In Central bearbeitet“ sammelt sie, der Bericht hat dafür einen eigenen Abschnitt", "Fragen vor dem Security-Bericht: Themen zu Switch-Ports lassen sich für alle Switches zusammen oder je Switch beantworten. Jedes Thema zeigt die Einzelheiten, z. B. Hinweistext und Nachbar je Port, Antippen öffnet Port, Gerät oder Alarm. Vorhandene Antworten werden übernommen", "iPhone: Auswahlfenster, z. B. für den PDF-Bericht, erscheinen mittig statt als schmale Sprechblase"],
    en: ["New info icon on alarms, offline devices, in device and switch lists, on ports, port authentication and firmware: tap it to see why a problem still exists. The text comes from your known topics", "Alarms show who deferred or cleared them in Central and for what reason. The filter “Handled in Central” collects them, and the report has its own section", "Questions before the security report: switch port topics can be answered for all switches together or per switch. Each topic shows its details, e.g. notice text and neighbor per port; tap to open the port, device or alarm. Existing answers are taken over", "iPhone: selection dialogs, e.g. for the PDF report, appear centered instead of as a narrow bubble"] },
  { v: "1.28.0", date: "2026-12-28",
    de: ["Bekannte Themen: Kommentare und Review-Daten liegen jetzt auch in iCloud (Scriptable-Ordner „Central Dashboard“). iPad und iPhone nutzen so dieselben Antworten", "Vorhandene Antworten werden übernommen. Je Thema gilt die neueste Antwort, ohne iCloud bleibt alles auf dem Gerät"],
    en: ["Known topics: comments and review dates are now also stored in iCloud (Scriptable folder “Central Dashboard”), so iPad and iPhone share the same answers", "Existing answers are taken over. The latest answer per topic applies; without iCloud everything stays on the device"] },
  { v: "1.27.0", date: "2026-12-28",
    de: ["Security-Bericht: Vor dem Erstellen fragt das Dashboard, welche Themen schon bekannt sind. Bekannte Themen bekommen einen Kommentar und ein Review-Datum", "Bis zum Review steht der Kommentar in jedem neuen Bericht beim Thema, ohne neue Frage. Gefragt wird wieder ab dem Review-Datum oder wenn ein Thema größer wird, z. B. durch weitere betroffene Geräte", "Berichte nennen offene Punkte zuerst und bekannte darunter. Empfohlene Sicherheits-Updates sind nach Modell getrennt", "Einstellungen > Bekannte Themen: Kommentare und Review-Daten ändern oder löschen"],
    en: ["Security report: before creating it, the dashboard asks which topics are already known. Known topics get a comment and a review date", "Until the review, the comment appears with the topic in every new report without asking again. You are asked again from the review date on or when a topic grows, e.g. more affected devices", "Reports list open points first and known ones below. Recommended security updates are split by model", "Settings > Known topics: change or delete comments and review dates"] },
  { v: "1.26.0", date: "2026-12-27",
    de: ["Alarme zu Clients: „Mögliche betroffene Clients suchen“ listet in den Details, wer kurz vor und während des Alarms passende Events hatte, z. B. Roaming in der genannten SSID", "Central selbst nennt nur die Anzahl der Betroffenen. Die Liste ist deshalb eine Eingrenzung", "Zeitleiste: Kurze Ausschnitte bis jetzt zeigen immer ihre eigenen Events"],
    en: ["Client alarms: “Find possibly affected clients” in the details lists who had matching events shortly before and during the alarm, e.g. roaming on the named SSID", "Central itself only gives the number of affected clients, so the list narrows it down but is not definitive", "Timeline: short periods ending now always show their own events"] },
  { v: "1.25.1", date: "2026-12-27",
    de: ["Zeitleiste in großen Netzen: Client-Events erscheinen als Balken über den ganzen Zeitraum, je Stunde bzw. bei 7 Tagen je 6 Stunden, Fehler in Rot. Bisher reichten 1.000 Events oft nur für wenige Minuten und fielen auf einen Punkt zusammen", "Ziehst du im Diagramm über einen Zeitraum, lädt das Dashboard dessen Events nach", "Geräte-Events werden getrennt abgefragt und gehen nicht mehr zwischen den Client-Events verloren"],
    en: ["Timeline in large networks: client events appear as bars across the whole period, per hour or per 6 hours for 7 days, errors in red. Previously, 1,000 events often covered only a few minutes and collapsed into a single dot", "Drag across a period in the chart and the dashboard loads its events", "Device events are queried separately and no longer get lost among client events"] },
  { v: "1.25.0", date: "2026-12-27",
    de: ["Neue Kachel „Events“ oben auf der Übersicht: Antippen öffnet direkt die Ereignis-Zeitleiste. Sie zeigt die Events der letzten 24 Stunden und die Zahl der Verbindungsfehler", "Die Auswertung der Verbindungsfehler erreichst du in der Zeitleiste über „Fehler nach Art“"],
    en: ["New “Events” tile at the top of the overview: tap it to open the event timeline directly. It shows the events of the last 24 hours and the number of connection errors", "The connection error analysis is available in the timeline under “Errors by type”"] },
  { v: "1.24.0", date: "2026-12-27",
    de: ["Subscriptions: Unter Einstellungen → Verwaltung siehst du Lizenzen je Typ mit Auslastung und alle Abonnements mit Ablaufdatum", "Läuft eine Lizenz in den nächsten 90 Tagen ab oder ist sie gerade abgelaufen, steht das als Hinweis auf der Übersicht", "Die Daten kommen aus HPE GreenLake. Fehlt dem API-Client dort das Leserecht, zeigt das Dashboard die Ablaufübersicht aus Central"],
    en: ["Subscriptions: Settings → Administration shows licenses per type with usage and all subscriptions with their expiry date", "If a license expires within the next 90 days or has just expired, a notice appears on the overview", "The data comes from HPE GreenLake. If the API client lacks read permission there, the dashboard shows the expiry summary from Central"] },
  { v: "1.23.1", date: "2026-12-27",
    de: ["5G Bridges werden zuverlässiger erkannt: auch wenn Central sie nicht zur Gerätezahl der Site rechnet, keinen Status nennt oder sie nur in der Topologie führt", "Ohne Meldung von Central steht „Status unbekannt“ statt „offline“", "Geräte, die sich keiner Art zuordnen lassen, stehen in der Kachel „Devices“ unter „Weitere Geräte“ mit der Bezeichnung aus Central"],
    en: ["5G bridges are detected more reliably: even if Central does not include them in the site's device count, reports no status or lists them only in the topology", "If Central reports nothing, the status reads “Status unknown” instead of “offline”", "Devices that cannot be assigned to a type appear on the “Devices” card under “Other devices” with the name of the type from Central"] },
  { v: "1.23.0", date: "2026-12-27",
    de: ["5G Bridges sind jetzt als eigene Geräteart dabei: in der Kachel „Devices“, in der Geräteliste mit eigener Detailseite, in der Suche, in der Topologie, in Mitteilungen und im Bericht. Ohne Gateway zeigt die Gateway-Kachel oben die 5G Bridges", "Topologie: Nennt Central keinen Nachbarn einer 5G Bridge, steht sie unter „Ohne erkannte Verbindung“"],
    en: ["5G bridges are now included as a device type of their own: on the “Devices” card, in the device list with their own detail page, in search, in the topology, in notifications and in the report. Without a gateway, the gateway tile at the top shows the 5G bridges", "Topology: if Central reports no neighbor for a 5G bridge, it is listed under “No detected connection”"] },
  { v: "1.22.0", date: "2026-12-27",
    de: ["Topologie: zeigt jetzt nur noch die von Central verwalteten Geräte und den Weg ins Internet. Fremde Geräte wie Telefone oder Drucker blendest du mit „Auch fremde“ ein", "Fremde Geräte bleiben sichtbar, wenn der Weg ins Internet oder die Verbindung zwischen verwalteten Geräten über sie läuft", "Kachel „Devices“: Die Kopfzeile ragt nicht mehr heraus, und bei wenig Platz bleiben die Access Points sichtbar", "Firmware: Ein fehlgeschlagenes Update zählt nur noch, solange die empfohlene Version aussteht. Central meldet alte Fehlschläge 14 Tage lang"],
    en: ["Topology: now shows only the devices managed by Central and the path to the internet. Tap “Third-party too” to show other devices such as phones or printers", "Third-party devices stay visible if the path to the internet or the connection between managed devices runs through them", "“Devices” card: the header no longer runs over the edge, and access points stay visible when space is tight", "Firmware: a failed update now only counts while the recommended version is still outstanding. Central keeps reporting old failures for 14 days"] },
  { v: "1.21.2", date: "2026-12-27",
    de: ["Suche: Antippen der Lupe fährt das Suchfeld direkt auf der Übersicht aus, ohne neue Seite. Die Treffer erscheinen darunter, Tippen daneben schließt die Suche"],
    en: ["Search: tapping the magnifying glass slides out the search field right on the overview, without a new page. The results appear below it, tapping outside closes the search"] },
  { v: "1.21.1", date: "2026-12-27",
    de: ["Der Tenant-Name steht jetzt immer oben unter dem Site-Namen, auf iPhone und iPad in jeder Ausrichtung", "Die Suche sitzt oben hinter einer Lupe"],
    en: ["The tenant name is now always shown at the top below the site name, on iPhone and iPad in every orientation", "The search is now behind a magnifying glass at the top"] },
  { v: "1.21.0", date: "2026-12-27",
    de: ["PDF-Bericht: Beim Erstellen wählst du zwischen Zustandsbericht und Security-Bericht. Der Security-Bericht enthält alles aus dem Zustandsbericht, dazu die Geräte mit Sicherheits-Updates und die Port-Authentifizierung", "PDF-Bericht: neues Kapitel „Firmware“ mit installierter und empfohlener Version samt Grund, in beiden Berichten", "Knopf „Topologie“ oben neben „Suchen“"],
    en: ["PDF report: when creating it you choose between a status report and a security report. The security report contains everything from the status report plus the devices with security updates and the port authentication", "PDF report: new chapter “Firmware” with installed and recommended version and the reason, in both reports", "“Topology” button at the top next to “Search”"] },
  { v: "1.20.0", date: "2026-12-27",
    de: ["Firmware-Überblick: installierte und von Central empfohlene Version für Access Points, Switches und Gateways, mit Grund (Sicherheit, Fehlerbehebung, Verbesserung), für diese Site oder alle Sites", "Die Karte „Devices“ nennt die Zahl der empfohlenen Firmware-Updates, Antippen öffnet den Überblick. Die Geräteansicht zeigt die empfohlene Version neben der installierten", "Bei CX-Switches führt ein Link zum AOS-CX Feature Navigator von HPE"],
    en: ["Firmware overview: installed version and the version recommended by Central for access points, switches and gateways, with the reason (security, bug fix, enhancement), for this site or all sites", "The “Devices” card shows the number of recommended firmware updates, tap it to open the overview. The device view shows the recommended version next to the installed one", "For CX switches a link leads to HPE's AOS-CX Feature Navigator"] },
  { v: "1.19.7", date: "2026-12-27",
    de: ["Übersicht, Karte „Devices“: Die Ports sind bei allen Switches gleich große Quadrate, unabhängig von der Portzahl"],
    en: ["Overview, “Devices” card: ports are squares of the same size for all switches, regardless of the port count"] },
  { v: "1.19.6", date: "2026-12-27",
    de: ["PDF-Bericht, Topologie: eingerückter Baum mit einer Zeile je Switch, vollem Namen, Modell, Ports und Geschwindigkeit. Zusammengefasst werden nur noch Access Points und fremde Geräte", "PDF-Bericht: Lange Namen in Tabellen brechen um und werden nicht mehr abgeschnitten"],
    en: ["PDF report, topology: indented tree with one line per switch, full name, model, ports and speed. Only access points and third-party devices are still grouped", "PDF report: long names in tables wrap and are no longer cut off"] },
  { v: "1.19.5", date: "2026-12-26",
    de: ["PDF-Bericht, Port-Authentifizierung: Die Tabelle zählt jetzt alle Ports eines Switches. Ports zu anderen Switches, weitere Uplinks und Stack-Verbindungen stehen mit unter „NAC aktiv“ oder „NAC nicht aktiv“", "PDF-Bericht: Die letzte Spalte heißt „davon aktive Ports zu anderen Switches“. Die eigene Liste dieser Ports entfällt"],
    en: ["PDF report, port authentication: the table now counts all ports of a switch. Ports to other switches, other uplinks and stack links are included in “NAC active” or “NAC not active”", "PDF report: the last column is now “of which active ports to other switches”. The separate list of these ports is gone"] },
  { v: "1.19.4", date: "2026-12-26",
    de: ["PDF-Bericht, Port-Authentifizierung: „NAC aktiv“ zählt Ports, an denen 802.1X und MAC-Auth eingeschaltet sind. Ports mit nur einer Methode bekommen eine eigene Spalte, falls es sie gibt", "PDF-Bericht: Die letzte Spalte heißt „Aktive Ports zu anderen Switches“ und zählt nur aktive Ports"],
    en: ["PDF report, port authentication: “NAC active” counts ports with both 802.1X and MAC-Auth turned on. Ports with only one method get their own column, if there are any", "PDF report: the last column is now “Active ports to other switches” and only counts active ports"] },
  { v: "1.19.3", date: "2026-12-26",
    de: ["PDF-Bericht: Beim Erstellen wählst du, ob das Kapitel „Port-Authentifizierung“ dabei ist. Nutzt eine Site weder 802.1X noch MAC-Auth, entfällt es von selbst", "PDF-Bericht, Port-Authentifizierung: Die Tabelle zeigt je Switch nur noch „NAC aktiv“, „NAC nicht aktiv“ und die Ports zu anderen Switches. Eine Liste nennt dazu, welcher Port zu welchem Switch führt", "Ansicht „Port-Authentifizierung“: Die Liste der Uplinks nennt zu jedem Port die Gegenstelle"],
    en: ["PDF report: when creating it, you choose whether to include the “Port authentication” chapter. If a site uses neither 802.1X nor MAC-Auth, it is left out automatically", "PDF report, port authentication: per switch, the table only shows “NAC active”, “NAC not active” and the ports to other switches. A list shows which port leads to which switch", "“Port authentication” view: the list of uplinks shows the neighbor of each port"] },
  { v: "1.19.2", date: "2026-12-26",
    de: ["Switch-Stacks zählen überall als ein Gerät, auch wenn Central jedes Mitglied einzeln liefert. Bisher standen sie mehrfach in Listen, Bericht und Summen", "Uplinks: Ports, die Stack-Mitglieder untereinander verbinden (VSF), zählen nicht mehr als Uplink", "Hinweise zu Switch-Ports in Klartext statt als Kürzel, im PDF-Bericht ungekürzt"],
    en: ["Switch stacks count as one device everywhere, even if Central lists every member separately. Until now they appeared several times in lists, report and totals", "Uplinks: ports that connect stack members to each other (VSF) no longer count as uplinks", "Notes on switch ports in plain text instead of codes, not cut off in the PDF report"] },
  { v: "1.19.1", date: "2026-12-26",
    de: ["PDF-Bericht, Topologie: Von Central verwaltete und fremde Geräte stehen in getrennten Tabellen, in der Grafik haben fremde Geräte einen gestrichelten Rand", "PDF-Bericht, aktive Ports ohne Authentifizierung: eine Zeile je Switch mit Anzahl und Portbereichen statt einer Zeile je Port. So fehlt auch bei vielen Ports nichts", "PDF-Bericht, Switches: Wo keine Port-Daten abgefragt wurden, steht „–“ statt „0 / 0“"],
    en: ["PDF report, topology: devices managed by Central and third-party devices are in separate tables, and third-party devices have a dashed border in the diagram", "PDF report, active ports without authentication: one row per switch with count and port ranges instead of one row per port, so nothing is left out even with many ports", "PDF report, switches: “–” instead of “0 / 0” where no port data was queried"] },
  { v: "1.19.0", date: "2026-12-26",
    de: ["PDF-Bericht mit dem Kapitel „Port-Authentifizierung“: Zahlen je Switch, normale Ports und Uplinks getrennt, dazu eine eigene Sektion für vorbereitete, aber nicht eingeschaltete Ports und eine Liste der aktiven Ports ohne Authentifizierung", "Neue Art „Vorbereitet, nicht eingeschaltet“: Server sind am Port eingetragen, aber weder 802.1X noch MAC-Auth ist an. Sie steht in der Ansicht und im Bericht"],
    en: ["PDF report with a “Port authentication” chapter: figures per switch, normal ports and uplinks separated, plus a separate section for ports that are prepared but not turned on, and a list of active ports without authentication", "New type “Prepared, not turned on”: servers are set on the port, but neither 802.1X nor MAC-Auth is on. It appears in the view and in the report"] },
  { v: "1.18.4", date: "2026-12-26",
    de: ["Port-Authentifizierung: Ports mit eigenen Einstellungen, in denen weder 802.1X noch MAC-Auth eingeschaltet ist, zählen jetzt als „ohne“. Die Details nennen das Port-Profil, von dem sie abweichen", "Frontansicht im Hochformat: Alle Ports eines Switches passen auf dem iPad in die Breite"],
    en: ["Port authentication: ports with their own settings where neither 802.1X nor MAC-Auth is on now count as “none”. The details name the port profile they deviate from", "Front view in portrait: all ports of a switch now fit the width of the iPad"] },
  { v: "1.18.3", date: "2026-12-26",
    de: ["Port-Authentifizierung: Ein AAA-Profil direkt am Port wird jetzt ausgewertet, das Feld „interface-profile“ dient als Hinweis auf das Port-Profil", "Bei weiter unklaren Ports lassen sich in den Details die Rohangaben aus Central aufklappen", "Portdetails zeigen verbundene Clients und deren Rolle, soweit geladen"],
    en: ["Port authentication: an AAA profile set directly on the port is now evaluated, and the “interface-profile” field is used as a hint to the port profile", "For ports that remain unclear, the raw data from Central can be expanded in the details", "Port details show connected clients and their role where loaded"] },
  { v: "1.18.2", date: "2026-12-26",
    de: ["Port-Authentifizierung: Der Switch erscheint jetzt als Frontansicht mit Buchsen und Portnummern wie im Reiter „Ports“, bei Stacks mit einem Gehäuse je Mitglied. Die Leuchte zeigt den Link, das Farbfeld die Authentifizierung", "Bei Sites mit vielen Switches bleibt die Liste kompakt, ein Tipp auf den Namen öffnet die große Ansicht", "Details zu unklaren Ports zeigen, was Central am Port hinterlegt hat"],
    en: ["Port authentication: the switch is now drawn as a front view with jacks and port numbers, as in the Ports tab, with one chassis per stack member. The light shows the link, the coloured field the authentication", "At sites with many switches the list stays compact, tapping a name opens the large view", "Details of unclear ports show what Central has stored for the port"] },
  { v: "1.18.1", date: "2026-12-26",
    de: ["Die Kachel „Switches“ und der Punkt „Switches“ in der Karte „Devices“ öffnen jetzt dieselbe Liste. PoE, auffällige Ports und Port-Authentifizierung erreichst du dort über die Knöpfe oben", "Port-Authentifizierung: Ports, die Central nicht oder widersprüchlich aufführt, stehen jetzt als „nicht sicher bekannt“ da statt als „ohne“. Der Grund steht in den Portdetails", "Port-Authentifizierung: Port-Profile, die über ein Interface-Profil zugeordnet sind, werden jetzt ausgewertet"],
    en: ["The Switches tile and the Switches entry in the Devices card now open the same list. PoE, conspicuous ports and port authentication are available from the buttons at the top", "Port authentication: ports that Central doesn't list, or lists inconsistently, are now shown as “not known for certain” instead of “none”. The reason is in the port details", "Port authentication: port profiles assigned through an interface profile are now evaluated"] },
  { v: "1.18.0", date: "2026-12-26",
    de: ["Port-Authentifizierung: Eine neue Ansicht zeigt alle Switches der Site mit ihren Ports, getrennt nach 802.1X, MAC-Auth, beidem und ohne. Uplinks sind eigens markiert, Antippen eines Ports zeigt Servergruppe und Profil", "Die Angaben stammen aus der Konfiguration in Central und sind nur bei Switches garantiert, die im neuen Central konfiguriert sind. Bei anderen steht „nicht sicher bekannt“ statt „ohne“"],
    en: ["Port authentication: a new view shows all switches of the site with their ports, split by 802.1X, MAC-Auth, both and none. Uplinks are marked separately, and tapping a port shows its server group and profile", "The data comes from the configuration in Central and is only guaranteed for switches configured in the new Central. For others it says \"not known for certain\" instead of \"none\""] },
  { v: "1.17.0", date: "2026-12-26",
    de: ["Suche über alles: Das Suchfeld auf der Übersicht findet Clients, Access Points, Switches, Gateways und Sites des ganzen Kontos nach Name, MAC, IP, Seriennummer, Modell oder SSID. Ein Treffer an einer anderen Site wechselt das Dashboard dorthin", "Was hat sich geändert: Eine Leiste auf der Übersicht zeigt, was seit deinem letzten Besuch der Site anders ist, zum Beispiel neue oder fehlende Geräte, offline, andere Firmware, Neustarts oder ein anderer Uplink. Ohne Änderungen bleibt sie ausgeblendet", "Stacks: Die Kachel „Devices“ zeigt jedes Mitglied als eigenes Chassis, in den Switch-Listen tragen Stacks ein Kennzeichen und lassen sich herausfiltern", "Die kleine Topologie bündelt Geräte so weit, dass sie ganz in die Kachel passt, und auf dem iPad im Hochformat ist der Name der Site wieder lesbar"],
    en: ["Search everything: the search field on the overview finds clients, access points, switches, gateways and sites across the whole account by name, MAC, IP, serial number, model or SSID. A match at another site switches the dashboard there", "What has changed: a bar on the overview shows what is different since your last visit to the site, such as new or missing devices, offline devices, different firmware, restarts or a different uplink. It stays hidden when nothing changed", "Stacks: the Devices card shows each member as its own chassis, and stacks are marked in the switch lists and can be filtered", "The small topology groups devices so that it fits its card, and the site name is readable again on an iPad in portrait orientation"] },
  { v: "1.16.1", date: "2026-12-26",
    de: ["Switch-Stacks: Antwortet Central bei den Ports mit 404, fragt das Dashboard mit den übrigen Kennungen des Stacks nach (Stack-ID, Conductor, Mitglieder) und merkt sich die passende"],
    en: ["Switch stacks: if Central answers 404 for the ports, the dashboard retries with the other identifiers of the stack (stack ID, conductor, members) and remembers the one that works"] },
  { v: "1.16.0", date: "2026-12-26",
    de: ["Topologie: Suche nach Name, Modell, IP-Adresse, MAC-Adresse oder Seriennummer. Treffer leuchten in der Grafik, Antippen klappt das Bündel auf und springt zum Gerät"],
    en: ["Topology: search by name, model, IP address, MAC address or serial number. Matches light up in the map, tapping one unfolds its group and jumps to the device"] },
  { v: "1.15.0", date: "2026-12-26",
    de: ["Deutlich weniger Aufrufe an Central, vor allem in großen Netzen: Einzelheiten zu Ports, Access Points, VLANs und AirMatch werden erst beim Öffnen abgefragt", "Aufrufe laufen gleichmäßig verteilt, im Schnitt höchstens 4 je Sekunde. Central erlaubt 10 für das ganze Konto", "Bremst Central trotzdem (429), wartet das Dashboard kurz, zeigt solange den letzten Stand und lädt Fehlendes selbst nach", "Die Übersicht erneuert sich alle 2 Minuten, in großen Netzen alle 3, und pausiert, solange eine andere Ansicht offen ist. „Aktualisieren“ holt jederzeit neue Werte", "Topologie in großen Netzen: VLANs lädt jetzt der Knopf „VLANs laden“"],
    en: ["Far fewer calls to Central, especially in large networks: details on ports, access points, VLANs and AirMatch are only requested when you open them", "Calls are spread evenly, 4 per second at most on average. Central allows 10 for the whole account", "If Central still throttles (429), the dashboard waits briefly, keeps showing the last data and loads what is missing by itself", "The overview refreshes every 2 minutes, every 3 in large networks, and pauses while another view is open. “Refresh” fetches new values at any time", "Topology in large networks: VLANs are now loaded with the “Load VLANs” button"] },
  { v: "1.14.0", date: "2026-12-26",
    de: ["Stacks: Die Port-Ansicht zeigt jedes Mitglied als eigenes Gehäuse mit Rolle, Modell, Seriennummer, aktiven Ports und PoE. Die Angaben zu einem Port erscheinen direkt unter seinem Gehäuse", "Die Port-Liste eines Stacks lässt sich nach Mitglied filtern", "Topologie lässt sich zoomen: mit zwei Fingern oder über die Knöpfe an der Grafik. „Ganz zeigen“ passt das ganze Netz ein, ein Gerät antippen holt es wieder heran", "Lange Gerätenamen stehen in der Topologie vollständig auf zwei Zeilen"],
    en: ["Stacks: the port view shows every member as its own chassis with role, model, serial number, active ports and PoE. Details of a port appear right below its chassis", "The port list of a stack can be filtered by member", "The topology can be zoomed: with two fingers or with the buttons on the map. “Show all” fits the whole network, tapping a device zooms back in", "Long device names in the topology are shown in full on two lines"] },
  { v: "1.13.0", date: "2026-12-26",
    de: ["Mehrere Tenants: einmal mit Namen speichern und danach per Antippen wechseln, unter Einstellungen → Tenants oder über den Knopf „Site“", "Der bisherige Zugang bleibt erhalten und wird automatisch zum ersten Tenant", "Zugangsdaten, Site, Favoriten, Verlauf und Benachrichtigungen sind je Tenant getrennt", "Widgets: Der Name eines Tenants als Widget-Parameter legt fest, welches Konto das Widget zeigt; ohne Parameter folgt es dem gewählten Tenant"],
    en: ["Multiple tenants: save each once with a name, then switch with a tap, under Settings → Tenants or via the “Site” button", "Your existing access is kept and automatically becomes the first tenant", "Credentials, site, favorites, history and notifications are kept separately per tenant", "Widgets: a tenant name as the widget parameter sets which account the widget shows; without a parameter it follows the selected tenant"] },
  { v: "1.12.1", date: "2026-12-26",
    de: ["Switch-Port ohne eigene Messwerte: Hängt ein Access Point daran, misst das Dashboard jetzt an dessen LAN-Port, also am anderen Ende derselben Leitung", "Link-Leiste am Port zeigt jetzt auch „Up“, soweit es sich aus Portstatus, Events und Laufzeit des Switches ergibt", "Die Meldung von Central zum Port-Verlauf ist lesbar und sagt, ob nur der Port oder der ganze Switch ohne Messwerte ist"],
    en: ["Switch port without its own readings: if an access point is connected, the dashboard now measures at its LAN port, the other end of the same cable", "The link bar of a port now also shows “Up” as far as port status, events and switch uptime allow", "Central's message about the port history is readable and tells whether only the port or the whole switch has no readings"] },
  { v: "1.12.0", date: "2026-12-26",
    de: ["Client: Datenverkehr im Verlauf mit Datenrate, Datenmenge und Spitze, im Reiter „Verlauf“", "Switch-Port: Datenverkehr im Verlauf, Spitze im Verhältnis zur Leitung sowie Fehler und verworfene Pakete", "Liefert Central für einen Port keine Messwerte, zeigt das Dashboard ersatzweise den Verkehr des angeschlossenen Access Points oder der LAN-Clients und nennt die Meldung von Central"],
    en: ["Client: traffic over time with data rate, volume and peak, in the “History” tab", "Switch port: traffic over time, peak relative to link speed, plus errors and dropped packets", "If Central has no readings for a port, the dashboard shows the traffic of the connected access point or wired clients instead and quotes Central's message"] },
  { v: "1.11.1", date: "2026-12-26",
    de: ["AirMatch zeigt jetzt je Funkmodul den aktuellen Stand und die letzte bekannte Änderung mit Datum, auch wenn im gewählten Zeitraum nichts passiert ist", "Der Grund einer Änderung steht in Klartext da, übernommene Kanalpläne zählen mit und erscheinen auch in der Zeitleiste", "Zeitachse über 7 Tage: kein Tag wird mehr übersprungen", "Lange AirMatch-Verläufe werden vollständig gelesen, nicht nur die ersten 100 Einträge"],
    en: ["AirMatch now shows the current state and the last known change with its date for every radio, even if nothing happened in the selected period", "The reason for a change is shown in plain text; applied channel plans are counted and also appear in the timeline", "7-day time axis: no day is skipped any more", "Long AirMatch histories are read completely, not just the first 100 entries"] },
  { v: "1.11.0", date: "2026-12-26",
    de: ["Neue Ansicht „Funk“, erreichbar über die Kachel „Kanalauslastung“: Kanalplan je Band mit allen eigenen Access Points, ihrer Kanalbreite und Auslastung", "Kanalauslastung im Verlauf für jedes Funkmodul der Site, auch direkt beim Access Point", "AirMatch: automatische Änderungen an Kanal, Kanalbreite und Sendeleistung mit Zeitpunkt und Grund, dazu eine eigene Spur in der Zeitleiste", "Access Points und Switches haben jetzt einen direkten Weg in ihre Zeitleiste"],
    en: ["New “RF” view, opened from the “Channel utilization” tile: channel plan per band with all your access points, their channel width and utilization", "Channel utilization over time for every radio of the site, also on the access point itself", "AirMatch: automatic changes to channel, channel width and transmit power with time and reason, plus a lane of its own in the timeline", "Access points and switches now link directly to their timeline"] },
  { v: "1.10.0", date: "2026-12-26",
    de: ["Applikationen: eigene Karte auf der Übersicht mit den meistgenutzten Applikationen der Site. Erkennt Central keine, bleibt sie ausgeblendet", "Ansicht „Applikationen“ mit Datenmenge, Kategorien, Risiko und Zielländern. Antippen zeigt Details", "Neuer Reiter „Applikationen“ beim Client", "Bericht: In der Topologie steht jeder Port jetzt direkt an seinem Gerät, die Geschwindigkeit dazwischen"],
    en: ["Applications: a card on the overview shows the site's most used applications. It stays hidden if Central detects none", "“Applications” view with data volume, categories, risk and destination countries. Tap for details", "New “Applications” tab for clients", "Report: in the topology each port now sits right next to its device, with the speed in between"] },
  { v: "1.9.0", date: "2026-12-26",
    de: ["Verbindungspfad beim Client: vom Gerät über SSID, Band und Kanal zum Access Point, weiter über die Switches mit beiden Ports bis ins Internet. LAN-Clients starten am Switch-Port", "Ist ein Client getrennt, steht dort der letzte bekannte Pfad"],
    en: ["Connection path for clients: from the device via SSID, band and channel to the access point, on through the switches with both ports to the internet. Wired clients start at the switch port", "If a client is disconnected, the last known path is shown"] },
  { v: "1.8.0", date: "2026-12-26",
    de: ["Topologie mit VLAN-Ansicht: VLAN über der Karte wählen und sehen, über welche Verbindungen es läuft (tagged oder untagged) und welche Geräte, SSIDs und Clients es nutzen", "Karte „Devices“: Access Points zeigen ihre Funkmodule mit Band, Kanal und Auslastung und die Zahl der SSIDs", "Führt nur eine Seite einer Verbindung das VLAN oder fehlt es am Switch-Port eines Access Points, weist die Ansicht darauf hin", "Neue Tabelle „VLANs dieser Site“ mit Namen, SSIDs, Ports, Clients und Geräten"],
    en: ["Topology with VLAN view: choose a VLAN above the map to see which connections carry it (tagged or untagged) and which devices, SSIDs and clients use it", "“Devices” card: access points show their radios with band, channel and utilization plus the number of SSIDs", "If only one side of a connection carries the VLAN, or it is missing on the switch port of an access point, the view points this out", "New table “VLANs of this site” with names, SSIDs, ports, clients and devices"] },
  { v: "1.7.0", date: "2026-12-26",
    de: ["Karte „Devices“ aufgeräumt: gleich aufgebaute Abschnitte für Switches, Access Points und Gateways, offline und auffällige Geräte stehen oben", "Die kleine Switch-Ansicht nutzt die ganze Breite. Ein Pfeil markiert den Uplink, ein Blitz die Ports mit PoE", "Topologie: Jede Verbindung zeigt beide Ports, jeden bei seinem Gerät, dazwischen die Geschwindigkeit. Der PDF-Bericht ebenso"],
    en: ["Tidier “Devices” card: sections with the same layout for switches, access points and gateways, offline and conspicuous devices come first", "The small switch view uses the full width. An arrow marks the uplink, a bolt marks ports with PoE", "Topology: every connection shows both ports, each next to its device, with the speed in between. The same goes for the PDF report"] },
  { v: "1.6.0", date: "2026-12-26",
    de: ["Neue Übersicht: Alarme und Insights haben eigene Karten. Gibt es keine Insights, verschwindet die Karte und die Zeitleiste nutzt den Platz", "Karte „Devices“ statt „Access Points“: Switches mit kleiner Frontansicht der Ports, darunter Access Points und Gateways", "Die Zeitleiste steht direkt auf der Übersicht: Alarme, Geräte- und Client-Events der letzten 24 Stunden. Antippen öffnet die große Zeitleiste an dieser Stelle", "Die Karte „Sites“ entfällt, alle Sites erreichst du über den Knopf „Site“ oben"],
    en: ["New overview: alarms and insights have their own cards. If there are no insights, the card disappears and the timeline uses the space", "“Devices” card instead of “Access Points”: switches with a small front view of their ports, followed by access points and gateways", "The timeline is now on the overview: alarms, device and client events of the last 24 hours. Tap it to open the large timeline at that point", "The “Sites” card is gone, all sites are available via the “Site” button at the top"] },
  { v: "1.5.0", date: "2026-12-26",
    de: ["Der PoE-Standard (802.3af, at oder bt) steht jetzt beim Access Point, beim Switch-Port, in der PoE-Liste und im PDF-Bericht, dazu die PoE-Klasse und die höchste Leistung der Klasse", "Läuft ein Access Point am Netzteil, steht das dabei"],
    en: ["The PoE standard (802.3af, at or bt) is now shown for access points, switch ports, in the PoE list and in the PDF report, along with the PoE class and its maximum power", "If an access point runs on a power supply, this is shown"] },
  { v: "1.4.2", date: "2026-12-26",
    de: ["PoE: Der Status „Drawing Watts“ wird als aktiver Verbraucher erkannt. Nennt Central keine Wattwerte des Switches, zählen Ansicht und PDF-Bericht den Verbrauch, den die Access Points selbst melden, gekennzeichnet mit „laut AP“"],
    en: ["PoE: the status “Drawing Watts” is recognized as an active consumer. If Central provides no wattage from the switch, the view and the PDF report use the draw reported by the access points, marked “per AP”"] },
  { v: "1.4.1", date: "2026-12-26",
    de: ["PoE korrigiert: Switches, die einen versorgten Port als „Up“ statt „Delivering“ melden, zeigten fälschlich keine PoE-Verbraucher. Verbrauch und Budget kommen jetzt auch aus den Gesamtwerten des Switches", "Meldet der Switch an einem Access Point kein PoE, obwohl dieser einen Verbrauch nennt, weist die Ansicht darauf hin"],
    en: ["PoE fixed: switches that report a powered port as “Up” instead of “Delivering” wrongly showed no PoE consumers. Draw and budget now also come from the switch totals", "If the switch reports no PoE for an access point that does report power draw, the view points this out"] },
  { v: "1.4.0", date: "2026-12-26",
    de: ["Links in Insights und Alarmen lassen sich antippen und öffnen in Safari, zum Beispiel die Release Notes einer empfohlenen Firmware", "Insights zeigen Empfehlung und Ursache zuerst. Interne Kennungen stehen eingeklappt unter „Technische Angaben“", "Der PDF-Bericht enthält die Topologie: gezeichneter Netzplan und je Gerät Uplink, Ports und Geschwindigkeit"],
    en: ["Links in insights and alarms can be tapped and open in Safari, for example the release notes of a recommended firmware", "Insights show recommendation and cause first. Internal identifiers are collapsed under “Technical details”", "The PDF report includes the topology: a drawn network map plus uplink, ports and speed per device"] },
  { v: "1.3.0", date: "2026-12-26",
    de: ["Insights von Central: Hinweise zur Site stehen in der Karte „Alarme“, aber nur, wenn es welche gibt. Antippen zeigt Erklärung, betroffene Geräte und Einzelheiten, dazu eine Liste für alle Sites", "Alarme zeigen mögliche Ursache und Empfehlung, wenn Central sie mitliefert"],
    en: ["Insights from Central: findings for the site appear in the “Alarms” card, but only if there are any. Tap for the explanation, affected devices and details, plus a list for all sites", "Alarms show the possible cause and a recommendation if Central provides them"] },
  { v: "1.2.0", date: "2026-12-26",
    de: ["Die Topologie hat jetzt eine eigene Karte mit kleiner Netzkarte oben auf der Übersicht. Gerät antippen öffnet die große Ansicht. Die Switch-Liste liegt hinter der Kachel „Switches“", "Alarme ohne Inhalt werden nicht mehr angezeigt oder mitgezählt, auch nicht bei den anderen Sites und in den Widgets", "Meldet Central für eine Site einen Grund wie „Device Offline“, steht er direkt bei der Site"],
    en: ["The topology now has its own card with a small network map at the top of the overview. Tap a device to open the large view. The switch list is behind the “Switches” tile", "Alarms without content are no longer shown or counted, including for other sites and in the widgets", "If Central reports a reason such as “Device Offline” for a site, it is shown right at the site"] },
  { v: "1.1.0", date: "2026-12-26",
    de: ["Neue Ansicht „Topologie“: alle Geräte der Site mit ihren Verbindungen und dem erkannten Weg ins Internet, erreichbar über die Karte „Switches“, die Gerätelisten und jedes Gerät", "Offene Alarme werden gezielt abgefragt. Zählt Central an der Site mehr Alarme, als die Alarmliste enthält, steht das jetzt in der Kachel und unter „Alarme“", "Zählt Central an der Site weitere Geräte neben Access Points, Switches und Gateways, werden sie genannt", "Kacheln: Beschriftung und Pfeil werden nicht mehr abgeschnitten"],
    en: ["New view “Topology”: all devices of the site with their connections and the detected path to the internet, available from the “Switches” card, the device lists and every device", "Open alarms are now queried specifically. If Central counts more alarms for the site than its alarm list contains, the tile and “Alarms” now say so", "If Central counts further devices at the site besides access points, switches and gateways, they are now listed", "Tiles: label and arrow are no longer cut off"] },
  { v: "1.0.0", date: "2026-12-26",
    de: ["Erste Version: Übersicht einer Site mit Access Points, Switches, Gateways, Clients, Events, Alarmen und Kanalauslastung", "WLAN- und LAN-Clients mit Suche und Filtern, dazu Geräte, deren Verbindung fehlgeschlagen ist", "Access Points mit Funkmodulen, SSIDs und Clients; Switches mit Frontansicht, VLANs, PoE und LLDP-Nachbarn", "Events mit Erklärung und Zeitleiste, alle Sites auf einen Blick, Widgets, Favoriten, Benachrichtigungen und PDF-Bericht", "Demo-Modus mit Tour, Deutsch und Englisch, hell und dunkel, anonymer Modus"],
    en: ["First version: overview of a site with access points, switches, gateways, clients, events, alarms and channel utilization", "Wi-Fi and wired clients with search and filters, plus devices that failed to connect", "Access points with radios, SSIDs and clients; switches with front view, VLANs, PoE and LLDP neighbors", "Events with explanations and a timeline, all sites at a glance, widgets, favorites, notifications and PDF report", "Demo mode with tour, German and English, light and dark, anonymous mode"] },
];

// ------------------------- KONFIGURATION -----------------------------
const CONFIG = {
  TITLE: "Central Dashboard",
  STORE_PREFIX: "centraldash",  // Präfix für Keychain und Dateien (unabhängig von anderen Scripts)
  API_BASE: "",               // leer = beim ersten Start wählen, z. B. "https://de1.api.central.arubanetworks.com"
  SITE_ID: "",                // leer = beim ersten Start wählen (später oben im Dashboard umschaltbar)
  REFRESH_SEC: 120,           // automatische Aktualisierung der Übersicht (Sekunden)
  HISTORY_HOURS: 24,          // so lange wird der Client-Verlauf fürs Widget lokal gespeichert
  RESET: false,               // true = beim nächsten Start Cluster, Zugangsdaten und Site des gewählten Tenants neu abfragen (danach wieder false)
  DEBUG: false,               // true = Feldnamen der API-Antworten ins Scriptable-Log schreiben (keine Werte)
  WIDGET_PREVIEW: "",         // "small" | "medium" | "large" | "extraLarge" = Widget-Vorschau beim Start, "" = normales Dashboard
  WIDGET_PREVIEW_PARAM: "",   // Widget-Parameter für die Vorschau: "sites", der Name eines Tenants oder beides, z. B. "sites, Kunde A"
  ANON_WORDS: [],             // Anonymer Modus: zusätzliche Begriffe, die durch „Demo“ ersetzt werden, z. B. ["Firmenname", "Stadt"]
};
// ---------------------------------------------------------------------

const KCP = CONFIG.STORE_PREFIX;
const kcGet = (k) => (Keychain.contains(k) ? Keychain.get(k) : "");
// Mehrere Tenants: Der erste (id "1") nutzt die Schlüssel ohne Zusatz, so bleibt ein bestehender Zugang erhalten. KC zeigt immer auf den aktiven Tenant.
const KC_TENANTS = `${KCP}_tenants`, KC_TCUR = `${KCP}_tenant`, KC_TNEW = `${KCP}_tenant_new`, KC = {};
const tPrefix = (id) => (id === "1" ? KCP : `${KCP}_x${id}`);
const tKeys = (id) => { const p = tPrefix(id); return { id: `${p}_client_id`, secret: `${p}_client_secret`, base: `${p}_base`, site: `${p}_site`, token: `${p}_token` }; };
let TENANTS = [{ id: "1", name: "" }], TID = "1", TGEN = 0;   // TGEN zählt Wechsel: Antworten auf ältere Abfragen werden verworfen
try { const l = JSON.parse(kcGet(KC_TENANTS)).filter((t) => t && /^[a-z0-9]+$/.test(t.id)).map((t) => ({ id: t.id, name: String(t.name || "") })); if (l.length) TENANTS = l; } catch (e) {}
TID = TENANTS.some((t) => t.id === kcGet(KC_TCUR)) ? kcGet(KC_TCUR) : TENANTS[0].id; Object.assign(KC, tKeys(TID));
if (CONFIG.RESET) Object.values(KC).forEach((k) => Keychain.contains(k) && Keychain.remove(k));
const credGet = (k) => kcGet(KC[k]).trim();
const hasCred = () => !!(credGet("id") && credGet("secret"));
const API_BASE0 = CONFIG.API_BASE, SITE_ID0 = CONFIG.SITE_ID;
function tUse(id) { TID = id; Object.assign(KC, tKeys(id)); if (!DEMO) loadStored(); }
function loadStored() { CONFIG.API_BASE = (TID === "1" ? API_BASE0 : "") || kcGet(KC.base); CONFIG.SITE_ID = kcGet(KC.site) || (TID === "1" ? SITE_ID0 : ""); }
loadStored();

// ------------------------- Demo-Modus --------------------------------
// Testdaten ohne Central-Zugang (erfundene Firma) im Format der Central-API. Wird alle 5 Minuten neu erzeugt, damit die Zeitstempel aktuell bleiben.
const KC_DEMO = `${KCP}_demo`;
let DEMO = kcGet(KC_DEMO) === "1";
if (DEMO) CONFIG.SITE_ID = "1001";
function resetCaches() { siteInfo.id = null; cache.devs = []; cache.clients = []; cache.t = 0; getCache.clear(); getPending.clear(); lastClientsAt = 0; namesLoaded = ""; }
function demoUse() { CONFIG.SITE_ID = "1001"; resetCaches(); }
function demoLeave() { loadStored(); resetCaches(); }
let demoFx = null, demoAt = 0;
async function demoCentral(path) {
  await sleep(60);
  if (!demoFx || Date.now() - demoAt > 300e3) { demoFx = demoFactory(); demoAt = Date.now(); }
  return JSON.parse(JSON.stringify(demoFx(path)));
}
function demoFactory() {
  const now = Date.now(), MIN = 60e3, H = 36e5, D = 864e5, iso = (t) => new Date(t).toISOString();
  const pad = (n, l) => String(n).padStart(l || 2, "0"), hex = (n) => (n & 255).toString(16).padStart(2, "0");
  const SITES = [["1001", "Hauptstandort", "Musterstraße 1", "48143", "Münster"], ["1002", "Lager Nord", "Hafenweg 5", "20457", "Hamburg"], ["1003", "Filiale Köln", "Domplatz 2", "50667", "Köln"], ["1004", "Homeoffice", "", "", ""]];
  const sName = (id) => (SITES.find((s) => s[0] === id) || [0, ""])[1];
  const sites = SITES.map(([id, siteName, street, zip, city], i) => {
    const h = ["Fair", "Good", "Poor", "Good"][i], dev = [11, 5, 9, 1][i], bad = [1, 0, 3, 0][i], cl = [46, 12, 31, 3][i], g = (n, b) => [{ name: "Poor", value: b }, { name: "Fair", value: 0 }, { name: "Good", value: n - b }];
    return { id, siteName, type: "network-monitoring/site-health", address: { address: street, zipCode: zip, city, country: "Germany" }, health: { groups: ["Poor", "Fair", "Good"].map((n) => ({ name: n, value: n === h ? 100 : 0 })) },
      reasons: h === "Good" ? [] : [{ health: h, reason: "Devices offline", data: { count: bad } }], alerts: { groups: [{ name: "Critical", count: [1, 0, 2, 0][i] }, { name: "Major", count: 0 }, { name: "Minor", count: [1, 0, 1, 0][i] }], totalCount: [2, 0, 3, 0][i] },
      clients: { count: cl, health: { groups: g(cl, [3, 0, 6, 0][i]) } }, devices: { count: dev, health: { groups: g(dev, bad) } } };
  });
  const mac = (p, i) => "02:00:5e:" + hex(p) + ":00:" + hex(i);
  const aps = [];
  const addAp = (sn, name, siteId, i, on) => aps.push({ serialNumber: sn, id: sn, deviceName: name, model: i % 3 ? "655" : "635", status: on ? "ONLINE" : "OFFLINE", siteId, siteName: sName(siteId), macAddress: mac(1, i), ipv4: "10.0.0." + (10 + i), firmwareVersion: "10.7.1.0_91234", clientCount: 0, wlanCount: i < 4 ? 4 : 3, cpuUtilization: String(10 + i * 2), memoryUtilization: String(35 + i), powerConsumption: String(11 + i / 2), uptimeInMillis: on ? D * (i + 2) : 0, lastRebootReason: "Power Cycle", lastSeenAt: iso(on ? now : now - H), deviceGroupName: siteId === "1001" ? (i < 6 ? "Büro" : "Halle") : "Campus" });
  for (let i = 1; i <= 8; i++) addAp("DEMOAP" + pad(i, 4), "AP-Etage" + Math.ceil(i / 3) + "-" + i, "1001", i, i !== 7);
  for (let i = 1; i <= 4; i++) addAp("DEMOAP" + pad(20 + i, 4), "AP-Lager-" + i, "1002", 20 + i, true);
  for (let i = 1; i <= 6; i++) addAp("DEMOAP" + pad(30 + i, 4), "AP-Koeln-" + i, "1003", 30 + i, i > 3);
  addAp("DEMOAP0040", "AP-Homeoffice", "1004", 40, true);
  const radios = [];
  aps.forEach((a, k) => [["2.4 GHz", [1, 6, 11][k % 3], 20], ["5 GHz", 36 + (k % 4) * 8, 40], ["6 GHz", 37 + (k % 2) * 16, 80]].forEach(([band, ch, bw], r) => {
    const tx = [9, 6, 2][r] + (k % 4), rx = [18, 9, 2][r] + (k * [5, 3, 1][r]) % 40, nw = r === 0 ? 4 + (k % 5) : r === 1 ? 1 : 0;
    radios.push({ serialNumber: a.serialNumber, deviceName: a.deviceName, siteId: a.siteId, radioNumber: [1, 0, 2][r], macAddress: mac(2 + r, k), band, channel: String(ch), bandwidth: bw + " MHz", power: String([9, 15, 14][r]), channelUtilization: String(tx + rx + nw), txUtilization: String(tx), rxUtilization: String(rx), nonWifiInterference: String(nw), noiseFloor: String([-91, -95, -97][r]), clientCount: 0, status: a.status === "ONLINE" ? "UP" : "DOWN", mode: "ACCESS" });
  }));
  const switches = [["DEMOSW0001", "SW-Core", "6300M 48G", "1001", 48, true], ["DEMOSW0002", "SW-Halle", "6200F 24G", "1001", 24, true], ["DEMOSW0003", "SW-Lager", "6200F 24G", "1002", 24, true], ["DEMOSW0004", "SW-Koeln", "6200F 24G", "1003", 24, true]].map(([sn, name, model, siteId, n, on], i) => ({ serialNumber: sn, id: sn, deviceName: name, model, status: on ? "ONLINE" : "OFFLINE", siteId, siteName: sName(siteId), macAddress: mac(8, i), ipv4: "10.0.0." + (2 + i), firmwareVersion: "10.13.1050", uptimeInMillis: D * (12 + i), switchType: "CX", switchRole: "Standalone", deployment: "Standalone", lastSeenAt: now - 5e3, _n: n }));
  Object.assign(switches[0], { _m: 3, switchRole: "Conductor", deployment: "Stack", stackId: "DEMOSTACK1" });
  const gateways = [{ serialNumber: "DEMOGW0001", id: "DEMOGW0001", deviceName: "GW-Edge", model: "9004", status: "ONLINE", siteId: "1001", siteName: "Hauptstandort", macAddress: mac(9, 1), ipv4: "10.0.0.1", firmwareVersion: "10.7.1.0_91234", uptimeInMillis: D * 30, lastSeenAt: iso(now) }];
  const OS = [["iOS 26", "Apple", "Smartphone"], ["Android 16", "Samsung", "Smartphone"], ["Windows 11", "Intel", "Computer"], ["macOS 26", "Apple", "Computer"]];
  const online = aps.filter((a) => a.siteId === "1001" && a.status === "ONLINE");
  const clients = [];
  for (let i = 0; i < 46; i++) {
    const a = online[i % online.length], b = i % 4 === 0 ? 0 : i % 9 === 0 ? 2 : 1, r = radios.find((x) => x.serialNumber === a.serialNumber && x.band === ["2.4 GHz", "5 GHz", "6 GHz"][b]);
    a.clientCount++; r.clientCount++;
    clients.push({ clientName: (i % 5 ? "Geraet-" + pad(i) : ""), hostName: "", userName: i % 3 ? "" : "user" + i + "@example.com", macAddress: mac(16, i), ipv4: "10.1.0." + (20 + i), status: "Connected", type: "Wireless", clientConnectionType: "Wireless", wirelessBand: r.band, wirelessChannel: r.channel, snr: 48 - (i * 7) % 38, phyType: "802.11" + (b === 2 ? "be" : "ax"), wlanName: ["Corp", "Guest", "IoT"][i % 3], bssid: r.macAddress, connectedTo: a.deviceName, connectedDeviceSerial: a.serialNumber, connectedDeviceType: "ACCESS_POINT", role: ["employee", "guest", "iot"][i % 3], vlanId: String([10, 20, 30][i % 3]), keyManagement: ["WPA3-SAE", "OWE", "WPA2-PSK"][i % 3], clientOperatingSystem: OS[i % 4][0], clientManufacturer: OS[i % 4][1], clientCategory: OS[i % 4][2], connectedAt: iso(now - (i + 1) * 23 * MIN), lastSeenAt: iso(now - 20e3), siteId: "1001", siteName: "Hauptstandort" });
  }
  for (let i = 0; i < 9; i++) clients.push({ clientName: ["Drucker-1", "Kamera-1", "Kamera-2", "Kamera-3", "PC-Empfang", "Telefon-1", "Telefon-2", "Server-1", "NAS"][i], macAddress: mac(17, i), ipv4: "10.2.0." + (20 + i), status: "Connected", type: "Wired", clientConnectionType: "Wired", connectedTo: i < 5 ? "SW-Core" : "SW-Halle", connectedDeviceSerial: i < 5 ? "DEMOSW0001" : "DEMOSW0002", connectedDeviceType: "SWITCH", port: "1/1/" + (12 + i), switchName: i < 5 ? "SW-Core" : "SW-Halle", vlanId: "40", clientManufacturer: ["HP", "Axis", "Axis", "Axis", "Dell", "Yealink", "Yealink", "HPE", "Synology"][i], connectedAt: iso(now - D * (i + 1)), lastSeenAt: iso(now), siteId: "1001", siteName: "Hauptstandort" });
  const gone = { clientName: "Tablet-Lager", macAddress: mac(18, 1), ipv4: "", status: "Failed", type: "Wireless", clientConnectionType: "Wireless", wlanName: "Corp", connectedTo: "AP-Etage1-2", connectedDeviceSerial: "DEMOAP0002", connectedDeviceType: "ACCESS_POINT", clientOperatingSystem: "Android 15", clientManufacturer: "Zebra", lastSeenAt: iso(now - 9 * MIN), siteId: "1001", siteName: "Hauptstandort" };
  const T = [["Client Associated", "Info", "Client associated"], ["Client DHCP Success", "Info", "IP address assigned"], ["Client Authentication Failed", "Major", "4-way handshake failure, wrong passphrase"], ["Client Roamed", "Info", "Client roamed to a better access point"], ["Client Disconnected", "Info", "Client left the network, reason code 3"], ["Client DHCP Failed", "Major", "No DHCP offer received"], ["Client DNS Failed", "Minor", "DNS server did not respond"]];
  const events = [];
  const cev = (c, t, a, x) => events.push({ eventId: "e" + events.length, eventName: x[0], category: "Clients", sourceType: "ACCESS_POINT", sourceName: a.deviceName, serialNumber: a.serialNumber, deviceMacAddress: a.macAddress, clientMacAddress: c.macAddress, bssid: "", description: x[2], reason: "", severity: x[1], timeAt: iso(t), _s: "1001" });
  for (let i = 0; i < 240; i++) cev(clients[(i * 5) % 46], now - 4 * MIN - i * 6 * MIN, online[(i * 3) % online.length], T[i % 29 === 7 ? 5 : i % 41 === 9 ? 6 : i % 23 === 5 ? 2 : [0, 1, 3, 4, 0, 1, 3, 1][i % 8]]);
  for (let i = 0; i < 6; i++) cev(gone, now - 9 * MIN - i * 2 * MIN, aps[1], T[2]);
  const dev = (d, t, name, sev, desc, type) => events.push({ eventId: "e" + events.length, eventName: name, category: "Devices", sourceType: type, sourceName: d.deviceName, serialNumber: d.serialNumber, deviceMacAddress: d.macAddress, clientMacAddress: "", bssid: "", description: desc, reason: "", severity: sev, timeAt: iso(t), _s: d.siteId });
  dev(aps[6], now - H, "AP Offline", "Critical", "Access point lost connection to Central", "ACCESS_POINT");
  dev(aps[0], now - 5 * H, "AP Rebooted", "Major", "Power cycle", "ACCESS_POINT"); dev(aps[0], now - 5 * H + 4 * MIN, "AP Online", "Info", "Access point connected", "ACCESS_POINT");
  dev(aps[2], now - 2 * H, "Channel Changed", "Info", "Radio 5 GHz changed channel from 36 to 52", "ACCESS_POINT");
  [1, 3, 5, 9, 14].forEach((h) => { dev(switches[1], now - h * H, "Port Down", "Major", "Interface 1/1/18 is down", "SWITCH"); dev(switches[1], now - h * H + 2 * MIN, "Port Up", "Info", "Interface 1/1/18 is up", "SWITCH"); });
  dev(switches[0], now - 20 * H, "Configuration Changed", "Info", "Configuration was changed from Central", "SWITCH");
  const alerts = [
    { key: "a1", name: "AP Offline", type: "AP_DOWN", summary: "Access point AP-Etage3-7 is offline", severity: "Critical", category: "Access Points", status: "Active", createdAt: iso(now - H), updatedAt: iso(now - H), deviceType: "ACCESS_POINT", siteId: "1001" },
    { key: "a2", name: "Switch Port Flapping", type: "PORT_FLAP", summary: "Interface 1/1/18 on SW-Halle is flapping", severity: "Minor", category: "Switches", status: "Active", createdAt: iso(now - 14 * H), updatedAt: iso(now - H), deviceType: "SWITCH", siteId: "1001" },
    { key: "a3", name: "High Channel Utilization", type: "CHANNEL_UTIL", summary: "2.4 GHz utilization on AP-Etage1-3 above 70 %", severity: "Minor", category: "Access Points", status: "Cleared", clearedReason: "Alert is not important", updatedBy: "admin@example.com", createdAt: iso(now - 20 * H), updatedAt: iso(now - 18 * H), deviceType: "ACCESS_POINT", siteId: "1001" },
    { key: "a4", name: "Roaming Latency", type: "ROAM_LATENCY", summary: "Wi-Fi clients' (3) roams on WLAN Corp.", severity: "Critical", category: "Clients", status: "Cleared", clearedReason: null, updatedBy: null, createdAt: iso(now - 7 * H), updatedAt: iso(now - 6 * H), deviceType: "", siteId: "1001", rootCause: ["Authentication server response is delayed for roams"], action: ["Check authentication server health"] },
    { key: "a5", name: "Interface CRC Error", type: "CRC", summary: "CRC errors on interface 1/1/18 on SW-Halle", severity: "Minor", category: "LAN", status: "Deferred", updatedBy: "admin@example.com", createdAt: iso(now - 9 * H), updatedAt: iso(now - 3 * H), deviceType: "SWITCH", siteId: "1001" }];
  const ports = (sw) => {
    const n = sw._n, my = sw.siteId === "1001" ? (n === 48 ? aps.slice(0, 5) : aps.slice(5, 8)) : aps.filter((a) => a.siteId === sw.siteId), l = [];
    for (let i = 1; i <= n + 4; i++) {
      const a = my[i - 1], w = clients.find((c) => c.connectedDeviceSerial === sw.serialNumber && c.port === "1/1/" + i), sfp = i > n, ds = n === 48 && i === n + 2 && sw.siteId === "1001", ph = n === 24 && i === 20 && sw.siteId === "1001", up = !!(a || w || (i > 9 && i < 22) || i === n + 1 || ds);
      l.push({ name: "1/1/" + i, id: String(i), index: i, portIndex: i, status: up ? "Up" : "Down", adminStatus: i === n - 1 ? "Down" : "Up", operStatus: up ? "Up" : "Down", speed: up ? (sfp ? 10000 : a ? 2500 : 1000) : 0, duplex: up ? (i === 14 && n === 24 ? "Half" : "Full") : "", connector: sfp ? "SFP+" : "RJ45", type: "Ethernet", uplink: i === n + 1, vlanMode: a || sfp ? "trunk" : "access", nativeVlan: a || sfp ? 1 : 40, allowedVlanIds: a || sfp ? (ds ? [1, 10, 20, 30, 40, 50] : [1, 10, 20, 30, 40]) : [], poeStatus: a || (up && !sfp && i < 18) ? "Delivering" : "Searching", poeClass: a ? "4" : "3", portError: [], errorReason: i === 18 && n === 24 ? "Link flapping" : "", neighbour: ds ? "SW-Halle" : ph ? "cisco-lobby" : a ? a.deviceName : i === n + 1 ? (n === 48 ? "GW-Edge" : "SW-Core") : "", neighbourMac: ph ? mac(19, 1) : "", neighbourSerial: ds ? "DEMOSW0002" : a ? a.serialNumber : i === n + 1 && n !== 48 ? "DEMOSW0001" : "", neighbourPort: ds ? "1/1/25" : ph ? "Gi0/1" : a ? "eth0" : i === n + 1 ? (n === 48 ? "0/0/1" : "1/1/50") : "", neighbourFamily: ph ? "Cisco" : a ? "AP" : "", description: w ? w.clientName : "", mtu: 1500, transceiverModel: i === n + 1 ? "10G SFP+ LC SR" : "" });
    }
    // SW-Core ist ein Stack: Mitglied 2 und 3 mit weniger belegten Ports
    if (sw._m) for (let m = 2; m <= sw._m; m++) for (let i = 1; i <= n + 4; i++) { const up = i <= n && (i * 7 + m * 5) % 11 < 4 - m + 1; l.push(Object.assign({}, l[i - 1], { name: m + "/1/" + i, id: String(m * 100 + i), index: m * 100 + i, portIndex: m * 100 + i, status: up ? "Up" : "Down", operStatus: up ? "Up" : "Down", speed: up ? 1000 : 0, duplex: up ? "Full" : "", uplink: false, vlanMode: "access", nativeVlan: 40, allowedVlanIds: [], poeStatus: up && i % 2 ? "Delivering" : "Searching", poeClass: "3", errorReason: "", neighbour: "", neighbourMac: "", neighbourSerial: "", neighbourPort: "", neighbourFamily: "", description: "", transceiverModel: "" })); }
    return l;
  };
  return (path) => {
    const p = path.split("?")[0], q = decodeURIComponent(path.split("?")[1] || ""), site = (q.match(/site-?id(?:=| eq ')([^'&]+)/i) || [])[1];
    const at = (l) => (site ? l.filter((x) => (x._s || x.siteId) === site) : l), items = (l) => ({ items: l.map((x) => { const o = Object.assign({}, x); delete o._s; delete o._n; delete o._m; return o; }), count: l.length, total: l.length, next: null });
    const sn = (p.match(/\/(?:aps|switches|gateways)\/([^/]+)/) || [])[1];
    if (p.endsWith("/sites-health")) return items(sites);
    if (p.endsWith("/aps")) return items(at(aps));
    if (p.endsWith("/wlans")) return items(["Corp", "Guest", "IoT"].concat((aps.find((a) => a.serialNumber === sn) || {}).wlanCount > 3 ? ["Veranstaltung"] : []).map((s, i) => ({ wlanName: s, band: ["2.4 GHz, 5 GHz, 6 GHz", "5 GHz", "2.4 GHz", "5 GHz, 6 GHz"][i], security: ["WPA3-SAE", "OWE", "WPA2-PSK", "OWE"][i], vlan: String([10, 20, 30, 20][i]), status: "Enabled", clientCount: clients.filter((c) => c.wlanName === s && c.connectedDeviceSerial === sn).length })));
    if (p.endsWith("/bssids")) return items([].concat(...at(aps).map((a) => [["Corp", [1, 0, 2]], ["Guest", [0]], ["IoT", [1]]].concat(a.wlanCount > 3 ? [["Veranstaltung", [0, 2]]] : []).reduce((l, w, n) => l.concat(w[1].map((r) => ({ serialNumber: a.serialNumber, deviceName: a.deviceName, macAddress: a.macAddress, siteId: a.siteId, siteName: a.siteName, radioNumber: r, radioMacAddress: mac([3, 2, 4][r], aps.indexOf(a)), bssid: mac(0x40 + r * 8 + n, aps.indexOf(a)), wlanName: w[0] }))), []))));
    if (p.endsWith("-monitoring/v1/radios")) return items(at(radios));
    if (p.endsWith("/switches")) return items(at(switches));
    if (p.endsWith("/gateways")) return items(at(gateways));
    if (p.endsWith("/interfaces")) return items(ports(switches.find((s) => s.serialNumber === sn)));
    if (p.endsWith("/vlans")) return items([[1, "DEFAULT_VLAN_1"], [10, "Mitarbeiter"], [20, "Gäste"], [30, "IoT"], [40, "LAN-Clients"]].concat(sn === "DEMOSW0002" ? [] : [[50, "Kassen"]]).map((v) => ({ vlanId: v[0], name: v[1] })));
    if (/\/stack\/[^/]+\/members$/.test(p)) return items([1, 2, 3].map((m) => ({ stackMemberId: m, serialNumber: "DEMOSW0001" + (m > 1 ? "-" + m : ""), switchRole: ["Conductor", "Standby", "Member"][m - 1], model: "6300M 48G", macAddress: mac(8, m > 1 ? 20 + m : 0), status: "ONLINE", uptimeInMillis: D * 12 })));
    if (sn === "DEMOSW0001" && /\/switches\/[^/]+$/.test(p)) return { serialNumber: sn, switchTrends: [1, 2, 3].map((m) => ({ serial: "DEMOSW0001" + (m > 1 ? "-" + m : ""), poeAvailable: 740, cpuUtilization: [14, 9, 6][m - 1], memoryUtilization: [38, 31, 29][m - 1], systemTemperature: [41, 38, 37][m - 1] })) };
    if (/\/switches\/[^/]+$/.test(p)) return { serialNumber: sn, switchTrends: [{ poeAvailable: sn === "DEMOSW0001" ? 740 : 370 }] };
    if (p.endsWith("/interface-poe")) return items(ports(switches.find((s) => s.serialNumber === sn)).filter((x) => x.poeStatus === "Delivering").map((x, i) => ({ name: x.name, powerDrawnInWatts: [12.4, 9.8, 6.2, 14.9][i % 4] })));
    if (p.endsWith("/clients")) return items(/Failed/.test(q) ? at([gone]) : at(clients));
    if (p.endsWith("/mobility-trail")) return items([]);
    if (p.endsWith("/applications")) {
      if (site !== "1001") return items([]);
      const cid = decodeURIComponent((q.match(/client-id=([^&]+)/) || [])[1] || ""), sd = cid ? parseInt(cid.slice(-2), 16) + 3 : 0, wk = Date.parse((q.match(/start-at=([^&]+)/) || [])[1] ? decodeURIComponent(q.match(/start-at=([^&]+)/)[1]) : "") < now - 48 * 36e5 ? 6.2 : 1;
      const A = [["Microsoft Teams", "Collaboration", 41, "Trustworthy", "Irland"], ["YouTube", "Streaming", 38, "Low Risk", "USA"], ["Microsoft 365", "Productivity", 22, "Trustworthy", "Niederlande"], ["Netflix", "Streaming", 17, "Low Risk", "USA"], ["WhatsApp", "Social Networking", 9.4, "Low Risk", "USA"], ["Apple iCloud", "Cloud Storage", 8.8, "Trustworthy", "Deutschland"], ["Spotify", "Streaming", 6.1, "Low Risk", "Schweden"], ["Windows Update", "Software Updates", 5.2, "Trustworthy", "Deutschland"], ["Instagram", "Social Networking", 4.7, "Low Risk", "USA"], ["Dropbox", "Cloud Storage", 2.9, "Moderate Risk", "USA"], ["DNS", "Network Service", 0.4, "Trustworthy", "Deutschland"], ["AnyDesk", "Remote Access", 0.35, "Moderate Risk", "Deutschland"], ["BitTorrent", "Peer to Peer", 0.21, "Suspicious", "Frankreich"], ["Unbekannter Tunnel", "Encrypted", 0.08, "Not Evaluated", "Singapur"]];
      return items(A.filter((x, i) => !cid || (i * 7 + sd) % 3 === 0).map((x, i) => { const g = (x[2] * 1e9 * wk) / (cid ? 40 + ((i * sd) % 17) : 1); return { id: "app-" + i, name: x[0], categories: [x[1]], rxBytes: Math.round(g * 0.82), txBytes: Math.round(g * 0.18), risk: x[3], state: "Allowed", applicationHostType: "Public", lastUsedTime: iso(now - (i * 7 + 2) * MIN), tlsVersion: null, certificateExpiryDate: null, experience: { groups: [{ name: "Good", count: 30 - i }, { name: "Fair", count: i % 4 }, { name: "Poor", count: i === 1 ? 3 : 0 }] }, destLocation: [{ countryName: x[4], countryCode: "" }] }; }));
    }
    const cm = p.match(/\/clients\/([0-9a-f:%A]+)$/i);
    if (cm) { const m = decodeURIComponent(cm[1]).toLowerCase(), c = clients.concat(gone).find((x) => x.macAddress === m); if (c) return c; }
    if (p.endsWith("/events")) {
      const id = (q.match(/context-identifier=([^&]+)/) || [])[1], ty = (q.match(/context-type=([^&]+)/) || [])[1], t0 = Date.parse((q.match(/start-at=([^&]+)/) || [])[1]);
      const l = at(events).filter((e) => Date.parse(e.timeAt) >= t0 && (ty === "SITE" || (/CLIENT/.test(ty) ? e.clientMacAddress === id : e.serialNumber === id && !e.clientMacAddress)));
      return { events: items(l).items, total: l.length };
    }
    if (/\/topology\//.test(p)) {
      const sid = p.split("/").pop(), sw = switches.filter((s) => s.siteId === sid), gw = gateways.filter((g) => g.siteId === sid), on = aps.filter((a) => a.siteId === sid && a.status === "ONLINE"), nd = (d, f) => ({ serial: d.serialNumber, name: d.deviceName, model: d.model, deviceFunction: f, status: d.status, health: "Good", ipv4: d.ipv4, mac: d.macAddress }), links = [];
      sw.forEach((s) => ports(s).filter((x) => x.operStatus === "Up" && x.neighbourSerial).forEach((x) => { if (on.some((a) => a.serialNumber === x.neighbourSerial)) { const f = x.neighbourSerial === "DEMOAP0002"; links.push({ from: s.serialNumber, to: x.neighbourSerial, edgeType: "Standard", health: f ? "Fair" : "Good", healthReason: f ? "Link speed below port capability" : "", speed: 2.5, fromPortList: [{ name: x.name }], toPortList: [{ name: "eth0" }] }); } }));
      if (gw[0] && sw[0]) links.push({ from: gw[0].serialNumber, to: sw[0].serialNumber, edgeType: "Standard", health: "Good", speed: 10, fromPortList: [{ name: "0/0/1" }], toPortList: [{ name: "1/1/49" }] });
      if (sw[1]) links.push({ from: sw[0].serialNumber, to: sw[1].serialNumber, edgeType: "Standard", health: "Good", speed: 10, fromPortList: [{ name: "1/1/50" }], toPortList: [{ name: "1/1/25" }] });
      return { devices: gw.map((d) => nd(d, "GATEWAY")).concat(sw.map((d) => nd(d, "ACCESS_SWITCH")), on.map((d) => nd(d, "CAMPUS_AP"))), links, isolatedDevicesCount: 0 };
    }
    if (/\/aps\/[^/]+$/.test(p)) return Object.assign({}, aps.find((a) => a.serialNumber === sn), { currentUplinkInuse: "Ethernet", meshRole: "", ports: [{ name: "eth0", portIndex: 0, isUplink: true, vlanMode: "TRUNK", nativeVlan: "1", allowedVlan: "1-4094", status: "Up" }], wlans: ["Corp", "Guest", "IoT"].concat((aps.find((a) => a.serialNumber === sn) || {}).wlanCount > 3 ? ["Veranstaltung"] : []).map((s, i) => ({ wlanName: s, vlan: String([10, 20, 30, 20][i]), status: "Enabled" })), negotiatedPower: "802.3at" });
    // Konfigurationsvergleich: Zuordnungen, Ebenen und Inhalte einiger Profile
    if (/\/network-config\/v1\//.test(p)) {
      if (p.endsWith("/global")) return { scopeId: "100", id: "100", type: "org" };
      if (p.endsWith("/sites")) return items(SITES.map((s) => ({ scopeId: s[0], id: s[0], scopeName: s[1], collectionId: null })));
      return items(p.endsWith("/device-groups") ? [{ scopeId: "701", id: "701", scopeName: "Lager-Switches" }] : []);
    }
    if (/\/(config-assignments|scope-maps)$/.test(p)) {
      const L = [["100", "GLOBAL", "CAMPUS_AP", "wlan-ssids/Corp"], ["100", "GLOBAL", "CAMPUS_AP", "wlan-ssids/Guest"], ["1001", "SITE", "CAMPUS_AP", "wlan-ssids/IoT"], ["1003", "SITE", "CAMPUS_AP", "wlan-ssids/IoT"], ["1002", "SITE", "CAMPUS_AP", "wlan-ssids/Lager-Scanner"], ["8001", "DEVICE", "CAMPUS_AP", "wlan-ssids/Veranstaltung"], ["8002", "DEVICE", "CAMPUS_AP", "wlan-ssids/Veranstaltung"], ["8003", "DEVICE", "CAMPUS_AP", "wlan-ssids/Veranstaltung"], ["100", "GLOBAL", "ALL", "dns/DNS-Zentrale"], ["1003", "SITE", "ALL", "dns/DNS-Koeln"], ["100", "GLOBAL", "ACCESS_SWITCH", "layer2-vlan/10"], ["100", "GLOBAL", "ACCESS_SWITCH", "layer2-vlan/20"], ["1001", "SITE", "ACCESS_SWITCH", "layer2-vlan/30"], ["701", "DEVICE_COLLECTION", "ACCESS_SWITCH", "layer2-vlan/40"], ["100", "GLOBAL", "ACCESS_SWITCH", "sw-port-profiles/Arbeitsplatz"], ["100", "GLOBAL", "ACCESS_SWITCH", "sw-port-profiles/Uplink"], ["1001", "SITE", "ACCESS_SWITCH", "aaa-profile/Kabel-NAC"]],
        loc = [["1002", "SITE", "ACCESS_SWITCH", "ntp"], ["1003", "SITE", "ACCESS_SWITCH", "ntp"], ["9001", "DEVICE", "ACCESS_SWITCH", "system-info"], ["9004", "DEVICE", "ACCESS_SWITCH", "system-info"]], nm = (x) => (SITES.find((s) => s[0] === x[0]) || [])[1] || (x[0] === "100" ? "Global" : "");
      return p.endsWith("/scope-maps") ? { "scope-map": L.concat(loc).map((x) => ({ "scope-id": +x[0], "scope-name": nm(x), persona: x[2], resource: x[3] })) } : { "config-assignment": L.map((x) => ({ "scope-id": x[0], "scope-name": nm(x), "scope-type": x[1], "device-function": x[2], "profile-type": x[3].split("/")[0], "profile-instance": x[3].split("/")[1] })) };
    }
    const ck = (p.match(/\/network-config\/v1alpha1\/(wlan-ssids|dns|layer2-vlan|ntp|system-info)$/) || [])[1];
    if (ck) {
      const sc = (q.match(/scope-id=([^&]+)/) || [])[1] || "", sid = { 9001: "1001", 9003: "1002", 9004: "1003" }[sc] || sc, W = (ssid, vlan, x) => Object.assign({ ssid, enable: true, "vlan-name": vlan, opmode: "WPA3_ENTERPRISE", "rf-band": "BAND_ALL" }, x);
      if (ck === "wlan-ssids") return { "wlan-ssid": [W("Corp", "10"), W("Guest", "20", { opmode: "OPEN", "client-isolation": true })].concat(!sc || /1001|1003/.test(sid) ? W("IoT", "30", { opmode: "WPA2_PERSONAL", "personal-security": { "wpa-passphrase": "demo" } }) : [], !sc || sid === "1002" ? W("Lager-Scanner", "40", { "rf-band": "5GHZ" }) : []) };
      if (ck === "dns") return { profile: (sc ? [sid === "1003" ? "DNS-Koeln" : "DNS-Zentrale"] : ["DNS-Zentrale", "DNS-Koeln"]).map((name) => ({ name, "domain-name": "example.com", resolver: [{ priority: 1, ip: name === "DNS-Koeln" ? "10.3.0.53" : "10.0.0.53" }] })) };
      if (ck === "layer2-vlan") return { "l2-vlan": [[10, "Clients"], [20, "Gaeste"]].concat(!sc || sid === "1001" ? [[30, "IoT"]] : [], !sc || sc === "9003" ? [[40, "Scanner"]] : []).map(([vlan, name]) => ({ vlan, name, enable: true })) };
      if (ck === "ntp") return /1002|1003/.test(sid) ? { server: [{ address: sid === "1002" ? "10.2.0.1" : "10.3.0.1", iburst: true }], timezone: "Europe/Berlin" } : {};
      return { hostname: (switches.find((s) => "9" + s.serialNumber.slice(-3) === sc) || {}).deviceName || "", location: "Technikraum" };
    }
    // Konfiguration in Central: SW-Core mit Port-Profil und Angaben am Port, SW-Halle ist nicht im neuen Central konfiguriert
    if (p.endsWith("/device-inventory")) return items(!/siteId/.test(q) ? switches.map((s) => ({ serialNumber: s.serialNumber, deviceName: s.deviceName, siteId: s.siteId, model: s.model, deviceType: "SWITCH", deviceFunction: "Access Switch", scopeId: "9" + s.serialNumber.slice(-3), deviceGroupId: s.siteId === "1002" ? "701" : null, isProvisioned: s.serialNumber === "DEMOSW0002" ? "No" : "Yes" })).concat(aps.map((a, i) => ({ serialNumber: a.serialNumber, deviceName: a.deviceName, siteId: a.siteId, model: a.model, deviceType: "ACCESS_POINT", deviceFunction: "Campus Access Point", scopeId: String(8001 + i), isProvisioned: "Yes" }))) : /siteId/.test(q) ? at(switches).map((s) => ({ serialNumber: s.serialNumber, deviceName: s.deviceName, siteId: s.siteId, model: s.model, status: s.status, deviceType: "SWITCH", stackId: s.stackId, scopeId: "9" + s.serialNumber.slice(-3), isProvisioned: s.serialNumber === "DEMOSW0002" ? "No" : "Yes" })) : []);
    if (/\/network-config\//.test(p)) {
      const sw = switches.find((s) => "9" + s.serialNumber.slice(-3) === (q.match(/scope-id=([^&]+)/) || [])[1]), k = p.split("/").pop(); if (!sw) return {};
      if (k === "sw-port-profiles") return { profile: [{ "profile-name": "Arbeitsplatz", "aaa-profile": "Kabel-NAC" }, { "profile-name": "Uplink" }] };
      if (k === "aaa-profile") return { profile: [{ name: "Kabel-NAC", authentication: { "dot1x-auth": "dot1x-std", "mac-auth": "mac-std", "dot1xauth-server-group": "ClearPass", "macauth-server-group": "ClearPass", "client-limit": 2 } }] };
      if (k === "dot1xauth") return { profile: [{ name: "dot1x-std", enable: true }] };
      if (k === "macauth") return { profile: [{ name: "mac-std" }] };
      if (k === "ethernet-interfaces") return { interface: ports(sw).map((x) => {
        const [, m, i] = x.name.match(/^(\d+)\/\d+\/(\d+)$/).map(Number), n = sw._n, o = { name: x.name }, au = (d, c) => ({ authentication: Object.assign({ "dot1x-auth": { enable: d }, "mac-auth": { enable: c }, "client-limit": 1 }, d ? { "dot1xauth-server-group": "ClearPass" } : {}, c ? { "macauth-server-group": "ClearPass" } : {}) });
        if (i > n) return Object.assign(o, { "sw-profile": "Uplink" });
        if (sw.serialNumber === "DEMOSW0002") return i % 5 === 0 ? Object.assign(o, { aaa: au(true, false) }) : o;
        if ((m === 2 && (i === 37 || i === 41)) || (m === 1 && i === 21)) return Object.assign(o, { aaa: { authentication: { "dot1xauth-server-group": "ClearPass", "macauth-server-group": "ClearPass", "client-limit": 3 } } });   // vorbereitet, aber nicht eingeschaltet
        return m === 1 ? (i > 8 && i < 41 ? Object.assign(o, { "sw-profile": "Arbeitsplatz" }) : i < 9 ? Object.assign(o, { aaa: au(false, true) }) : o) : m === 2 ? (i < 37 ? Object.assign(o, { aaa: au(true, i > 24) }) : o) : i < 25 ? Object.assign(o, { "sw-profile": "Arbeitsplatz" }) : o;
      }) };
      return {};
    }
    if (p.startsWith(GLP)) {
      const t = (n) => iso(now + n * D), l = [["DEMOSUB001", "FOUNDATION_AP", "AP Foundation", 20, 3, -700, 395], ["DEMOSUB002", "FOUNDATION_AP", "AP Foundation", 5, 5, -300, 61], ["DEMOSUB003", "ADVANCED_SWITCH_6200", "Switch 6200 Advanced", 4, 1, -340, 755], ["DEMOSUB004", "FOUNDATION_SWITCH_6300", "Switch 6300 Foundation", 2, 0, -340, 755], ["DEMOSUB005", "FOUNDATION_AP", "AP Foundation", 3, 3, -1100, -200]]
        .map((x) => ({ key: x[0], tier: x[1], skuDescription: x[2], quantity: x[3], availableQuantity: x[4], startTime: t(x[5]), endTime: t(x[6]), subscriptionStatus: x[6] < 0 ? "ENDED" : "STARTED", isEval: false }));
      return { items: l, count: l.length, total: l.length };
    }
    if (p.endsWith("/firmware-details")) return items([].concat(aps.map((a, i) => [a, "ACCESS_POINT", "10.7.2.1_92876", i % 3 ? "Bug Fix" : "Security Vulnerability"]), switches.map((s, i) => [s, "SWITCH", i ? "10.16.1010" : "10.13.1050", "Enhancement"]), gateways.map((g) => [g, "GATEWAY", "", ""])).map(([x, t, rec, cls], i) => ({ serialNumber: x.serialNumber, id: x.serialNumber, deviceType: t, deviceName: x.deviceName, siteId: x.siteId, siteName: x.siteName, firmwareVersion: x.firmwareVersion, recommendedVersion: rec, upgradeStatus: rec && rec !== x.firmwareVersion ? "New Firmware Recommended" : "", firmwareClassification: rec === x.firmwareVersion ? "" : cls, lastUpgradedTimeAt: iso(now - (40 + i) * D) })));
    if (p.endsWith("/insights")) {
      const I = [["swmem", "Switch Health", "Memory leak detected on switches. Upgrade the firmware to the recommended version.", "Wired", 1, 0, { analyzer_id: "a1b2c3_1001_703", analyzer_type_id: 703, schema_version: "v4", is_active: true, no_of_devices_w_recommendation: 1, no_of_total_devices: 4, firmware_recommendation_summary: [{ model: "6200F 24G", current_firmware: "10.13.1050", recommended_firmware: "10.13.1090", recommendation_reason: "Memory leak fixed", recommended_firmware_release_note_link: "https://www.arubanetworks.com/techdocs/AOS-CX/help_portal/Content/home.htm" }], affectedSwitches: [{ deviceName: "SW-Halle", model: "6200F 24G", currentFirmware: "10.13.1050", memoryUsedPercent: 81 }] }],
        ["onb", "Wireless Client Onboarding Experience", "Some clients take longer than 5 seconds to connect. DHCP is the main contributor.", "Wireless", 3, 9, { summary: { highLatencyClients: 9, averageOnboardingSeconds: 6.4 }, ssids: [{ ssid: "Corp", authLatencyMs: 420, dhcpLatencyMs: 4300, status: "Impacted" }, { ssid: "Guest", authLatencyMs: 60, dhcpLatencyMs: 380, status: "Healthy" }] }],
        ["wpa3", "Enable WPA3 for Better Security", "Clients on this network support WPA3, but the network uses WPA2.", "Security", 0, 15, null]], id = (q.match(/insight-id=([^&]+)/) || [])[1];
      return items((site && site !== "1001" ? [] : I).filter((x) => !id || x[0] === id).map((x) => ({ id: "r" + x[0], insightId: x[0], siteId: "1001", title: x[1], description: x[2], category: x[3], type: "network-notifications/insights", timestamp: iso(now - 3 * H), impactedSites: [{ siteId: "1001", siteName: "Hauptstandort", impactedDeviceCount: x[4], impactedClientCount: x[5] }], data: id && x[6] ? JSON.stringify(x[6]) : null })));
    }
    if (p.endsWith("/alerts")) return items(at(alerts));
    if (p.endsWith("/channel-utilization-trends")) {
      const rn = +(p.match(/\/radios\/([^/]+)/) || [])[1], k = radios.findIndex((r) => r.serialNumber === sn && r.radioNumber === rn), rd = radios[k], a = Date.parse((q.match(/gt ([^ &]+)/) || [])[1]) || now - 3 * H, e = Date.parse((q.match(/lt ([^ &]+)/) || [])[1]) || now, st = e - a > 2 * D ? 60 : 15, smp = [];
      for (let t = Math.ceil(a / (st * MIN)) * st * MIN; t <= e; t += st * MIN) { const dt0 = new Date(t), hr = dt0.getHours() + dt0.getMinutes() / 60, we = dt0.getDay() % 6 === 0, day = Math.max(0, Math.sin(((hr - 6) / 13) * Math.PI)) * (hr > 6 && hr < 19 ? 1 : 0) * (we ? 0.25 : 1), j = 0.8 + ((Math.sin(t / 37e5 + k * 2.1) + Math.sin(t / 11e5 + k)) / 4) * 0.8, f = (0.3 + 1.1 * day) * j; smp.push({ timestamp: iso(t), data: [rd.txUtilization, rd.rxUtilization, rd.nonWifiInterference].map((x) => String(Math.max(0, Math.round((num(x) || 0) * f)))) }); }
      return { id: sn, type: "network-monitoring/channel-utilization-trends", metric: "channelUtilization", samplingIntervalInMinutes: st, graph: { keys: ["tx", "rx", "non_wifi_interference"], samples: smp } };
    }
    if (p.endsWith("/clients-usage") || p.endsWith("/interface-trends")) {
      const a = Date.parse((q.match(/gt ([^ &]+)/) || [])[1]) || now - 3 * H, e = Date.parse((q.match(/lt ([^ &]+)/) || [])[1]) || now, st = e - a > 2 * D ? H : 5 * MIN, ifn = (q.match(/interface-id=([^&]+)/) || [])[1], id = ifn || (q.match(/(?:macAddress|serialNumber) eq '([^']+)/) || [])[1] || "", sd = [...(sn || "") + id.toLowerCase()].reduce((x, c) => (x * 31 + c.charCodeAt(0)) % 9973, 7), sw = ifn && switches.find((s) => s.serialNumber === sn), pt = sw && ports(sw).find((x) => x.name === ifn);
      const off = (sw && (!pt || pt.operStatus !== "Up")) || rawMac(id) === rawMac(gone.macAddress), k = ifn ? (pt && +pt.speed >= 1e4 ? 60 : 9) : 1.6, smp = [];
      for (let t = Math.ceil(a / st) * st; t <= e; t += st) { const dd = new Date(t), hr = dd.getHours() + dd.getMinutes() / 60, day = hr > 7 && hr < 18.5 && dd.getDay() % 6 ? 1 : 0.12, w = Math.abs(Math.sin(t / 41e5 + sd) * Math.sin(t / 13e5 + sd * 3)) + 0.05, b = off ? 0 : (k * 1e6 * day * w * st) / 8000, fl = ifn === "1/1/18" && sn === "DEMOSW0002", er = fl && Math.floor(t / st) % 47 === 5 ? 14 : 0; smp.push(ifn ? { timestamp: t, data: [String(Math.round(b * 0.3)), String(Math.round(b)), String(er), "0", String(er >> 2), "0", "0"] } : { ts: iso(t), data: [Math.round(b), Math.round(b * 0.22)] }); }
      return ifn ? { response: { keys: ["rxBytes", "txBytes", "discards", "giants", "errors", "runts", "collisions"], samples: smp } } : { interval: "5 mins", keys: ["txUsage", "rxUsage"], samples: smp, type: "network-monitoring/client-monitoring" };
    }
    if (/\/airmatch-/.test(p)) {
      const act = radios.filter((r) => aps.find((x) => x.serialNumber === r.serialNumber).status === "ONLINE"), n0 = new Date(now); n0.setHours(4, 30, 0, 0); if (n0 > now) n0.setDate(n0.getDate() - 1);
      const hist = (r) => {   // nachts der geplante Lauf, dazu einzelne Reaktionen auf Störungen und Radar
        const k = radios.indexOf(r), cur = +r.channel, bw = parseInt(r.bandwidth), pw = +r.power, alt = r.band === "2.4 GHz" ? [1, 6, 11].find((c) => c !== cur) : r.band === "6 GHz" ? (cur === 37 ? 53 : 37) : cur === 36 ? 100 : 36, L = [], add = (t, ch, w, e, reason) => L.push({ radioMac: r.macAddress, reason, siteId: r.siteId, band: r.band, createdAt: iso(t), updatedAt: iso(t), deployed: { solverChannel: String(ch), deployedChannel: String(ch), solverEirp: String(e), solverEirpDbm: String(e), deployedEirp: String(e), bandwidth: w + " MHz", deployedBandwidth: w + " MHz", band: r.band }, currentApOpmode: "AP" });
        add(+n0 - 9 * D, alt, bw, pw + 3, "SCHEDULED"); add(+n0 - 5 * D, alt, bw, k % 3 ? pw + 3 : pw, "SCHEDULED"); if (k % 4 !== 1 && k !== 7) add(+n0 - 3 * D, k % 2 ? cur : alt, bw, pw, "SCHEDULED");
        if (k === 7) add(now - 2 * H, cur, bw, pw, "NOISE"); else if (k === 13) { add(now - 7 * H, 100, bw, pw, "RADAR"); add(now - 6 * H, cur, bw, pw, "RADAR"); } else add(+n0 + k * 6e3, cur, bw, pw, "SCHEDULED");
        return L.reverse();
      };
      if (p.endsWith("/airmatch-radios")) return items(at(act).map((r) => ({ radioMac: r.macAddress, serialNumber: r.serialNumber, siteId: r.siteId, band: r.band, channel: r.channel, chanTimestamp: hist(r)[0].createdAt, chanReason: hist(r)[0].reason })));
      if (/\/airmatch-history\//.test(p)) { const m = rawMac(decodeURIComponent(p.split("/").pop())), r = radios.find((x) => rawMac(x.macAddress) === m); return items(r ? hist(r) : []); }
      return items([]);
    }
    throw new Error("Demo: 404 " + p);
  };
}

// ------------------------- Sprache -----------------------------------
const KC_LANG = `${KCP}_lang`, KC_ANON = `${KCP}_anon`, KC_VER = `${KCP}_version`;
let LANG = Keychain.contains(KC_LANG) ? Keychain.get(KC_LANG) : "de";
let ANON = Keychain.contains(KC_ANON) && Keychain.get(KC_ANON) === "1";
// Darstellung: auto (folgt iOS), light, dark
const KC_THEME = `${KCP}_theme`;
let THEME = Keychain.contains(KC_THEME) ? Keychain.get(KC_THEME) : "auto";
if (!["auto", "light", "dark"].includes(THEME)) THEME = "auto";
// Rot-Grün-Schwäche: Grün/Rot → Blau/Karminrot
const KC_CVD = `${KCP}_cvd`;
let CVD = Keychain.contains(KC_CVD) && Keychain.get(KC_CVD) === "1";
// Benachrichtigungen: "dev" = Gerät offline/online, "cli" = neue Clients
const KC_NOTIFY = `${KCP}_notify`;
let NOTIFY = Keychain.contains(KC_NOTIFY) ? Keychain.get(KC_NOTIFY).split(",").filter(Boolean) : ["dev", "cli"];
// I18N (Deutsch → Englisch) steht am Ende der Datei
function trSeg(t, D, RX) {
  const k = String(t).trim(); if (!k) return t;
  if (D[k] != null) return String(t).replace(k, D[k]);
  for (const [re, rep] of RX) { re.lastIndex = 0; if (re.test(k)) { re.lastIndex = 0; return String(t).replace(k, k.replace(re, rep).replace(/§([^§]*)§/g, (m, x) => (D[x] != null ? D[x] : x))); } }
  return t;
}
function trText(t, D, RX) {
  if (!t || !/[A-Za-zÄÖÜäöüß]/.test(t)) return t;
  const w = trSeg(t, D, RX); if (w !== t) return w;
  return t.indexOf(" · ") >= 0 ? t.split(" · ").map((x) => trSeg(x, D, RX)).join(" · ") : t;
}
let RXC = null;
function tr(t) { if (LANG !== "en") return t; if (!RXC) RXC = I18N.rx.map(([a, f, b]) => [new RegExp(a, f), b]); return trText(t, I18N.dict, RXC); }

// ------------------------- Anonymer Modus ----------------------------
// Alles, was an die Oberfläche geht, wird pseudonymisiert (Namen, MACs, IPs, Seriennummern, Benutzer, SSIDs, URLs).
// IDs, die von der Oberfläche zurückkommen (z. B. Client-MAC beim Antippen), werden wieder zurückübersetzt.
const anon = { fwd: new Map(), rev: new Map(), cnt: {}, rx: null, rxSize: -1 };
function aPseudo(kind, orig) {
  orig = String(orig);
  if (anon.fwd.has(orig)) return anon.fwd.get(orig);
  if (anon.rev.has(orig)) return orig;
  const n = (anon.cnt[kind] = (anon.cnt[kind] || 0) + 1), nn = String(n).padStart(2, "0"), h = n.toString(16).padStart(6, "0");
  const gen = {
    mac: () => "02005e" + h,
    ip: () => "198.51.100." + ((n % 250) + 1),
    sn: () => "DEMO" + String(n).padStart(6, "0"),
    mail: () => "user" + nn + "@example.com",
    user: () => "user-" + nn,
    client: () => "Client-" + nn,
    "infra:ap": () => "AP-" + nn, "infra:switch": () => "Switch-" + nn, "infra:gateway": () => "Gateway-" + nn, "infra:bridge": () => "Bridge-" + nn, infra: () => "Device-" + nn,
    ssid: () => "WLAN-" + String.fromCharCode(64 + Math.min(26, n)),
    site: () => "Demo Site" + (n > 1 ? " " + n : ""), org: () => "Demo Org" + (n > 1 ? " " + n : ""), word: () => "Demo",
    url: () => "https://example.com/" + (n > 1 ? n : ""),
    desc: () => "Text-" + nn,
  };
  const p = (gen[kind] || (() => kind + "-" + nn))();
  anon.fwd.set(orig, p); anon.rev.set(p, orig);
  return p;
}
function aLearn() {
  tLearn(); if (siteInfo.name) aPseudo("site", siteInfo.name);
  cache.devs.forEach((d) => { if (d.serial) aPseudo("sn", d.serial); if (d.name && d.name !== d.serial) aPseudo("infra:" + d.type, d.name); });
  cache.clients.forEach((c) => { if (c.name) aPseudo("client", c.name); if (c.user) aPseudo(/@/.test(c.user) ? "mail" : "user", c.user); if (c.ssid) aPseudo("ssid", c.ssid); if (c.role) aPseudo("role", c.role); });
  Object.values(names).forEach((n) => aPseudo("client", n));
  (CONFIG.ANON_WORDS || []).forEach((w) => w && aPseudo("word", w));
}
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function aText(str) {
  let s = String(str);
  // gelernte Namen (längste zuerst, nur als ganzes Wort)
  const keys = [...anon.fwd.keys()].filter((k) => k.length >= 2 && !/^[0-9a-f]{12}$/.test(k) && !/^\d+\.\d+\.\d+\.\d+$/.test(k));
  if (anon.rxSize !== keys.length) { anon.rxSize = keys.length; keys.sort((a, b) => b.length - a.length); anon.rx = keys.length ? new RegExp("(?<![\\w-])(" + keys.map(escRe).join("|") + ")(?![\\w-])", "g") : null; }
  if (anon.rx) s = s.replace(anon.rx, (m) => anon.fwd.get(m) || m);
  s = s.replace(/https?:\/\/[^\s"'<>]+/gi, (m) => (anon.rev.has(m) ? m : aPseudo("url", m)));
  s = s.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, (m) => (anon.rev.has(m) ? m : aPseudo("mail", m)));
  s = s.replace(/\b([0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi, (m) => { const r = aPseudo("mac", rawMac(m)); return fmtMac(r); });
  s = s.replace(/(?<![0-9a-f-])[0-9a-f]{12}(?![0-9a-f-])/gi, (m) => (anon.rev.has(m.toLowerCase()) ? m : aPseudo("mac", m.toLowerCase())));
  s = s.replace(/\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\b/g, (m) => (anon.rev.has(m) || /^198\.51\.100\./.test(m) ? m : aPseudo("ip", m)));
  return s;
}
function aWalk(v, key) {
  if (typeof v === "string") {
    if (!v) return v;
    if (key === "ver" || key === "model" || key === "ckind" || key === "lv") return v;   // Firmware sieht aus wie eine IP-Adresse
    if (key === "serial") return aPseudo("sn", v);
    if (key === "subkey") return aPseudo("Abo", v);
    if (key === "ssid" && !/^\(/.test(v)) return anon.rev.has(v) ? v : aPseudo("ssid", v);   // auch fremde WLANs
    if (key === "desc" || key === "note" || key === "sg" || key === "mg" || key === "prof" || key === "aaa" || key === "group" && !/^(Access|Switch|Client)/i.test(v)) return anon.rev.has(v) ? v : aPseudo("desc", v);  // Port-Beschreibungen, Notizen
    if ((key === "nb" || key === "nbName" || key === "sw") && !anon.rev.has(v)) { const t = aText(v); return t !== v ? t : aPseudo("infra", v); }   // LLDP-Nachbarn (auch fremde Geräte)
    if ((key === "cname" || key === "user") && !anon.rev.has(v) && !/^[0-9a-f:]{12,17}$/i.test(v)) { const t = aText(v); return t !== v ? t : aPseudo(/@/.test(v) ? "mail" : key === "user" ? "user" : "client", v); }
    return aText(v);
  }
  if (Array.isArray(v)) return v.map((x) => aWalk(x, key));
  if (v && typeof v === "object") { const o = {}; Object.keys(v).forEach((k) => (o[k] = aWalk(v[k], k))); return o; }
  return v;
}
function toUI(data) { if (!ANON) return data; aLearn(); return aWalk(data, ""); }
const fromUI1 = (id) => (anon.rev.has(id) ? anon.rev.get(id) : id);
function fromUI(id) { return id == null ? id : String(id).split("|").map(fromUI1).join("|"); }   // „Seriennummer|Port“ einzeln zurückübersetzen
// Cluster des neuen Central. Der Name steht in Central unter Global Settings → API-Gateway bzw. in der Adresse des API-Clients.
const C_BASES = [["Deutschland 1", "de1"], ["Deutschland 2", "de2"], ["Deutschland 3", "de3"], ["Großbritannien 1", "gb1"], ["USA 1", "us1"], ["USA 2", "us2"], ["USA 4", "us4"], ["USA 5", "us5"], ["USA 6", "us6"], ["Kanada 1", "ca1"]]
  .map(([name, k]) => ({ name, key: k, url: `https://${k}.api.central.arubanetworks.com` }));

function sleep(ms) { return new Promise((r) => Timer.schedule(ms, false, r)); }

// ------------------------- Einrichtung -------------------------------
// Auswahl immer als normales Alert, nie als Action-Sheet: Auf dem iPad erscheint das je nach Startart nicht (kein Anker) und das Script wartet unsichtbar.
// Auf dem iPhone zeigt iOS 26 es als schmale, durchscheinende Sprechblase, die lange Texte und Schaltflächen abschneidet.
const T0 = Date.now();
function step(msg) { console.log(`[Start +${((Date.now() - T0) / 1000).toFixed(1)} s] ${msg}`); }
async function pickSheet(title, msg, items, curIdx) {
  const a = new Alert(); a.title = tr(title); if (msg) a.message = tr(msg);
  items.forEach((x, i) => a.addAction((i === curIdx ? "✓ " : "") + tr(x.label)));
  a.addCancelAction(tr("Abbrechen"));
  return a.present();
}
async function info(title, msg) { const a = new Alert(); a.title = tr(title); a.message = tr(msg); a.addAction("OK"); await a.present(); }
async function ask(title, msg, ok) { const a = new Alert(); a.title = tr(title); a.message = tr(msg); a.addAction(tr(ok)); a.addCancelAction(tr("Abbrechen")); return (await a.present()) === 0; }

async function pickBase(force) {
  if (CONFIG.API_BASE && !force) return;
  const i = await pickSheet("Central-Cluster wählen", "Das Kürzel steht in der API-Adresse deines Central-Kontos (z. B. de1.api.central.arubanetworks.com).",
    C_BASES.map((c) => ({ label: `${tr(c.name)} (${c.key})` })), C_BASES.findIndex((c) => c.url === CONFIG.API_BASE));
  if (i < 0) { if (!CONFIG.API_BASE) throw new Error("Kein Cluster gewählt"); return; }
  CONFIG.API_BASE = C_BASES[i].url; Keychain.set(KC.base, CONFIG.API_BASE);
}
function dropToken() { tokMem = { v: null, exp: 0 }; if (Keychain.contains(KC.token)) Keychain.remove(KC.token); }
async function getCred(force) {
  if (!force && hasCred()) return;
  const a = new Alert();
  a.title = tr("Central API-Client");
  a.message = tr("Client-ID und Client-Secret eines API-Clients aus HPE GreenLake (Personal API clients). Eine Leserolle genügt. Beides wird in der iOS-Keychain gespeichert.");
  a.addTextField(tr("Client-ID"), ""); a.addSecureTextField(tr("Client-Secret"), "");
  a.addAction(tr("Speichern")); a.addCancelAction(tr("Abbrechen"));
  if ((await a.present()) === -1) { if (hasCred()) return; throw new Error("Keine Zugangsdaten eingegeben"); }
  const id = a.textFieldValue(0).trim(), sec = a.textFieldValue(1).trim();
  if (!id || !sec) throw new Error("Client-ID oder Client-Secret fehlt");
  Keychain.set(KC.id, id); Keychain.set(KC.secret, sec);
  dropToken();
}
async function pickSite(force) {
  if (CONFIG.SITE_ID && !force) return;
  const sites = (await sitesRaw()).map((x) => ({ id: siteId(x), label: x.siteName || x.name || siteId(x) })).sort((a, b) => a.label.localeCompare(b.label));
  if (!sites.length) throw new Error("Keine Sites gefunden. Hat der API-Client Leserechte in Central?");
  const i = sites.length === 1 ? 0 : await pickSheet("Site wählen", "", sites, sites.findIndex((x) => x.id === CONFIG.SITE_ID));
  if (i < 0) { if (!CONFIG.SITE_ID) throw new Error("Keine Site gewählt"); return; }
  CONFIG.SITE_ID = sites[i].id; Keychain.set(KC.site, CONFIG.SITE_ID);
}
// Site wählen; klappt die Verbindung nicht, hier Zugangsdaten oder Cluster korrigieren statt abzubrechen
async function connectSite(force) {
  for (;;) {
    try { return await pickSite(force); }
    catch (e) {
      if (/Site gewählt/.test(e.message)) throw e;
      const k = await pickSheet("Verbindung fehlgeschlagen", e.message, ["Erneut versuchen", "Zugangsdaten ändern", "Cluster ändern"].map((label) => ({ label })), -1);
      if (k < 0) throw e;
      if (k === 1) await getCred(true); else if (k === 2) await pickBase(true);
      backoff = 0; getCache.clear();
    }
  }
}

// ------------------------- Central-API (nur GET) ---------------------
let apiCalls = 0, tokMem = { v: null, exp: 0 }, tokPending = null;
async function getToken(force) {
  if (!tokMem.v) { try { tokMem = JSON.parse(kcGet(KC.token)) || tokMem; } catch (e) {} }
  if (!force && tokMem.v && Date.now() < tokMem.exp) return tokMem.v;
  if (!tokPending) { const g = TGEN, tk = KC.token, run = (async () => {
    const req = new Request("https://sso.common.cloud.hpe.com/as/token.oauth2");
    req.method = "POST"; req.timeoutInterval = 25;
    req.headers = { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" };
    req.body = `grant_type=client_credentials&client_id=${encodeURIComponent(credGet("id"))}&client_secret=${encodeURIComponent(credGet("secret"))}`;
    let r = null; try { r = await req.loadJSON(); } catch (e) { r = null; }
    apiCalls++;
    if (g !== TGEN) throw new Error("Tenant gewechselt");
    const st = req.response ? req.response.statusCode : 0;
    if (!r || !r.access_token) throw new Error(st ? `Central-Anmeldung fehlgeschlagen (${st}). Bitte Client-ID und Client-Secret prüfen.` : "Central-Anmeldung: keine Verbindung");
    tokMem = { v: r.access_token, exp: Date.now() + ((r.expires_in || 7199) - 120) * 1000 };   // Token gilt etwa 2 h
    Keychain.set(tk, JSON.stringify(tokMem));
    return tokMem.v;
  })(); tokPending = run; }
  const p = tokPending;
  try { return await p; } finally { if (tokPending === p) tokPending = null; }
}
// Schutz vor dem Rate-Limit (10 Aufrufe/s für das ganze Kundenkonto, also auch für andere Werkzeuge): höchstens 3 gleichzeitig und
// im Schnitt 4 je Sekunde. Meldet Central trotzdem 429, warten alle Abfragen kurz und laufen danach langsamer weiter
let inFlight = 0, backoff = 0, limN = 0, limStep = 0, slowT = 0, front = false, bucket = 5, bucketT = 0, pumpOn = false;
const waitQ = [], LIM_WAIT = 16e3;
const limErr = () => Object.assign(new Error(`Central nimmt gerade keine weiteren Aufrufe an (429), neuer Versuch in ${Math.max(1, Math.ceil((backoff - Date.now()) / 1000))} s`), { lim: true });
function pump() {
  if (pumpOn) return;
  const later = (t) => { pumpOn = true; sleep(t).then(() => { pumpOn = false; pump(); }); };
  while (waitQ.length && inFlight < 3) {
    const now = Date.now(), gap = now < slowT ? 500 : 250;
    if (backoff - now > LIM_WAIT) { waitQ.splice(0).forEach((w) => w.no(limErr())); return; }
    if (backoff > now) return later(backoff - now + 50);
    bucket = Math.min(5, bucket + (now - bucketT) / gap); bucketT = now;
    if (bucket < 1) return later((1 - bucket) * gap + 5);
    bucket--; inFlight++; waitQ.shift().ok();
  }
}
// Abfragen der geöffneten Ansicht gehen vor denen im Hintergrund
function slot() { return new Promise((ok, no) => { const w = { ok, no, f: front }, i = w.f ? waitQ.findIndex((x) => !x.f) : -1; if (i < 0) waitQ.push(w); else waitQ.splice(i, 0, w); pump(); }); }
function unslot() { inFlight--; pump(); }
function limHit(ra) {   // Sperre: Pause aus der Antwort, sonst ansteigend 2, 5, 15 und 30 Sekunden
  const now = Date.now(); if (now < backoff) return;
  backoff = now + (ra > 0 && ra < 3600 ? ra : [2, 5, 15, 30][Math.min(3, limStep++)]) * 1000; slowT = now + 300e3;
}
// Kurzzeit-Cache: mehrere Ansichten, die dieselbe Liste brauchen, lösen nur einen Aufruf aus
const getCache = new Map(), getPending = new Map(), dbgSeen = {};
// Gültigkeit: was sich selten ändert, gilt länger. „Aktualisieren“ fragt neu, außer bei Angaben mit 10 Minuten und mehr
const ttlOf = (p) => (/^\/network-config\/(v1\/|v1alpha1\/(config-assignments|scope-maps|wlan-ssids\?view-type=LIBRARY))/.test(p) ? 590e3 : /\/device-inventory\?.*siteId/.test(p) ? 290e3 : /\/airmatch-(radios|history|rf|priority)|\/(device-inventory|insights|vlans|firmware-details)(\?|$)/.test(p) ? 900e3 : /-trends\?|\/(clients-usage|sites-health)\?|\/(topology|aps|switches|stack)\/[^?]+$|\/(interface-poe|wlans|bssids)(\?|$)/.test(p) ? 300e3 : /\/interfaces\?/.test(p) ? 120e3 : /\/clients\/[^/?]+$/.test(p) ? 30e3 : 110e3);
let freshAt = 0;   // Zeitpunkt des letzten „Aktualisieren“
// Zeitraum bis jetzt: gleiche Länge zählt als gleiche Abfrage. Andere Zeiträume minutengenau
function cKey(path) {
  const m = path.match(/start-at=([^&]+)&end-at=([^&]+)/), T = m && m.slice(1).map((x) => Date.parse(decodeURIComponent(x)));
  return (DEMO ? "demo" : TID + CONFIG.API_BASE) + (T && Math.abs(Date.now() - T[1]) < 900e3 && T[1] - T[0] > 35e5 && Math.abs((T[1] - T[0]) / 36e5 - Math.round((T[1] - T[0]) / 36e5)) < 0.01 ? path.replace(m[0], "last=" + Math.round((T[1] - T[0]) / 36e5)) : path.replace(/(start-at|end-at)=[^&]+/g, (x) => x.slice(0, -10)));
}
async function cGet(path, fresh) {
  const g = TGEN, key = cKey(path), hit = getCache.get(key), ttl = ttlOf(path);
  if (!fresh && hit && Date.now() - hit.t < ttl && (hit.t >= freshAt || ttl >= 600e3)) return hit.v;
  if (getPending.has(key)) return getPending.get(key);
  const run = (async () => {
    for (let n = 0; ; n++) {
      try {
        if (!DEMO) await slot();
        let v; try { v = await cRaw(path, false, g); } finally { if (!DEMO) unslot(); }
        if (Date.now() > backoff) limStep = 0;
        getCache.delete(key); getCache.set(key, { t: Date.now(), v }); if (getCache.size > 600) getCache.delete(getCache.keys().next().value); return v;
      } catch (e) {
        if (!e.lim) throw e;
        if (n < 3 && backoff - Date.now() <= LIM_WAIT) continue;   // kurze Sperre: abwarten und noch einmal fragen
        limN++; if (hit && g === TGEN) return hit.v;   // lange Sperre: lieber der letzte Stand als nichts
        throw e;
      }
    }
  })();
  getPending.set(key, run);
  try { return await run; } finally { if (getPending.get(key) === run) getPending.delete(key); }
}
async function cRaw(path, retried, g) {
  const same = () => { if (g !== TGEN) throw new Error("Tenant gewechselt"); }; same();   // Abfrage gehört noch zum aktiven Tenant?
  if (DEMO) { apiCalls++; return demoCentral(path); }
  const tok = await getToken(false); same();
  const gl = path.startsWith(GLP), req = new Request((gl ? "" : CONFIG.API_BASE.replace(/\/$/, "")) + path);
  req.method = "GET"; req.timeoutInterval = 25;
  req.headers = { Authorization: "Bearer " + tok, Accept: "application/json" };
  let data = null; try { data = await req.loadJSON(); } catch (e) { data = null; }
  apiCalls++; same();
  const st = req.response ? req.response.statusCode : 0;
  if (st === 401 && !retried && !gl) { if (tokMem.v === tok) await getToken(true); return cRaw(path, true, g); }
  if (st === 429 && !gl) { const h = (req.response && req.response.headers) || {}, k = Object.keys(h).find((x) => /^retry-after$/i.test(x)); limHit(k ? Number(h[k]) : 0); throw limErr(); }
  if (st < 200 || st >= 300) {
    const m = data && (data.message || data.detail || data.error_description || data.error), d = m ? " – " + (typeof m === "string" ? m : JSON.stringify(m)).slice(0, 200) : "";
    throw new Error(`${gl ? "GreenLake-API" : "Central-API"} ${st}${d}${st === 401 ? " (Zugangsdaten ungültig?)" : st === 403 ? " (keine Leserechte?)" : st === 0 ? " (keine Verbindung)" : ""}`);
  }
  if (CONFIG.DEBUG) {
    const k = path.split("?")[0].replace(/\/(aps|switches|gateways|clients)\/[^/]+/g, "/$1/…");
    if (!dbgSeen[k]) { dbgSeen[k] = 1; const f = items(data)[0] || data; console.log(`[API] ${k}: ${f && typeof f === "object" ? Object.keys(f).join(", ") : typeof f}`); }
  }
  return data;
}
function items(r) {
  if (Array.isArray(r)) return r; if (!r || typeof r !== "object") return [];
  for (const k of ["items", "events", "data", "results", "clients", "aps", "radios", "switches", "alerts"]) if (Array.isArray(r[k])) return r[k];
  return r.response && typeof r.response === "object" ? items(r.response) : [];
}
// Alle Seiten einer Liste (Folgeseite über „next“ bzw. „offset“, höchstens 10 Seiten)
let listPart = 0;   // zählt abgebrochene Listen
async function cList(path) {
  const out = []; let q = path;
  for (let i = 0; i < 10; i++) {
    let r; try { r = await cGet(q); } catch (e) { if (i) { listPart++; break; } throw e; }
    const l = items(r), sig = l.length ? JSON.stringify(l[0]) : "";
    if (!l.length || (i && out.some((x) => x._sig === sig))) break;   // dieselbe Seite noch einmal: der Server kennt den Parameter nicht
    out.push({ _sig: sig, l });
    const got = out.reduce((s, x) => s + x.l.length, 0), tot = Number(r.total != null ? r.total : r.response && r.response.total) || 0, nx = r.next != null ? r.next : r.response && r.response.next;
    if (tot ? got >= tot : !nx) break;
    q = path + (nx ? "&next=" + encodeURIComponent(nx) : "&offset=" + got);
  }
  return [].concat(...out.map((x) => x.l));
}
const cEnc = (v) => encodeURIComponent(v).replace(/['()!*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
// Liste einer Site: Filter am Server, lehnt Central ihn ab, wird hier gefiltert
const noFilter = {};
async function cSiteList(path, sid) {
  const mine = (l) => l.filter((x) => x.siteId == null || x.siteId === "" || String(x.siteId) === String(sid));
  const base = path.split("?")[0];
  if (!noFilter[base]) {
    try { return mine(await cList(path + "&filter=" + cEnc(`siteId eq '${sid}'`))); }
    catch (e) { if (!/\b(400|404|422)\b/.test(e.message)) throw e; noFilter[base] = 1; console.log(`[API] ${base}: Site-Filter abgelehnt, filtere selbst`); }
  }
  return mine(await cList(path));
}
const NM = "/network-monitoring/v1", iso = (t) => new Date(t).toISOString();

// ------------------------- Hilfen ------------------------------------
function pick(o, ...keys) { for (const k of keys) if (o && o[k] != null && o[k] !== "") return o[k]; return null; }
function num(v) { if (v == null || v === "") return null; const n = typeof v === "number" ? v : parseFloat(String(v).replace(",", ".")); return isNaN(n) ? null : n; }   // Central liefert viele Zahlen als Text
function rnd(v) { const n = num(v); return n == null ? null : Math.round(n); }
function ms(v) { if (v == null || v === "") return 0; const n = typeof v === "number" || /^\d+$/.test(String(v)) ? Number(v) : NaN; if (!isNaN(n)) return n < 1e12 ? n * 1000 : n; const t = Date.parse(v); return isNaN(t) ? 0 : t; }
function fmtMac(m) { return (String(m || "").toLowerCase().replace(/[^0-9a-f]/g, "").match(/.{2}/g) || []).join(":"); }
function rawMac(m) { return String(m || "").toLowerCase().replace(/[^0-9a-f]/g, ""); }
function bandOf(v) { const s = String(v || "").toLowerCase(); return /2[.,_]?4|^2\s*g/.test(s) ? "24" : /6\s*g|six|^6$|_6/.test(s) ? "6" : /5\s*g|five|^5$|_5/.test(s) ? "5" : ""; }
function pretty(t) { return String(t || "Ereignis").toLowerCase().replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()); }
const isOn = (v) => /^(online|up|connected)$/i.test(String(v || ""));
const siteId = (x) => String(pick(x, "id", "siteId", "scopeId") || "");
const BAD_EVENT = /FAIL|DENIED|DENY|REJECT|TIMEOUT|TIMED_OUT|_BAD|BAD_|INVALID|MISMATCH|NO_RESPONSE|UNREACH|ERROR|ABORT|BLOCKED|DECLINED|(^|_)DOWN$|OFFLINE/i;
const GOOD_EVENT = /SUCCESS|AUTHENTICATED|ASSOCIAT|AUTHORIZED|DHCP_ACK|ASSIGNED|CONNECTED|(^|_)UP$|ONLINE|ROAM|COMPLETED/i;
const DISC_EVENT = /DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i;   // Trennungen: weder Erfolg noch Fehler
function evTone(type, text) {
  if (BAD_EVENT.test(type)) return "bad"; if (DISC_EVENT.test(type)) return "neutral";
  if (/\b(fail(ed|ure)?|reject(ed)?|denied|timed? ?out|invalid|did not respond|unreachable)\b/i.test(text || "")) return "bad";
  return GOOD_EVENT.test(type) ? "good" : "neutral";
}
// Client-Name: aus der Liste, sonst aus den Details (getrennte Geräte), dauerhaft gemerkt je Site
let names = {}, namesLoaded = "";
const namesPath = () => fm.joinPath(fm.documentsDirectory(), `${tPrefix(TID)}_names_${CONFIG.SITE_ID}.json`);
function namesLoad() {
  const k = (DEMO ? "demo" : "") + CONFIG.SITE_ID; if (namesLoaded === k) return; namesLoaded = k; names = {};
  if (!DEMO) try { if (fm.fileExists(namesPath())) names = JSON.parse(fm.readString(namesPath())) || {}; } catch (e) { names = {}; }
}
function namesSave() { if (DEMO) return; try { const l = Object.entries(names); fm.writeString(namesPath(), JSON.stringify(Object.fromEntries(l.slice(-3000)))); } catch (e) {} }

// Zwischenspeicher der letzten Übersicht (für Namen und Zuordnungen in den Detailansichten)
const cache = { devs: [], clients: [], t: 0 };
let lastClientsAt = 0;
const devById = (id) => (id ? cache.devs.find((d) => d.id === String(id)) || cache.devs.find((d) => d.mates && d.mates.some((m) => m.id === String(id))) || null : null);
const devByMac = (m) => { const r = rawMac(m); return r.length === 12 ? cache.devs.find((d) => d.mac === r) || cache.devs.find((d) => d.mates && d.mates.some((m) => m.mac === r)) || null : null; };
const devByName = (n) => (n ? cache.devs.find((d) => d.name === n) : null);
const cliByMac = (mac) => { const m = rawMac(mac); return cache.clients.find((c) => c.mac === m); };
const cliNameOf = (m) => { const c = cliByMac(m); return (c && c.name) || names[rawMac(m)] || fmtMac(m); };

// ------------------------- Daten aus Central lesen -------------------
// Geräte → einheitliches Format; Funkmodule hängen am Access Point (radios)
// Weitere Kennungen eines Switches (Stack-ID, Conductor), falls Central ihn nicht unter der ersten kennt
const altIds = (x, id) => [...new Set(Object.keys(x).filter((k) => /stack_?id$|serial|^id$|conductor|commander/i.test(k)).sort((a, b) => /stack/i.test(b) - /stack/i.test(a)).map((k) => x[k]).filter((v) => (typeof v === "string" && v) || typeof v === "number").map(String))].filter((v) => v !== id && !/^(conductor|commander|standby|member)$/i.test(v));
function devRaw(x, type) {
  const id = String(pick(x, "serialNumber", "id", "stackId") || ""), up = num(x.uptimeInMillis), pw = num(x.powerConsumption);
  return {
    id, mac: rawMac(x.macAddress), name: x.deviceName || x.name || id, type, model: x.model || x.partNumber || "", on: isOn(x.status), status: x.status || "", siteId: String(x.siteId || ""),
    ip: x.ipv4 || "", extIp: pick(x, "publicIpv4", "publicIp") || "", ver: x.firmwareVersion || "", serial: x.serialNumber || "", clients: type === "ap" ? rnd(x.clientCount) : null, wlc: rnd(x.wlanCount),
    up: up != null ? Math.round(up / 1000) : 0, seen: ms(x.lastSeenAt), cpu: rnd(x.cpuUtilization), mem: rnd(x.memoryUtilization),
    watt: type === "ap" && pw ? Math.round((pw > 1000 ? pw / 1000 : pw) * 10) / 10 : null, reboot: x.lastRebootReason || "", group: x.deviceGroupName || "", role: x.switchRole || "", dep: String(x.deployment || ""), stackId: String(x.stackId || ""), alt: type === "switch" ? altIds(x, id) : null, radios: [],
  };
}
function radioRaw(r, d) {
  const u = num(r.channelUtilization), st = String(r.status || "");
  return {
    apId: d.id, ap: d.name, on: d.on, band: bandOf(r.band), off: !d.on || /down|disabled|off/i.test(st), ch: parseInt(r.channel, 10) || null, width: parseInt(r.bandwidth, 10) || null, power: num(r.power), noise: rnd(r.noiseFloor), clients: rnd(r.clientCount) || 0, wlans: null, mac: rawMac(r.macAddress), num: r.radioNumber,
    util: { all: u, tx: num(r.txUtilization), rx: num(r.rxUtilization), nonWifi: num(r.nonWifiInterference) },
  };
}
// Central kann einen Stack als mehrere Switches liefern, einen je Mitglied und mit gleichem Namen. Die Ports gelten aber immer dem ganzen
// Stack. Deshalb wird daraus ein Gerät: der Conductor, die übrigen Mitglieder hängen als mates daran
function stackMerge(devs) {
  const g = [], isSt = (d) => /stack|vsf/i.test(d.dep) || /conductor|commander|standby|member/i.test(d.role) || !!d.stackId || new Set((portC[d.id] || []).map((p) => memOf(p.id))).size > 1, con = (d) => /conductor|commander|master/i.test(d.role);
  devs.forEach((d) => {
    if (d.type !== "switch") return;
    const x = g.find((l) => l.some((e) => e.siteId === d.siteId && (d.stackId && e.stackId ? d.stackId === e.stackId || (e.name === d.name && d.ip && e.ip === d.ip) : e.name === d.name && d.name !== d.id && (isSt(d) || isSt(e) || (d.ip && e.ip === d.ip)))));
    if (x) x.push(d); else g.push([d]);
  });
  const drop = new Set();
  g.filter((l) => l.length > 1).forEach((l) => {
    const m = l.slice().sort((a, b) => con(b) - con(a) || (b.id === b.stackId) - (a.id === a.stackId) || (a.id < b.id ? -1 : 1)), d = m[0], up = m.find((x) => x.on), rest = m.slice(1);
    d.mates = rest.map((x) => ({ id: x.id, mac: x.mac, on: x.on, seen: x.seen, name: x.name, model: x.model })); d.self = d.on;
    if (up && !d.on) { d.on = true; d.status = up.status; d.up = up.up; d.seen = up.seen; }
    d.ip = d.ip || (rest.find((x) => x.ip) || {}).ip || ""; d.stackId = d.stackId || (rest.find((x) => x.stackId) || {}).stackId || "";
    d.alt = [...new Set((d.alt || []).concat(d.stackId || [], rest.map((x) => x.id), ...rest.map((x) => x.alt || [])))].filter((v) => v && v !== d.id); rest.forEach((x) => drop.add(x));
  });
  return drop.size ? devs.filter((d) => !drop.has(d)) : devs;
}
// Ausgefallene Mitglieder eines Stacks, der sonst läuft
const mateOff = (d) => (d.mates && d.on ? d.mates.filter((m) => !m.on).concat(d.self === false ? [{ id: d.id, seen: d.seen, model: d.model }] : []) : []);
// Alle Geräte der Site (sid = null: alle Sites)
const siteInv = (sid) => cList(`${NM}/device-inventory?limit=200&filter=${cEnc(`siteId eq '${sid}'`)}`);
// Art und Modell sind je nach Quelle leer oder anders geschrieben. Name und Mobilfunk-Angaben zählen nur, wenn Central keine andere Geräteart nennt
const kindOf = (x) => [x.deviceType, x.deviceFunction, x.type].filter((v) => typeof v === "string").join(" ").replace(/[_-]/g, " ");
const isInfra = (x) => /access ?point|\b(i?ap|aps)\b|switch|gateway|controller/i.test(kindOf(x));
const isBridge = (x) => { const k = kindOf(x), m = [x.model, x.partNumber, x.sku].filter(Boolean).join(" "); return /\bBR ?-?\d{3}\b|\bS0Q22A|\bS3M47A/i.test(m) || (/bridge/i.test(k) && !/access ?point|\bap\b|switch/i.test(k)) || (!isInfra(x) && /bridge|cellular|\b[45]g\b|\blte\b/i.test([k, m, x.deviceName, x.name].join(" ").replace(/_/g, " "))); };
const onOf = (v) => (v == null || v === "" ? null : isOn(v) ? true : /off|down|disconn|inactive|unreach/i.test(v) ? false : /^(active|good|fair|poor|running|ok)$/i.test(v) ? true : null);   // null = Central nennt keinen Status
// Geräte aus der Topologie, die in keiner Liste stehen, je Site. Nachbarn ohne Verwaltung (tpd_) gehören nicht dazu
const topoX = {};
function topoXSet(sid, devs) {
  const l = devs.map((x) => Object.assign({}, x, { serialNumber: String(pick(x, "serial", "serialNumber", "id") || ""), deviceName: pick(x, "name", "deviceName", "hostname"), macAddress: pick(x, "mac", "macAddress") || "", ipv4: pick(x, "ipv4", "ip") || "" }))
    .filter((x) => x.serialNumber && !/^tpd_/i.test(x.serialNumber) && !isInfra(x) && !/unmanaged|third.?party/i.test(kindOf(x)));
  topoX[sid] = l; return l.filter(isBridge).some((x) => { const d = devById(x.serialNumber) || devByMac(x.macAddress); return !d; });
}
const mergeX = (a, b) => { const o = Object.assign({}, a); Object.keys(b || {}).forEach((k) => { if (o[k] == null || o[k] === "") o[k] = b[k]; }); return o; };
// Inventar und Topologie zusammen, ohne die Geräte aus have (Seriennummern und MAC-Adressen)
function extraOf(inv, sid, have) {
  const tx = topoX[sid] || [], same = (a, b) => (a.serialNumber && a.serialNumber === b.serialNumber) || (rawMac(a.macAddress).length === 12 && rawMac(a.macAddress) === rawMac(b.macAddress));
  const l = inv.filter((x) => x.siteId == null || x.siteId === "" || String(x.siteId) === String(sid)).map((x) => mergeX(x, tx.find((y) => same(x, y))));
  return l.concat(tx.filter((y) => !l.some((x) => same(x, y)))).filter((x) => !(have.has(String(x.serialNumber || "")) || have.has(rawMac(x.macAddress))));
}
async function loadDevs(sid, warn) {
  const get = (p) => (sid ? cSiteList(NM + p, sid) : cList(NM + p)), errs = [], part0 = listPart;
  const soft = (p, l) => p.catch((e) => { errs.push(e); if (warn) warn.push(`${l}: ${e.message}`); return null; });
  const [aps, sw, rad, gw] = await Promise.all([soft(get("/aps?limit=1000"), "Access Points"), soft(get("/switches?limit=100"), "Switches"), soft(get("/radios?limit=1000"), "Funkmodule"),
    get("/gateways?limit=100").then((l) => { delete gwErr[sid]; return l; }).catch((e) => { gwErr[sid] = e.message; return []; })]);   // ohne Gateways antwortet Central teils mit Fehler
  if (!aps && !sw) throw errs[0];
  // 5G Bridges stehen in keiner der drei Listen, sondern im Inventar oder nur in der Topologie. Die Gerätezahl der Site ist kein verlässlicher Hinweis, deshalb wird immer gefragt (eine Abfrage, 5 Minuten gemerkt)
  let br = [], invOk = false;
  if (sid) {
    const inv = await siteInv(sid).then((l) => { invOk = true; return l; }).catch((e) => { console.log("Inventar: " + e.message); return []; });
    const have = new Set([].concat(aps || [], sw || [], gw).reduce((l, x) => l.concat(String(x.serialNumber || ""), rawMac(x.macAddress)), []).filter(Boolean));
    br = extraOf(inv, sid, have).filter(isBridge).map((x) => { const st = pick(x, "status", "deviceStatus", "operationalStatus", "connectionStatus"); return Object.assign(devRaw(Object.assign({}, x, { status: st || "" }), "bridge"), { siteId: String(sid), on: onOf(st) }); });
  }
  const devs0 = (aps || []).map((x) => devRaw(x, "ap")).concat((sw || []).map((x) => devRaw(x, "switch")), gw.map((x) => devRaw(x, "gateway")), br).filter((d) => d.id), devs = stackMerge(devs0);
  const by = {}; devs.forEach((d) => (by[d.id] = d));
  (rad || []).forEach((r) => { const d = by[String(r.serialNumber || "")]; if (d) { const x = radioRaw(r, d); if (x.band) d.radios.push(x); } });
  devs.forEach((d) => d.radios.sort((a, b) => ["24", "5", "6"].indexOf(a.band) - ["24", "5", "6"].indexOf(b.band)));
  if (sid) { cache.devs = devs; const w = listPart === part0; cache.ok = { sid, ap: !!aps && w, switch: !!sw && w, gateway: !gwErr[sid] && w, bridge: invOk && !!(br.length || topoX[sid]) && w }; }
  return devs;
}
const umaxOf = (d) => Math.max(-1, ...d.radios.filter((r) => !r.off && r.util.all != null).map((r) => Math.round(r.util.all)));
// Stack? Anzahl der Mitglieder aus den Portnamen (2/1/6 = Mitglied 2). Ohne Ports zählt, was die Switch-Liste sagt; dann 1 = Stack, Anzahl unbekannt
function stkOf(d) {
  if (d.type !== "switch") return 0;
  const n = new Set((portC[d.id] || []).map((p) => (String(p.id).match(/^(\d+)\/\d+\/\d+$/) || [])[1]).filter(Boolean)).size;
  if (n) return n > 1 ? n : 0; if (d.mates) return d.mates.length + 1;
  return d.dep ? (/stack|vsf/i.test(d.dep) ? 1 : 0) : d.stackId || /conductor|commander|standby|member/i.test(d.role) ? 1 : 0;
}
function devN(d) { return { id: d.id, mac: d.mac, name: d.name, type: d.type, model: d.model, on: d.on, status: d.status, ip: d.ip, ver: d.ver, serial: d.serial, clients: d.clients, up: d.up, seen: d.seen, umax: umaxOf(d), stk: stkOf(d) }; }

function cliN(c) {
  const mac = rawMac(pick(c, "macAddress", "mac", "id")), wired = /wired|lan$/i.test(String(pick(c, "clientConnectionType", "type") || "")) && !/wireless/i.test(String(pick(c, "clientConnectionType", "type") || ""));
  const d = devById(pick(c, "connectedDeviceSerial", "connectedDeviceSerialNumber")) || devByName(pick(c, "connectedTo", "apName", "switchName"));
  const mfr = pick(c, "clientManufacturer", "clientVendor") || "", nm = pick(c, "clientName", "hostName", "name", "userName");
  const at = ms(c.connectedAt), sig = num(pick(c, "rssi", "signalStrength")), key = pick(c, "keyManagement", "wirelessSecurity") || "";
  return {
    mac, named: !!(nm && rawMac(nm) !== mac), name: nm && rawMac(nm) !== mac ? String(nm) : mfr ? mfr + " " + fmtMac(mac).slice(-8) : fmtMac(mac), wired, on: /^connected$/i.test(String(c.status || "Connected")), status: c.status || "",
    ip: c.ipv4 || "", ssid: pick(c, "wlanName", "ssid") || "", band: wired ? "" : bandOf(pick(c, "wirelessBand", "band", "radioBand")), ch: parseInt(pick(c, "wirelessChannel", "channel"), 10) || null,
    rssi: sig != null && sig < 0 ? Math.round(sig) : null, snr: rnd(c.snr), ap: d ? d.name : pick(c, "connectedTo", "apName", "switchName") || "", apId: d ? d.id : null, apMac: d ? d.mac || d.id : pick(c, "connectedDeviceSerial", "connectedTo") || "",
    mfr, os: pick(c, "clientOperatingSystem", "osType") || "", family: pick(c, "clientFunction", "clientCategory") || "", user: c.userName || "", role: c.role || "", vlan: c.vlanId != null ? String(c.vlanId) : "",
    proto: (String(c.phyType || "").toLowerCase().match(/(be|ax|ac|[nagb])$/) || [""])[0], key: String(key).replace(/_/g, " "), at, up: at ? Math.max(0, Math.round((Date.now() - at) / 1000)) : 0, seen: ms(c.lastSeenAt), port: c.port || "", siteId: String(c.siteId || ""),
  };
}
const clientDetail = (mac) => cGet(`${NM}/clients/${encodeURIComponent(fmtMac(mac))}`).then((r) => (r && r.macAddress ? r : items(r)[0] || (r && r.data) || (r && r.response) || r));
async function loadClients(sid) {
  const raw = await cList(`${NM}/clients?limit=1000&site-id=${encodeURIComponent(sid)}`);
  let l = raw.filter((c) => c.siteId == null || c.siteId === "" || String(c.siteId) === String(sid)).map(cliN).filter((c) => c.mac && c.on);
  // Steht das Signal nicht in der Liste, bei wenigen Clients aus den Details holen (höchstens alle 5 Minuten)
  const wl = l.filter((c) => !c.wired);
  if (wl.length && wl.length <= 25 && wl.every((c) => c.snr == null && c.rssi == null)) {
    const old = {}; cache.clients.forEach((c) => (old[c.mac] = c));
    const fresh = Date.now() - lastClientsAt > 300e3; if (fresh) lastClientsAt = Date.now();
    await Promise.all(wl.map(async (c) => {
      const o = old[c.mac];
      if (!fresh && o && o.snr != null) { c.snr = o.snr; c.rssi = o.rssi; return; }
      try { const x = cliN(await clientDetail(c.mac)); Object.keys(x).forEach((k) => { if ((c[k] == null || c[k] === "" || c[k] === 0) && x[k]) c[k] = x[k]; }); if (!c.named && x.named) { c.named = true; c.name = x.name; } } catch (e) {}
    }));
  }
  namesLoad(); let ch = false;
  l.forEach((c) => { if (c.named) { if (names[c.mac] !== c.name) { names[c.mac] = c.name; ch = true; } } else if (names[c.mac]) c.name = names[c.mac]; });
  if (ch) namesSave();
  cache.clients = l;
  return l;
}
// Clients, die Central selbst als „Failed“ führt
async function failedClients(sid) {
  const l = await cList(`${NM}/clients?limit=100&site-id=${encodeURIComponent(sid)}&filter=${cEnc("status eq 'Failed'")}`).catch(() => []);
  return l.map(cliN).filter((c) => c.mac && !c.wired);
}

// Events: Central liefert sie nur je Site und Kontext (Site, Gerät oder Client)
async function loadEvents(hours, ctx, id, sid, x) {
  const e = x && x.b ? Math.min(x.b, Math.floor((Date.now() - 5000) / 1000) * 1000) : Math.floor((Date.now() - 5000) / 30000) * 30000, s = x && x.a ? x.a : e - hours * 36e5;
  const r = await cGet(`/network-troubleshooting/v1/events?context-type=${ctx}&context-identifier=${encodeURIComponent(id)}&site-id=${encodeURIComponent(sid)}&start-at=${encodeURIComponent(iso(s))}&end-at=${encodeURIComponent(iso(e))}&limit=1000${x && x.flt ? "&filter=" + cEnc(x.flt) : ""}`);
  const l = items(r), tot = Number(r && r.total) || 0;
  return { list: l.map(evN).sort((a, b) => b.t - a.t), total: Math.max(tot, l.length) };
}
const EV_SHOWN = new Set(["eventId", "eventName", "timeAt", "clientMacAddress", "sourceName", "serialNumber", "deviceMacAddress", "description", "reason", "siteId", "clientName", "hostName", "id", "type", "wlanName", "ssid"]);
function evN(e) {
  const nm = String(e.eventName || e.category || "Ereignis"), type = nm.trim().replace(/([a-z])([A-Z])/g, "$1_$2").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toUpperCase(), text = [e.description, e.reason].filter(Boolean).join(" · ");
  const m = rawMac(e.clientMacAddress), cli = m.length === 12, d = devById(e.serialNumber) || devByMac(e.deviceMacAddress) || devByName(e.sourceName), ty = d ? d.type : /switch/i.test(e.sourceType) ? "switch" : /gateway/i.test(e.sourceType) ? "gateway" : /bridge/i.test(e.sourceType) ? "bridge" : /access|ap$/i.test(e.sourceType || "") ? "ap" : "";
  const sev = String(e.severity || ""); let tone = evTone(type, cli ? text : "");
  if (tone === "neutral" && /crit|major/i.test(sev) && !DISC_EVENT.test(type)) tone = "bad";
  const raw = {}; Object.keys(e).forEach((k) => { let v = e[k]; if (EV_SHOWN.has(k) || v == null || v === "" || (Array.isArray(v) && !v.length)) return; if (typeof v === "object") v = JSON.stringify(v); raw[k] = String(v).slice(0, 200); });
  const rc = (/reason(?: code)?[ :=]+(\d{1,2})\b/i.exec(text) || [])[1], dev = d ? d.name : e.sourceName || e.serialNumber || "", ssid = pick(e, "wlanName", "ssid") || "";
  const o = { cli, t: ms(e.timeAt), type, label: /\s/.test(nm) || !/_/.test(nm) ? nm : pretty(nm), tone, text, raw: Object.keys(raw).length ? raw : null };
  return cli ? Object.assign(o, { mac: m, cname: e.clientName || cliNameOf(m), ap: dev, apId: d ? d.id : null, dtype: ty, ssid, band: bandOf(e.radioBand || e.band), ch: "", rc: rc != null ? +rc : null, rssi: null })
    : Object.assign(o, { dev, devId: d ? d.id : null, dtype: ty, port: (/\b([A-Z]?\d{1,2}(?:\/[A-Z]?\d{1,3}){1,2})\b/.exec(text) || [])[1] || (/\b(?:port|interface)\s+([A-Z]?\d{1,3})\b/i.exec(text) || [])[1] || "" });
}
// Namen unbekannter (meist getrennter) Clients nachladen: höchstens 8 je Durchlauf (große Netze 3), danach gemerkt
const nameTried = new Set();
async function nameClients(evs) {
  namesLoad();
  const need = [...new Set(evs.filter((e) => e.cli && e.cname === fmtMac(e.mac)).map((e) => e.mac))].filter((m) => !nameTried.has(m)).slice(0, LEAN() ? 3 : 8);
  if (need.length) {
    await Promise.all(need.map(async (m) => { nameTried.add(m); try { const c = cliN(await clientDetail(m)); if (c.mac === m && c.name !== fmtMac(m)) names[m] = c.name; } catch (e) {} }));
    namesSave();
  }
  evs.forEach((e) => { if (e.cli) e.cname = cliNameOf(e.mac); });
  return evs;
}
const isPortDown = (e) => /(PORT|LINK|INTERFACE).*DOWN/i.test(e.type) || (/PORT|LINK|INTERFACE/i.test(e.type) && /\bdown\b/i.test(e.text));

// Alarme (offene bleiben sichtbar, auch wenn sie älter sind als der Zeitraum). Central verlangt hier den Site-Filter und blättert mit „cursor“.
async function alertPages(flt, sort) {
  const out = []; let cur = "", first = "";
  for (let i = 0; i < 5; i++) {
    let r; try { r = await cGet(`/network-notifications/v1/alerts?limit=100${sort ? "&sort=" + cEnc(sort) : ""}&filter=${cEnc(flt)}${cur ? "&cursor=" + encodeURIComponent(cur) : ""}`); } catch (e) { if (i) break; throw e; }
    const l = items(r), sig = l.length ? JSON.stringify(l[0]) : ""; if (!l.length || (i && sig === first)) break;
    if (!i) first = sig; out.push(...l);
    const nx = pick(r, "next", "nextCursor") || pick(r.response, "next", "nextCursor"); if (!nx || String(nx) === cur) break; cur = String(nx);
  }
  return out;
}
// Was jemand in Central zu einem Alarm hinterlegt hat. Belegt sind clearedReason und updatedBy (Doku). Eine Notiz nennt die Beschreibung der Liste nicht, sie wird nur gezeigt, wenn Central sie doch mitschickt
const alNote = (a) => alTxt([].concat(pick(a, "notes", "note", "comments", "comment") || []).map((x) => (x && typeof x === "object" ? pick(x, "text", "note", "notes", "comment", "message") : x))).join(" · ").slice(0, 500);
const AL_HUMAN = /problem was resolved|false positive|insufficient information|not important|^other$/i;   // Gründe, die Central beim Erledigen von Hand anbietet
let alNt = { k: "", l: [] };   // von Hand bearbeitete Alarme mit genau einem Gerät, für die Port-Ansichten
function portAl(sw, port) {
  if (alNt.k !== TID + "|" + CONFIG.SITE_ID) return []; const n = escRe(String(port)), rx = new RegExp((/\//.test(port) ? "(?:^|[^\\d/])" : "(?:port|interface)\\s+") + n + "(?![\\d/])", "i");
  return alNt.l.filter((a) => a.devs[0].id === sw && rx.test(a.reasons)).slice(0, 3).map(cExp);
}
const alTxt = (v) => [...new Set([v].flat(6).filter((x) => typeof x === "string" && x.trim()).map((x) => x.trim()))].slice(0, 8);
async function loadAlarms(sid, hours) {
  const base = `siteId eq '${sid}'`, cut = Date.now() - hours * 36e5;
  // Aktive und zurückgestellte eigens abfragen: In der gemischten Liste können sie hinter vielen erledigten liegen
  const [act, mix] = await Promise.all([alertPages(base + " and status in ('Active', 'Deferred')").catch((e) => (/\b(400|404|422)\b/.test(e.message) ? alertPages(base + " and status eq 'Active'") : Promise.reject(e))).catch((e) => e), alertPages(base, "createdAt desc").catch((e) => alertPages(base).catch(() => e))]);
  let l;
  if (Array.isArray(act) || Array.isArray(mix)) l = [].concat(Array.isArray(act) ? act : [], Array.isArray(mix) ? mix : []);
  else { if (!/\b(400|404|422)\b/.test(mix.message)) throw mix; try { l = await cSiteList("/network-notifications/v1/alerts?limit=100", sid); } catch (e) { throw mix; } }
  const keyOf = (a) => String(a.key || a.id || [a.name, a.type, a.createdAt, a.summary].join("|")), seen = new Set(); l = l.filter((a) => { const k = keyOf(a); if (seen.has(k)) return false; seen.add(k); return true; });
  const res = l.map((a, i) => {
    const st = String(a.status || ""), sv = String(a.severity || ""), hay = JSON.stringify(a), def = /defer/i.test(st), acked = def || /clear|resolv|closed/i.test(st), nm = String(a.name || a.type || "Alarm");
    const user = typeof a.updatedBy === "string" && !/^(system|null)?$/i.test(a.updatedBy.trim()) ? a.updatedBy.trim() : "", rsn = typeof a.clearedReason === "string" ? a.clearedReason.trim() : "", note = alNote(a);
    return { id: String(a.key || a.id || "a" + i), type: String(a.type || a.name || ""), title: /_/.test(nm) ? pretty(nm) : nm, group: a.category || "", sev: /crit|high/i.test(sv) ? "critical" : /major|minor|warn|medium/i.test(sv) ? "warn" : "info", sevRaw: sv, status: st, count: 1, acked, def, user, rsn, note, until: def ? ms(pick(a, "deferUntil", "deferredUntil")) || 0 : 0, hand: def || !!note || (acked && (!!user || AL_HUMAN.test(rsn))),
      t: ms(a.updatedAt || a.createdAt), first: ms(a.createdAt), reasons: a.summary || "", cause: alTxt(a.rootCause || [].concat(a.action || []).map((x) => x && x.rootCause)), todo: alTxt([].concat(a.action || []).map((x) => (x && typeof x === "object" ? Object.keys(x).filter((k) => k !== "rootCause").map((k) => x[k]) : x))), devs: cache.devs.filter((d) => hay.includes('"' + d.id + '"') || (d.name.length > 2 && new RegExp("(^|[^\\w-])" + escRe(d.name) + "($|[^\\w-])").test(hay))).slice(0, 6).map((d) => ({ id: d.id, name: d.name })) };
  }).filter((a) => !a.acked || a.def || a.t >= cut).sort((x, y) => (x.acked - y.acked) || (y.t - x.t));
  res.forEach((a) => { const w = ANON && /\bWLAN\s+(.+?)\.?\s*(?:\n|$)/.exec(a.reasons); if (w && w[1].length > 2) aPseudo("ssid", w[1]); a.cq = !!a.first && alCli(a); if (a.cq) alSeen.set(a.id, a); });
  const all = knownAll(); res.forEach((a) => (a.kn = [a.acked ? null : kExp("Kritischer Alarm", knownOf(all, alKey(a), { x: 1 })), a.hand ? cExp(a) : null].filter(Boolean)));
  if (sid === CONFIG.SITE_ID) alNt = { k: TID + "|" + sid, l: res.filter((a) => a.hand && a.devs.length === 1) };
  return res;
}

// Der Alarmzähler im Zustand einer Site kann Alarme enthalten, zu denen es keinen Eintrag gibt. Darum zählen hier nur die
// aktiven Einträge der Alarmliste (eine Abfrage für alle betroffenen Sites). Ist sie nicht abrufbar, bleibt der Zähler.
async function realAlarms(sites) {
  const l = sites.filter((s) => s.alarms > 0).slice(0, 40); if (!l.length) return sites;
  try {
    const a = await alertPages(`siteId in (${l.map((s) => `'${s.id}'`).join(", ")}) and status eq 'Active'`), one = l.length === 1, at = (x, s) => (x.siteId ? String(x.siteId) === s.id : x.siteName === s.name);   // die Einträge nennen teils nur den Namen der Site
    if (a.length && !one && !a.some((x) => l.some((s) => at(x, s)))) return sites;
    l.forEach((s) => { const m = one ? a : a.filter((x) => at(x, s)); s.alarms = m.length; s.crit = m.filter((x) => /crit|high/i.test(x.severity)).length; });
  } catch (e) {}
  return sites;
}

// Sites mit Zustand (sites-health)
const sitesRaw = () => cList(`${NM}/sites-health?limit=100`);
function grp(g, rx) { const l = (g && g.groups) || []; return l.filter((x) => rx.test(x.name)).reduce((s, x) => s + (num(x.value != null ? x.value : x.count) || 0), 0); }
function siteN(x) {
  const id = siteId(x), name = x.siteName || x.name || id, h = x.health || {}, a = x.address || {}, c = x.clients || {}, d = x.devices || {};
  if (ANON) aPseudo("site", name);
  const v = [["c", grp(h, /poor/i)], ["w", grp(h, /fair/i)], ["g", grp(h, /good/i)]], top = v.reduce((m, y) => (y[1] > m[1] ? y : m), ["n", 0]);
  const share = (o) => { const n = grp(o.health, /poor|fair|good/i); return n ? grp(o.health, /good/i) / n : null; };
  return {
    id, name, note: [a.address, [a.zipCode, a.city].filter(Boolean).join(" ")].filter(Boolean).join(", "), health: top[0], reasons: (x.reasons || []).map((r) => r && r.reason).filter(Boolean).map((r) => (/^[A-Z_]+$/.test(r) ? pretty(r) : String(r))),
    clients: rnd(c.count), devs: rnd(d.count), devOk: share(d), cliOk: share(c), alarms: rnd(x.alerts && x.alerts.totalCount) || 0, crit: grp(x.alerts, /crit/i),
  };
}

// ---------- Client-Verlauf fürs Widget: wird bei jeder Aktualisierung lokal gespeichert (je Site) ----------
const fm = FileManager.local();
const histPath = () => fm.joinPath(fm.documentsDirectory(), `${DEMO ? KCP + "_history_demo" : tPrefix(TID) + "_history_" + CONFIG.SITE_ID}.json`);
// Offline-Cache: der letzte erfolgreiche Abruf der Übersicht als eine Datei, wird jedes Mal überschrieben
const lastPath = () => fm.joinPath(fm.documentsDirectory(), `${tPrefix(TID)}_last.json`);
function lastSave(d) { if (DEMO) return; try { fm.writeString(lastPath(), JSON.stringify({ v: 1, base: CONFIG.API_BASE, site: CONFIG.SITE_ID, t: d.t || Date.now(), d })); } catch (e) {} }
function lastLoad() {
  if (DEMO) return null;
  try { if (!fm.fileExists(lastPath())) return null; const o = JSON.parse(fm.readString(lastPath())); return o && o.d && o.v === 1 && o.site === CONFIG.SITE_ID && o.base === CONFIG.API_BASE ? o : null; } catch (e) { return null; }
}
function historyAdd(wifi, wired) {
  let h = [];
  try { if (fm.fileExists(histPath())) h = JSON.parse(fm.readString(histPath())) || []; } catch (e) { h = []; }
  if (wifi == null) return h;
  const t = Date.now(), cut = t - CONFIG.HISTORY_HOURS * 3600e3, last = h[h.length - 1];
  if (!last || t - last.t > 60e3) h.push({ t, w: wifi, l: wired }); else Object.assign(last, { t, w: wifi, l: wired });
  h = h.filter((p) => p.t >= cut);
  try { fm.writeString(histPath(), JSON.stringify(h)); } catch (e) {}
  return h;
}

// ------------------------- Tenants ----------------------------------
// Mehrere Central-Konten: Jeder Tenant hat eigene Schlüssel in der Keychain und eigene Dateien (Präfix je Tenant, siehe tPrefix).
const tName = (id) => { const t = TENANTS.find((x) => x.id === id); return (t && t.name) || "Tenant 1"; };
const tMulti = () => TENANTS.length > 1;
const tNamed = () => tMulti() || !!(TENANTS[0] && TENANTS[0].name);
function tLearn() { if (tNamed()) TENANTS.forEach((t) => aPseudo("org", tName(t.id))); }
const tLabel = (id) => { if (!ANON) return tName(id); tLearn(); return aPseudo("org", tName(id)); };   // Name für Dialoge und Widgets
const orgName = () => (tNamed() ? tName(TID) : "Aruba Central");
function tSave() { Keychain.set(KC_TENANTS, JSON.stringify(TENANTS)); }
// Wechseln: Token, Zwischenspeicher und laufende Abfragen des bisherigen Tenants verwerfen
function tSwitch(id, keep) {
  tUse(id); TGEN++;
  tokMem = { v: null, exp: 0 }; tokPending = null; backoff = 0;
  resetCaches(); names = {}; nameTried.clear();
  [portC, apSsid, portNo, swKey, swMiss].forEach((o) => Object.keys(o).forEach((k) => delete o[k])); portWay = 0;
  if (keep) Keychain.set(KC_TCUR, id);
}
// Alles löschen, was zu einem Tenant gespeichert ist
function tWipe(id) {
  const p = tPrefix(id), re = new RegExp("^" + escRe(p) + "_(?:(?:names|history|notify|changes)_([^_]+)|last|last_sites|fav)\\.json$"), dir = fm.documentsDirectory();
  let l = []; try { l = fm.listContents(dir) || []; } catch (e) {}
  l.forEach((f) => { const m = String(f).match(re); if (!m || m[1] === "demo") return; if (m[1] && Keychain.contains(`${p}_root_${m[1]}`)) Keychain.remove(`${p}_root_${m[1]}`); try { fm.remove(fm.joinPath(dir, f)); } catch (e) {} });
  Object.values(tKeys(id)).forEach((k) => Keychain.contains(k) && Keychain.remove(k));
}
// Abgebrochenes Hinzufügen (Script mittendrin beendet): Reste entfernen
function tCleanup() { const id = kcGet(KC_TNEW); if (!id) return; if (/^[a-z0-9]{6}$/.test(id) && !TENANTS.some((t) => t.id === id)) tWipe(id); Keychain.remove(KC_TNEW); }
const tNorm = (s) => String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
function tNameErr(n, others) {
  if (!n) return "Bitte einen Namen eingeben.";
  if (/^(sites|ampel)$/.test(tNorm(n))) return "Dieser Name ist für das Sites-Widget reserviert.";
  return others.some((x) => tNorm(x) === tNorm(n)) ? "Diesen Namen gibt es schon." : "";
}
const tClean = (s) => String(s || "").replace(/[,;|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);
async function tAdd() {
  const old = TID, first = !tNamed(); let nm = "", nm1 = "", msg = "Gib dem neuen Tenant einen Namen. Danach fragt das Dashboard Cluster, Zugangsdaten und Site ab.";
  for (;;) {
    const a = new Alert(); a.title = tr("Tenant hinzufügen"); a.message = tr(msg);
    a.addTextField(tr("Name des neuen Tenants"), nm); if (first) a.addTextField(tr("Name des bisherigen Tenants"), nm1);
    a.addAction(tr("Weiter")); a.addCancelAction(tr("Abbrechen"));
    if ((await a.present()) === -1) return false;
    nm = tClean(a.textFieldValue(0)); if (first) nm1 = tClean(a.textFieldValue(1));
    const e = first ? tNameErr(nm, [nm1 || "Tenant 1"]) || (nm1 ? tNameErr(nm1, []) : "") : tNameErr(nm, TENANTS.map((t) => tName(t.id)));
    if (!e) break; msg = e;
  }
  let id = ""; do { id = (Math.random().toString(36).slice(2) + "000000").slice(0, 6); } while (TENANTS.some((t) => t.id === id));
  Keychain.set(KC_TNEW, id); tSwitch(id, false);
  try { await setup(); if (!CONFIG.SITE_ID) throw new Error("Keine Site gewählt"); }
  catch (e) { tWipe(id); tSwitch(old, false); Keychain.remove(KC_TNEW); await info("Tenant nicht hinzugefügt", e.message); return false; }
  if (first && nm1) TENANTS[0].name = nm1;
  TENANTS.push({ id, name: nm }); tSave(); Keychain.set(KC_TCUR, id); Keychain.remove(KC_TNEW);
  return true;
}
// Wechsel per Antippen; fehlen Angaben, werden sie abgefragt. Klappt das nicht, bleibt der bisherige Tenant aktiv
async function tOpen(id) {
  const old = TID; tSwitch(id, true);
  if (hasCred() && CONFIG.API_BASE && CONFIG.SITE_ID) return true;
  try { await setup(); return true; } catch (e) { tSwitch(old, true); await info("Tenant nicht gewechselt", e.message); return false; }
}
// Bearbeiten: "ren" = umbenannt, "sw" = aktiver Tenant hat sich geändert, "" = nichts
async function tEdit(id) {
  const t = TENANTS.find((x) => x.id === id); if (!t) return "";
  const k = await pickSheet(tLabel(id), "", [{ label: "Umbenennen" }].concat(tMulti() ? [{ label: "Entfernen" }] : []), -1);
  if (k === 0) {
    let nm = tName(id), msg = "Widgets, die diesen Tenant über seinen Namen zeigen, brauchen danach den neuen Namen als Parameter.";
    for (;;) {
      const a = new Alert(); a.title = tr("Umbenennen"); a.message = tr(msg); a.addTextField(tr("Name"), nm); a.addAction(tr("Speichern")); a.addCancelAction(tr("Abbrechen"));
      if ((await a.present()) === -1) return "";
      nm = tClean(a.textFieldValue(0)); const e = tNameErr(nm, TENANTS.filter((x) => x !== t).map((x) => tName(x.id))); if (!e) break; msg = e;
    }
    t.name = nm; tSave(); if (id === TID) siteInfo.org = orgName(); return "ren";
  }
  if (k === 1) {
    if (!(await ask("Tenant entfernen?", "Zugangsdaten, Verlauf und Favoriten dieses Tenants werden von diesem Gerät gelöscht. In Central ändert sich nichts.", "Entfernen"))) return "";
    const act = id === TID; TENANTS = TENANTS.filter((x) => x.id !== id);
    tSave(); if (act) tSwitch(TENANTS[0].id, true); tWipe(id);
    return act ? "sw" : "ren";
  }
  return "";
}
function tenantsState() {
  tLearn();
  return { demo: DEMO, list: DEMO ? [] : TENANTS.map((t) => {
    const k = tKeys(t.id); let site = "", at = 0;
    try { const f = fm.joinPath(fm.documentsDirectory(), `${tPrefix(t.id)}_last.json`), o = fm.fileExists(f) ? JSON.parse(fm.readString(f)) : null; if (o && o.d && o.site === kcGet(k.site)) { site = o.d.site || ""; at = o.t || 0; } } catch (e) {}
    if (t.id === TID && siteInfo.name) site = siteInfo.name;
    if (ANON && site) aPseudo("site", site);
    const base = kcGet(k.base) || (t.id === TID ? CONFIG.API_BASE : ""), c = C_BASES.find((x) => x.url === base);
    return { id: t.id, name: tName(t.id), cur: t.id === TID, host: c ? c.key : base.replace("https://", "").replace(".api.central.arubanetworks.com", ""), site, at };
  }) };
}
const tChips = () => (DEMO || !tMulti() ? null : TENANTS.map((t) => ({ id: t.id, name: tName(t.id), cur: t.id === TID })));
// Adresse für Widgets und Benachrichtigungen: nennt immer den Tenant, damit das Antippen im richtigen Konto landet
function runUrl(q) { const l = [q || "", DEMO ? "" : "tenant=" + encodeURIComponent(TID)].filter(Boolean).join("&"); return URLScheme.forRunningScript() + (l ? "?" + l : ""); }
// Widget-Parameter: „sites“, der Name eines Tenants oder beides mit Komma, z. B. „sites, Kunde A“
function wParam(raw) {
  const o = { sites: false, id: null, miss: "" }, find = (x) => TENANTS.find((t) => tNorm(tName(t.id)) === tNorm(x));
  String(raw || "").split(/[,;|]/).map((x) => x.trim()).filter(Boolean).forEach((x) => { if (/^(sites|ampel)$/i.test(x)) { o.sites = true; return; } const t = find(x); if (t) o.id = t.id; else o.miss = x; });
  return o;
}
// ------------------------- Übersicht ---------------------------------
let siteInfo = { id: null, name: "", org: "" };
// ---------- Benachrichtigungen ----------
// Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert.
// ------------------------- Favoriten --------------------------------
// Angepinnte Geräte und Clients je Site: Datei centraldash_fav.json { "<site>": [{ k: "d"|"c", id, name }] } (Demo getrennt)
const favPath = () => fm.joinPath(fm.documentsDirectory(), `${DEMO ? KCP : tPrefix(TID)}_fav.json`);
const favSite = () => (DEMO ? "demo_" : "") + CONFIG.SITE_ID;
function favAll() { try { if (fm.fileExists(favPath())) return JSON.parse(fm.readString(favPath())) || {}; } catch (e) {} return {}; }
function favList() { return (favAll()[favSite()] || []).filter((f) => f && f.k && f.id); }
function favSet(k, id, name, on) {
  const all = favAll(), l = (all[favSite()] || []).filter((f) => !(f.k === k && f.id === id));
  if (on) l.push({ k, id, name: name || "" });
  all[favSite()] = l.slice(-30);
  try { fm.writeString(favPath(), JSON.stringify(all)); } catch (e) {}
  return l;
}
// Zustand je Favorit: tone g/w/c/n, prob = Problem-Schlüssel für Benachrichtigungen ("" = alles gut)
function favStatus(evs) {
  const lastEv = {}, lastBad = {};
  (evs || []).forEach((e) => { if (!e.mac) return; if (!lastEv[e.mac] || e.t > lastEv[e.mac].t) lastEv[e.mac] = e; if (e.tone === "bad" && (!lastBad[e.mac] || e.t > lastBad[e.mac].t)) lastBad[e.mac] = e; });
  return favList().map((f) => {
    if (f.k === "d") {
      const raw = devById(f.id);
      if (!raw) return { k: "d", id: f.id, name: f.name || f.id, type: "", tone: "n", sub: "nicht gefunden", prob: "" };
      const x = devN(raw), util = x.type === "ap" && x.on && x.umax >= 80;
      return { k: "d", id: f.id, name: x.name, type: x.type, on: x.on, seen: x.seen, clients: x.clients, umax: x.umax,
        tone: !x.on ? "c" : util ? "w" : "g", prob: !x.on ? "off" : util ? "util" : "" };
    }
    const raw = cliByMac(f.id), le = lastEv[f.id], lb = lastBad[f.id];
    if (raw) { const c = raw, weak = !c.wired && (c.rssi != null ? c.rssi < -80 : c.snr != null && c.snr < 15); return { k: "c", id: f.id, name: c.name, on: true, ap: c.ap, ssid: c.ssid, rssi: c.rssi, snr: c.snr, band: c.band, tone: weak ? "w" : "g", prob: weak ? "weak" : "" }; }
    const failed = lb && (!le || lb.t >= le.t - 60e3);
    return { k: "c", id: f.id, name: f.name || fmtMac(f.id), on: false, last: le ? le.t : 0, fail: failed ? lb.label : "", tone: failed ? "c" : "n", prob: failed ? "fail" : "off" };
  });
}
const notifPath = () => fm.joinPath(fm.documentsDirectory(), `${tPrefix(TID)}_notify_${CONFIG.SITE_ID}.json`);
async function sendNote(title, body, link) {
  try { const n = new Notification(); n.title = title; n.body = body; n.threadIdentifier = `${tPrefix(TID)}_${CONFIG.SITE_ID}`; if (link) n.openURL = link; await n.schedule(); }
  catch (e) { if (CONFIG.DEBUG) console.log("Notification: " + e.message); }
}
async function notifyCheck(dl, cls, favs) {
  if (!CONFIG.SITE_ID || DEMO) return;
  let st = null; try { if (fm.fileExists(notifPath())) st = JSON.parse(fm.readString(notifPath())); } catch (e) { st = null; }
  const first = !st || !st.on; st = Object.assign({ on: {}, known: [], pend: [], lastCli: 0 }, st || {});
  const en = LANG === "en", sn = ANON ? "" : (siteInfo.name || "") + (tMulti() ? " (" + tName(TID) + ")" : "");
  const TY = { ap: ["Access Point", "Access point"], switch: ["Switch", "Switch"], gateway: ["Gateway", "Gateway"], bridge: ["5G Bridge", "5G bridge"] };
  const ty = (x) => (TY[x.type] || ["Gerät", "Device"])[en ? 1 : 0];
  const nm = (x) => (ANON ? ty(x) : x.name);
  const hm = (t) => new Date(t || Date.now()).toLocaleTimeString(en ? "en-GB" : "de-DE", { hour: "2-digit", minute: "2-digit" });
  const at = sn ? (en ? " at " : " an ") + sn : "";
  if (NOTIFY.includes("dev") && !first) {
    const down = dl.filter((x) => !x.on && st.on[x.id] === true), up = dl.filter((x) => x.on && st.on[x.id] === false);
    if (down.length === 1) await sendNote("⚠️ " + nm(down[0]) + " offline", en ? `${ty(down[0])}${at} unreachable since ${hm(down[0].seen)}.` : `${ty(down[0])}${at} ist seit ${hm(down[0].seen)} nicht erreichbar.`, wLink("device", nm(down[0]), null, down[0].id));
    else if (down.length) await sendNote(en ? `⚠️ ${down.length} devices offline` : `⚠️ ${down.length} Geräte offline`, (ANON ? "" : down.map((x) => x.name).slice(0, 5).join(", ") + (down.length > 5 ? " …" : "")) + (sn ? " · " + sn : ""), runUrl());
    if (up.length === 1) await sendNote("✅ " + nm(up[0]) + (en ? " back online" : " wieder online"), en ? `${ty(up[0])}${at} is reachable again.` : `${ty(up[0])}${at} ist wieder erreichbar.`, wLink("device", nm(up[0]), null, up[0].id));
    else if (up.length) await sendNote(en ? `✅ ${up.length} devices back online` : `✅ ${up.length} Geräte wieder online`, (ANON ? "" : up.map((x) => x.name).slice(0, 5).join(", ")) + (sn ? " · " + sn : ""), runUrl());
  }
  // Favoriten: nur Wechsel melden (gut → Problem, Problem → gut); Offline-Geräte meldet schon „Gerät offline“, falls aktiv
  const fs0 = st.fav || null; st.fav = {};
  (favs || []).forEach((f) => { st.fav[f.k + ":" + f.id] = f.prob; });
  if (!NOTIFY.includes("nofav") && fs0) for (const f of favs || []) {
    const was = fs0[f.k + ":" + f.id]; if (was == null || was === f.prob) continue;
    const nm = ANON ? (f.k === "d" ? ty(f) : "Client") : f.name, link = f.k === "d" ? wLink("device", nm, null, f.id) : wLink("client", nm, null, f.id);
    if (f.prob === "off" && f.k === "d" && NOTIFY.includes("dev")) continue;
    const P = {
      off: f.k === "d" ? [en ? "is offline" : "ist offline", en ? `Unreachable since ${hm(f.seen)}${at}.` : `Seit ${hm(f.seen)} nicht erreichbar${at}.`] : [en ? "disconnected" : "nicht mehr verbunden", en ? `No longer in the client list${at}.` : `Nicht mehr in der Client-Liste${at}.`],
      util: [en ? "heavily utilized" : "stark ausgelastet", (en ? "Channel utilization up to " : "Kanalauslastung bis ") + f.umax + " %" + at + "."],
      weak: [en ? "weak signal" : "schwaches Signal", (f.rssi != null ? f.rssi + " dBm" : "SNR " + f.snr + " dB") + (ANON ? "" : " · " + f.ap) + at],
      fail: [en ? "connection failed" : "Verbindung fehlgeschlagen", (f.fail || "") + at],
    };
    if (f.prob) await sendNote("⭐ " + nm + " " + P[f.prob][0], P[f.prob][1], link);
    else await sendNote("⭐ " + nm + (en ? " OK again" : " wieder in Ordnung"), f.k === "d" ? (en ? "Online again" : "Wieder online") + at + "." : (en ? "Connected again" : "Wieder verbunden") + (ANON || !f.ap ? "" : " · " + f.ap) + at + ".", link);
  }
  st.on = {}; dl.forEach((x) => { st.on[x.id] = x.on; });
  // neue, bisher nicht gesehene Clients (gebündelt, höchstens alle 15 Minuten)
  const known = new Set(st.known), fresh = cls.filter((c) => c.mac && !known.has(c.mac));
  fresh.forEach((c) => known.add(c.mac));
  if (NOTIFY.includes("cli")) {
    if (!first && st.known.length) st.pend = st.pend.concat(fresh).slice(-50);
    if (st.pend.length && Date.now() - st.lastCli >= 15 * 60e3) {
      const l = st.pend;
      if (l.length === 1) await sendNote(en ? "🆕 New client" + (ANON ? "" : ": " + l[0].name) : "🆕 Neuer Client" + (ANON ? "" : ": " + l[0].name), (ANON ? "" : l[0].info) + (sn ? (ANON ? "" : " · ") + sn : ""), wLink("client", ANON ? "Client" : l[0].name, null, l[0].mac));
      else await sendNote(en ? `🆕 ${l.length} new clients` : `🆕 ${l.length} neue Clients`, (ANON ? (en ? "Previously unknown devices on the network." : "Bisher unbekannte Geräte im Netz.") : l.map((c) => c.name).slice(0, 4).join(", ") + (l.length > 4 ? " …" : "") + (sn ? " · " + sn : "")), wLink("clients", "Clients"));
      st.pend = []; st.lastCli = Date.now();
    }
  } else st.pend = [];
  st.known = [...known].slice(-20000);
  try { fm.writeString(notifPath(), JSON.stringify(st)); } catch (e) {}
}
// Signalqualität: RSSI, wenn Central es liefert, sonst SNR (gut ab 25 dB, schwach unter 15 dB)
function sigOf(c) { return c.rssi != null ? (c.rssi >= -67 ? "good" : c.rssi >= -75 ? "fair" : "poor") : c.snr != null ? (c.snr >= 25 ? "good" : c.snr >= 15 ? "fair" : "poor") : ""; }
async function loadSite() {
  const S = CONFIG.SITE_ID, l = await realAlarms((await sitesRaw()).map(siteN)), me = l.find((x) => x.id === S);
  if (me || siteInfo.id !== S) siteInfo = { id: S, name: me ? me.name : S, org: orgName() };
  return l;
}
// Große Netze: im Hintergrund nur das Nötigste abfragen, Einzelheiten erst beim Öffnen
const cntDev = (t) => cache.devs.filter((d) => d.type === t && d.on).length, LEAN = () => cntDev("switch") > 4 || cntDev("ap") > 8;
const refSec = () => Math.max(60, CONFIG.REFRESH_SEC) * (LEAN() && !DEMO ? 1.5 : 1);
async function loadOverview() {
  const S = CONFIG.SITE_ID, warn = [];
  const soft = (p, label) => p.catch((e) => { warn.push(`${label}: ${e.message}`); return null; });
  const sitesP = soft(loadSite(), "Sites");
  await loadDevs(S, warn);   // zuerst: Clients und Events verweisen auf die Geräte
  const clients = await soft(loadClients(S), "Clients");
  const [ev, alarms, sites] = await Promise.all([soft(loadEvents(24, "SITE", S, S), "Events"), soft(loadAlarms(S, 24), "Alarme"), sitesP]);
  const ins = await siteInsights(S).catch(() => []);   // fehlen Insights, bleibt der Abschnitt weg
  if (siteInfo.id !== S) siteInfo = { id: S, name: S, org: orgName() };
  if (ev) await nameClients(ev.list.filter((e) => e.cli && e.tone === "bad").concat(ev.list.filter((e) => e.cli)));
  cache.t = Date.now();

  // Geräte
  const dl = cache.devs.map(devN);
  const cnt = (t) => { const l = dl.filter((d) => d.type === t); return { on: l.filter((d) => d.on).length, total: l.length, unk: l.filter((d) => d.on == null).length }; };
  const mOff = [].concat(...cache.devs.map((d) => mateOff(d).map((m) => ({ id: d.id, name: d.name + (LANG === "en" ? " · stack member" : " · Stack-Mitglied"), type: "switch", model: m.model || "", on: false, seen: m.seen || 0 }))));
  let offline = dl.filter((d) => d.on === false).concat(mOff).sort((a, b) => b.seen - a.seen);
  const aps = dl.filter((d) => d.type === "ap").map((n) => ({ id: n.id, name: n.name, on: n.on, clients: n.clients || 0, umax: n.umax, seen: n.seen, rad: ((devById(n.id) || {}).radios || []).map((r) => ({ b: r.band, ch: r.ch, off: r.off, u: r.util.all != null ? Math.round(r.util.all) : null })) })).sort((x, y) => (x.on - y.on) || (y.clients - x.clients) || x.name.localeCompare(y.name));
  const sws = dl.filter((d) => d.type === "switch").map((n) => ({ id: n.id, name: n.name, on: n.on, model: n.model, ip: n.ip, up: n.up, seen: n.seen, wired: clients ? clients.filter((c) => c.wired && c.apId === n.id).length : null }));

  // Clients
  const cl = (clients || []).filter((c) => !c.wired), wiredN = clients ? clients.length - cl.length : null;
  const bands = { "24": 0, "5": 0, "6": 0 }, sig = { good: 0, fair: 0, poor: 0 }, count = (f) => { const m = {}; cl.forEach((c) => { const k = f(c); if (k) m[k] = (m[k] || 0) + 1; }); return Object.entries(m).map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n); };
  cl.forEach((c) => { if (bands[c.band] != null) bands[c.band]++; const s = sigOf(c); if (s) sig[s]++; });

  // Events der letzten 24 h
  const evs = ev ? ev.list : [], cev = evs.filter((x) => x.cli), fails = cev.filter((x) => x.tone === "bad"), ft = {};
  fails.forEach((f) => { const x = (ft[f.type] = ft[f.type] || { type: f.type, label: f.label, n: 0, macs: new Set() }); x.n++; x.macs.add(f.mac); });
  const onboarding = {
    total: ev ? cev.length : null, all: ev ? ev.total : 0, sample: evs.length, fails: fails.length, dev: evs.length - cev.length, clients: new Set(fails.map((f) => f.mac)).size,
    top: Object.values(ft).sort((a, b) => b.n - a.n).slice(0, 6).map((x) => ({ type: x.type, label: x.label, n: x.n, c: x.macs.size })), latest: fails.slice(0, 6),
  };
  const open = (alarms || []).filter((a) => !a.acked), nOpen = open.length, oth = await otherDevs(S).catch(() => ({ n: 0, list: [] }));
  if (sites) { const me = sites.find((x) => x.id === S); if (me) { if (alarms) { me.alarms = nOpen; me.crit = open.filter((a) => a.sev === "critical").length; } if (oth.n > 0 || cnt("bridge").total) me.mix = [[dl.filter((d) => d.type === "ap").length, "AP", "APs"], [dl.filter((d) => d.type === "switch").length, "Switch", "Switches"], [dl.filter((d) => d.type === "gateway").length, "Gateway", "Gateways"], [dl.filter((d) => d.type === "bridge").length, "5G Bridge", "5G Bridges"], [oth.n, "weiteres Gerät", "weitere Geräte"]].filter((x) => x[0]).map((x) => x[0] + " " + (x[0] === 1 ? x[1] : x[2])).join(", "); } }
  offline = offline.concat(oth.list.filter((x) => x.on === false).map((x) => ({ id: "", name: x.nb, type: "", model: [x.kind, x.model].filter(Boolean).join(" · "), seen: 0 })));   // Geräte nur aus dem Inventar
  { const all = knownAll(); offline.forEach((x) => (x.kn = [kExp("Gerät offline", knownOf(all, offKey(x), { t: x.seen || 0 }))].filter(Boolean))); }
  // Zeitleiste der Übersicht: je halbe Stunde Anzahl und schwerste Stufe (0 neutral, 1 gut, 2 Warnung, 3 Fehler)
  const tN = 48, tT1 = Date.now(), tT0 = tT1 - 864e5, tBin = (l, t, lv) => { const m = {}; l.forEach((x) => { const i = Math.floor(((t(x) - tT0) / 864e5) * tN); if (i < 0 || i >= tN) return; const b = (m[i] = m[i] || [i, 0, 0]); b[1]++; lv(b, x); }); return Object.values(m); }, tMax = (f) => (b, x) => (b[2] = Math.max(b[2], f(x)));
  const tl = { t0: tT0, t1: tT1, n: tN, a: alarms ? tBin(alarms, (a) => a.t, tMax((a) => (a.sev === "critical" ? 3 : a.sev === "warn" ? 2 : 0))) : null, d: ev ? tBin(evs.filter((x) => !x.cli), (e) => e.t, tMax((e) => (e.tone === "bad" ? 3 : e.tone === "good" ? 1 : 2))) : null,
    c: ev ? tBin(cev, (e) => e.t, (b, e) => (b[2] += e.tone === "bad" ? 1 : 0)) : null, f: airTl(tT0, tN), since: evs.length >= 1000 && evs[evs.length - 1].t > tT0 + 18e5 ? evs[evs.length - 1].t : 0 };
  const many = evs.length >= 1000 && !!tl.since; if (many) { evnC.want = 24; const o = evnTl(24, tT0, tT1, tN, evs); if (o) Object.assign(tl, o); }
  const favs = favStatus(cev), hist = historyAdd(clients ? cl.length : null, wiredN);
  try { if (clients) await notifyCheck(dl.filter((d) => d.on != null).concat(...cache.devs.map((d) => (d.mates || []).map((m) => ({ id: m.id, name: d.name + " (" + (LANG === "en" ? "stack member" : "Stack-Mitglied") + ")", type: "switch", on: m.on, seen: m.seen })))), clients.map((c) => ({ mac: c.mac, name: c.name, info: [c.mfr, c.wired ? "LAN" : c.ssid].filter(Boolean).join(" · ") })), favs); } catch (e) { console.log("Benachrichtigungen: " + e.message); }
  const sl = sites ? sites.map((x) => Object.assign(x, siteLevel(x))) : null;
  if (sl) sl.sort((a, b) => b.L - a.L || a.name.localeCompare(b.name));
  return {
    site: siteInfo.name, org: siteInfo.org, t: Date.now(), refresh: refSec(), calls: apiCalls, favs, favKeys: favList().map((f) => f.k + ":" + f.id),
    kpi: { ap: cnt("ap"), sw: cnt("switch"), gw: cnt("gateway"), br: cnt("bridge"), wifi: clients ? cl.length : null, wired: wiredN, alarms: alarms ? nOpen : null, crit: open.filter((a) => a.sev === "critical").length, fails: onboarding.fails, rf: rfSummary(cache.devs), sites: sl ? { ok: sl.filter((x) => !x.L).length, total: sl.length, crit: sl.filter((x) => x.L === 2).length } : null },
    cur: S, bands, ssids: count((c) => c.ssid), sig, oses: count((c) => c.os), aps, sws, offline, alarms: alarms ? alarms.slice(0, 20) : [], alH: (alarms || []).filter((a) => a.hand && a.acked).slice(0, 20), onboarding, hist, warn, sites: sl ? sl.slice(0, 12) : null, topo: topoLast(), tl, apps: appsLast(), fw: fwLast(), lic: subLast(), evn: many ? evnUi(24) : null, ports: portLast(), gws: dl.filter((d) => d.type === "gateway").map((n) => ({ id: n.id, name: n.name, on: n.on, seen: n.seen })), brs: dl.filter((d) => d.type === "bridge").map((n) => ({ id: n.id, name: n.name, on: n.on, seen: n.seen })), oths: oth.list.slice(0, 20).map((x) => ({ id: x.id, nb: x.nb, kind: x.kind, model: x.model, on: x.on })), ins: ins.slice(0, 6), insN: ins.length,
  };
}
function rfSummary(devs) {
  const act = [].concat(...devs.map((d) => d.radios)).filter((r) => !r.off && r.util.all != null);
  if (!act.length) return null;
  const w = act.reduce((a, r) => (r.util.all > a.util.all ? r : a), act[0]);
  return { avg: Math.round(act.reduce((s, r) => s + r.util.all, 0) / act.length), max: Math.round(w.util.all), maxAp: w.ap, busy: act.filter((r) => r.util.all >= 50).length, radios: act.length };
}
// Ampel je Site: rot = kritischer Alarm, Gerät offline oder Zustand „Poor“, gelb = offener Alarm, „Fair“ oder Funk ab 50 %
function siteLevel(x) {
  const iss = []; let L = 0;
  const add = (l, t) => { iss.push([t, l]); L = Math.max(L, l); };
  const off = (x.ap || 0) - (x.apOn || 0) + (x.sw || 0) - (x.swOn || 0) + (x.gw || 0) - (x.gwOn || 0);
  if (off) add(2, off === 1 ? "1 Gerät offline" : off + " Geräte offline");
  if (x.crit) add(2, x.crit === 1 ? "1 kritischer Alarm" : x.crit + " kritische Alarme"); else if (x.alarms) add(1, x.alarms === 1 ? "1 offener Alarm" : x.alarms + " offene Alarme");
  if (x.health === "c") add(2, "Zustand schlecht" + (x.reasons.length ? ": " + x.reasons.slice(0, 2).join(", ") : "")); else if (x.health === "w") add(1, "Zustand mittel" + (x.reasons.length ? ": " + x.reasons.slice(0, 2).join(", ") : ""));
  if (!L && x.reasons.length) add(1, x.reasons.slice(0, 2).join(", "));   // z. B. „Device Offline“, obwohl der Zustand insgesamt gut ist
  if (x.util && x.util.max >= 50) add(x.util.max >= 70 ? 2 : 1, "Funk max " + x.util.max + " %");
  return { L, iss };
}

// ------------------------- Detailansichten ---------------------------
async function devsReady() { if (!cache.devs.length) await loadDevs(CONFIG.SITE_ID).catch(() => []); }
async function viewClients() {
  const S = CONFIG.SITE_ID; await devsReady();
  const [l, ev, fc] = await Promise.all([loadClients(S), loadEvents(24, "SITE", S, S).catch(() => null), failedClients(S)]);
  let fails = null;
  if (ev) { fails = await nameClients(ev.list.filter((e) => e.cli && e.tone === "bad")); }
  const have = new Set((fails || []).map((e) => e.mac));
  fc.filter((c) => !have.has(c.mac)).forEach((c) => (fails = fails || []).push({ cli: true, t: c.seen, type: "STATUS_FAILED", label: "Central meldet: Verbindung fehlgeschlagen", tone: "bad", text: "", mac: c.mac, cname: c.name, ap: c.ap, apId: c.apId, ssid: c.ssid, band: c.band, rc: null, raw: null }));
  return { list: l.filter((c) => !c.wired), wired: l.filter((c) => c.wired), fails };
}
async function viewClient(mac, span) {
  await devsReady();
  const m = rawMac(mac), raw = await clientDetail(m).catch(() => null), L = cliByMac(m);
  let c = raw && raw.macAddress ? cliN(raw) : L || { mac: m, name: cliNameOf(m), on: false };
  if (!c.named && names[m]) c.name = names[m]; if (c.snr == null && L) { c.snr = L.snr; c.rssi = L.rssi; }
  const sid = c.siteId || CONFIG.SITE_ID, h = span === "7d" ? 168 : 24, t1 = Date.now() - 5000;
  const [ev, tr0, apps, traf] = await Promise.all([
    loadEvents(h, c.wired ? "WIRED_CLIENT" : "WIRELESS_CLIENT", fmtMac(m), sid).catch((e) => ({ _err: e.message })),
    c.wired ? [] : cGet(`${NM}/clients/${encodeURIComponent(fmtMac(m))}/mobility-trail?site-id=${encodeURIComponent(sid)}&start-at=${encodeURIComponent(iso(t1 - h * 36e5))}&end-at=${encodeURIComponent(iso(t1))}&limit=100`).then(items).catch(() => []),
    loadApps(sid, span, m).catch((e) => ({ _err: e.message })),
    clientTraf(m, raw, h).catch((e) => ({ pts: null, msg: e.message })),
  ]);
  let events = ev._err ? null : ev.list;
  if (events) {
    events = events.filter((e) => !e.mac || rawMac(e.mac) === m).filter((e) => e.mac || !events.some((x) => x.mac));   // nur Ereignisse dieses Clients
    events.forEach((e) => { e.cli = true; e.mac = m; e.cname = c.name; if (e.ap == null) { e.ap = e.dev || ""; e.apId = e.devId || null; } });
    // Wechsel zwischen Access Points aus dem mobility-trail, falls die Events keine Roamings enthalten
    if (!events.some((e) => /ROAM/.test(e.type))) tr0.forEach((r) => {
      const a = devByName(r.destinationAp) || devById(r.destinationAp); if (!r.destinationAp || r.destinationAp === r.sourceAp) return;
      events.push({ cli: true, t: ms(r.occurredAt), type: "CLIENT_ROAMED", label: "Roaming", tone: "good", text: [r.sourceAp, r.destinationAp].filter(Boolean).join(" → "), mac: m, cname: c.name, ap: a ? a.name : r.destinationAp, apId: a ? a.id : null, ssid: r.wlanName || "", band: bandOf(r.radioBand), rc: null, raw: null });
    });
    events.sort((a, b) => b.t - a.t);
  }
  return { span, c, connected: !!c.on, now: Date.now(), events, evErr: ev._err || "", apps: apps._err ? null : apps, appErr: apps._err || "", traf, path: await clientPath(c, events).catch(() => null) };
}
// Weg eines Clients ins Internet: Gerät, an dem er hängt, dann in der Topologie nach oben. Nutzt den letzten Stand der Topologie, sonst wird sie einmal geladen
async function clientPath(c, events) {
  const last = !c.apId && events ? events.find((e) => e.apId && devById(e.apId)) : null, d = devById(c.apId || (last && last.apId)); if (!d) return null;
  if (c.siteId && String(c.siteId) !== String(CONFIG.SITE_ID)) return null;
  let t = topoLast(); if (!t || !t.nodes.length) t = await Promise.race([topoLoad().catch(() => null), sleep(12000).then(() => null)]);
  const nodes = (t && t.nodes) || [], by = {}; nodes.forEach((n) => (by[n.id] = n));
  const nd = (n) => ({ id: n.id, type: n.type, name: n.name, nb: n.nb, mac: n.mac, model: n.model, on: n.on, h: n.h, dev: n.dev }), out = [], links = [], seen = new Set();
  let n = by[d.id] || Object.assign({ dev: true, h: "" }, devN(d));
  while (n && !seen.has(n.id) && out.length < 12) { seen.add(n.id); out.push(nd(n)); const l = n.p && t ? t.links[n.l] : null; if (!l) break; links.push({ me: (l.a === n.id ? l.ap : l.bp).slice(0, 1), ot: (l.a === n.id ? l.bp : l.ap).slice(0, 1), speed: l.speed, h: l.h, hr: l.hr || "", stp: l.stp }); n = by[n.p]; }
  if (links.length >= out.length) links.length = out.length - 1;
  const R = t && t.root, top = out[out.length - 1], rad = !c.wired && c.band ? d.radios.find((r) => r.band === c.band) : null, tn = R && by[R.id];
  return { noT: !nodes.length, nodes: out, links, root: R && R.id === top.id ? { how: R.how, port: R.port, ssid: tn && tn.upl ? tn.upl.ssid : "" } : null,
    ssid: c.ssid || (last && last.ssid) || "", band: c.band || (last && last.band) || "", ch: c.ch || (c.on && rad ? rad.ch : null), width: rad && (!c.ch || rad.ch === c.ch) ? rad.width : null, util: rad && !rad.off && rad.util.all != null ? Math.round(rad.util.all) : null };
}
async function viewDevices() { const list = (await loadDevs(CONFIG.SITE_ID)).map(devN), all = knownAll(), fw = fwBy(); list.forEach((x) => (x.kn = devKn(all, x, 0, fw.get(x.id)))); return { list, other: await otherDevs(CONFIG.SITE_ID).catch(() => null) }; }

// ---------- Switch-Ports ----------
function speedOf(v) {   // Mbit/s; Central liefert je nach Switch Mbit/s, bit/s oder Text wie „10G“
  const s = String(v == null ? "" : v).toUpperCase().replace(/^SPEED_/, ""), n = num((s.match(/[\d.]+/) || [])[0]); if (!n) return null;
  return /\dG/.test(s.replace(/\s/g, "")) ? n * 1000 : n >= 1e6 ? n / 1e6 : n;
}
// VLAN-Angaben als Bereiche: Zahlen, Texte wie „10,20-30“ oder „all“
function vlanSet(l) {
  const a = []; [].concat(l == null ? [] : l).forEach((x) => String(x && typeof x === "object" ? pick(x, "id", "vlanId") : x).split(/[,;\s]+/).forEach((s) => { if (/^all$/i.test(s)) a.push([1, 4094]); const m = s.match(/^(\d+)(?:[-–](\d+))?$/); if (m && +m[1] > 0) a.push([+m[1], Math.max(+m[1], +(m[2] || m[1]))]); }));
  const out = []; a.sort((x, y) => x[0] - y[0]).forEach((r) => { const z = out[out.length - 1]; if (z && r[0] <= z[1] + 1) z[1] = Math.max(z[1], r[1]); else out.push(r); });
  return out;
}
const vlanTxt = (r) => r.map((x) => (x[0] === 1 && x[1] >= 4094 ? "alle" : x[0] === x[1] ? x[0] : x[0] + "–" + x[1])).join(", ");
function portCmp(a, b) { const x = String(a).split(/[/:]/), y = String(b).split(/[/:]/); for (let i = 0; i < Math.max(x.length, y.length); i++) { const p = x[i] || "", q = y[i] || "", d = (parseInt(p.replace(/\D/g, ""), 10) || 0) - (parseInt(q.replace(/\D/g, ""), 10) || 0), l = p.replace(/\d/g, "").localeCompare(q.replace(/\d/g, "")); if (l) return l; if (d) return d; } return 0; }
// Liefert der Port Strom? Je nach Switch meldet Central „Drawing Watts“ (CX 6100), „Delivering“ oder „Up“, sonst z. B. „Not Used“. „Enabled“ heißt nur, dass PoE eingeschaltet ist.
function poeState(st, cls, up) {
  st = String(st || "").trim();
  if (/^drawing|deliver|powering|powered|^(up|on|active)$/i.test(st)) return "on";
  return /^enabled?$/i.test(st) && up && /\d/.test(String(cls == null ? "" : cls)) ? "maybe" : "";
}
// PoE-Klasse des Ports: Klasse 0–8 legt Standard und höchste Leistung am Switch-Port fest (IEEE 802.3af/at/bt)
function poeClass(v) {
  const s = String(v == null ? "" : v).trim(); if (!s || /^(-+|n\/?a|none|unknown|not .*|null)$/i.test(s)) return { cls: "", std: "", max: null };
  const std = (s.match(/802\.3\s?(af|at|bt)/i) || [])[0] || "", m = s.replace(/802\.3\s?\w*/gi, "").match(/^\W*(?:class|klasse)?[\s_-]*([0-8])\b/i), c = m ? Number(m[1]) : null;
  return { cls: c != null ? String(c) : std ? "" : s, std: std ? std.toLowerCase().replace(/\s/g, "") : c == null ? "" : c < 4 ? "802.3af" : c === 4 ? "802.3at" : "802.3bt", max: c == null ? null : [15.4, 4, 7, 15.4, 30, 45, 60, 75, 90][c] };
}
// Womit läuft der Access Point? Central nennt den ausgehandelten Standard (802.3af/at/bt) oder „DC power“ bei einem Netzteil
async function apPower(id) {
  let a = await cGet(`${NM}/aps/${encodeURIComponent(id)}`); a = (a && (a.data || a.result || a.response)) || items(a)[0] || a || {};
  const s = String(a.negotiatedPower || "").trim(), m = s.match(/802\.3\s?(af|at|bt)/i);
  return { std: m ? "802.3" + m[1].toLowerCase() : "", dc: /\bdc\b|adapter/i.test(s), raw: /^-*$/.test(s) ? "" : s };
}
async function addPower(ports, max) {   // die Angabe des Access Points geht vor, sonst gilt der Standard aus der PoE-Klasse. Bei vielen nur fragen, wo er fehlt
  const l = ports.filter((p) => p.nbAp);
  await Promise.all((l.length > 8 ? l.filter((p) => !p.poeStd) : l).slice(0, max).map(async (p) => { const w = await apPower(p.nbId).catch(() => null); if (!w) return; if (w.std) { if (p.poeStd !== w.std) p.poeMax = null; p.poeStd = w.std; } if (w.dc) p.poeDc = true; }));
}
// Zeile aus „interface-poe“ zum Port: Central nennt den Port dort als name, id oder interfaceId, teils mit vorangestellter Seriennummer
function poeRow(rows, i) {
  const nm = String(i.name), ks = (r) => [r.name, r.interfaceId, r.interfaceName, r.portName, r.port, r.id].filter((x) => x != null && typeof x !== "object").map(String);
  return rows.find((r) => ks(r).some((k) => k === nm)) || rows.find((r) => ks(r).some((k) => k.length > nm.length && k.endsWith(nm) && !/[\d/:.]/.test(k[k.length - nm.length - 1]) || (i.id != null && k === String(i.id)))) || rows.find((r) => /^\d+$/.test(String(r.interfaceId || "")) && String(r.interfaceId) === String(i.index != null ? i.index : i.portIndex)) || null;
}
// Gesamtwerte des Switches (Verbrauch und Budget), bei Stacks je Mitglied
async function poeTotal(d) {
  let r = await cGet(`${NM}/switches/${swId(d.id)}`); r = (r && (r.data || r.result || r.response)) || items(r)[0] || r || {};
  const l = [].concat(r.switchTrends || []).concat([r]).filter((x) => x && typeof x === "object"), sum = (k) => { const v = l.map((x) => num(x[k])).filter((x) => x != null); return !v.length ? null : num(r[k]) != null ? num(r[k]) : v.reduce((s, x) => s + x, 0); };
  return { use: sum("poeConsumption"), max: sum("poeAvailable") };
}
// Kurzform der Ports für die kleine Switch-Ansicht auf der Übersicht. Sie kommt mit der Topologie, ohne eigene Abfrage
const portC = {}, apSsid = {};   // apSsid: Zahl der SSIDs je Access Point
const portLast = () => cache.devs.filter((d) => d.type === "switch" && portC[d.id] !== undefined).map((d) => ({ id: d.id, ports: portC[d.id] })).concat(cache.devs.filter((d) => apSsid[d.id]).map((d) => ({ id: d.id, ssids: apSsid[d.id] })));
// Mitglieder eines Stacks. Die Portnamen (Mitglied/Modul/Port) nennen sie sicher, Central ergänzt Seriennummer, Rolle, Modell und Zustand
const memOf = (id) => { const m = String(id).match(/^(\d+)\/\d+\/\d+$/); return m ? +m[1] : 1; };
const M_ROLE = { conductor: "Conductor", commander: "Conductor", master: "Conductor", standby: "Standby", member: "Member" };
async function stackMembers(d, ports) {
  const nos = new Set(ports.map((p) => memOf(p.id))); if (nos.size < 2) return null;
  let api = [];
  for (const id of [...new Set([swKey[d.id], d.id, d.stackId].filter(Boolean))]) {
    const r = await cGet(`${NM}/stack/${encodeURIComponent(id)}/members`).catch(() => null); if (!r) continue;
    const b = r.data || r.result || r.response || r; api = [r.members, b.members, b.stackMembers].find(Array.isArray) || items(r);
    if (api.length) break;
  }
  let sw = await cGet(`${NM}/switches/${swId(d.id)}`).catch(() => null); sw = (sw && (sw.data || sw.result || sw.response)) || items(sw)[0] || sw || {};
  const tr = [].concat(sw.switchTrends || []).filter((x) => x && typeof x === "object"), M = {};
  nos.forEach((no) => (M[no] = { no, on: d.on, role: "", model: "", serial: "", mac: "", up: 0, cpu: null, mem: null, temp: null, use: null, max: null, why: "" }));
  api.forEach((x) => {
    const no = num(pick(x, "stackMemberId", "memberId", "memberNumber", "stackMemberNumber", "id")); if (!(no >= 1 && no <= 32) || no % 1) return;
    const m = (M[no] = M[no] || { no, on: false, cpu: null, mem: null, temp: null, use: null, max: null }), role = String(pick(x, "switchRole", "stackRole", "role") || "").replace(/^STACK_ROLE_/i, ""), st = pick(x, "status", "operStatus"), sn = String(pick(x, "serialNumber", "serial") || ""), t = tr.find((y) => sn && String(pick(y, "serial", "serialNumber")) === sn) || {}, up = num(x.uptimeInMillis), rs = (v) => { const n = rnd(v); return n; };
    Object.assign(m, { role: M_ROLE[role.toLowerCase()] || role, model: x.model || x.partNumber || "", serial: sn, mac: rawMac(pick(x, "macAddress", "mac")), up: up != null ? Math.round(up / 1000) : 0, cpu: rs(pick(x, "cpuUtilization") || t.cpuUtilization), mem: rs(pick(x, "memoryUtilization") || t.memoryUtilization), temp: rs(t.systemTemperature), use: num(t.poeConsumption), max: num(t.poeAvailable), why: [].concat(x.healthReasons || x.healthReason || x.recommendation || []).filter((v) => typeof v === "string" && v).join(", ") });
    if (st != null) m.on = isOn(st);
  });
  return Object.values(M).sort((a, b) => a.no - b.no);
}
// Abfragen zu einem Switch gelten der Seriennummer, bei einem Stack der Stack-ID oder der Seriennummer des Conductors. Steht in der
// Liste eine andere, etwa die eines Mitglieds, antwortet Central mit 404. Dann die übrigen Kennungen probieren und die passende merken
const swKey = {}, swMiss = {};
const swId = (id) => encodeURIComponent(swKey[id] || id);
async function swResolve(d) {
  if (swMiss[d.id] && Date.now() - swMiss[d.id].t < 600e3 && swMiss[d.id].t >= freshAt) return false;
  const tried = new Set([swKey[d.id] || d.id]), one = (r) => (r && (r.data || r.result || r.response)) || items(r)[0] || r || {}, un = [];
  const test = async (id) => {
    if (!id || tried.has(id)) return false; tried.add(id);
    const l = await cList(`${NM}/switches/${encodeURIComponent(id)}/interfaces?limit=1000`).catch((e) => { if (e.lim) throw e; return []; });
    if (!l.length) return false; swKey[d.id] = id; return true;
  };
  const all = async (l) => { for (const id of l) if (await test(id)) return true; return false; };
  const mates = cache.devs.filter((x) => x.type === "switch" && x.id !== d.id && d.stackId && x.stackId === d.stackId).sort((a, b) => /conductor|commander/i.test(b.role) - /conductor|commander/i.test(a.role));
  if (await all([d.id].concat(d.alt || [], mates.map((x) => x.id)))) return true;
  const det = one(await cGet(`${NM}/switches/${encodeURIComponent(d.id)}`).catch(() => null));
  if (await all(altIds(det, d.id))) return true;
  for (const id of [d.id, d.stackId, det.stackId].filter((x, i, l) => x && l.indexOf(x) === i)) {   // Mitglieder: Conductor zuerst
    const r = await cGet(`${NM}/stack/${encodeURIComponent(id)}/members`).catch(() => null), b = r && (r.data || r.result || r.response || r), l = r ? [r.members, b.members, b.stackMembers].find(Array.isArray) || items(r) : [];
    un.push(...l.slice().sort((x, y) => /conductor|commander|master/i.test(pick(y, "switchRole", "stackRole", "role")) - /conductor|commander|master/i.test(pick(x, "switchRole", "stackRole", "role"))).map((x) => String(pick(x, "serialNumber", "serial") || "")));
    if (l.length) break;
  }
  const T = topoParse(await cGet(`${NM}/topology/${encodeURIComponent(CONFIG.SITE_ID)}`).catch(() => null)).devs.filter((x) => [x.serial, x.serialNumber, x.id].includes(d.id) || (d.stackId && x.stackId === d.stackId) || (d.mac && rawMac(pick(x, "mac", "macAddress")) === d.mac));
  if (await all(un.concat(...T.map((x) => [x.stackId, x.serial, x.serialNumber, x.id].filter(Boolean).map(String))))) return true;
  delete swKey[d.id]; swMiss[d.id] = { t: Date.now(), n: [...tried].filter(Boolean).length }; return false;
}
async function loadPorts(d, full, lite) {
  try { const r = await swPorts(d, full, lite); if (r.ports.length || !(d.stackId || d.role)) return r; if (!(await swResolve(d))) return r; }
  catch (e) {
    if (!/\b404\b/.test(e.message)) throw e;
    if (!(await swResolve(d))) throw new Error(`Central liefert zu diesem Switch keine Ports (404). Geprüfte Kennungen: ${(swMiss[d.id] || { n: 1 }).n}`);
  }
  return swPorts(d, full, lite);
}
// Ports, die die Mitglieder eines Stacks verbinden (VSF). Central meldet sie als Uplink. Sicher sind sie, wenn Central VSF nennt oder die
// Gegenstelle der eigene Stack ist. Sonst: Uplink ohne LLDP-Nachbar und ohne LAG, sofern jedes Mitglied so einen aktiven Port hat und es
// daneben einen Uplink mit bekannter Gegenstelle gibt. real(id): Die Topologie kennt an diesem Port eine Verbindung
function vsfPorts(ports, real) {
  const mem = new Set(ports.map((p) => memOf(p.id))), out = new Set(ports.filter((p) => p.vsf).map((p) => p.id)); if (mem.size < 2) return new Set();
  const up = ports.filter((p) => p.upl && !out.has(p.id)), known = (p) => !!(p.nb || p.lag || p.k || real(p.id)), c = up.filter((p) => !known(p));
  if (up.some(known) && [...mem].every((m) => c.some((p) => p.up && memOf(p.id) === m) || [...out].some((id) => memOf(id) === m))) c.forEach((p) => out.add(p.id));
  return out;
}
// Hinweise des Switches kommen als Kürzel wie SWITCH_INTF_TRANSCEIVER_…; daraus wird ein lesbarer Satz. Unbekannte Wörter bleiben englisch stehen
const EC_SUBJ = [["ACCESS_PORT", "Access-Port", "Access port"], ["TRUNK_PORT", "Trunk-Port", "Trunk port"], ["UPLINK_PORT", "Uplink-Port", "Uplink port"], ["TRANSCEIVER", "Transceiver", "Transceiver"], ["UPLINK", "Uplink", "Uplink"], ["POE", "PoE", "PoE"], ["LAG", "LAG", "LAG"], ["VSF", "Stack-Verbindung", "Stack link"], ["LINK", "Verbindung", "Link"], ["PORT", "Port", "Port"]];
const EC_WHAT = [[/(?:LINK_)?FLAP/, "Verbindung bricht wiederholt ab", "link keeps dropping"], [/UNSUPPORT|NOT_SUPPORTED/, "nicht unterstützt", "not supported"], [/INCOMPAT/, "nicht kompatibel", "incompatible"], [/NOT_PRESENT|ABSENT|MISSING|REMOVED/, "nicht vorhanden", "not present"], [/UNKNOWN|UNRECOGNI[SZ]ED|UNIDENTIFIED/, "nicht erkannt", "not recognised"], [/HALF_?DUPLEX/, "läuft nur im Halbduplex", "running at half duplex"], [/DUPLEX/, "Duplex passt nicht zusammen", "duplex mismatch"], [/(?:LOW|BELOW|REDUCED|DEGRADED|SUB_?OPTIMAL)_?.*SPEED|SPEED_?.*(?:LOW|BELOW|REDUCED|DEGRADED|SUB_?OPTIMAL)/, "Geschwindigkeit zu niedrig", "speed too low"], [/SPEED.*MISMATCH/, "Geschwindigkeit passt nicht zusammen", "speed mismatch"], [/MTU/, "MTU passt nicht zusammen", "MTU mismatch"], [/VLAN.*MISMATCH/, "VLAN passt nicht zusammen", "VLAN mismatch"], [/LOOP/, "Schleife erkannt", "loop detected"], [/BPDU/, "durch BPDU-Schutz gesperrt", "blocked by BPDU guard"], [/STP|SPANNING/, "durch STP blockiert", "blocked by STP"], [/TEMP(?:ERATURE|_|$)/, "Temperatur auffällig", "temperature out of range"], [/(?:RX|RECEIVE).*POWER|POWER.*(?:RX|RECEIVE)/, "Empfangsleistung auffällig", "receive power out of range"], [/(?:TX|TRANSMIT).*POWER|POWER.*(?:TX|TRANSMIT)/, "Sendeleistung auffällig", "transmit power out of range"], [/VOLT/, "Spannung auffällig", "voltage out of range"], [/DENIED/, "verweigert", "denied"], [/CRC/, "CRC-Fehler", "CRC errors"], [/ERR(?:OR)?_?DISABLED/, "wegen eines Fehlers abgeschaltet", "disabled because of an error"], [/ADMIN/, "von Hand abgeschaltet", "administratively disabled"], [/DISABLED/, "abgeschaltet", "disabled"], [/FAULT|FAIL/, "Störung", "fault"], [/(?:^|_)(?:DOWN|INACTIVE)(?:_|$)/, "keine Verbindung", "no link"], [/ERROR/, "Fehler", "errors"]];
function errTx(v) {
  const s = String(v).trim(); if (!/^[A-Z][A-Z0-9]*(_[A-Z0-9]+)+$/.test(s)) return s;
  const en = LANG === "en" ? 2 : 1; let r = s.replace(/^(?:SWITCH|SW|AOS_?CX)_/, "").replace(/^(?:INTF|INTERFACE|IF)_/, "").replace(/_?(?:REASON|STATUS)$/, "");
  const a = EC_SUBJ.find((x) => r === x[0] || r.startsWith(x[0] + "_")), t = a ? r.slice(a[0].length + 1) : r, w = EC_WHAT.find((x) => x[0].test(t)), rest = t.replace(/_/g, " ").toLowerCase();
  return (a ? a[en] + (t ? ": " : "") : "") + (w ? w[en] : rest) || s;
}
async function swPorts(d, full, lite) {   // full: mit Gesamtwerten für PoE. lite: ohne Watt je Port, spart eine Abfrage
  const u = `${NM}/switches/${swId(d.id)}`;
  let poeErr = ""; let [ifs, poe, tot] = await Promise.all([cList(`${u}/interfaces?limit=1000`), lite ? [] : cGet(`${u}/interface-poe`).then(items).catch((e) => { poeErr = e.message; return []; }), full === true ? poeTotal(d).catch(() => null) : null]);
  if (full === "sum" && !poe.length && ifs.some((i) => i.poeStatus || i.poeClass)) tot = await poeTotal(d).catch(() => null);   // Gesamtwerte nur, wenn die Angaben je Port fehlen
  const pw = {}; if (poe.length) ifs.forEach((i) => { const r = poeRow(poe, i), w = r && num(pick(r, "powerDrawnInWatts", "powerDrawn", "powerConsumed", "power")); if (w != null) pw[i.name] = Math.round(w * 10) / 10; });
  const mb = tot && tot.max ? tot.max : poe.length ? num(pick(poe[0], "poeBudget", "availablePower", "totalPower")) : null;
  const ports = ifs.filter((i) => i.name && !/^(vlan|loopback|mgmt|management|lag|tunnel)/i.test(String(i.type || "")) && !/^(vlan|loopback|mgmt|lag|tunnel)/i.test(i.name)).map((i) => {
    const up = isOn(pick(i, "operStatus", "status")), ns = String(i.neighbourSerial || ""), nd = devById(ns) || devByMac(i.neighbourMac) || devByName(i.neighbour), pc = poeClass(i.poeClass), ps = poeState(i.poeStatus, i.poeClass, up), on = ps === "on" || (ps === "maybe" && pw[i.name] == null), mode = String(i.vlanMode || "").replace(/_/g, " ").toLowerCase();
    const vr = vlanSet(i.allowedVlanIds && i.allowedVlanIds.length ? i.allowedVlanIds : pick(i, "allowedVlans", "allowedVlan")), allowed = vlanTxt(vr), nat = String(pick(i, "nativeVlan", "accessVlan") || "");
    return {
      sw: d.name, swId: d.id, id: String(i.name), up, disabled: /down|disabled/i.test(String(i.adminStatus || "")), speed: up ? speedOf(i.speed) : null, duplex: /half/i.test(String(i.duplex || "")) && up ? false : true, uplink: i.uplink === true || /^(true|yes)$/i.test(String(i.uplink || "")),
      sfp: /sfp|fib|qsfp|lc\b/i.test(String(i.connector || "")), usage: [mode, nat ? "VLAN " + nat : ""].filter(Boolean).join(" · "), vlanMode: mode, nat, allowed, vr, desc: i.description || i.alias || "",
      poeOn: on || pw[i.name] > 0, poe: pw[i.name] != null ? pw[i.name] : null, poeAp: nd && nd.type === "ap" && nd.on && nd.watt > 0 ? nd.watt : null, poeSt: String(i.poeStatus || ""), poeCls: pc.cls, poeStd: pc.std, poeMax: pc.max, nbAp: !!(nd && nd.type === "ap" && nd.on), poeDc: false,
      err: [i.errorReason].concat(Array.isArray(i.portError) ? i.portError : i.portError || []).filter((x) => x && !/^(none|no error|ok)$/i.test(String(x))).map((x) => (typeof x === "string" ? x : JSON.stringify(x))).filter((x, k, l) => l.indexOf(x) === k),
      nb: i.neighbour || "", nbName: i.neighbour || (nd ? nd.name : ""), nbPort: i.neighbourPort || "", nbIp: i.neighbourIp || "", nbMac: i.neighbourMac ? fmtMac(i.neighbourMac) : "", nbKind: [i.neighbourFamily, i.neighbourFunction].filter(Boolean).join(" · "), nbId: nd ? nd.id : null, nbSerial: ns,
      vsf: (!!nd && nd.id === d.id) || (i.neighbour && i.neighbour === d.name) || ["type", "subType", "portType", "vlanMode", "usage", "role", "mode", "lag"].some((k) => typeof i[k] === "string" && /vsf|stack/i.test(i[k])),
      lag: i.lag && typeof i.lag !== "object" ? String(i.lag) : "", mtu: i.mtu || "", xcvr: pick(i, "transceiverModel", "transceiverType") || "", conn: i.connector || "", flaps: 0, wired: cache.clients.filter((c) => c.wired && c.apId === d.id && c.port === i.name).length,
    };
  }).sort((a, b) => portCmp(a.id, b.id));
  ports.forEach((p) => { p.errRaw = p.err.filter((x) => errTx(x) !== x).join(", "); p.err = [...new Set(p.err.map(errTx))].join(", "); });
  const lk = authLinks(), vs = vsfPorts(ports.map((p) => ({ id: p.id, up: p.up, upl: p.uplink, nb: p.nbName || p.nbMac, lag: p.lag, vsf: p.vsf })), (id) => lk.has(d.id + "|" + id)); ports.forEach((p) => { p.vsf = vs.has(p.id); if (p.vsf) p.uplink = false; });
  portC[d.id] = ports.map((p) => ({ id: p.id, up: p.up, sfp: p.sfp, dis: p.disabled, err: !!p.err || !p.duplex, poe: p.poeOn, upl: p.uplink }));
  if (full === true) await addPower(ports, 24);
  const draw = Object.values(pw).reduce((s, x) => s + x, 0);
  const use = draw || (tot && tot.use) || 0, st = {}; ports.forEach((p) => { if (p.poeSt) st[p.poeSt] = (st[p.poeSt] || 0) + 1; });
  const cl = [...new Set(ifs.filter((i) => ports.some((p) => p.poeOn && p.id === String(i.name))).map((i) => String(i.poeClass || "")).filter(Boolean))].join(", ");
  return { ports, poe: Object.keys(pw).length || (tot && (tot.use != null && (tot.max || tot.use))) ? { max: mb, draw: Math.round(use * 10) / 10 } : null, info: { st, cl, rows: poe.length, hit: Object.keys(pw).length, err: poeErr, use: tot ? tot.use : null, max: tot ? tot.max : null } };
}
async function viewSwitches() {
  const S = CONFIG.SITE_ID; await loadDevs(S);
  const sl = cache.devs.filter((d) => d.type === "switch"), MAX = 20, ask0 = sl.filter((d) => d.on).slice(0, MAX), ports = [], res = {};
  const [ev] = await Promise.all([loadEvents(24, "SITE", S, S).catch(() => null)].concat(ask0.map(async (d) => { try { res[d.id] = await loadPorts(d, LEAN() ? "sum" : true); } catch (e) { res[d.id] = null; } })));
  ask0.forEach((d) => { if (res[d.id]) ports.push(...res[d.id].ports); });
  const fl = {}, flT = {}; if (ev) ev.list.filter((e) => !e.cli && e.port && e.devId && isPortDown(e)).forEach((e) => { const k = e.devId + "|" + e.port; fl[k] = (fl[k] || 0) + 1; flT[k] = Math.max(flT[k] || 0, e.t); });
  ports.forEach((p) => { const k = p.swId + "|" + p.id; p.flaps = fl[k] || 0; p.flapT = flT[k] || 0; });
  const list = sl.map((d) => {
    const mine = ports.filter((p) => p.swId === d.id);
    return { id: d.id, name: d.name, model: d.model, stk: stkOf(d), on: d.on, ip: d.ip, ver: d.ver, seen: d.seen, up: d.up, poe: res[d.id] ? res[d.id].poe : null, pinf: res[d.id] ? res[d.id].info : null, poeEst: res[d.id] && !(res[d.id].poe && res[d.id].poe.draw) ? Math.round(mine.reduce((s, p) => s + (p.poeOn && p.poe == null && p.poeAp ? p.poeAp : 0), 0) * 10) / 10 : 0, poePorts: mine.filter((p) => p.poeOn).length, ports: mine.length, portsUp: mine.filter((p) => p.up).length, errPorts: mine.filter((p) => p.err).length, flaps: mine.reduce((s, p) => s + p.flaps, 0), hd: mine.filter((p) => p.duplex === false).length };
  }).sort((a, b) => (a.on - b.on) || a.name.localeCompare(b.name));
  { const all = knownAll(), fw = fwBy(); list.forEach((x) => (x.kn = devKn(all, x, x.on && x.poe && x.poe.max ? x.poe.draw / x.poe.max : 0, fw.get(x.id)))); ports.forEach((p) => (p.kn = portKn(all, p, p.flaps))); }
  return { list, ports, portErr: ask0.length > 0 && !ports.length, flapErr: !ev, truncated: sl.filter((d) => d.on).length > MAX ? MAX : 0 };
}
async function devFind(id) {
  let d = devById(id); if (!d) { await loadDevs(CONFIG.SITE_ID); d = devById(id); }
  if (!d) throw new Error("Gerät nicht gefunden (an dieser Site)");
  return d;
}
const EV_CTX = { ap: "ACCESS_POINT", switch: "SWITCH", gateway: "GATEWAY", bridge: "BRIDGE" };
async function devEvents(d, span) {
  const l = await loadEvents(span === "7d" ? 168 : 24, EV_CTX[d.type], d.id, d.siteId || CONFIG.SITE_ID).then((r) => r.list).catch(() => null);
  const o = l && l.filter((e) => !e.cli).map((e) => Object.assign(e, { dev: d.name, devId: d.id }));
  if (o && l.length >= 1000) o.cut = l.reduce((a, e) => Math.min(a, e.t), Infinity);   // Liste gekürzt: davor ist nichts bekannt
  return o;
}
// Eine eigene Schnittstelle für 5G Bridges (Mobilfunk, Signal) beschreibt HPE nicht. Gezeigt wird, was Inventar und Geräteliste zum Gerät nennen
async function bridgeInfo(d) {
  const [a, b] = await Promise.all([siteInv(CONFIG.SITE_ID).catch(() => []), cList(`${NM}/devices?limit=20&filter=${cEnc(`serialNumber eq '${d.id}'`)}`).catch(() => [])]), me = (l) => l.find((x) => String(x.serialNumber || x.id) === d.id) || {};
  const o = Object.assign({}, me(a)); Object.entries(me(b)).forEach(([k, v]) => { if (v != null && v !== "") o[k] = v; });
  const x = devRaw(Object.assign({}, o, { status: d.status }), "bridge"); ["ip", "extIp", "ver", "up", "seen", "cpu", "mem", "reboot", "group", "mac", "model"].forEach((k) => { if (!d[k] && x[k]) d[k] = x[k]; });
  const skip = /^(id|type|serialNumber|deviceName|name|model|macAddress|status|siteId|siteName|ipv4|publicIpv4|publicIp|firmwareVersion|uptimeInMillis|cpuUtilization|memoryUtilization|lastSeenAt|lastRebootReason|deviceGroupName|scopeId|deviceType)$/;
  return Object.entries(o).filter(([k, v]) => !skip.test(k) && v != null && v !== "" && typeof v !== "object").map(([k, v]) => [k, /(At|Time)$/.test(k) && ms(v) ? { t: ms(v) } : String(v)]);
}
async function viewDevice(id, span) {
  await loadDevs(CONFIG.SITE_ID).catch(() => null);   // Zustand frisch holen (kurz zwischengespeichert)
  const d = await devFind(id), evP = devEvents(d, span);
  const base = { d: devN(d), span, cpu: d.cpu, mem: d.mem, extIp: d.extIp, watt: d.watt, reboot: d.reboot, group: d.group, role: d.role };
  if (d.type === "ap") Object.assign(base, await apDetail(d, span));
  else if (d.type === "switch") { await loadClients(CONFIG.SITE_ID).catch(() => null); const p = await loadPorts(d, true).catch((e) => ({ _err: e.message })); Object.assign(base, p._err ? { ports: [], portErr: p._err } : { ports: p.ports, poeTotal: p.poe ? p.poe.draw : 0, poeMax: p.poe ? p.poe.max : 0, members: await stackMembers(d, p.ports).catch(() => null) }); }
  else if (d.type === "bridge") { base.info = await bridgeInfo(d); base.d = devN(d); }
  { const all = knownAll(), pq = base.poeMax ? base.poeTotal / base.poeMax : 0; base.kn = devKn(all, base.d, pq, fwBy().get(d.id)); (base.ports || []).forEach((p) => (p.kn = portKn(all, p, 0))); }
  base.events = await evP; base.evFrom = (base.events && base.events.cut) || 0;
  return base;
}
async function apDetail(d, span) {
  const uhP = radTrends(d.radios.filter((r) => !r.off && r.num != null), span === "7d" ? 168 : 24);
  // Uplink: Die Topologie nennt den Switch, nur dieser wird gefragt. Kennt sie ihn nicht, in kleinen Netzen jeden Switch
  const uplink = async () => {
    let t = topoLast(); if (!t || !t.nodes.length) t = await Promise.race([topoLoad().catch(() => null), sleep(12000).then(() => null)]);
    const n = t && t.nodes.find((x) => x.id === d.id), l = n && n.p ? t.links[n.l] : null, s = l && devById(n.p), pn = l ? (l.a === d.id ? l.bp : l.ap)[0] : "";
    const ask = s && s.type === "switch" ? [s] : LEAN() ? [] : cache.devs.filter((x) => x.type === "switch" && x.on);
    return (await Promise.all(ask.map((x) => loadPorts(x).then((r) => r.ports.find((p) => p.nbSerial === d.id || (p.nb && p.nb === d.name) || (p.nbMac && rawMac(p.nbMac) === d.mac)) || r.ports.find((p) => x === s && p.id === pn)).catch(() => null)))).find(Boolean) || null;
  };
  const [cl, wl, up] = await Promise.all([loadClients(CONFIG.SITE_ID).catch(() => cache.clients), cGet(`${NM}/aps/${encodeURIComponent(d.id)}/wlans?limit=100`).then(items).catch(() => null), uplink().catch(() => null)]);
  const mine = cl.filter((c) => !c.wired && c.apId === d.id), per = {}; mine.forEach((c) => (per[c.ssid] = (per[c.ssid] || 0) + 1));
  let ssids = null;
  if (wl) {
    ssids = wl.filter((w) => !/disabled/i.test(String(w.status || ""))).map((w) => { const n = pick(w, "wlanName", "essid", "ssid") || "", b = String(w.band || ""); return { ssid: n, bands: /all/i.test(b) ? d.radios.map((r) => r.band) : ["24", "5", "6"].filter((k) => b.split(/[,;/]| and /i).some((x) => bandOf(x.trim()) === k)), auth: String(w.security || w.securityLevel || "").replace(/_/g, " "), vlan: w.vlan != null ? String(w.vlan) : "", clients: per[n] || 0 }; }).filter((s) => s.ssid).sort((a, b) => b.clients - a.clients || a.ssid.localeCompare(b.ssid));
    Object.keys(per).forEach((s) => { if (s && !ssids.find((x) => x.ssid === s)) ssids.push({ ssid: s, bands: [], auth: "", vlan: "", clients: per[s] }); });
  }
  return { radios: d.radios, uh: await uhP, ssids, clients: mine, upl: await apUplink(d.id).catch(() => null), pwr: await apPower(d.id).catch(() => null), uplink: up ? { sw: up.sw, swId: up.swId, port: up.id, speed: up.speed, duplex: up.duplex, poe: up.poe > 0 || up.poeOn ? up.poe : null } : null };
}
async function viewPort(id, span) {
  const i = String(id).indexOf("|"), port = String(id).slice(i + 1), d = await devFind(String(id).slice(0, i));
  const [r, ev] = await Promise.all([loadPorts(d).catch(() => null), devEvents(d, span)]);
  const cur = r ? r.ports.find((p) => p.id === port) || null : null;
  const [traf] = await Promise.all([portTraf(d, port, spanH(span), cur).catch((e) => ({ pts: null, msg: e.message })), cur ? addPower([cur], 1) : null]);
  const all = knownAll(), fl = (ev || []).filter((e) => e.port === port && isPortDown(e) && e.t > Date.now() - 864e5).length, kn = (cur ? portKn(all, cur, fl) : portAl(d.id, port)).concat(authKn(all, d.id, cur));
  return { kn, span, port, traf, dev: { id: d.id, name: d.name, on: d.on, up: d.up }, evFrom: (ev && ev.cut) || 0, cur, clients: cache.clients.filter((c) => c.wired && c.apId === d.id && c.port === port), events: ev ? ev.filter((e) => e.port === port) : null };
}
async function viewSites() {
  const [l, devs] = await Promise.all([sitesRaw(), loadDevs(null).catch(() => null)]);
  const sites = (await realAlarms(l.map(siteN))).map((s) => {
    if (devs) {
      const m = devs.filter((d) => d.siteId === s.id), f = (t) => m.filter((d) => d.type === t), rf = rfSummary(m);
      Object.assign(s, { ap: f("ap").length, apOn: f("ap").filter((d) => d.on).length, sw: f("switch").length, swOn: f("switch").filter((d) => d.on).length, gw: f("gateway").length, gwOn: f("gateway").filter((d) => d.on).length, util: rf ? { avg: rf.avg, max: rf.max } : null });
    }
    return Object.assign(s, siteLevel(s));
  });
  return { cur: CONFIG.SITE_ID, tenants: tChips(), sites, devErr: !devs };
}
async function viewAlarms() { await devsReady(); return { list: await loadAlarms(CONFIG.SITE_ID, 168) }; }
async function viewEvents() {
  const S = CONFIG.SITE_ID; await devsReady();
  const r = await loadEvents(24, "SITE", S, S); await nameClients(r.list);
  return { cli: r.list.filter((e) => e.cli), dev: r.list.filter((e) => !e.cli), more: r.list.length >= 1000 };
}
// Ereignis-Zeitleiste: alle Quellen im gewählten Zeitraum
// Viele Events: Eine Abfrage liefert höchstens 1.000 Events, in großen Netzen nur Minuten. Die Anzahl je Zeitabschnitt kommt deshalb aus event-filters (Zähler je Event-Name),
// Geräte-Events werden getrennt geholt, weil sie sonst zwischen den Client-Events verloren gehen
const evnC = { m: new Map(), v: {}, busy: {}, want: 0, push: [], bad: 0 };
const evKey = (h) => TGEN + "|" + (DEMO ? "demo" : "") + CONFIG.SITE_ID + "|" + h;
const evCli = (n) => /client|802\.?1x|\b(dhcp|dns|roam\w*|psk|pmk|okc|captive|onboard\w*|eap|radius|mac auth\w*)\b/i.test(n);
function evCuts(h) {   // abgeschlossene Abschnitte ändern sich nicht mehr und werden gemerkt
  const st = h > 24 ? 216e5 : 36e5, off = new Date().getTimezoneOffset() * 6e4, now = Math.floor((Date.now() - 5000) / 30000) * 30000, l = [];
  let a = Math.ceil((now - h * 36e5) / 3e5) * 3e5;
  while (a < now) { const b = Math.min(now, Math.floor((a - off) / st) * st + off + st); l.push({ a, b, end: b === now, id: b === now ? "n" + a : a + "-" + b }); a = b; }
  return l;
}
async function evCount(x, S, k) {
  const id = k + x.id, o = evnC.m.get(id); if (o && (!x.end || Date.now() - o.t < 300e3)) return o.v;
  const r = await cGet(`/network-troubleshooting/v1/event-filters?context-type=SITE&context-identifier=${encodeURIComponent(S)}&site-id=${encodeURIComponent(S)}&start-at=${encodeURIComponent(iso(x.a))}&end-at=${encodeURIComponent(iso(x.b))}`);
  const l = r && (r.eventNames || (r.response || {}).eventNames); if (!Array.isArray(l)) throw new Error("event-filters ohne eventNames");
  const v = { a: x.a, b: x.b, c: 0, cb: 0, d: 0 };
  l.forEach((e) => { const n = Number(e.count) || 0, nm = String(e.eventName || ""), ty = nm.trim().replace(/([a-z])([A-Z])/g, "$1_$2").replace(/[^A-Za-z0-9]+/g, "_").toUpperCase(); if (evCli(nm)) { v.c += n; if (evTone(ty, nm) === "bad") v.cb += n; } else v.d += n; });
  evnC.m.set(id, { t: Date.now(), v }); while (evnC.m.size > 400) evnC.m.delete(evnC.m.keys().next().value);
  return v;
}
const EV_DEVSRC = "sourceType in ('Access Point', 'Switch', 'Gateway', 'Bridge')";
// Zähler und Geräte-Events für den ganzen Zeitraum, im Hintergrund. Das Ergebnis holt sich die Oberfläche über evnC.push
function evnLoad(h) {
  const k = evKey(h), S = CONFIG.SITE_ID, o = evnC.v[k]; if (evnC.busy[k] || (o && Date.now() - o.t < (o.l ? 300e3 : 900e3))) return;
  evnC.busy[k] = true;
  (async () => {
    const cuts = evCuts(h).reverse(), res = []; let i = 0, err = "";
    const one = async () => { while (i < cuts.length && !err) { const x = cuts[i++]; try { res.push(await evCount(x, S, k + "|")); } catch (e) { err = e.message; } } };
    const dev = loadEvents(h, "SITE", S, S, { flt: EV_DEVSRC }).then((r) => r.list.filter((e) => !e.cli)).catch(() => null);
    await Promise.all([one(), one(), one()]); if (err) console.log("Event-Zähler: " + err);
    const v = { t: Date.now(), h, l: res.length && !err ? res.sort((a, b) => a.a - b.a) : null, dev: await dev };
    if (k === evKey(h)) { evnC.v[k] = v; evnC.push.push(h); }
  })().catch((e) => console.log("Event-Zähler: " + e.message)).finally(() => { delete evnC.busy[k]; });
}
const evnLast = (h) => evnC.v[evKey(h)] || null;
const evKeyOf = (e) => [e.t, e.type, e.mac || e.devId || e.dev, e.text].join("|");
const evMerge = (a, b) => { const s = new Set((a || []).map(evKeyOf)); return (a || []).concat((b || []).filter((e) => !s.has(evKeyOf(e)))).sort((x, y) => y.t - x.t); };
const evnUi = (h) => { const v = evnLast(h); return v ? { l: v.l, no: !v.l } : null; };
// Spuren der Übersicht aus den Zählern: Balken je Abschnitt, Geräte-Events aus der eigenen Abfrage
function evnTl(h, t0, t1, n, evs) {
  const v = evnLast(h); if (!v) return null; const o = {}, w = (t1 - t0) / n;
  if (v.l) { o.c = v.l.filter((x) => x.c && x.b > t0).map((x) => [((x.a + x.b) / 2 - t0) / w - 0.5, x.c, x.cb]); o.since = 0; o.wide = 1; }
  if (v.dev) { const m = {}; evMerge((evs || []).filter((e) => !e.cli), v.dev).forEach((e) => { const i = Math.floor((e.t - t0) / w); if (i < 0 || i >= n) return; m[i] = m[i] || [i, 0, 0]; m[i][1]++; m[i][2] = Math.max(m[i][2], e.tone === "bad" ? 3 : e.tone === "good" ? 1 : 2); }); o.d = Object.values(m); }
  return o;
}
// Mögliche Betroffene eines Alarms: Central nennt in der Alarmliste nur die Anzahl der Clients. Gesucht werden Clients mit passenden Events
// kurz vor und während des Alarms, möglichst in der genannten SSID. Das ist eine Eingrenzung, keine Zuordnung durch Central
const alSeen = new Map();
const AL_KIND = [["roam", /roam/i, /ROAM/i], ["dhcp", /dhcp/i, /DHCP/i], ["dns", /\bdns\b/i, /DNS/i], ["auth", /auth|802\.?1x|radius|eap|psk|passphrase|captive|mac.?auth/i, /AUTH(?!ORIZED)|802|RADIUS|EAP|PSK|PASSPHRASE|HANDSHAKE|ONBOARD|CAPTIVE/i], ["assoc", /associat|onboard|connect/i, /ASSOC|ONBOARD|CONNECT/i]];
const alKind = (a) => { const k = AL_KIND.find((x) => x[1].test(a.title)) || AL_KIND.find((x) => x[1].test(a.reasons)); return k ? k[0] : ""; };
const alCli = (a) => /client/i.test(a.group) || /\bclients?\b/i.test(a.reasons + " " + a.title);
const alNum = (a) => { const m = /clients?'?s?\s*\((\d+)\)|\b(\d+)\s+(?:wi-?fi |wireless |wired )?clients?\b/i.exec(a.reasons); return m ? +(m[1] || m[2]) : null; };
const latMs = (s) => { const m = /(\d+(?:\.\d+)?)\s*(ms|msec|milliseconds?|s|secs?|seconds?)\b/i.exec(s || ""); return m ? Math.round(+m[1] * (/^m/i.test(m[2]) ? 1 : 1000)) : null; };
async function alClients(id) {
  const a = alSeen.get(id), S = CONFIG.SITE_ID; if (!a) return { err: "Alarm nicht mehr in der Liste" };
  const slow = /latenc|delay|slow/i.test(a.title), kind = alKind(a), K = (AL_KIND.find((x) => x[0] === kind) || [])[2], now = Date.now() - 5000, s = a.first - 6e5, e = Math.min(now, Math.max(a.first + 6e5, Math.min(a.t || a.first, a.first + 72e5)));
  const all = kind === "roam" || slow, want = (ty, bad) => (!K || K.test(ty)) && (all || bad), typ = (n) => String(n).trim().replace(/([a-z])([A-Z])/g, "$1_$2").replace(/[^A-Za-z0-9]+/g, "_").toUpperCase();
  const base = `context-type=SITE&context-identifier=${encodeURIComponent(S)}&site-id=${encodeURIComponent(S)}&start-at=${encodeURIComponent(iso(s))}&end-at=${encodeURIComponent(iso(e))}`;
  try {
    // Erst die passenden Event-Arten, damit die 1.000 Events je Abfrage nicht mit anderen gefüllt werden
    let flt = "", none = false;
    try { const f = await cGet("/network-troubleshooting/v1/event-filters?" + base), l = f && (f.eventNames || (f.response || {}).eventNames); if (Array.isArray(l)) { const ids = [...new Set(l.filter((x) => evCli(x.eventName) && want(typ(x.eventName), evTone(typ(x.eventName), x.eventName) === "bad")).map((x) => String(x.eventId)))]; none = !ids.length; if (ids.length && ids.length < 25) flt = "&filter=" + cEnc(`eventId in (${ids.map((x) => `'${x}'`).join(", ")})`); } } catch (x) {}
    const evs = []; let nx = "", more = false;
    for (let i = 0; i < 3 && !none; i++) {
      const r = await cGet(`/network-troubleshooting/v1/events?${base}&limit=1000${flt}${nx ? "&next=" + encodeURIComponent(nx) : ""}`), l = items(r); evs.push(...l.map((x) => Object.assign(evN(x), { _id: x.eventIdentifier || "" })));
      const n = pick(r, "next") || pick(r && r.response, "next"); more = l.length >= 1000 && !!n; if (!more || String(n) === nx) break; nx = String(n);
    }
    let l = evs.filter((x) => x.cli && x.t >= s && x.t <= e && want(x.type, x.tone === "bad"));
    // SSID: nur Namen, die im Alarm wirklich vorkommen. Nennen die Events keine SSID, bleibt der Filter weg
    const hay = [a.reasons].concat(a.cause || []).join("\n"), nm = [...new Set(l.map((x) => x.ssid).filter(Boolean))].sort((x, y) => y.length - x.length), said = (/\bWLAN\s+(.+?)\.?\s*(?:\n|$)/.exec(a.reasons) || [])[1] || "", hit = nm.find((x) => x === said) || (said ? "" : nm.find((x) => x.length > 2 && hay.includes(x))) || "";
    const useS = hit || (said && nm.length ? said : ""); if (useS) l = l.filter((x) => x.ssid === useS || !x.ssid);
    const by = {}; l.sort((x, y) => y.t - x.t).forEach((x) => { const c = (by[x.mac] = by[x.mac] || { mac: x.mac, cname: x.cname, n: 0, bad: 0, last: x.t, aps: [], lat: null, _e: x, src: x }); c.n++; if (x.tone === "bad") c.bad++; if (x.ap && !c.aps.includes(x.ap) && c.aps.length < 4) c.aps.push(x.ap); const q = slow ? latMs(x.text) : null; if (q != null && (c.lat == null || q > c.lat)) c.lat = q; });
    let cs = Object.values(by);
    // Dauer aus den Zusatzangaben, falls Central dort eine nennt: erst an einem Event prüfen, dann je Client
    if (slow && cs.length && cs.every((c) => c.lat == null) && cs[0]._e._id) {
      const ask = async (c) => { const r = await cGet(`/network-troubleshooting/v1/event-extra-attributes?event-identifier=${encodeURIComponent(c._e._id)}&site-id=${encodeURIComponent(S)}&time-at=${encodeURIComponent(iso(c._e.t))}`), x = ((r && (r.eventExtraAttributes || (r.response || {}).eventExtraAttributes)) || []).find((y) => /latenc|duration|delay|roam.*time/i.test(y.label || "")); if (x) { const v = String(x.value); c.lat = /^\d+(\.\d+)?$/.test(v) && /ms|milli/i.test(x.label) ? Math.round(+v) : latMs(v); } return c.lat != null; };
      try { if (await ask(cs[0])) await Promise.all(cs.slice(1, 20).map((c) => ask(c).catch(() => null))); } catch (x) {}
    }
    cs.sort((x, y) => (y.lat || 0) - (x.lat || 0) || y.bad - x.bad || y.n - x.n || y.last - x.last);
    await nameClients(cs.slice(0, 15).map((c) => c.src)); cs.forEach((c, i) => { if (i < 15) c.cname = c.src.cname || c.cname; delete c._e; delete c.src; });
    return { list: cs.slice(0, 50), total: cs.length, ssid: useS, said: said && !useS && cs.length ? 1 : 0, kind, all, num: alNum(a), a: s, b: e, more };
  } catch (x) { return { err: x.message }; }
}
// Ausschnitt nachladen, den die ersten 1.000 Events nicht abdecken
async function evWin(a, b) {
  const S = CONFIG.SITE_ID;
  try { const r = await loadEvents(0, "SITE", S, S, { a, b }); await nameClients(r.list); return { a, b, list: r.list, since: r.list.length >= 1000 ? r.list[r.list.length - 1].t : a }; } catch (e) { return { a, b, list: [], since: b, err: e.message }; }
}
async function viewTimeline(span) {
  const S = CONFIG.SITE_ID, h = span === "7d" ? 168 : 24; await devsReady();
  const [r, al, air] = await Promise.all([loadEvents(h, "SITE", S, S).catch(() => null), loadAlarms(S, h).catch(() => null),
    Promise.race([loadAir(h).catch(() => ({ ev: null })), sleep(7000).then(() => ({ ev: null, late: true }))])]);
  if (r) await nameClients(r.list);
  const full = !!r && r.list.length >= 1000, ex = full ? evnLast(h) : null; if (full) evnLoad(h);
  return { span, evn: full ? evnUi(h) : null, cli: r ? r.list.filter((e) => e.cli) : null, dev: r ? evMerge(r.list.filter((e) => !e.cli), ex && ex.dev) : null, alarms: al, air: air.ev, airLate: !!air.late, airNone: !!air.none, more: !!r && r.list.length >= 1000, since: r && r.list.length ? r.list[r.list.length - 1].t : 0,
    devs: cache.devs.filter((x) => x.type !== "gateway").map((x) => ({ id: x.id, name: x.name })).sort((a, b) => a.name.localeCompare(b.name)) };
}
async function openView(v) {
  const span = v.span || "1d";
  switch (v.view) {
    case "clients": return viewClients();
    case "changes": return viewChanges();
    case "auth": return viewAuth();
    case "client": return viewClient(v.id, span);
    case "devices": return viewDevices();
    case "switches": return viewSwitches();
    case "ssidmap": return viewSsidMap();
    case "device": return viewDevice(v.id, span).then((r) => Object.assign(r, { fw: fwOf(r.d.id) }));
    case "port": return viewPort(v.id, span);
    case "topology": return LEAN() && v.id !== "vl" ? topoLoad(!!v.fresh) : topoLoad(true, true);
    case "rf": return viewRf(v.id, span);
    case "apps": return viewApps(span);
    case "sites": return viewSites();
    case "alarms": return viewAlarms();
    case "firmware": return viewFirmware().then((r) => { const all = knownAll(); return Object.assign({}, r, { list: r.list.map((x) => { const k = x.here && fwKn(all, x); return k ? Object.assign({}, x, { kn: [k] }) : x; }) }); });
    case "subs": return viewSubs();
    case "config": return viewConfig();
    case "cfgcmp": return viewCfgCmp(v.id);
    case "cfgkind": return viewCfgKind(v.id);
    case "cfgprof": return viewCfgProf(v.id);
    case "interview": return viewInterview();
    case "known": return viewKnown();
    case "insights": return viewInsights();
    case "insight": return viewInsight(v.id);
    case "events": return viewEvents();
    case "timeline": return viewTimeline(span);
    case "settings": return settingsState();
    case "tenants": return tenantsState();
    case "news": return { version: VERSION, notes: RELEASE_NOTES.map((n) => ({ v: n.v, date: n.date, items: LANG === "en" ? n.en : n.de })) };
  }
  throw new Error("Unbekannte Ansicht " + v.view);
}

// VLAN-Ansicht der Topologie. Quellen: Ports und VLAN-Liste der Switches, Ports und WLANs der Access Points, verbundene Clients
// Je Gerät: ports [{ p: Port, u: untagged, t: erlaubte Bereiche, q: Trunk ohne Angabe der erlaubten VLANs, up, upl }], wl: WLANs, cl: Clients je VLAN, own: VLANs eines Gateways
async function vlanList(kind, id) {   // eine Abfrage je Gerät, 10 Minuten gemerkt. Fehlt sie, bleiben nur Name und leere VLANs unbekannt
  try {
    return (await cList(`${NM}/${kind}/${swId(id)}/vlans?limit=1000`)).map((x) => ({ id: +((String(pick(x, "vlanId", "id", "vlan") || "").match(/(\d+)$/) || [])[1] || 0), name: String(pick(x, "name", "vlanName", "description") || "") })).filter((x) => x.id > 0 && x.id < 4095);
  } catch (e) { return []; }
}
const vNum = (v) => { const n = parseInt(v, 10); return n > 0 && n < 4095 ? n : 0; };
async function vlanData(prt, upl) {
  const out = [], names = {}, sw = Object.keys(prt), gw = cache.devs.filter((d) => d.type === "gateway" && d.on).slice(0, 4).map((d) => d.id);
  const lists = await Promise.all(sw.map((id) => vlanList("switches", id)).concat(gw.map((id) => vlanList("gateways", id))));
  const cl = {}; cache.clients.forEach((c) => { const v = vNum(c.vlan); if (v && c.apId) { const m = (cl[c.apId] = cl[c.apId] || {}); m[v] = (m[v] || 0) + 1; } });
  const cnt = (id) => Object.entries(cl[id] || {}).map(([v, n]) => ({ v: +v, n }));
  lists.forEach((l) => l.forEach((x) => { if (x.name && !new RegExp("^(vlan[ _-]?)?0*" + x.id + "$", "i").test(x.name)) names[x.id] = names[x.id] || x.name; }));
  sw.forEach((id, i) => out.push({ id, ports: prt[id].map((p) => ({ p: p.id, u: vNum(p.nat), t: p.vr, q: /trunk|native/.test(p.vlanMode) && !p.vr.length, no: !p.vlanMode && !p.nat && !p.vr.length, up: p.up })), wl: [], cl: cnt(id), own: lists[i].map((x) => x.id) }));
  gw.forEach((id, i) => { if (lists[sw.length + i].length) out.push({ id, ports: null, wl: [], cl: [], own: lists[sw.length + i].map((x) => x.id) }); });
  Object.keys(upl).forEach((id) => out.push({ id, ports: upl[id].vp || null, wl: upl[id].wl || [], cl: cnt(id), own: [] }));
  return { dev: out, names: Object.entries(names).map(([v, n]) => ({ v: +v, desc: n })) };
}
// ---------- Applikationen (Application Visibility) ----------
// GET network-monitoring/v1/applications: Site und Zeitraum sind Pflicht, client-id grenzt auf einen Client ein.
const appsC = { key: "", t: 0, v: null, busy: null, push: false };
function appN(x) {
  const g = {}; ((x.experience && x.experience.groups) || []).forEach((e) => { const k = /good/i.test(e.name) ? "good" : /fair|moderate/i.test(e.name) ? "fair" : /poor|bad/i.test(e.name) ? "poor" : ""; if (k) g[k] = (g[k] || 0) + (num(e.count) || 0); });
  const rx = num(x.rxBytes), tx = num(x.txBytes), rk = String(x.risk || "");
  return {
    name: String(pick(x, "name", "id") || "Unbekannt"), cats: [].concat(x.categories || []).map((c) => String((c && c.name) || c || "")).filter(Boolean), rx, tx, n: (rx || 0) + (tx || 0),
    risk: rk, rl: /suspicious|high/i.test(rk) ? "c" : /moderate|medium/i.test(rk) ? "w" : /low|trust/i.test(rk) ? "g" : "n", exp: g.good || g.fair || g.poor ? g : null,
    seen: ms(x.lastUsedTime), state: String(x.state || ""), host: String(x.applicationHostType || ""), tls: String(x.tlsVersion || ""), cert: ms(x.certificateExpiryDate) || 0,
    land: [...new Set([].concat(x.destLocation || []).map((l) => String((l && (l.countryName || l.countryCode)) || "")).filter(Boolean))],
  };
}
async function loadApps(sid, span, mac) {
  const t1 = Date.now(), h = span === "7d" ? 168 : 24, by = {};
  const raw = await cList(`${NM}/applications?site-id=${encodeURIComponent(sid)}&start-at=${encodeURIComponent(iso(t1 - h * 36e5))}&end-at=${encodeURIComponent(iso(t1))}&limit=100${mac ? "&client-id=" + encodeURIComponent(fmtMac(mac)) : ""}`);
  raw.map(appN).forEach((a) => {   // gleiche Applikation mehrfach (z. B. je Zielhost): zusammenzählen
    const c = by[a.name.toLowerCase()]; if (!c) { by[a.name.toLowerCase()] = a; return; }
    c.rx = (c.rx || 0) + (a.rx || 0); c.tx = (c.tx || 0) + (a.tx || 0); c.n += a.n; c.seen = Math.max(c.seen || 0, a.seen || 0);
    if ("ngwc".indexOf(a.rl) > "ngwc".indexOf(c.rl)) { c.rl = a.rl; c.risk = a.risk; }
    if (a.exp) { c.exp = c.exp || {}; Object.keys(a.exp).forEach((k) => (c.exp[k] = (c.exp[k] || 0) + a.exp[k])); }
    c.cats = [...new Set(c.cats.concat(a.cats))]; c.land = [...new Set(c.land.concat(a.land))];
  });
  return Object.values(by).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
}
const appCats = (l) => { const m = {}; l.forEach((a) => a.cats.forEach((c) => (m[c] = (m[c] || 0) + a.n))); return Object.entries(m).map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n); };
// Übersicht: im Hintergrund, höchstens alle 10 Minuten. Ohne Einträge in 24 Stunden zählen die letzten 7 Tage
const appsDue = () => appsC.busy !== topoKey() && (appsC.key !== topoKey() || Date.now() - appsC.t >= 600e3);
async function appsLoad() {
  const k = topoKey(), S = CONFIG.SITE_ID; appsC.busy = k; let v = null;
  try {
    let span = "1d", l = await loadApps(S, span); if (!l.length) { span = "7d"; l = await loadApps(S, span); }
    v = { span, n: l.length, sum: l.reduce((s, a) => s + a.n, 0), risky: l.filter((a) => a.rl === "c").length, top: l.slice(0, 8).map((a) => ({ name: a.name, cat: a.cats[0] || "", n: a.n, rl: a.rl })) };
  } catch (e) { console.log("Applikationen: " + e.message); if (appsC.key === k) v = appsC.v; }
  if (topoKey() === k) Object.assign(appsC, { key: k, t: Date.now(), v, push: true });
  if (appsC.busy === k) appsC.busy = null;
}
const appsLast = () => (appsC.key === topoKey() ? appsC.v : null);
async function viewApps(span) { const list = await loadApps(CONFIG.SITE_ID, span); return { span, now: Date.now(), list, cats: appCats(list) }; }
// ---------- Funk: Kanalauslastung im Verlauf und AirMatch-Änderungen ----------
const SV = "/network-services/v1", FUNK_MAX = 24;   // höchstens so viele Funkmodule je Durchlauf einzeln abfragen
const siteRadios = () => [].concat(...cache.devs.filter((d) => d.type === "ap").map((d) => d.radios));
const q10 = (t) => Math.floor(t / 600e3) * 600e3;   // auf 10 Minuten gerundet, damit der Zwischenspeicher greift
// Verlauf eines Funkmoduls: [Zeit, Auslastung gesamt in %]
async function radTrend(r, h) {
  const t1 = q10(Date.now()), f = `timestamp gt ${iso(t1 - h * 36e5)} and timestamp lt ${iso(t1)}`;
  const u = `${NM}/aps/${encodeURIComponent(r.apId)}/radios/${encodeURIComponent(r.num)}/channel-utilization-trends?site-id=${encodeURIComponent(CONFIG.SITE_ID)}`;
  const x = await cGet(u + "&filter=" + cEnc(f)).catch((e) => { if (/\b(400|422)\b/.test(e.message)) return cGet(u); throw e; });   // ohne Zeitraum: letzte 3 Stunden
  const g = x && (x.graph || (x.response && x.response.graph) || (x.items && x.items[0] && x.items[0].graph)); if (!g) return [];
  const keys = [].concat(g.keys || []).map(String), use = keys.map((k, i) => (/^(tx|rx|non.?wifi)/i.test(k) ? i : -1)).filter((i) => i >= 0);
  return [].concat(g.samples || []).map((s) => { const d = [].concat(s.data || []), v = (use.length ? use : d.map((_, i) => i)).map((i) => num(d[i])).filter((n) => n != null); return [ms(s.timestamp), v.length ? Math.min(100, Math.round(v.reduce((a, b) => a + b, 0))) : null]; }).filter((s) => s[0]).sort((a, b) => a[0] - b[0]);
}
async function radTrends(list, h) {
  let err = ""; const out = await Promise.all(list.map((r) => radTrend(r, h).then((pts) => ({ apId: r.apId, ap: r.ap, band: r.band, pts })).catch((e) => { err = err || e.message; return null; })));
  const ok = out.filter(Boolean); return { list: ok, err: ok.length ? "" : err, n: list.length };
}
// AirMatch: je Funkmodul die Historie. Ein Eintrag nennt nur den neuen Stand, der alte ergibt sich aus dem Eintrag davor
const airC = { key: "", t: 0, v: null, busy: null, push: false };
let airQ = 0;
async function airTry(path, qs) {   // Parameter sind nicht für alle Abfragen beschrieben: bei 400 einfacher fragen und das merken
  for (let i = airQ; i < qs.length; i++) try { const r = await cList(path + qs[i]); airQ = i; return r; } catch (e) { if (!/\b(400|422)\b/.test(e.message) || i === qs.length - 1) throw e; }
}
const airTone = (s) => (/radar|dfs/i.test(s) ? "radar" : /nois|interfer/i.test(s) ? "noise" : "air");
function airHist(l, r) {
  const out = []; let p = null;
  l.map((x) => { const d = x.deployed || {}, dp = num(d.deployedEirp), sp = num(d.solverEirp); return { t: ms(x.createdAt) || ms(x.updatedAt), reason: String(x.reason || ""), ch: parseInt(pick(d, "deployedChannel", "solverChannel"), 10) || null, w: parseInt(pick(d, "deployedBandwidth", "bandwidth"), 10) || null, raw: dp != null ? dp : sp, dbm: dp == null || sp == null || dp === sp ? num(d.solverEirpDbm) : null, mode: String(x.currentApOpmode || "") }; })
    .filter((x) => x.t && x.ch).sort((a, b) => a.t - b.t).forEach((x) => {
      const o = p, cch = o && o.ch !== x.ch, cw = o && o.w !== x.w, cp = o && o.raw !== x.raw; p = x;
      if (o && !cch && !cw && !cp) return;   // Plan bestätigt, nichts geändert
      out.push({ t: x.t, apId: r.apId, ap: r.ap, band: r.band, kind: airTone(x.reason), reason: x.reason, first: !o, ch: x.ch, w: x.w, dbm: x.dbm, ch0: cch ? o.ch : null, w0: cw ? o.w : null, pw: !!cp, dbm0: cp ? o.dbm : null });
    });
  return out;
}
function airEv(x, by, prio) {   // Radar- und Störungs-Meldungen: Felder nicht beschrieben, daher mehrere Namen
  const r = by[rawMac(pick(x, "radioMac", "radioMacAddress", "mac", "macAddress"))]; if (!r) return null;
  const s = String(pick(x, "eventType", "type", "reason", "event", "rfEvent", "cause") || ""), t = ms(pick(x, "timestamp", "eventTime", "occurredAt", "createdAt", "time", "updatedAt")); if (!t) return null;
  const ch = parseInt(pick(x, "newChannel", "toChannel", "channel"), 10) || null, c0 = parseInt(pick(x, "oldChannel", "fromChannel", "previousChannel", "prevChannel"), 10) || null;
  return { t, apId: r.apId, ap: r.ap, band: r.band, kind: s ? airTone(s) : "noise", reason: s, ev: true, prio, first: false, ch, w: null, dbm: null, ch0: c0 && c0 !== ch ? c0 : null, w0: null, pw: false, dbm0: null };
}
const airKey = (h) => topoKey() + "|" + h;
async function loadAir(h, fresh) {
  const k = airKey(h); if (!fresh && airC.key === k && airC.v && Date.now() - airC.t < 600e3) return airC.v;
  if (airC.busy && airC.busy.k === k) return airC.busy.p;
  const p = (async () => {
    await devsReady(); const t1 = q10(Date.now()) + 600e3, T0 = Date.now() - h * 36e5;
    const rads = siteRadios().filter((r) => r.mac && !r.off), by = {}; rads.forEach((r) => (by[rawMac(r.mac)] = r));
    if (!rads.length) return { ev: [], n: 0, all: 0, none: true, err: "" };
    const R = (a) => `start-at=${encodeURIComponent(iso(a))}&end-at=${encodeURIComponent(iso(t1))}`, errs = [];
    // Funkmodul-Kennung von AirMatch bevorzugen, falls sie anders ist als die im Monitoring
    const am = await cList(`${SV}/airmatch-radios?limit=500`).catch((e) => (/\b(400|422)\b/.test(e.message) ? cList(`${SV}/airmatch-radios`).catch(() => []) : [])), last = {};
    am.forEach((x) => { const m = rawMac(x.radioMac), b = bandOf(x.band), r = by[m] || rads.find((q) => q.apId === String(x.serialNumber || "") && q.band === b); if (m && r) { by[m] = r; last[r.apId + r.band] = { m: x.radioMac, t: Math.max(ms(x.chanTimestamp), ms(x.eirpTimestamp)), ct: ms(x.chanTimestamp), pt: ms(x.eirpTimestamp), cr: String(x.chanReason || ""), pr: String(x.eirpReason || "") }; } });
    const info = (r) => last[r.apId + r.band] || {}, list = rads.slice().sort((a, b) => (info(b).t || 0) - (info(a).t || 0)).slice(0, FUNK_MAX);
    const state = [];
    const hist = await Promise.all(list.map(async (r) => {
      const u = `${SV}/airmatch-history/${encodeURIComponent(info(r).m || fmtMac(r.mac))}`;
      let l = await airTry(u, ["?" + R(t1 - 14 * 864e5) + "&limit=100", "?limit=100", ""]), v = airHist(l, r);
      if (LEAN() ? !l.length : !v.some((e) => !e.first)) { const m = await cList(u + "?limit=100").catch(() => []); if (m.length > l.length) { l = m; v = airHist(m, r); } }   // in 14 Tagen nichts geändert: ältere Einträge ansehen
      const ts = l.map((x) => ms(x.createdAt) || ms(x.updatedAt)).filter(Boolean), i = info(r);
      if (ts.length || i.t) state.push({ apId: r.apId, ap: r.ap, band: r.band, ch: r.ch, w: r.width, dbm: r.power, chg: v.filter((e) => !e.first).pop() || null, t0: ts.length ? Math.min(...ts) : 0, t1: ts.length ? Math.max(...ts) : 0, n: ts.length, ct: i.ct || 0, pt: i.pt || 0, cr: i.cr || "", pr: i.pr || "" });
      return v;
    }).map((p) => p.catch((e) => { if (!/\b404\b/.test(e.message)) errs.push(e.message); return null; })));
    state.sort((a, b) => ((b.chg || {}).t || 0) - ((a.chg || {}).t || 0) || a.ap.localeCompare(b.ap, undefined, { numeric: true }) || Number(a.band === "24" ? 2.4 : a.band) - Number(b.band === "24" ? 2.4 : b.band));
    const evs = await Promise.all(["airmatch-rf-events", "airmatch-priority-rf-events"].map((n, i) => cList(`${SV}/${n}?${R(T0)}&limit=500`).then((l) => l.map((x) => airEv(x, by, !!i)).filter(Boolean)).catch(() => [])));
    const ev = [].concat(...hist.filter(Boolean)).filter((e) => e.t >= T0);
    [].concat(...evs).filter((e) => e.t >= T0).forEach((e) => {   // dieselbe Änderung steht oft auch in der Historie
      const d = ev.find((x) => !x.ev && x.apId === e.apId && x.band === e.band && Math.abs(x.t - e.t) < 12e4 && (!e.ch || x.ch === e.ch)); if (d) { if (d.kind === "air") d.kind = e.kind; if (!d.reason) d.reason = e.reason; } else ev.push(e);
    });
    if (!hist.some(Boolean) && !ev.length && errs.length) throw new Error(errs[0]);
    return { ev: ev.sort((a, b) => b.t - a.t), n: list.length, all: rads.length, state, none: !ev.length && !state.length && !hist.some((l) => l && l.length), err: "" };
  })();
  airC.busy = { k, p };
  try { const v = await p; if (airKey(h) === k) Object.assign(airC, { key: k, t: Date.now(), v }); return v; } finally { if (airC.busy && airC.busy.p === p) airC.busy = null; }
}
// Zeitleiste der Übersicht: im Hintergrund alle 15 Minuten, erst nach Topologie und Applikationen. In großen Netzen erst, wenn AirMatch einmal geöffnet war
const airOv = { key: "", t: 0, ev: null, busy: false, push: false };
const airDue = () => !airOv.busy && (!LEAN() || airC.key === airKey(24)) && (airOv.key !== topoKey() || Date.now() - airOv.t >= 900e3);
async function airBg() {
  const k = topoKey(); airOv.busy = true; let ev = null;
  try { ev = (await loadAir(24)).ev; } catch (e) { console.log("AirMatch: " + e.message); }
  if (k === topoKey()) Object.assign(airOv, { key: k, t: Date.now(), ev, push: true }); airOv.busy = false;
}
const airTl = (t0, n) => { if (airOv.key !== topoKey() || !airOv.ev) return null; const m = {}; airOv.ev.forEach((e) => { const i = Math.floor(((e.t - t0) / 864e5) * n); if (i < 0 || i >= n) return; const b = (m[i] = m[i] || [i, 0, 0]); b[1]++; b[2] = Math.max(b[2], e.kind === "radar" ? 3 : e.kind === "noise" ? 2 : 0); }); return Object.values(m); };
async function viewRf(id, span) {
  await loadDevs(CONFIG.SITE_ID); const radios = siteRadios(), base = { tab: id === "hist" ? "hist" : id === "air" ? "air" : "plan", span, radios };
  const h = span === "7d" ? 168 : 24, rs = rfSummary(cache.devs), rk = rs && rs.max >= 70 && kExp("Hohe Kanalauslastung", knownOf(knownAll(), "rf", { v: rs.max })); if (rk) base.kn = [rk];
  if (id === "hist") { const l = radios.filter((r) => !r.off && r.num != null).sort((a, b) => (b.util.all || 0) - (a.util.all || 0)); base.tr = await radTrends(l.slice(0, FUNK_MAX), h); base.all = l.length; }
  if (id === "air") base.air = await loadAir(h).catch((e) => ({ ev: null, err: e.message }));
  return base;
}
// ---------- Datenverkehr im Verlauf: je Client (clients-usage) und je Switch-Port (interface-trends) ----------
// Beide liefern Datenmengen je Abschnitt. Ergebnis: pts = [Zeit, gesendet, empfangen] in Byte, step = Länge eines Abschnitts in ms
const q5 = (t) => Math.floor(t / 300e3) * 300e3, spanH = (span) => (span === "7d" ? 168 : 24);
const tsWin = (h) => { const t1 = q5(Date.now()); return `timestamp gt ${iso(t1 - h * 36e5)} and timestamp lt ${iso(t1)}`; };
function trafSeries(x, bps) {   // bps: Werte sind Datenraten in bit/s statt Mengen
  const g = x && [x.graph, x.response && x.response.graph, x.response, x].find((o) => o && Array.isArray(o.samples)); if (!g) return null;
  const keys = [].concat(g.keys || x.keys || []).map(String), kT = keys.findIndex((k) => bps ? /tx|sent|transmit|^out/i.test(k) : /^(tx|out)_?(bytes|usage|octets)?$/i.test(k)), kR = keys.findIndex((k) => bps ? /rx|receiv|^in/i.test(k) : /^(rx|in)_?(bytes|usage|octets)?$/i.test(k));
  const tm = (s) => { if (s.timestamp != null) return ms(s.timestamp); if (s.ts != null) return ms(s.ts); for (const k in s) if (k !== "data" && typeof s[k] === "string") { const t = ms(s[k]); if (t > 1e12) return t; } return 0; };
  const rows = g.samples.map((s) => ({ t: tm(s), d: [].concat(s.data == null ? [] : s.data).map(num) })).filter((s) => s.t && s.d.length).sort((a, b) => a.t - b.t);
  if (!rows.length) return { pts: [], step: 3e5, err: {} };
  const df = rows.slice(1).map((s, i) => s.t - rows[i].t).filter((n) => n > 0).sort((a, b) => a - b), step = df.length ? df[df.length >> 1] : 3e5;
  // Manche Zähler laufen durch, statt je Abschnitt neu zu beginnen: dann zählt die Differenz
  const val = (i) => rows.map((r) => (i < 0 || r.d[i] == null ? null : r.d[i])), runs = (i) => { const n = val(i).filter((a) => a != null); return n.length >= 8 && n[0] > 0 && !n.some((a, k) => k && a < n[k - 1]) && n.filter((a, k) => k && a > n[k - 1]).length > 2 && n[0] > (n[n.length - 1] - n[0]) / n.length; };
  const cum = !bps && [kT, kR].some(runs) && [kT, kR].every((i) => i < 0 || runs(i) || new Set(val(i).filter((a) => a != null)).size < 2);
  const col = (i) => { if (!cum) return val(i); let p = null; return val(i).map((a) => { const o = p; if (a != null) p = a; return a == null || o == null ? null : Math.max(0, a - o); }); };
  const vol = (l) => (bps ? l.map((a) => (a == null ? null : (a * step) / 8000)) : l), tx = vol(col(kT)), rx = vol(col(kR)), err = {};
  keys.forEach((k, i) => { if (i === kT || i === kR || !/err|disc|drop|crc|runt|giant|colli/i.test(k)) return; const v = col(i); err[k] = rows.map((s, j) => [s.t, v[j]]).filter((q) => q[1] > 0); });
  return { pts: kT < 0 && kR < 0 ? [] : rows.map((s, i) => [s.t, tx[i], rx[i]]), step, err, hasErr: Object.keys(err).length > 0 };
}
async function usageOf(field, val, h) {   // Zeitraum steht im Filter; lehnt Central ihn ab, ohne Zeitraum
  const f = `${field} eq '${val}'`, u = (x) => cGet(`${NM}/clients-usage?filter=${cEnc(x)}`);
  return trafSeries(await u(f + " and " + tsWin(h)).catch((e) => { if (/\b(400|422)\b/.test(e.message)) return u(f); throw e; }));
}
async function clientTraf(mac, raw, h) {
  const a = raw && raw.macAddress ? String(raw.macAddress) : fmtMac(mac);
  let s = await usageOf("macAddress", a, h);
  const b = a === a.toLowerCase() ? a.toUpperCase() : a.toLowerCase();
  if (!s || !s.pts.length) s = (await usageOf("macAddress", b, h).catch(() => null)) || s;   // Schreibweise der MAC-Adresse
  return s ? Object.assign(s, { src: "client" }) : { pts: [], step: 3e5, err: {}, src: "client" };
}
// LAN-Port des angeschlossenen Access Points: misst dieselbe Leitung vom anderen Ende (bit/s), daher Senden und Empfangen getauscht
async function apPortTraf(ap, cur, h) {
  let a = await cGet(`${NM}/aps/${encodeURIComponent(ap.id)}`).catch(() => null); a = (a && (a.data || a.result || a.response)) || items(a)[0] || a || {};
  const l = [].concat(a.ports || []).filter((p) => p && typeof p === "object"), nm = (p) => String(p.name || p.portName || "").toLowerCase(), no = (p) => (p && p.portIndex != null && p.portIndex !== "" ? String(p.portIndex) : (nm(p || {}).match(/(\d+)$/) || [])[1]);
  const p = l.find((x) => nm(x) && nm(x) === String(cur.nbPort || "").toLowerCase()) || (cur.nbPort ? { name: cur.nbPort } : l.find((x) => /^(true|yes)$/i.test(String(x.isUplink)))), i = no(p); if (i == null) return null;
  const s = trafSeries(await cGet(`${NM}/aps/${encodeURIComponent(ap.id)}/ports/${encodeURIComponent(i)}/throughput-trends?site-id=${encodeURIComponent(ap.siteId || CONFIG.SITE_ID)}&filter=${cEnc(tsWin(h))}`), 1);
  return s && Object.assign(s, { pts: s.pts.map((q) => [q[0], q[2], q[1]]), err: {}, hasErr: false, apPort: String((p && (p.name || p.portName)) || i) });
}
// Port-Verlauf: Central antwortet je nach Switch nur auf eine Schreibweise. Die funktionierende wird gemerkt
let portWay = 0; const portNo = {};
async function portTraf(d, port, h, cur) {
  const sn = swId(d.id), S = `site-id=${encodeURIComponent(d.siteId || CONFIG.SITE_ID)}`, I = `interface-id=${cEnc(port)}`, F = `filter=${cEnc(tsWin(h))}`, tried = [];
  const W = [["switches", `${S}&${I}&${F}`, "Site, Port, Zeitraum"], ["switches", `${I}&${F}`, "Port, Zeitraum"], ["switches", `${S}&${I}`, "Site, Port"], ["switches", `${S}&interface-id=${encodeURI(port)}&filter=${cEnc(tsWin(24).replace(/\.000Z/g, "Z"))}`, "andere Schreibweise, 24 h"]];
  const nk = d.id + "|" + port, no = portNo[nk], skip = no && Date.now() - no.t < 600e3;   // ohne Antwort erst nach 10 Minuten wieder fragen
  if (skip) tried.push(...no.l);
  for (const i of skip ? [] : [portWay].concat(W.map((_, k) => k).filter((k) => k !== portWay))) {
    try { const s = trafSeries(await cGet(`${NM}/${W[i][0]}/${sn}/interface-trends?${W[i][1]}`)); if (s && s.pts.some((p) => p[1] != null || p[2] != null)) { portWay = i; return Object.assign(s, { src: "port" }); } tried.push([`${W[i][0]}/…/interface-trends (${W[i][2]})`, s ? "Antwort ohne Messwerte" : "Antwort ohne Zeitreihe"]); }
    catch (e) { tried.push([`${W[i][0]}/…/interface-trends (${W[i][2]})`, e.message]); if (!/\b(400|404|405|422|500)\b/.test(e.message)) break; }
  }
  if (!skip && tried.length === W.length) {   // Gegenprobe ohne Port: Hat Central für diesen Switch überhaupt Messwerte?
    let all = null; const n = "switches/…/interface-trends (ganzer Switch)";
    try { const s = trafSeries(await cGet(`${NM}/switches/${sn}/interface-trends?${S}&filter=${cEnc(tsWin(24))}`)); all = !!(s && s.pts.some((p) => p[1] != null || p[2] != null)); tried.push([n, all ? "Messwerte vorhanden" : "Antwort ohne Messwerte"]); }
    catch (e) { tried.push([n, e.message]); if (/\b404\b/.test(e.message)) all = false; }
    portNo[nk] = { t: Date.now(), l: tried.slice(), all };
  }
  // Ausweichquelle: Verkehr der WLAN-Clients am angeschlossenen Access Point oder der LAN-Clients an diesem Port
  const ap = cur && cur.nbId ? devById(cur.nbId) : null, cl = cache.clients.filter((c) => c.wired && c.apId === d.id && c.port === port).slice(0, 4), all = (portNo[nk] || {}).all, base = { tried, all, src: "none", pts: [], step: 3e5, err: {} };
  if (ap && ap.type === "ap") {
    const n = "aps/…/ports/…/throughput-trends", w = await apPortTraf(ap, cur, h).catch((e) => ({ msg: e.message }));
    if (w && w.pts && w.pts.some((p) => p[1] || p[2])) return Object.assign(w, { tried, all, src: "apport", via: ap.name, viaId: ap.id });
    tried.push([n, !w ? "Antwort ohne Zeitreihe" : w.msg || (w.pts.length ? "nur Nullwerte" : "Antwort ohne Messwerte")]);
    const s = await usageOf("serialNumber", ap.id, h).catch(() => null); if (s && s.pts.length) return Object.assign(s, { tried, all, src: "ap", via: ap.name, viaId: ap.id }); }
  else if (cl.length) {
    const l = (await Promise.all(cl.map((c) => clientTraf(c.mac, null, h).catch(() => null)))).filter((s) => s && s.pts.length), m = {};
    l.forEach((s) => s.pts.forEach((p) => { const q = (m[p[0]] = m[p[0]] || [p[0], null, null]); [1, 2].forEach((i) => { if (p[i] != null) q[i] = (q[i] || 0) + p[i]; }); }));
    if (l.length) return { tried, all, src: "cli", n: cl.length, pts: Object.values(m).sort((a, b) => a[0] - b[0]), step: l[0].step, err: {} };
  }
  return base;
}
// ------------------------- SSIDs je Access Point ----------------------
// Quelle ist die BSSID-Liste der Site: ein Eintrag je SSID und Funkmodul, bis 1.000 je Abfrage. Eine BSSID allein heißt nur, dass die SSID am Funkmodul
// eingerichtet ist. Als ausgestrahlt gilt sie erst, wenn Access Point und Funkmodul laut Central in Betrieb sind.
// Spalten und Bänder gehen als Nummern an die Oberfläche: on/off sind Bitmasken (1 = 2,4 GHz, 2 = 5 GHz, 4 = 6 GHz, 8 = Band unbekannt)
const SM_BIT = { 24: 1, 5: 2, 6: 4 };
// Woher ein Access Point seine SSIDs erbt: die unterste Ebene, an der das WLAN-Profil für ihn zugeordnet ist (Gerät vor Gruppe, Site, Site Collection, Global).
// Profil und SSID können verschieden heißen, die ausgestrahlte SSID steht im Profil unter essid. Kommt sie dort aus einem Alias, bleibt die Herkunft offen
const SM_LV = ["global", "coll", "site", "group", "dev"];
async function ssidFrom() {   // → (Seriennummer, SSID) → Nummer der Ebene, -1 = unbekannt
  const d = await cfgLoad(), R = new Map([...d.R].filter(([, r]) => r.k === "wlan-ssids")), nm = new Map(), dv = new Map(), memo = new Map(); if (!R.size) return () => -1;
  const lib = await cfgRead("wlan-ssids", "view-type=LIBRARY", cfgNames(d, "wlan-ssids")).catch((e) => { console.log("WLAN-Profile: " + e.message); return { m: new Map() }; });
  R.forEach((r) => { const x = lib.m.get(r.n), e = x && x.essid, o = e && typeof e === "object" ? e : null; nm.set(r, o && yn(o["use-alias"]) ? "" : String((o ? o.name : e) || r.n)); });
  d.S.forEach((s) => { if (s.t === "dev" && s.sn && !s.off) dv.set(s.sn, s); });
  return (sn, ssid) => {
    if (!memo.has(sn)) { const m = new Map(), s = dv.get(sn); if (s) cfgOf(Object.assign({}, d, { R }), s).forEach((e, r) => { const n = nm.get(r), l = SM_LV.indexOf(e.lv[e.lv.length - 1].t); if (n && l > (m.has(n) ? m.get(n) : -1)) m.set(n, l); }); memo.set(sn, m); }
    const l = memo.get(sn).get(ssid); return l == null ? -1 : l;
  };
}
async function viewSsidMap() {
  const S = CONFIG.SITE_ID, part0 = listPart; let err = "", ferr = "";
  const [devs, bl, from] = await Promise.all([loadDevs(S), cSiteList(`${NM}/bssids?limit=1000`, S).catch((e) => { err = e.message; return null; }), ssidFrom().catch((e) => { ferr = e.message; return () => -1; })]);
  const aps = devs.filter((d) => d.type === "ap"), by = {}, cols = new Map(), all = knownAll(), fw = fwBy(); aps.forEach((d) => (by[d.id] = { d, c: {} }));
  (bl || []).forEach((b) => {
    const x = by[String(b.serialNumber || "")], s = String(pick(b, "wlanName", "ssid", "essid") || ""); if (!x || !s) return;
    const m = rawMac(b.radioMacAddress), r = x.d.radios.find((y) => y.num != null && b.radioNumber != null && String(y.num) === String(b.radioNumber)) || (m && x.d.radios.find((y) => y.mac === m)), bit = (r && SM_BIT[r.band]) || 8;
    if (!cols.has(s)) cols.set(s, { ssid: s, n: 0 });
    const c = (x.c[s] = x.c[s] || [0, 0]); c[x.d.on && !(r && r.off) ? 0 : 1] |= bit;
  });
  Object.values(by).forEach((x) => Object.keys(x.c).forEach((s) => { if (x.c[s][0]) cols.get(s).n++; }));
  const L = [...cols.values()].sort((a, b) => b.n - a.n || a.ssid.localeCompare(b.ssid)), ix = new Map(L.map((c, i) => [c.ssid, i]));
  return {
    err, ferr, part: !!bl && (listPart > part0 || bl.length >= 10000), cols: L, bands: ["24", "5", "6"].filter((b) => aps.some((d) => d.radios.some((r) => r.band === b))),
    // c: [Spalte, sendet, sendet nicht, Herkunft]; none: online, aber Central nennt keine BSSID, obwohl SSIDs eingerichtet sind oder die Anzahl fehlt
    list: aps.map((d) => { const k = Object.keys(by[d.id].c); return { id: d.id, name: d.name, on: d.on, sg: d.group, kn: devKn(all, devN(d), 0, fw.get(d.id)), none: !!bl && d.on && !k.length && d.wlc !== 0,
      pw: d.radios.map((r) => ({ b: r.band, off: r.off, p: r.power })), c: k.map((s) => [ix.get(s), by[d.id].c[s][0], by[d.id].c[s][1], from(d.id, s)]) }; }),
  };
}
// ------------------------- Topologie ---------------------------------
// Quelle ist die Topologie aus Central (LLDP). Was dort fehlt, kommt aus den Switch-Ports, dem AP-Uplink und dem Inventar.
const rootKey = () => `${DEMO ? KCP + "_root_demo" : tPrefix(TID) + "_root_" + CONFIG.SITE_ID}`;
const ROUTER_RX = /router|gateway|firewall|fritz|modem|speedport|opnsense|pfsense|fortigate|unifi.?(gw|dream)|\bsrx|\bisr\d|\basr\d/i;
// Uplink-Art eines Access Points
async function apUplink(id) {
  let a = await cGet(`${NM}/aps/${encodeURIComponent(id)}`); a = (a && (a.data || a.result || a.response)) || items(a)[0] || a || {};
  const raw = pick(a, "currentUplinkInuse", "currentUplinkInUse", "currentUplink", "uplinkType", "activeUplink"), o = raw && typeof raw === "object" ? raw : null;
  const t = String(o ? pick(o, "type", "uplinkType", "name") || "" : raw || ""), mesh = String(a.meshRole || "");
  const kind = /cell|lte|[345]g\b|usb/i.test(t) ? "cell" : /mesh/i.test(t) || /mesh[ _-]?point|^point/i.test(mesh) ? "mesh" : /sta\b|wi-?fi|wlan|wireless/i.test(t) ? "wlan" : /eth|wired/i.test(t) ? "eth" : "";
  const pt = [].concat(a.ports || []).find((p) => p && /^(true|yes)$/i.test(String(p.isUplink))), port = pt ? String(pick(pt, "name", "portName", "interfaceName", "portId", "id", "portNumber", "portIndex") || "") : "";
  // VLANs je Port und WLAN, für die VLAN-Ansicht der Topologie
  const vp = [].concat(a.ports || []).filter((p) => p && typeof p === "object").map((p) => { const t = vlanSet(p.allowedVlan), u = vNum(pick(p, "nativeVlan", "accessVlan")); return { p: String(p.name || p.portIndex || ""), u, t, q: /trunk/i.test(String(p.vlanMode || "")) && !t.length, no: !u && !t.length, up: isOn(p.status), upl: /^(true|yes)$/i.test(String(p.isUplink)) }; });
  const wl = [].concat(a.wlans || []).filter((w) => w && !/disabled/i.test(String(w.status || ""))).map((w) => ({ ssid: String(pick(w, "wlanName", "essid", "ssid") || ""), v: vNum(w.vlan) })).filter((w, i, l) => w.ssid && l.findIndex((x) => x.ssid === w.ssid && x.v === w.v) === i);
  apSsid[id] = new Set(wl.map((w) => w.ssid)).size;
  return kind || port || vp.length || wl.length ? { kind, vp, wl, port: /^\d+$/.test(port) ? "eth" + port : port, ssid: String(pick(a, "uplinkSsid", "uplinkSSID", "wifiUplinkSsid") || (o && pick(o, "ssid", "essid")) || "") } : null;
}
// Geräte, die Central zur Site zählt, die aber nicht unter Access Points, Switches oder Gateways stehen
const gwErr = {};
async function otherDevs(sid) {
  const raw = await sitesRaw().catch(() => []), me = raw.map(siteN).find((x) => x.id === sid), n = me && me.devs != null ? me.devs - cache.devs.length : 0, mt = cache.devs.reduce((s, d) => s + (d.mates ? d.mates.length : 0), 0);
  const l = extraOf(await siteInv(sid).catch(() => []), sid, new Set()).filter((x) => !devById(x.serialNumber) && !devByMac(x.macAddress));
  const list = l.filter((x) => n > 0 || (kindOf(x) && !isInfra(x))).map((x) => {
    const st = pick(x, "status", "deviceStatus");
    return { id: String(pick(x, "serialNumber", "id") || ""), nb: String(pick(x, "deviceName", "name", "serialNumber") || "Gerät"), kind: pretty(pick(x, "deviceType", "deviceFunction") || ""), model: x.model || x.partNumber || "", serial: x.serialNumber || "", mac: rawMac(x.macAddress), ip: x.ipv4 || "", on: onOf(st) };
  }).filter((x) => x.id);
  if (n <= 0) return { n: list.length, list, gwErr: "" };
  const n2 = mt ? Math.max(list.length, n - mt) : n; return { n: n2, list, gwErr: gwErr[sid] || "" };
}
function topoParse(raw) {
  let r = raw || {}; for (let i = 0; i < 3 && !(r.devices || r.nodes || r.links || r.edges); i++) r = pick(r, "data", "topology", "result", "response", "items") || {}, r = Array.isArray(r) ? r[0] || {} : r;
  const arr = (x) => (Array.isArray(x) ? x : x && typeof x === "object" ? Object.values(x) : []);
  return { devs: arr(r.devices || r.nodes), links: arr(r.links || r.edges) };
}
const umId = (v) => { const m = rawMac(String(v || "").replace(/^tpd_/i, "")); return m.length === 12 ? "um|" + m : ""; };
// Für die Karte auf der Übersicht: Central erneuert die Topologie nur alle 5 Minuten, so lange gilt auch der letzte Stand
const topoC = { key: "", t: 0, v: null, busy: null, push: false, again: false };
const topoKey = () => (DEMO ? "demo" : TID + CONFIG.API_BASE) + CONFIG.SITE_ID;
async function topoLoad(fresh, all) {
  const k = topoKey();
  if (!fresh && topoC.key === k && Date.now() - topoC.t < 600e3 && topoC.t >= freshAt) return topoC.v;
  const p = viewTopo(all); topoC.busy = k;
  try { const v = await p; if (topoKey() === k) Object.assign(topoC, { key: k, t: Date.now(), v, push: true }); return v; }
  catch (e) { if (!fresh && topoKey() === k) Object.assign(topoC, { key: k, t: Date.now() - 540e3, v: topoC.key === k && topoC.v || { err: e.message, nodes: [], links: [] }, push: true }); throw e; }
  finally { if (topoC.busy === k) topoC.busy = null; }
}
function topoLast() {   // letzter Stand mit aktuellem Gerätestatus
  if (topoC.key !== topoKey() || !topoC.v) return null;
  topoC.v.nodes.forEach((n) => { const d = devById(n.id); if (d) n.on = d.on; });
  return Object.assign({}, topoC.v, { vl: null });   // die Übersicht braucht die VLANs nicht
}
const topoDue = () => topoC.busy !== topoKey() && (topoC.key !== topoKey() || Date.now() - topoC.t >= 600e3);
async function viewTopo(all) {   // all: auch in großen Netzen Ports, Access Points und VLANs einzeln abfragen
  const S = CONFIG.SITE_ID; await loadDevs(S);
  const lean = LEAN() && !all, on = (t) => cache.devs.filter((d) => d.type === t && d.on), apl = lean ? [] : on("ap").slice(0, 12), prt = {}, upl = {}; let sws = on("switch").slice(0, 12);
  let err = "", raw = null;
  const topoGet = async () => {
    try { raw = await cGet(`${NM}/topology/${encodeURIComponent(S)}`); }
    catch (e) { err = e.message; if (/\b404\b/.test(e.message)) try { raw = await cGet(`/network-monitoring/v1alpha2/topology/${encodeURIComponent(S)}`); err = ""; } catch (x) {} }
  };
  if (lean) {   // nur die Switches der Übersicht und die beiden mit den meisten Verbindungen zu anderen Switches: Dort steckt meist der Weg ins Internet
    await topoGet(); const n = {}, T = topoParse(raw); T.links.forEach((x) => { const a = devById(pick(x, "from", "source", "fromSerial")), b = devById(pick(x, "to", "target", "toSerial")); if (a && b && a.type === "switch" && b.type === "switch") [a, b].forEach((d) => (n[d.id] = (n[d.id] || 0) + 1)); });
    const l = on("switch"); if (T.links.length) sws = [...new Set(l.slice(0, 3).concat(l.filter((d) => n[d.id]).sort((a, b) => n[b.id] - n[a.id]).slice(0, 2)))];
  }
  const [, oth] = await Promise.all([lean ? null : topoGet(), otherDevs(S)].concat(sws.map((d) => loadPorts(d, false, LEAN()).then((r) => (prt[d.id] = r.ports)).catch(() => { if (!portC[d.id]) portC[d.id] = null; })), apl.map((d) => apUplink(d.id).then((u) => { if (u) upl[d.id] = u; }).catch(() => null))));
  if (topoXSet(S, topoParse(raw).devs)) topoC.again = true;
  const N = {}, alias = {}, L = [], T = topoParse(raw), src = T.devs.length ? "central" : "lldp";
  const add = (id, o) => (N[id] = Object.assign({ id, type: "other", name: "", nb: "", model: "", on: null, h: "", hr: "", ip: "", mac: "", dev: false, net: false, upl: null, p: null, l: null }, N[id] || {}, o));
  const addDev = (d) => add(d.id, { type: d.type, name: d.name, model: d.model, on: d.on, ip: d.ip, mac: d.mac, dev: true, upl: upl[d.id] || null });
  T.devs.forEach((x) => {
    const sn = String(pick(x, "serial", "serialNumber", "id", "mac") || ""), mac = rawMac(pick(x, "mac", "macAddress")), d = devById(sn) || devByMac(mac), um = /^tpd_/i.test(sn);
    if (!sn) return;
    const id = d ? d.id : um ? umId(sn) || umId(mac) || "um|" + sn.slice(4) : sn, fn = String(pick(x, "deviceFunction", "type", "deviceType") || ""), hl = String(x.health || "");
    [sn, x.serial, x.serialNumber, x.id, x.mac, x.stackId].forEach((k) => { if (k) alias[String(k)] = id; });
    if (d) addDev(d); else add(id, { type: um ? "um" : isBridge(x) ? "bridge" : /gateway/i.test(fn) ? "gateway" : /switch/i.test(fn) ? "switch" : /access.?point|\bap\b/i.test(fn) ? "ap" : "other", nb: String(pick(x, "name", "deviceName", "hostname") || ""), model: x.model || "", on: x.status ? isOn(x.status) : null, ip: pick(x, "ipv4", "ip") || "", mac });
    Object.assign(N[id], { h: /poor|bad|critical/i.test(hl) ? "c" : /fair|warn/i.test(hl) ? "w" : "", hr: [].concat(x.healthReason || []).filter((v) => typeof v === "string").join(", "), net: x.internet === true });
  });
  const link = (a, b, o) => {   // je Gerätepaar eine Verbindung, mehrere Ports werden gesammelt
    if (!a || !b || a === b) return null;
    let l = L.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a)); const sw = l && l.a !== a;
    if (!l) L.push((l = { a, b, ap: [], bp: [], speed: null, h: "", hr: "", sib: false, stp: "", lag: false }));
    const put = (k, v) => v.forEach((p) => { if (p && !l[k].includes(p)) l[k].push(p); });
    put(sw ? "bp" : "ap", o.ap || []); put(sw ? "ap" : "bp", o.bp || []);
    ["speed", "h", "hr", "sib", "stp", "lag"].forEach((k) => { if (o[k]) l[k] = o[k]; });
    return l;
  };
  T.links.forEach((x) => {
    const end = (v) => { v = String(v || ""); if (!v) return ""; const id = alias[v] || (devById(v) ? v : /^tpd_/i.test(v) ? umId(v) || "um|" + v.slice(4) : v); if (!N[id]) { const d = devById(id); if (d) addDev(d); else add(id, { type: id.startsWith("um|") ? "um" : "other", nb: "", mac: id.startsWith("um|") ? rawMac(id.slice(3)) : "" }); } return id; };
    const pl = (l) => (Array.isArray(l) ? l : []), pn = (l) => pl(l).map((p) => String((p && typeof p === "object" ? pick(p, "name", "port", "interface") : p) || "")).filter(Boolean), sp = num(x.speed), hl = String(x.health || "");
    link(end(pick(x, "from", "source", "fromSerial")), end(pick(x, "to", "target", "toSerial")), { ap: pn(x.fromPortList), bp: pn(x.toPortList), speed: sp ? (sp <= 800 ? sp * 1000 : sp >= 1e6 ? sp / 1e6 : sp) : null, h: /poor|bad|down/i.test(hl) ? "c" : /fair|warn/i.test(hl) ? "w" : "", hr: [].concat(x.healthReason || []).filter((v) => typeof v === "string").join(", "), sib: x.isSibling === true, stp: /block|discard|altern/i.test(String(x.stpState || "")) ? "block" : "", lag: /lag/i.test(String(x.edgeType || "")) || pl(x.fromPortList).some((p) => p && p.lag) });
  });
  // Switch-Ports: LLDP-Nachbarn, die in der Topologie fehlen, echte Port-Geschwindigkeit und Uplink-Kennzeichen
  const upP = {};
  sws.forEach((s) => { if (!N[s.id]) addDev(s); (prt[s.id] || []).filter((p) => p.up).forEach((p) => {
    const d = devById(p.nbSerial) || devByMac(p.nbMac) || devByName(p.nb); let id = d ? d.id : "";
    if (!d && (p.nb || p.nbMac || p.nbSerial)) {
      id = alias[p.nbSerial] || umId(p.nbSerial) || umId(p.nbMac) || (L.find((l) => (l.a === s.id && l.ap.includes(p.id)) || (l.b === s.id && l.bp.includes(p.id))) || { a: "", b: "" })[L.some((l) => l.a === s.id && l.ap.includes(p.id)) ? "b" : "a"] || (Object.values(N).find((n) => n.type === "um" && n.nb && n.nb === p.nb) || {}).id || "um|" + s.id + ":" + p.id;
      if (!N[id]) add(id, { type: "um", nb: p.nb, mac: rawMac(p.nbMac), ip: p.nbIp });
      const n = N[id]; if (n.type === "um") { n.nb = n.nb || p.nb; n.ip = n.ip || p.nbIp; n.model = n.model || p.nbKind; n.mac = n.mac || rawMac(p.nbMac); }
    } else if (d && !N[id]) addDev(d);
    if (id) link(s.id, id, { ap: [p.id], bp: p.nbPort && !L.some((l) => (l.a === s.id && l.b === id && l.bp.length) || (l.b === s.id && l.a === id && l.ap.length)) ? [p.nbPort] : [], speed: p.speed });
    if (p.uplink) (upP[s.id] = upP[s.id] || []).push({ port: p.id, speed: p.speed, to: id });
  }); });
  // Nennt der Access Point per LLDP keinen Port oder nur eine MAC-Adresse, gilt sein eigener Uplink-Port
  L.forEach((l) => [["a", "ap"], ["b", "bp"]].forEach(([e, k]) => { const u = upl[l[e]]; if (u && u.port && (!l[k].length || (l[k].length === 1 && rawMac(l[k][0]).length === 12))) l[k] = [u.port]; }));
  cache.devs.forEach((d) => { if (!N[d.id]) addDev(d); });
  oth.list.forEach((x) => { const h = Object.values(N).find((n) => n.id === x.id || (x.mac && n.mac === x.mac)); if (h) { h.nb = h.nb || x.nb; h.model = h.model || x.model || x.kind; if (h.on == null) h.on = x.on; } else add(x.id, { nb: x.nb, model: x.model || x.kind, on: x.on, ip: x.ip, mac: x.mac }); });
  const root = topoRoot(N, L, upP, kcGet(rootKey()));
  topoTree(N, L, root ? root.id : null);
  const vl = lean ? null : await vlanData(prt, upl).catch(() => null);
  Object.values(N).forEach((n) => { if (n.upl) n.upl = n.upl.kind ? { kind: n.upl.kind, ssid: n.upl.ssid } : null; });
  return { lean, src, err: src === "lldp" ? err : "", root, nodes: Object.values(N), links: L, vl, unk: Math.max(0, oth.n - oth.list.length), more: cache.devs.filter((d) => d.type === "switch" && d.on).length > 12 };
}
const nbOf = (L, id) => L.filter((l) => l.a === id || l.b === id).map((l) => (l.a === id ? l.b : l.a));
// Wo geht es ins Internet? how: pin (selbst festgelegt), gw, net (Central), cell/wlan (AP), port (Uplink-Port), router (Name), guess, none
function topoRoot(N, L, upP, pin) {
  const all = Object.values(N), deg = (n) => nbOf(L, n.id).length, by = (f) => all.filter(f).sort((a, b) => (b.on === true) - (a.on === true) || deg(b) - deg(a))[0];
  if (pin && N[pin]) return { id: pin, how: "pin", port: "" };
  let r = by((n) => n.type === "gateway"); if (r) return { id: r.id, how: "gw", port: "" };
  r = by((n) => n.net); if (r) return { id: r.id, how: "net", port: "" };
  r = by((n) => n.type === "ap" && n.upl && (n.upl.kind === "cell" || n.upl.kind === "wlan")); if (r) return { id: r.id, how: r.upl.kind, port: "" };
  // Uplink-Ports nach oben folgen
  const start = by((n) => n.type === "switch" && upP[n.id]) || by((n) => n.type === "switch") || by((n) => n.type !== "um" && deg(n)); if (!start) return null;
  let cur = start, how = "none"; const seen = new Set();
  while (cur && !seen.has(cur.id)) { seen.add(cur.id); const u = (upP[cur.id] || []).find((x) => x.to && N[x.to] && !seen.has(x.to) && N[x.to].type !== "ap"); if (!u) break; cur = N[u.to]; how = "port"; }
  if (cur.type !== "switch") return { id: cur.id, how, port: "" };
  const um = nbOf(L, cur.id).map((i) => N[i]).filter((n) => n && n.type === "um"), rt = um.filter((n) => ROUTER_RX.test([n.nb, n.model].join(" ")));
  if (rt.length) return { id: rt[0].id, how: "router", port: "" };
  const free = (upP[cur.id] || []).filter((x) => !x.to); if (free.length) return { id: cur.id, how: "port", port: free.map((x) => x.port).join(", ") };
  if (um.length === 1) return { id: um[0].id, how: "guess", port: "" };
  return { id: cur.id, how: "none", port: "" };
}
// Baum ab dem Weg ins Internet; nicht verbundene Teile bekommen eine eigene Spitze
function topoTree(N, L, root) {
  const seen = new Set(), rank = { gateway: 0, switch: 1, bridge: 2, other: 2, ap: 3, um: 4 };
  const walk = (r) => { const q = [r]; seen.add(r); while (q.length) { const c = q.shift(); L.map((l, i) => [l, i]).filter(([l]) => l.a === c || l.b === c).sort((x, y) => (x[0].stp === "block") - (y[0].stp === "block") || x[0].sib - y[0].sib).forEach(([l, i]) => { const o = l.a === c ? l.b : l.a; if (seen.has(o)) return; seen.add(o); N[o].p = c; N[o].l = i; q.push(o); }); } };
  if (root) walk(root);
  Object.values(N).sort((a, b) => rank[a.type] - rank[b.type] || nbOf(L, b.id).length - nbOf(L, a.id).length).forEach((n) => { if (!seen.has(n.id)) walk(n.id); });
}
function setRoot(id) { const k = rootKey(); if (id) Keychain.set(k, id); else if (Keychain.contains(k)) Keychain.remove(k); }
// Topologie im PDF-Bericht: gezeichneter Baum, solange er lesbar auf die Seite passt, dazu jedes Gerät mit Uplink, Port und Geschwindigkeit
// Text für eine Spalte umbrechen: an Leerzeichen, zu lange Wörter hinter Trennzeichen, notfalls mittendrin
function pdfLines(d, s, max, size, bold) {
  const w = (x) => d.width(x, size, bold), out = []; let z = "";
  String(s).split(" ").forEach((q) => {
    if (z && w(z + " " + q) <= max) { z += " " + q; return; } if (z) out.push(z); z = q;
    while (w(z) > max && z.length > 1) { let n = z.length - 1; while (n > 1 && w(z.slice(0, n)) > max) n--; const m = z.slice(0, n).search(/[-_./:][^-_./:]*$/); if (m > 2) n = m + 1; out.push(z.slice(0, n)); z = z.slice(n); }
  });
  out.push(z); return out;
}
function pdfTopo(tp, h) {
  const { d, T, C, INK, MUT, ACC, LOC, mark, head, empty, table, para } = h, M = d.M, CW = d.CW;
  if (!tp || tp.err && !tp.nodes.length) { head("Topologie", ""); empty("Topologie nicht verfügbar."); return; }
  const N = tp.nodes, L = tp.links, by = {}, kids = {}; N.forEach((n) => (by[n.id] = n));
  if (!N.length) { head("Topologie", ""); empty("Central kennt an dieser Site keine Geräte."); return; }
  const rk = { gateway: 0, switch: 1, bridge: 2, other: 2, ap: 3, um: 4 }, nm = (n) => n.name || n.nb || (n.mac ? fmtMac(n.mac) : T("Fremdgerät")), cmp = (a, b) => rk[a.type] - rk[b.type] || String(nm(a)).localeCompare(nm(b), undefined, { numeric: true });
  N.forEach((n) => { if (n.p) (kids[n.p] = kids[n.p] || []).push(n); }); Object.values(kids).forEach((l) => l.sort(cmp));
  const R = tp.root, rn = R && by[R.id], sure = rn && !/none|guess/.test(R.how), spd = (m) => (!m ? "–" : m >= 1000 ? (m / 1000).toLocaleString(LOC) + " Gbit/s" : Math.round(m) + " Mbit/s");
  const lh = (n) => (n.p && L[n.l] && L[n.l].h) || "", tone = (n) => (n.on === false || n.h === "c" || lh(n) === "c" ? "c" : n.h || lh(n) || (n.on ? "g" : "n")), kind = (n) => (n.type === "um" ? T("nicht verwaltet") : n.on === false ? "offline" : n.model || { ap: "Access Point", switch: "Switch", gateway: "Gateway", bridge: "5G Bridge" }[n.type] || "");
  const linked = new Set(); L.forEach((l) => { linked.add(l.a); linked.add(l.b); });
  const tops = N.filter((n) => !n.p && (n === rn || linked.has(n.id))).sort((a, b) => (b === rn) - (a === rn) || cmp(a, b)), iso = N.filter((n) => !n.p && n !== rn && !linked.has(n.id)).sort(cmp);
  d.need(110);
  head("Topologie", N.length + " " + T(N.length === 1 ? "Gerät" : "Geräte") + " · " + L.length + " " + T(L.length === 1 ? "Verbindung" : "Verbindungen"));
  const how = !rn ? "" : { pin: "von dir festgelegt", gw: "Gateway der Site", net: "von Central als Internetzugang gemeldet", wlan: "Access Point mit WLAN-Uplink", cell: "Access Point mit Mobilfunk-Uplink", port: R.port ? "Uplink-Port " + R.port + ", Gegenstelle meldet kein LLDP" : "Gegenstelle am Uplink-Port", router: "Router oder Firewall, am Namen erkannt", guess: "vermutet: einziges fremdes Gerät am Switch", none: "" }[R.how];
  mark(M + 3.5, d.y + 3, sure ? "g" : "w"); d.text(M + 12, d.y, T("Weg ins Internet") + ": " + (rn && R.how !== "none" ? nm(rn) + (how ? " (" + T(how) + ")" : "") : T("nicht erkannt")), { size: 9.5, max: CW - 12 }); d.y -= 16;
  const fremd = N.filter((n) => n.type === "um").length;
  d.text(M, d.y, N.length - fremd + " " + T("von Central verwaltet"), { size: 9.5, bold: true }); { const w1 = d.width(N.length - fremd + " " + T("von Central verwaltet"), 9.5) * 1.08 + 14; if (fremd) d.text(M + w1, d.y, fremd + " " + T("nicht verwaltet (fremd)"), { size: 9.5, color: MUT }); } d.y -= 16;
  // Baum: ein Gerät je Zeile mit vollem Namen, Einrückung = hängt am Gerät darüber. Nur Access Points und fremde Geräte ohne weitere Geräte werden je Switch gezählt.
  const LN = "#a1a1a8", TR = [], drawn = new Set(), plain = (n) => (n.type === "ap" || n.type === "um") && !kids[n.id], n1 = (n) => n.toLocaleString(LOC);
  const walk = (n, l, up) => {
    if (drawn.has(n.id)) return; drawn.add(n.id); const row = { n, l, up }; TR.push(row);
    const ks = (kids[n.id] || []).filter((x) => !drawn.has(x.id)), few = ks.filter(plain).length <= 3, solo = ks.filter((x) => few || !plain(x)), rest = few ? [] : ks.filter(plain);
    solo.forEach((x) => walk(x, l + 1, n)); if (rest.length) TR.push({ b: rest, l: l + 1 });
  };
  tops.concat(iso.filter((n) => !plain(n))).forEach((n) => walk(n, 0, null));
  if (TR.length) {
    const net = rn && R.how !== "none", base = net ? 1 : 0, ST = Math.min(18, 110 / (Math.max(0, ...TR.map((r) => r.l)) + 1)), X = [M + 246, M + 336, M + 390, M + CW], cx = (l) => M + 4 + l * ST;
    let sh = 0; TR.forEach((r) => { if (r.n && !r.up) sh = r.n === rn ? base : 0; r.l += sh; });
    // letzte Zeile je Ebene: Linie endet dort
    TR.forEach((r, i) => { let j = i + 1; while (j < TR.length && TR[j].l > r.l) j++; r.last = !(j < TR.length && TR[j].l === r.l); r.kid = i + 1 < TR.length && TR[i + 1].l > r.l; });
    const th = () => { [["Gerät", M], ["Modell", X[0]], ["Port oben", X[1]], ["Eigener Port", X[2]], ["Geschwindigkeit", X[3] - 2, "r"]].forEach(([s, x, align]) => d.text(x, d.y, T(s), { size: 8, bold: true, color: MUT, align: align || "l" })); d.y -= 5; d.line(M, d.y, M + CW, d.y, "#d8d8dc", 0.5); d.y -= 13; };
    para(T("Eingerückte Geräte hängen am Gerät darüber. „Port oben“ ist der Port an diesem oberen Gerät."), 8, MUT); d.y -= 5; d.need(50); th();
    if (net) { const w = d.width("Internet", 8) * 1.08 + 14; d.rrect(M, d.y - 4, w, 14, 7, ACC); d.text(M + 7, d.y, "Internet", { size: 8, bold: true, color: "#ffffff" }); d.line(cx(0), d.y - 4, cx(0), d.y - 9, LN, 0.8); d.y -= 18; }
    const open = [];
    TR.forEach((r, i) => {
      const n = r.n, k = n && n.p && L[n.l], x = cx(r.l), xt = x + 9; let cells, tn, name;
      if (n) {
        const me = k ? (k.a === n.id ? k.ap : k.bp) : n === rn && R.port ? [R.port] : [], ot = k ? (k.a === n.id ? k.bp : k.ap) : []; tn = tone(n); name = nm(n);
        cells = [kind(n) || "–", portSpans(ot).join(", ") || "–", portSpans(me).join(", ") || "–", k ? spd(k.speed) : "–"];
      } else {
        const c = (ty, one, many) => { const l = r.b.filter((q) => q.type === ty), off = l.filter((q) => q.on === false).length; return l.length ? n1(l.length) + " " + T(l.length === 1 ? one : many) + (off ? " (" + n1(off) + " offline)" : "") : ""; }, ts = r.b.map(tone);
        name = [c("ap", "Access Point", "Access Points"), c("um", "nicht verwaltetes Gerät", "nicht verwaltete Geräte")].filter(Boolean).join(" · "); tn = ts.includes("c") ? "c" : ts.includes("w") ? "w" : ts.includes("g") ? "g" : "n";
      }
      const bold = !!n && n.type !== "ap" && n.type !== "um", ls = n ? [pdfLines(d, name, X[0] - xt - 8, 9, bold)].concat(cells.slice(0, 3).map((c, i) => pdfLines(d, c, [82, 48, 56][i], 8.5))) : [pdfLines(d, name, M + CW - xt, 9)], h1 = Math.max(...ls.map((q) => q.length)), H = 15 + (h1 - 1) * 11;
      if (d.y - H - (TR[i + 1] && TR[i + 1].b ? 15 : 0) < M + 22) { d.page(); th(); }
      const top = d.y + 12, mid = d.y + 3, bot = top - H, bad = k && k.h ? C[k.h] : "", lc = bad || LN, lw = bad ? 1.6 : 0.8;
      open.length = Math.max(0, r.l - 1); open.forEach((o, i) => { if (o) d.line(cx(i), top, cx(i), bot, LN, 0.8); });
      if (r.l) { const px = cx(r.l - 1); d.line(px, top, px, r.last ? mid : bot, LN, 0.8); d.line(px, mid, x - 5, mid, lc, lw); open[r.l - 1] = !r.last; }
      if (r.kid) d.line(x, mid - 4.5, x, bot, LN, 0.8);
      mark(x, mid, tn); const col = n && n.type !== "um" ? INK : MUT;
      ls[0].forEach((s, i) => d.text(xt, d.y - i * 11, s, { size: 9, bold, color: col }));
      if (n) { ls.slice(1).forEach((l, j) => l.forEach((s, i) => d.text(X[j], d.y - i * 11, s, { size: 8.5, color: j ? col : MUT }))); d.text(X[3], d.y, cells[3], { size: 8.5, color: bad || MUT, align: "r" }); }
      d.y -= H;
    });
    d.y -= 8;
  }
  // Einzelheiten, soweit der Baum sie nur zusammenfasst: Access Points und fremde Geräte
  const rows = [], um = [], un = (x) => nm(x) + (x.type === "um" ? " (" + T("fremd") + ")" : ""), seen = new Set(), add = (n, l) => {
    if (seen.has(n.id)) return; seen.add(n.id); const k = n.p && L[n.l], up = n.p && by[n.p], me = k ? (k.a === n.id ? k.ap : k.bp) : [], ot = k ? (k.a === n.id ? k.bp : k.ap) : [];
    const f = n.type === "um";
    if (f || n.type === "ap") (f ? um : rows).push([{ t: nm(n), tone: tone(n) }, f ? n.model : kind(n), up ? un(up) : n === rn && R.how !== "none" ? "Internet" : T("nicht erkannt"), up ? ot.join(", ") : "", up ? me.join(", ") : n === rn ? R.port : "", k ? spd(k.speed) : ""]);
    (kids[n.id] || []).forEach((x) => add(x, f ? l : l + 1));
  };
  tops.concat(iso).forEach((n) => add(n, 0));
  (N.every((n) => n.type !== "ap" || drawn.has(n.id)) ? [] : [["Access Points", rows, 120]]).concat(um.length && N.some((n) => n.type === "um" && !drawn.has(n.id)) ? [["Nicht von Central verwaltet (fremd)", um, 60]] : []).forEach(([t, l, max]) => {
    if (!l.length) return; d.need(64); d.y -= 2; d.text(M, d.y, T(t) + " · " + l.length, { size: 10.5, bold: true }); d.y -= 16;
    table([{ t: "Gerät", w: 2.3 }, { t: "Modell", w: 1.7 }, { t: "Uplink zu", w: 2.7 }, { t: "Port dort", w: 1.2 }, { t: "Eigener Port", w: 1.3 }, { t: "Geschwindigkeit", w: 1.5, r: 1 }], l.slice(0, max));
    if (l.length > max) empty(l.length - max + " weitere Zeilen"); d.y -= 6;
  });
  const bad = L.filter((l) => l.h);
  if (bad.length) { para(T("Auffällige Verbindungen") + ": " + bad.slice(0, 12).map((l) => nm(by[l.a]) + " – " + nm(by[l.b]) + (l.hr ? " (" + l.hr + ")" : l.h === "c" ? " (" + T("gestört") + ")" : "")).join("; "), 8.5, MUT); d.y -= 4; }
  const used = new Set(N.map((n) => n.l).filter((x) => x != null)), ex = L.filter((l, i) => !used.has(i));
  if (ex.length) { d.need(60); d.text(M, d.y, T("Zusätzliche Verbindungen"), { size: 9.5, bold: true }); d.y -= 15; table([{ t: "Gerät", w: 2.6 }, { t: "Port", w: 1.3 }, { t: "Gerät", w: 2.6 }, { t: "Port", w: 1.3 }, { t: "Hinweis", w: 2 }, { t: "Geschwindigkeit", w: 1.5, r: 1 }], ex.slice(0, 20).map((l) => [nm(by[l.a]), l.ap.join(", "), nm(by[l.b]), l.bp.join(", "), l.stp ? T("durch STP blockiert") : l.lag ? "LAG" : "", spd(l.speed)])); }
  if (iso.length) para(T("Offline-Geräte und Geräte ohne LLDP nimmt Central nicht in die Topologie auf."), 8, MUT);
}
// ------------------------- Insights ----------------------------------
// Hinweise von Central mit betroffenen Sites. Die Einzelheiten („data“) liefert Central nur je Site und Insight, ihr Aufbau hängt vom Insight ab.
const insUrl = (q) => `/network-notifications/v1/insights?${q}`;
function insN(x, sid) {
  const imp = (Array.isArray(x.impactedSites) ? x.impactedSites : []).map((s) => ({ id: String(s.siteId || ""), name: s.siteName || "", dev: rnd(s.impactedDeviceCount) || 0, cli: rnd(s.impactedClientCount) || 0 }));
  const me = imp.find((s) => s.id === sid) || null, cat = String(x.category || "");
  return { id: String(x.insightId || x.id || ""), siteId: String(x.siteId || ""), title: String(x.title || ""), text: insTxt(x.description || ""), cat: /_/.test(cat) || cat === cat.toUpperCase() ? pretty(cat) : cat, t: ms(x.timestamp), sites: imp, here: me || (String(x.siteId || "") === sid && !imp.length ? { id: sid, name: "", dev: 0, cli: 0 } : null) };
}
// Je Insight ein Eintrag: neuester Stand, Sites zusammengeführt. Ohne Titel und Text gibt es nichts zu zeigen.
function insMerge(raw, sid) {
  const by = new Map();
  raw.map((x) => insN(x, sid)).filter((x) => x.id && (x.title || x.text)).sort((a, b) => b.t - a.t).forEach((x) => {
    const o = by.get(x.id); if (!o) { by.set(x.id, x); return; }
    x.sites.forEach((s) => { if (!o.sites.some((y) => y.id === s.id)) o.sites.push(s); }); o.here = o.here || x.here;
  });
  return [...by.values()].map((x) => Object.assign(x, { title: x.title || x.text.slice(0, 80) }));
}
async function siteInsights(sid) {
  const l = insMerge(await cList(insUrl(`limit=50&site-id=${encodeURIComponent(sid)}`)), sid);
  l.forEach((x) => { x.here = x.here || { id: sid, name: "", dev: 0, cli: 0 }; });
  return l.sort((a, b) => (b.here.dev + b.here.cli) - (a.here.dev + a.here.cli) || b.t - a.t);
}
async function viewInsights() {
  const S = CONFIG.SITE_ID, [here, all] = await Promise.all([siteInsights(S), cList(insUrl("limit=50")).then((r) => insMerge(r, S)).catch(() => null)]);
  return { list: here, all };
}
async function viewInsight(key) {   // key = Insight|Site
  const [id, s] = String(key).split("|"), sid = s || CONFIG.SITE_ID; await devsReady();
  const r = await cGet(insUrl(`site-id=${encodeURIComponent(sid)}&insight-id=${encodeURIComponent(id)}`)), l = items(r), x = insMerge(l, sid)[0];
  if (!x) throw new Error("Central führt diesen Insight nicht mehr");
  const raw = l.map((y) => y.data).filter((y) => y != null && y !== "");
  return Object.assign(x, { here: x.here || { id: sid, name: "", dev: 0, cli: 0 }, blocks: raw.length ? insBlocks(raw.length === 1 ? raw[0] : raw) : [] });
}
// „data“ lesbar machen: Listen werden Tabellen, Einzelwerte Feld und Wert. Interne Kennungen stehen getrennt am Ende.
const INS_HIDE = /(^|[a-z_])(tenant|customer|record)_?id$|^cid$/i, INS_TECH = /analy[sz]er|schema|(_|[a-z])I[dD]$|_id$|^id$|uuid|^is_?active$|^site_?count$/i, INS_FIRST = /recommend|action|remed|resol|suggest|solution|cause|reason/i;
const insKey = (k) => { const s = String(k).replace(/([a-z\d])([A-Z])/g, "$1 $2").replace(/[_\-.]+/g, " ").trim().replace(/^no of /i, "number of ").replace(/^no (devices|tenants|switches|aps|clients|sites)\b/i, "number of $1").replace(/ w (?=recommend)/i, " with "); return s ? s[0].toUpperCase() + s.slice(1) : ""; };
// Links aus HTML und Markdown als Text mit Adresse, übrige HTML-Tags entfernen
const insTxt = (s) => String(s).replace(/<a\s[^>]*href=["']?(https?:[^"'\s>]+)["']?[^>]*>([\s\S]*?)<\/a>/gi, (m, u, t) => (t.trim() && t.trim() !== u ? t.trim() + ": " : "") + u + " ").replace(/\[([^\]\n]+)\]\((https?:[^)\s]+)\)/g, "$1: $2").replace(/<\/?[a-z][^>]*>/gi, " ").replace(/[ \t]{2,}/g, " ").trim();
function insVal(v, k) {
  if (v == null || v === "") return "";
  if (typeof v === "boolean") return tr(v ? "ja" : "nein");
  if (/time|date|timestamp|(^|[a-z_])at$|seen/i.test(k) && ms(v) > 1e12 && !/minutes|duration|to_|exhaust/i.test(k)) return new Date(ms(v)).toLocaleString(LANG === "en" ? "en-GB" : "de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  if (typeof v === "number") return (Math.round(v * 100) / 100).toLocaleString(LANG === "en" ? "en-GB" : "de-DE");
  let s = insTxt(v); if (s.length > 1500) s = s.slice(0, 1500).replace(/\S*$/, "") + "…";
  if (ANON && !/^[\d.,\s%]+$/.test(s)) { const t = aText(s); s = t !== s ? t : /ssid|essid|wlan/i.test(k) ? aPseudo("ssid", s) : /serial/i.test(k) ? aPseudo("sn", s) : /user|client|host/i.test(k) ? aPseudo("client", s) : /site/i.test(k) ? aPseudo("site", s) : /name|device|switch|gateway|(^|_)ap($|_)|group/i.test(k) ? aPseudo("infra", s) : s; }
  return s;
}
function insBlocks(data) {
  const parse = (v) => { if (typeof v !== "string" || !/^\s*[[{"]/.test(v)) return v; try { return parse(JSON.parse(v)); } catch (e) { return v; } }, out = [], tech = [];
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v), leaf = (v) => v == null || typeof v !== "object", some = (v) => !(v == null || v === "" || (typeof v === "object" && !Object.keys(v).length));
  const short = (v, k) => (leaf(v) ? insVal(v, k) : Array.isArray(v) ? v.slice(0, 6).map((x) => short(x, k)).filter(Boolean).join(", ") + (v.length > 6 ? " …" : "") : Object.keys(v).filter((x) => some(v[x])).slice(0, 5).map((x) => insKey(x) + ": " + short(parse(v[x]), x)).join(", "));
  const walk = (v, name, d) => {
    v = parse(v); if (!some(v) || out.length >= 14) return;
    if (leaf(v)) { const s = /^\s*[[{]/.test(String(v)) ? "" : insVal(v, name); if (s) out.push({ h: insKey(name), txt: s, first: INS_FIRST.test(name) }); return; }
    if (Array.isArray(v)) {
      const o = v.map(parse).filter(isObj);
      if (!o.length) { const s = short(v, name); if (s) out.push({ h: insKey(name), txt: s, first: INS_FIRST.test(name) }); return; }
      if (o.length === 1 && d < 4) { walk(o[0], name, d + 1); return; }
      const cols = []; o.slice(0, 50).forEach((r) => Object.keys(r).forEach((k) => { if (!cols.includes(k) && some(r[k])) cols.push(k); }));
      const use = cols.filter((k) => !INS_HIDE.test(k) && !INS_TECH.test(k)).slice(0, 8);
      if (use.length) out.push({ h: insKey(name), first: INS_FIRST.test(name) && !/statist/i.test(name), cols: use.map(insKey), rows: o.slice(0, 50).map((r) => use.map((k) => short(parse(r[k]), k))), more: Math.max(0, o.length - 50) });
      return;
    }
    const ks = Object.keys(v).filter((k) => some(v[k]) && !INS_HIDE.test(k)), lf = ks.filter((k) => leaf(parse(v[k]))), kvs = (l) => l.map((k) => [insKey(k), insVal(parse(v[k]), k)]).filter((x) => x[1]);
    const kv = kvs(lf.filter((k) => !INS_TECH.test(k))); tech.push(...kvs(lf.filter((k) => INS_TECH.test(k))));
    if (kv.length) out.push(Object.assign({ h: insKey(name), kv: kv.slice(0, 30) }, name ? { first: INS_FIRST.test(name) && !/statist/i.test(name) } : { root: true }));
    if (d < 4) ks.filter((k) => !leaf(parse(v[k]))).forEach((k) => walk(v[k], k, d + 1)); else ks.filter((k) => !leaf(parse(v[k]))).forEach((k) => out.push({ h: insKey(k), txt: short(parse(v[k]), k) }));
  };
  walk(data, "", 0);
  // Empfehlung und Ursache zuerst, allgemeine Angaben danach, Kennungen eingeklappt am Ende
  const rk = (b) => (b.first ? 0 : b.root ? 2 : 1), seen = new Set(), l = out.map((b, i) => [b, i]).sort((a, b) => rk(a[0]) - rk(b[0]) || a[1] - b[1]).map((x) => x[0]);
  if (l.length > 1) l.forEach((b) => { if (b.root) b.h = tr("Weitere Angaben"); });
  const te = tech.filter((x) => { const k = x.join("|"); return !seen.has(k) && seen.add(k); }).slice(0, 30);
  return te.length && !ANON ? l.concat([{ tech: true, kv: te }]) : l;
}

// ------------------------- Suche über alle Sites ---------------------
// Verzeichnis aus den Listen des ganzen Kontos (Geräte, Clients, Sites), 5 Minuten gemerkt. Gesucht wird darin ohne weitere Abfrage
const gIdx = { key: "", t: 0, l: null, sites: 0, part: "", busy: null, push: false, mac: {} };
let gQ = "";
const gKey = () => (DEMO ? "demo" : TID + CONFIG.API_BASE);
function gDev(d, sn) { return { k: d.type, id: d.id, name: d.name, model: d.model, ip: d.ip, mac: d.mac, serial: d.serial, sid: d.siteId, site: sn[d.siteId] || "", on: d.on, _m: (d.mates || []).map((m) => m.id).join(" ") }; }
function gCli(c, sn, ap) { const a = ap[c.apMac] || null; return { k: "client", id: c.mac, name: c.name, model: c.mfr || c.os, ip: c.ip, mac: c.mac, serial: "", sid: c.siteId, site: sn[c.siteId] || "", on: c.on, ssid: c.ssid, wired: c.wired, sw: a ? a.name : c.ap, user: c.user }; }
const gText = (x) => { x.x = [x.name, x.model, x.ip, x.serial, x._m, x.ssid, x.user, x.k === "site" ? x.note : x.site].filter(Boolean).join(" ").toLowerCase(); return x; };
async function gLoad() {
  const k = gKey(); if (gIdx.key === k && gIdx.l && Date.now() - gIdx.t < 300e3 && gIdx.t >= freshAt) return;
  if (gIdx.busy === k) return; gIdx.busy = k; gIdx.part = ""; let part = "";
  try {
    const miss = (n) => (e) => { part = part ? part + ", " + n : n; return null; };
    const [st, aps, sw, gw, cl] = await Promise.all([sitesRaw().catch(miss("Sites")), cList(`${NM}/aps?limit=1000`).catch(miss("Access Points")), cList(`${NM}/switches?limit=100`).catch(miss("Switches")), cList(`${NM}/gateways?limit=100`).catch(() => []), cList(`${NM}/clients?limit=1000`).catch(miss("Clients"))]);
    if (gKey() !== k) return;
    const sites = (st || []).map(siteN), sn = {}, ap = {}; sites.forEach((s) => (sn[s.id] = s.name));
    const devs0 = [[aps, "ap"], [sw, "switch"], [gw, "gateway"]].reduce((a, [l, t]) => a.concat((l || []).map((x) => { const d = devRaw(x, t); if (d.siteId && !sn[d.siteId] && x.siteName) sn[d.siteId] = x.siteName; return d; })), []).filter((d) => d.id), devs = stackMerge(devs0).concat(cache.devs.filter((d) => d.type === "bridge"));
    devs.forEach((d) => { ap[d.id] = d; (d.mates || []).forEach((m) => (ap[m.id] = d)); });
    const raw = cl ? cl.map(cliN).filter((c) => c.mac) : cache.clients;
    gIdx.l = sites.map((s) => ({ k: "site", id: s.id, name: s.name, note: s.note, sid: s.id, site: s.name, on: null, devs: s.devs, clients: s.clients })).concat(devs.map((d) => gDev(d, sn)), raw.map((c) => gCli(c, sn, ap))).map(gText);
    Object.assign(gIdx, { key: k, t: Date.now(), sites: sites.length, part, push: true });
  } catch (e) { console.log("Suche: " + e.message); if (gKey() === k) { gIdx.part = e.message; gIdx.push = true; } }
  finally { if (gIdx.busy === k) gIdx.busy = null; gIdx.push = true; }
}
// Solange das Verzeichnis lädt, wird schon an der gewählten Site gesucht
function gFind(q) {
  const ready = gIdx.key === gKey() && gIdx.l, sn = { [CONFIG.SITE_ID]: siteInfo.name }, ap = {}; if (!ready) cache.devs.forEach((d) => (ap[d.id] = d));
  let l = ready ? gIdx.l : cache.devs.map((d) => gDev(d, sn)).concat(cache.clients.map((c) => gCli(c, sn, ap))).map(gText);
  // Anonymer Modus: Es zählen die Ersatznamen, echte Namen führen zu keinem Treffer
  if (ANON) { aLearn(); l.forEach((x) => { if (x.k !== "client") { aPseudo(x.k === "site" ? "site" : "infra:" + x.k, x.name); if (x.serial) aPseudo("sn", x.serial); if (x.site) aPseudo("site", x.site); } }); }
  const w = String(q).toLowerCase().split(/\s+/).filter(Boolean), hex = (s) => s.replace(/[^0-9a-f]/g, ""), n = {}, out = [], CAP = 60;
  if (!w.length) return { q, ready: !!ready, hits: [], n, sites: gIdx.sites, part: gIdx.busy ? "" : gIdx.part, fail: !ready && !gIdx.busy };
  const mx = w.map((s) => (/^[0-9a-f:.-]{4,}$/.test(s) && hex(s).length >= 4 ? hex(s) : ""));
  const fit = (x) => {
    let t = x.x, m = x.mac; if (ANON) { if (x.k === "client" && !anon.fwd.has(x.name)) return -1; const p = (v) => (v && anon.fwd.has(v) ? anon.fwd.get(v) : ""); t = [p(x.name), p(x.ip), p(x.serial), p(x.ssid), p(x.site), x.model].join(" ").toLowerCase(); m = p(x.mac); }
    if (!w.every((s, i) => t.includes(s) || (mx[i] && m && m.includes(mx[i])))) return -1;
    return t.startsWith(w[0]) ? 0 : t.split(" ")[0].includes(w[0]) ? 1 : 2;
  };
  const kr = { site: 0, ap: 1, switch: 1, gateway: 1, bridge: 1, client: 2 }, r = [];
  const pool = gIdx.mac[gKey() + rawMac(q)]; (pool ? l.concat(pool) : l).forEach((x) => { const s = fit(x); if (s >= 0) { n[x.k] = (n[x.k] || 0) + 1; r.push([kr[x.k], (x.sid === CONFIG.SITE_ID ? 0 : 1) + s * 2 + (x.on === false ? 1 : 0), x]); } });
  r.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2].name.localeCompare(b[2].name, undefined, { numeric: true }));
  const c = {}; r.forEach(([, , x]) => { if ((c[x.k] = (c[x.k] || 0) + 1) <= CAP) { const o = Object.assign({}, x, { cur: !x.sid || x.sid === CONFIG.SITE_ID, mac: x.mac ? fmtMac(x.mac) : "" }); delete o.x; delete o._m; out.push(o); } });
  return { q, ready: !!ready, hits: out, n, sites: gIdx.sites, part: gIdx.busy ? "" : gIdx.part, fail: !ready && !gIdx.busy };
}
// Vollständige MAC-Adresse ohne Treffer: Central einmal gezielt fragen, das findet auch getrennte Clients
async function gMac(q) {
  const m = rawMac(q), k = gKey() + m; if (ANON || m.length !== 12 || /[^0-9a-f:.\-\s]/i.test(q) || gIdx.mac[k] !== undefined || gIdx.key !== gKey()) return;
  if (gIdx.l.some((x) => x.mac === m)) return; gIdx.mac[k] = null;
  try { const r = await clientDetail(m), c = r && r.macAddress ? cliN(r) : null; if (c && c.mac === m) { const sn = {}; gIdx.l.forEach((x) => { if (x.k === "site") sn[x.id] = x.name; }); gIdx.mac[k] = gText(gCli(c, sn, {})); gIdx.push = true; } } catch (e) { if (e.lim) delete gIdx.mac[k]; }
}

// ------------------------- Was hat sich geändert ---------------------
// Vergleicht den Stand der Geräte mit dem letzten Besuch dieser Site. Nutzt nur Listen, die die Übersicht ohnehin lädt.
// base = Stand des letzten Besuchs, cur = zuletzt gesehener Stand. Nach 30 Minuten Pause wird cur zur neuen Vergleichsbasis
const CHG_GAP = 1800e3, chgC = { path: "", F: null, sum: null, list: [] };
const chgPath = () => fm.joinPath(fm.documentsDirectory(), `${tPrefix(TID)}_changes_${CONFIG.SITE_ID}.json`);
function chgSave() { if (DEMO) return; try { fm.writeString(chgC.path, JSON.stringify(chgC.F)); } catch (e) { console.log("Änderungen: " + e.message); } }
function chgUplinks(old) {   // je Gerät: [oberes Gerät, sein Name, Ports dort]
  const t = topoC.key === topoKey() && topoC.v; if (!t || t.err || !t.nodes.length) return old || {};
  const by = {}, o = Object.assign({}, old || {}), P = (l, id) => (l.a === id ? l.bp : l.ap) || []; t.nodes.forEach((n) => (by[n.id] = n));
  t.nodes.forEach((n) => {
    const l = n.dev && n.p ? t.links[n.l] : null; if (!l || !by[n.p]) return;
    const was = old && old[n.id];   // Besteht die bisherige Verbindung noch, bleibt sie der Uplink: Bei doppelten Wegen kann der Baum sonst wechseln
    if (was && t.links.some((x) => (x.a === n.id && x.b === was[0]) || (x.b === n.id && x.a === was[0]) ? !was[2].length || !P(x, n.id).length || P(x, n.id).some((p) => was[2].includes(p)) : false)) return;
    o[n.id] = [n.p, by[n.p].name || by[n.p].nb || "", P(l, n.id).slice(0, 4)];
  });
  return o;
}
function chgDiff(A, B) {
  const out = [], gone = [], neu = [], add = (k, id, d, x) => out.push(Object.assign({ k, id, nb: d.n, type: d.t, model: d.m }, x || {}));
  Object.keys(A.d).forEach((id) => { if (!B.d[id]) gone.push(id); });
  Object.keys(B.d).forEach((id) => { if (!A.d[id]) neu.push(id); });
  neu.slice().forEach((id) => { const b = B.d[id], g = gone.filter((x) => A.d[x].n === b.n && A.d[x].t === b.t && b.n !== id); if (g.length !== 1) return; gone.splice(gone.indexOf(g[0]), 1); neu.splice(neu.indexOf(id), 1); add("ser", id, b, { s0: { serial: g[0] }, s1: { serial: id } }); });
  gone.forEach((id) => add("gone", "", A.d[id])); neu.forEach((id) => add("neu", id, B.d[id], { on: B.d[id].on }));
  Object.keys(B.d).forEach((id) => {
    const a = A.d[id], b = B.d[id]; if (!a) return; let fw = false;
    if (a.on && !b.on) add("off", id, b, { t: b.s || 0 }); if (!a.on && b.on) add("on", id, b);
    if (a.v && b.v && a.v !== b.v) { fw = true; add("ver", id, b, { v0: { ver: a.v }, v1: { ver: b.v } }); }
    if (a.n !== b.n) add("name", id, b, { n0: { nb: a.n } });
    if (!fw && a.on && b.on && b.b && b.b > A.t + 12e4 && (!a.b || b.b - a.b > 6e5)) add("boot", id, b, { t: b.b });
    const p = (A.u || {})[id], q = (B.u || {})[id]; if (!p || !q) return;
    const same = p[0] === q[0] || (p[1] && p[1] === q[1]), prt = !p[2].length || !q[2].length || p[2].some((x) => q[2].includes(x));
    if (!same || !prt) add("upl", id, b, { u0: { nb: p[1], port: p[2].join(", ") }, u1: { nb: q[1], port: q[2].join(", ") } });
  });
  const r = ["off", "gone", "on", "neu", "upl", "ver", "boot", "ser", "name"];
  return out.sort((x, y) => r.indexOf(x.k) - r.indexOf(y.k) || x.nb.localeCompare(y.nb, undefined, { numeric: true }));
}
function chgRun() {
  if (!cache.ok || cache.ok.sid !== CONFIG.SITE_ID) return chgC.sum;
  const now = Date.now(), path = DEMO ? "demo" + CONFIG.SITE_ID : chgPath();
  if (chgC.path !== path) { chgC.path = path; chgC.F = null; chgC.sum = null; chgC.list = []; if (!DEMO) try { if (fm.fileExists(path)) chgC.F = JSON.parse(fm.readString(path)); } catch (e) {} }
  let F = chgC.F; if (F && !(F.v === 1 && F.cur && F.cur.d && F.base && F.base.d)) F = null;
  const d = {}; cache.devs.forEach((x) => { if (cache.ok[x.type]) d[x.id] = { n: x.name, t: x.type, m: x.model, v: x.ver, on: x.on !== false, b: x.on && x.up ? now - x.up * 1000 : 0, s: x.on !== false ? 0 : x.seen || 0 }; });
  if (F) Object.keys(F.cur.d).forEach((id) => { if (!cache.ok[F.cur.d[id].t]) d[id] = F.cur.d[id]; });   // Liste nicht oder nur teilweise geladen: letzter Stand gilt
  // Frühere Fassungen haben Stack-Mitglieder als eigene Switches gemerkt: Das ist keine Änderung am Netz
  if (F) cache.devs.forEach((x) => (x.mates || []).forEach((m) => [F.cur, F.base].forEach((s) => ["d", "u"].forEach((k) => { const o = s[k]; if (!o || !o[m.id]) return; if (!o[x.id]) o[x.id] = o[m.id]; delete o[m.id]; }))));
  if (F && now - F.cur.t > CHG_GAP) F.base = F.cur;
  const cur = { t: now, d, u: chgUplinks(F && F.cur.u) };
  if (!F) { F = { v: 1, base: cur, cur }; if (DEMO) F.base = chgDemo(cur); }
  // Uplinks kommen erst mit der Topologie: Was beim letzten Besuch fehlte, zählt ab jetzt
  F.base.u = Object.assign({}, cur.u, F.base.u || {}); F.cur = cur; chgC.F = F; chgSave();
  const l = (chgC.list = chgDiff(F.base, cur)), n = {}; l.forEach((x) => (n[x.k] = (n[x.k] || 0) + 1));
  return (chgC.sum = l.length ? { t: F.base.t, n } : null);
}
function chgDemo(cur) {   // Demo-Modus: erfundener Stand von gestern
  const d = JSON.parse(JSON.stringify(cur.d)), id = Object.keys(d), ap = id.filter((x) => d[x].t === "ap"), sw = id.filter((x) => d[x].t === "switch");
  if (ap[2]) delete d[ap[2]]; ap.forEach((x) => { if (d[x]) d[x].on = true; }); if (sw[1]) d[sw[1]].v = "10.13.1000"; if (ap[4]) d[ap[4]].n = "AP-Neu-5";
  return { t: Date.now() - 864e5, d, u: {} };
}
function chgSeen() { if (chgC.F) { chgC.F.base = chgC.F.cur; chgC.sum = null; chgC.list = []; chgSave(); } }
function viewChanges() { return { t: chgC.F ? chgC.F.base.t : 0, now: Date.now(), list: chgC.list }; }
const gHits = () => Object.assign(toUI(gFind(gQ)), { q: gQ });   // der Suchtext selbst bleibt, wie er getippt wurde
// ------------------------- Firmware ----------------------------------
// Eine Liste für alle Geräte des Kontos (Access Points, Switches, Gateways): installierte und empfohlene Version, Grund, Stand eines Updates.
// Die Werte von upgradeStatus und firmwareClassification beschreibt HPE nicht vollständig, deshalb wird nach Stichworten zugeordnet.
let fwC = { key: "", t: 0, l: null, err: "", busy: "", push: false };
const fwNums = (v) => (String(v || "").replace(/^[a-z]+[._-]/i, "").match(/\d+/g) || []).map(Number);
function fwCmp(a, b) {   // < 0: a ist älter; null: nicht vergleichbar
  const x = fwNums(a), y = fwNums(b); if (!x.length || !y.length) return null;
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}
const FW_FAIL = /fail|abort|no.?response|invalid/i;
function fwKind(ver, rec, st, cls) {
  const s = String(st || "").replace(/_/g, " "), c = String(cls || "").replace(/_/g, " "), k = /secur|vulnerab/i.test(c) ? "sec" : /bug/i.test(c) ? "bug" : /enhanc|feature|improve/i.test(c) ? "feat" : "upd", d = rec ? fwCmp(ver, rec) : null;
  // Central lässt „fehlgeschlagen“ 14 Tage stehen (HPE-Doku). Es zählt nur, solange die empfohlene Version noch aussteht; ein abgebrochenes Update ist kein Fehlschlag
  if (FW_FAIL.test(s)) return (rec ? d != null && d >= 0 : !c) ? "ok" : "fail";
  if (/cancel/i.test(s)) return rec && !(d != null && d >= 0) ? k : "ok";
  if (!/recommend|up.?to.?date|success/i.test(s) && /download|install|reboot|schedul|initiat|accept|progress|waiting|seeding/i.test(s)) return "run";
  if (rec && d != null && d >= 0) return "ok";                    // gleich oder neuer als empfohlen
  if (/up.?to.?date/i.test(s) && !c) return "ok";
  return rec || /recommend/i.test(s) ? k : "ok";                  // ohne Empfehlung sieht Central keinen Bedarf
}
const fwKey = () => (DEMO ? "demo" : TID + CONFIG.API_BASE);
async function fwLoad() {
  const k = fwKey(); fwC.busy = k;
  try {
    const l = (await cList("/network-services/v1/firmware-details?limit=1000")).filter((x) => x.serialNumber || x.id).map((x) => {
      const ver = String(x.firmwareVersion || ""), rec = String(x.recommendedVersion || ""), type = /switch/i.test(x.deviceType) ? "switch" : /gateway/i.test(x.deviceType) ? "gateway" : isBridge(x) || (devById(x.serialNumber) || {}).type === "bridge" ? "bridge" : "ap";
      return { id: String(x.serialNumber || x.id), name: x.deviceName || String(x.serialNumber || x.id), type, sid: String(x.siteId || ""), site: x.siteName || "", ver, rec, st: String(x.upgradeStatus || ""), kind: fwKind(ver, rec, x.upgradeStatus, x.firmwareClassification), at: ms(x.lastUpgradedTimeAt) || 0 };
    });
    if (fwKey() === k) fwC = { key: k, t: Date.now(), l, err: "", busy: "", push: true };
  } catch (e) { if (fwKey() === k) fwC = { key: k, t: Date.now(), l: fwC.key === k ? fwC.l : null, err: e.message, busy: "", push: true }; }
}
const fwDue = () => fwC.busy !== fwKey() && (fwC.key !== fwKey() || Date.now() - fwC.t > 1800e3);
const FW_RANK = { fail: 0, sec: 1, bug: 2, upd: 3, feat: 4, run: 5, na: 6, ok: 7 };
// Stack = ein Gerät: Mitglieder zusammenfassen, das auffälligste zählt
function fwList() {
  if (fwC.key !== fwKey() || !fwC.l) return null;
  const m = new Map();
  fwC.l.forEach((x) => {
    const d = devById(x.id), k = d ? d.id : x.type === "switch" ? x.sid + "|" + x.name : x.id, y = Object.assign({}, x, d ? { id: d.id, name: d.name, model: d.model, on: d.on, sid: CONFIG.SITE_ID } : { model: "" }, { n: 1 }), o = m.get(k);
    if (!o) m.set(k, y); else { y.n = o.n + 1; if (FW_RANK[y.kind] < FW_RANK[o.kind]) m.set(k, y); else o.n = y.n; }
  });
  cache.devs.forEach((d) => { if (!m.has(d.id)) m.set(d.id, { id: d.id, name: d.name, type: d.type, sid: CONFIG.SITE_ID, site: siteInfo.name, ver: d.ver || "", rec: "", st: "", kind: "na", at: 0, model: d.model, on: d.on, n: 1 }); });
  return [...m.values()];
}
function fwLast() {   // Kurzfassung für die Übersicht: nur diese Site
  const l = fwList(); if (!l) return null; const h = l.filter((x) => x.sid === CONFIG.SITE_ID), c = (k) => h.filter((x) => k.includes(x.kind)).length;
  return { upd: c(["sec", "bug", "upd", "feat"]), sec: c(["sec"]), run: c(["run"]), fail: c(["fail"]), ok: c(["ok"]) };
}
function fwOf(id) { const l = fwList(), x = l && l.find((y) => y.id === id); return x && x.kind !== "na" ? { kind: x.kind, ver: x.ver, rec: x.rec, at: x.at, newer: !!x.rec && fwCmp(x.ver, x.rec) > 0 } : null; }
async function viewFirmware() {
  await devsReady(); if (fwC.busy === fwKey()) { while (fwC.busy === fwKey()) await sleep(100); } else if (fwC.key !== fwKey() || fwC.err || Date.now() - fwC.t > 900e3) await fwLoad();
  fwC.push = false;
  const l = fwList() || cache.devs.map((d) => ({ id: d.id, name: d.name, type: d.type, sid: CONFIG.SITE_ID, site: siteInfo.name, ver: d.ver || "", rec: "", st: "", kind: "na", at: 0, model: d.model, on: d.on, n: 1 }));
  if (ANON) l.forEach((x) => { if (x.site) aPseudo("site", x.site); if (x.name && x.name !== x.id) aPseudo("infra:" + x.type, x.name); aPseudo("sn", x.id); });
  return { list: l.map((x) => ({ id: x.id, name: x.name, type: x.type, here: x.sid === CONFIG.SITE_ID, site: x.site, ver: x.ver, rec: x.rec, st: x.st, kind: x.kind, at: x.at, model: x.model, on: x.on, n: x.n, old: x.kind === "ok" && FW_FAIL.test(x.st.replace(/_/g, " ")), newer: !!x.rec && fwCmp(x.ver, x.rec) > 0 })), err: fwC.err, part: fwC.l ? "" : "x", t: fwC.t };
}

// ---------- Subscriptions ----------
// Die Abos liegen im Arbeitsbereich von HPE GreenLake. Dort gilt dasselbe Token wie in Central, der API-Client braucht aber Leserechte für „Devices and Subscription Service“.
// Ohne dieses Recht bleibt die Ablaufübersicht aus Central: nur Anzahlen je Monat, ohne Auslastung
const GLP = "https://global.api.greenlake.hpe.com";
let subC = { key: "", t: 0, d: null, busy: "", push: false };
const subDue = () => subC.busy !== fwKey() && (subC.key !== fwKey() || Date.now() - subC.t > (subC.d && !subC.d.err ? 6 : 1) * 36e5);
// „ADVANCED_SWITCH_6200_2930“ → „Advanced Switch 6200/2930“
const subTier = (s) => (/[a-z]/.test(s) ? s : String(s).split(/[_\s]+/).filter(Boolean).map((w) => (/\d/.test(w) || /^(AP|GW|VM|NAC|UXI|SD|WAN|IAP)$/.test(w) ? w : w[0] + w.slice(1).toLowerCase())).join(" ").replace(/(\d\S*) (?=\d)/g, "$1/"));
function subN(x, now) {
  const q = num(x.quantity) || 0, free = num(x.availableQuantity), t0 = ms(pick(x, "startTime", "startDate")), t1 = ms(pick(x, "endTime", "endDate")), tier = String(x.tier || "");
  const name = tier ? subTier(tier) : String(pick(x, "tierDescription", "skuDescription", "sku", "subscriptionType") || "Subscription"), exp = !!(t1 && t1 <= now) || /ended|expired|cancel|terminat/i.test(String(x.subscriptionStatus || ""));
  return { subkey: String(x.key || x.id || ""), ty: tier || name, name, sku: [x.sku, pick(x, "skuDescription", "tierDescription")].filter((v, i, l) => v && v !== name && l.indexOf(v) === i).join(" · "),
    q, free: free == null ? null : Math.max(0, Math.min(q, free)), t0, t1, exp, soon: !exp && t0 > now, days: t1 ? Math.ceil((t1 - now) / 864e5) : null, eval: /^true$/i.test(String(x.isEval)) };
}
const subTone = (n) => (n == null ? "g" : n <= 30 ? "c" : n <= 90 ? "w" : "g"), SUB_RK = { c: 0, w: 1, g: 2, n: 3 };
function subSum(raw) {
  const now = Date.now(), D90 = 90 * 864e5, subs = raw.map((x) => subN(x, now)).sort((a, b) => (a.t1 || 9e15) - (b.t1 || 9e15)), issues = [], types = [];
  [...new Set(subs.map((x) => x.ty))].forEach((ty) => {
    const l = subs.filter((x) => x.ty === ty), act = l.filter((x) => !x.exp && !x.soon), next = act.find((x) => x.t1), known = act.filter((x) => x.free != null), nm = l[0].name;
    if (!act.length && !l.some((x) => x.soon || now - x.t1 < D90)) return;   // seit über 90 Tagen abgelaufen
    types.push({ ty, name: nm, ent: act.reduce((s, x) => s + x.q, 0), used: known.length === act.length ? known.reduce((s, x) => s + x.q - x.free, 0) : null, n: act.length, next: next ? next.t1 : 0, days: next ? next.days : null, soon: l.some((x) => x.soon), tone: act.length ? subTone(next ? next.days : null) : l.some((x) => x.exp && now - x.t1 < D90) ? "c" : "n" });
    // Abos mit demselben Ablaufdatum stehen in einem Hinweis
    const by = {}; act.filter((x) => x.days != null && x.days <= 90).forEach((x) => (by[x.days] = (by[x.days] || 0) + x.q));
    Object.entries(by).forEach(([d, q]) => issues.push({ tone: subTone(+d), o: +d, text: nm + ": " + q + (q === 1 ? " Lizenz läuft in " : " Lizenzen laufen in ") + d + (+d === 1 ? " Tag ab" : " Tagen ab") }));
    const old = l.filter((x) => x.exp && x.t1 && now - x.t1 < D90), oq = old.reduce((s, x) => s + x.q, 0), od = old.length ? Math.max(0, Math.floor((now - Math.max(...old.map((x) => x.t1))) / 864e5)) : 0;
    if (oq) issues.push({ tone: act.length ? "w" : "c", o: -1, text: nm + ": " + oq + (oq === 1 ? " Lizenz ist" : " Lizenzen sind") + " abgelaufen, zuletzt vor " + od + (od === 1 ? " Tag" : " Tagen") });
  });
  issues.sort((a, b) => SUB_RK[a.tone] - SUB_RK[b.tone] || a.o - b.o); types.sort((a, b) => SUB_RK[a.tone] - SUB_RK[b.tone] || a.name.localeCompare(b.name));
  return { src: "gl", types, subs, issues };
}
const SUB_MON = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
function subMonths(l) {
  const n0 = new Date(), m0 = n0.getFullYear() * 12 + n0.getMonth(), c = (x, k) => num(x[k]) || 0, sum = (x, s) => ["foundation", "advanced", "other"].reduce((a, t) => a + c(x, t + "ExpCount" + s), 0);
  const months = l.map((x) => {
    const mi = /^\d+$/.test(String(x.month)) ? Number(x.month) - 1 : SUB_MON.indexOf(String(x.month || "").toUpperCase()), y = num(x.year), ok = mi >= 0 && y;
    return { d: ok ? y * 12 + mi - m0 : null, m: ok ? String(mi + 1).padStart(2, "0") + "/" + y : String(x.monthYear || ""), n: sum(x, ""), f: c(x, "foundationExpCount"), a: c(x, "advancedExpCount"), o: c(x, "otherExpCount"), ap: sum(x, "Ap"), sw: sum(x, "Sw"), gw: sum(x, "Gw"), ot: sum(x, "Ot") };
  }).filter((x) => x.n > 0);
  return { src: "cen", months, issues: months.filter((x) => x.d != null && x.d >= 0 && x.d <= 2).map((x) => ({ tone: x.d ? "w" : "c", text: x.n + (x.n === 1 ? " Subscription läuft" : " Subscriptions laufen") + " im Monat " + x.m + " ab" })) };
}
async function subLoad() {
  const k = fwKey(), raw = []; let d = null, why = ""; subC.busy = k;
  try {
    try { for (let i = 0; i < 20; i++) { const r = await cGet(GLP + "/subscriptions/v1/subscriptions?limit=50&offset=" + raw.length), l = items(r); raw.push(...l); if (!l.length || raw.length >= (num(r.total) || 0)) break; } }
    catch (e) { why = e.message; console.log("Subscriptions: " + why); raw.length = 0; }
    if (raw.length) d = subSum(raw);
    else try { d = Object.assign(subMonths(items(await cGet(NM + "/subscription-expiring-summary"))), { why }); } catch (e) { d = { src: "", issues: [], err: why || e.message, why: why || e.message }; }
  } finally { if (subC.busy === k) subC.busy = ""; }
  if (fwKey() !== k) return;
  const old = subC.key === k && subC.d && !subC.d.err ? subC.d : null;
  subC = { key: k, t: Date.now(), d: d.err && old ? Object.assign({}, old, { late: d.err }) : d, busy: "", push: true };
}
function subLast() { const d = subC.key === fwKey() ? subC.d : null; return d && !d.err ? { n: d.src === "gl" ? d.subs.filter((x) => !x.exp && !x.soon).length : null, iss: d.issues.length, issues: d.issues.slice(0, 1) } : null; }
async function viewSubs() {
  if (subC.busy === fwKey()) { while (subC.busy === fwKey()) await sleep(100); } else if (subDue() || subC.t < freshAt || subC.d.err || subC.d.late) await subLoad();
  return Object.assign({ t: subC.t }, subC.d);
}

// Firmware im PDF-Bericht: Zeilen dieser Site, null = keine Geräte
async function fwReport() { const r = await viewFirmware(), l = r.list.filter((x) => x.here); return l.length ? { list: l, part: !!r.part } : null; }
const FW_WHY = { fail: "Update fehlgeschlagen", sec: "Sicherheit", bug: "Fehlerbehebung", upd: "Update empfohlen", feat: "Verbesserung", run: "Update läuft", na: "keine Angabe", ok: "aktuell" };
const fwSec = (Fw) => (Fw ? Fw.list.filter((x) => x.kind === "sec") : []);
function fwGroups(l) {   // gleiches Modell, gleiche Versionen, gleicher Befund = eine Gruppe, das Dringendste zuerst
  const g = new Map(); l.forEach((x) => { const k = [x.type, x.model, x.ver, x.rec, x.kind].join("|"); if (!g.has(k)) g.set(k, []); g.get(k).push(x); });
  return [...g.values()].sort((a, b) => FW_RANK[a[0].kind] - FW_RANK[b[0].kind] || b.length - a.length || String(a[0].model).localeCompare(String(b[0].model), undefined, { numeric: true }));
}
function pdfFw(Fw, h, secu) {
  const { T, MUT, LOC, head, table, para, d } = h, nf = (n) => Number(n).toLocaleString(LOC), TY = { ap: ["Access Point", "Access Points"], switch: ["Switch", "Switches"], gateway: ["Gateway", "Gateways"], bridge: ["5G Bridge", "5G Bridges"] };
  const upd = Fw.list.filter((x) => /^(sec|bug|upd|feat)$/.test(x.kind)).length, tone = { fail: "c", sec: "c", bug: "w", upd: "w", feat: "w", ok: "g" };
  head("Firmware", Fw.part ? "" : upd ? nf(upd) + " " + T(upd === 1 ? "Update empfohlen" : "Updates empfohlen") : T("keine Updates empfohlen"));
  const cols = [{ t: "Geräte", w: 2.8 }, { t: "Modell", w: 1.7 }, { t: "Installiert", w: 2 }];
  table(Fw.part ? cols : cols.concat([{ t: "Empfohlen", w: 2 }, { t: "Grund", w: 1.8 }]), fwGroups(Fw.list).map((g) => {
    const x = g[0], r = [{ t: g.length === 1 ? x.name : nf(g.length) + " " + T(TY[x.type][1]), tone: Fw.part ? undefined : tone[x.kind] || "n" }, x.model || "–", x.ver || "–"];
    return Fw.part ? r : r.concat([x.rec && x.kind !== "ok" ? { t: x.rec, bold: true } : "–", T(FW_WHY[x.kind])]);
  }));
  para(T(Fw.part ? "Empfehlungen waren bei Central nicht abrufbar, angezeigt sind nur die installierten Versionen." : "Empfehlung und Grund kommen von Central. „Aktuell“ heißt, dass Central keine neuere Version empfiehlt. Stacks zählen als ein Gerät."), 8, MUT);
  if (!secu || Fw.part) return;
  const s = fwSec(Fw); head("Sicherheits-Updates", nf(s.length) + " " + T(s.length === 1 ? "Gerät" : "Geräte"));
  if (!s.length) { para(T("Central empfiehlt für kein Gerät ein Update aus Sicherheitsgründen."), 9, h.INK); return; }
  para(T("Für diese Geräte empfiehlt Central ein Update aus Sicherheitsgründen. Einzelne Schwachstellen (CVE) nennt die Schnittstelle nicht, sie stehen in den Release Notes und Sicherheitshinweisen von HPE."), 8.5, MUT); d.y -= 6;
  const nk = new Set(); fwGroups(s).forEach((g) => {
    const x = g[0]; d.need(40); h.mark(d.M + 3.5, d.y + 3, "c");
    d.text(d.M + 11, d.y, [nf(g.length) + " " + T(TY[x.type][g.length === 1 ? 0 : 1]), x.model].filter(Boolean).join(" · "), { size: 9.5, bold: true, max: 220 });
    d.text(d.M + d.CW, d.y, (x.ver || "–") + (x.rec ? "  >  " + x.rec : ""), { size: 9.5, align: "r", max: d.CW - 240 }); d.y -= 13;
    para(g.map((y) => y.name).sort((p, q) => p.localeCompare(q, undefined, { numeric: true })).join(", "), 8.5, h.INK); if (!nk.has(x.model + x.type)) h.note(fwTopic(x)); nk.add(x.model + x.type); d.y -= 6;
  });
}
// ------------------------- Port-Authentifizierung --------------------
// 802.1X und MAC-Auth je Switch-Port aus der Konfiguration in Central (network-config, nur GET). Die Angaben stehen am Port selbst oder
// im Port-Profil → AAA-Profil → 802.1X- bzw. MAC-Auth-Profil. Diese Kette wird nur so weit gelesen, wie Ports darauf verweisen.
// Verlässlich ist das nur bei Switches, die im neuen Central konfiguriert sind (Inventar: isProvisioned). Sonst heißt „nichts gefunden“ unbekannt, nicht „ohne“
const NC = "/network-config/v1alpha1", AUTH_TTL = 12 * 3600e3, AUTH_MAX = 30;
const authC = { path: "", F: null, live: {}, max: AUTH_MAX, busy: "", push: false, err: "" };
const authPath = () => fm.joinPath(fm.documentsDirectory(), `${tPrefix(TID)}_auth.json`);
function authFile() {
  const p = DEMO ? "demo" : authPath();
  if (authC.path !== p) { Object.assign(authC, { path: p, F: null, live: {}, max: AUTH_MAX, err: "" }); if (!DEMO) try { if (fm.fileExists(p)) authC.F = JSON.parse(fm.readString(p)); } catch (e) {} }
  if (!authC.F || !authC.F.sw) authC.F = { sw: {} };
  return authC.F;
}
function authSave() { if (DEMO) return; try { fm.writeString(authC.path, JSON.stringify(authC.F)); } catch (e) { console.log("Port-Authentifizierung: " + e.message); } }
// Alle Einträge einer Konfigurationsliste. Ob der Server blättert, ist nicht beschrieben: Bei runder Anzahl wird weitergefragt
async function confList(kind, scope, key) {
  const q = `${NC}/${kind}?` + (scope ? `view-type=LOCAL&scope-id=${encodeURIComponent(scope)}&effective=true` : "view-type=LIBRARY"), out = [], seen = new Set();
  const arr = (r, n) => { if (Array.isArray(r)) return r; if (!r || typeof r !== "object" || n > 2) return null; for (const k of ["interface", "profile", "items"]) if (Array.isArray(r[k])) return r[k]; for (const v of Object.values(r)) { const a = arr(v, n + 1); if (a) return a; } return null; };
  for (let i = 0; i < 80; i++) {
    const l = (arr(await cGet(q + (i ? "&offset=" + out.length : "")), 0) || []).filter((x) => x && typeof x === "object"), neu = l.filter((x) => { const k = String(x[key] || x.name || ""); return k && !seen.has(k) && seen.add(k); });
    out.push(...neu); if (!neu.length || (l.length % 10 && l.length % 16)) break;
  }
  return out;
}
// „1,3-5“ → [1, 3, 4, 5]
const portNums = (s) => [].concat(...String(s || "").split(",").map((x) => { const m = x.trim().match(/^(\d+)(?:-(\d+))?$/); return m ? Array.from({ length: Math.min(99, Math.max(0, (m[2] || m[1]) - m[1] + 1)) }, (_, i) => +m[1] + i) : []; }));
// Interface-Profile (AOS-CX) ordnen Port-Profile ganzen Portbereichen zu, je nach Modell und bei Stacks je Mitglied. → { "1/1/5": { sw: Port-Profil, ip: Interface-Profil } }
// sw = null: Es kommen mehrere Port-Profile infrage, etwa wenn ein Profil mehrere Bauformen abdeckt
async function authIfp(scope, d, ids, named) {   // named: am Port selbst genannte Interface-Profile, Port → Namen
  let l = await confList("interface-profiles", scope, "name"); const o = {}, stack = !!stkOf(d), nr = (s) => (String(s || "").match(/\d{4,5}/) || [""])[0], my = nr(d.model); if (!l.length) return o;
  const fits = (g) => { const n = nr(g["switch-model"] || g["switch-series"]); return !n || !my || n === my; }, byN = {}, add = (m) => m.forEach((x) => (byN[x.name] = byN[x.name] || x)); add(l);
  const refs = []; l.forEach((p) => { const a = p["switch-stack-automatic"] || {}, c = p["switch-stack-custom"] || {}, b = p["switch-modular-automatic"] || {}, e = p["switch-modular-custom"] || {}; refs.push(...(a["standalone-interface-profiles"] || []), ...(b["linecard-interface-profiles"] || []), ...(c.members || []).map((m) => m["standalone-interface-profile"]), ...(e["line-cards"] || []).map((m) => m["linecard-interface-profile"])); });
  if (refs.some((n) => n && !byN[n])) add(await confList("interface-profiles", "", "name").catch((e) => { if (e.lim) throw e; return []; }));   // Teilprofile stehen womöglich nur in der Bibliothek
  const put = (g, name, hit) => { if (!g) return; const f = (map, k) => (map || []).forEach((x) => { const s = new Set(portNums(x[k])), sw = x["sw-port-profile"]; if (sw) ids.forEach((id) => { const m = id.match(/^(\d+)\/(\d+)\/(\d+)$/); if (m && s.has(+m[3]) && hit(+m[1], +m[2])) o[id] = !o[id] || o[id].sw === sw ? { sw, ip: name } : { sw: null, ip: name }; }); }); f(g["downlink-port-map"], "downlink-port"); f(g["uplink-port-map"], "uplink-port"); };
  const sub = (n) => { const p = byN[n] || {}; return p["switch-standalone"] || p["switch-linecard"]; };
  l.forEach((p) => {
    let g; if (Object.values(named).some((s) => s.has(p.name)) && (g = p["switch-standalone"] || p["switch-linecard"])) { const alle = ids; ids = alle.filter((id) => named[id] && named[id].has(p.name)); put(g, p.name, () => true); ids = alle; }
    if (!stack && (g = p["switch-standalone"]) && fits(g) && !refs.includes(p.name)) put(g, p.name, (m, s) => s === 1);
    if (stack && (g = p["switch-stack-automatic"]) && fits(g)) (g["standalone-interface-profiles"] || []).forEach((n) => put(sub(n), p.name, () => true));
    if (stack && (g = p["switch-stack-custom"]) && fits(g)) (g.members || []).forEach((x) => put(sub(x["standalone-interface-profile"]), p.name, (m) => m === +x["member-id"]));
    if ((g = p["switch-modular-automatic"]) && fits(g)) (g["linecard-interface-profiles"] || []).forEach((n) => put(sub(n), p.name, () => true));
    if ((g = p["switch-modular-custom"]) && fits(g)) (g["line-cards"] || []).forEach((x) => put(sub(x["linecard-interface-profile"]), p.name, (m, s) => s === +x["line-card-id"]));
    if ((g = p["switch-vsx-standalone"])) [g.peer1, g.peer2].forEach((x) => x && fits(x) && put(x, p.name, () => true));   // welcher Partner dieser Switch ist, steht nicht dabei: bei Unterschieden bleibt es offen
    if ((g = p["switch-vsx-modular"])) [g["modular-peer1"], g["modular-peer2"]].forEach((x) => x && fits(x) && (x["line-cards"] || []).forEach((c) => put(sub(c["linecard-interface-profile"]), p.name, (m, s) => s === +c["line-card-id"])));
  });
  return o;
}
// Angaben am Port als flache Liste [Pfad, Text oder null, Zahl/Schalter]. Kennwörter und Schlüssel bleiben außen vor
function flatCfg(o, p = "", out = []) {
  if (out.length > 60 || /passw|secret|cipher|psk|(^|[.-])key($|[.-])/i.test(p)) return out;
  if (o && typeof o === "object") { const k = Object.keys(o); if (!k.length) out.push([p, "", Array.isArray(o) ? "[]" : "{}"]); k.forEach((x) => flatCfg(o[x], p ? p + "." + x : x, out)); }
  else if (typeof o === "string") out.push([p, o, ""]); else out.push([p, "", String(o)]);
  return out;
}
const yn = (v) => (v === true || /^(true|yes|enabled?)$/i.test(String(v)) ? true : v === false || /^(false|no|disabled?)$/i.test(String(v)) ? false : null);
// Konfiguration eines Switches → [{ p: Port, x: 802.1X, m: MAC-Auth, w: Web-Auth, sg/mg: Servergruppen, lim, prof, aaa, cl }], x/m = null: Verweis vorhanden, Schalter nicht lesbar
// via = Port-Profil kommt aus einem Interface-Profil, miss = Port steht nicht in der Port-Konfiguration, hint = Beschreibung am Switch gleicht der eines Port-Profils, das dem Port in Central nicht zugeordnet ist
async function authConf(scope, d, ports) {
  const [eth0, known] = await Promise.all([confList("ethernet-interfaces", scope, "name"), ports]), desc = {}; known.forEach((p) => (desc[p.id] = String(p.desc || "").trim()));
  const eth = eth0.filter((i) => i.name && !/^(lag|vlan|loopback|mgmt)/i.test(i.name)).map((i) => Object.assign({}, i, { name: String(i.name) })), have = new Set(eth.map((i) => i.name));
  let ifp = {}, ifErr = false; if (known.some((p) => !have.has(p.id)) || eth.some((i) => !i["sw-profile"])) try { const nm = {}; eth.forEach((i) => { if (!i["sw-profile"] && i["interface-profile"]) nm[i.name] = new Set(flatCfg(i["interface-profile"]).map((x) => x[1]).filter(Boolean)); }); ifp = await authIfp(scope, d, [...new Set([...have, ...known.map((p) => p.id)])], nm); } catch (e) { if (e.lim) throw e; ifErr = true; }
  if (eth.length || Object.keys(ifp).length) known.forEach((p) => { if (!have.has(p.id)) eth.push({ name: p.id, _miss: 1 }); });
  // laut HPE gilt ein Interface-Profil nicht an Ports mit eigener Konfiguration: dort nur Vermutung
  eth.forEach((i) => { const v = ifp[i.name]; if (!i["sw-profile"] && v) { i._via = v.ip; if (v.sw && i._miss) i["sw-profile"] = v.sw; else if (v.sw) i._hint = v.sw; else i._open = 1; } else if (!i["sw-profile"] && ifErr) i._open = 1; });
  const used = new Set(eth.map((i) => i["sw-profile"]).filter(Boolean)), prof = {}, aaa = {}, dx = {}, mx = {};
  const get = async (kind, key, o, want) => { if (want.size) (await confList(kind, scope, key)).forEach((x) => (o[x[key] || x.name] = x)); }, au = (x) => (x && x.authentication) || {};
  const lost = eth.filter((i) => !i["sw-profile"] && (desc[i.name] || i["interface-profile"])); await get("sw-port-profiles", "profile-name", prof, lost.length ? new Set([1]) : used);
  lost.forEach((i) => { // Das Feld interface-profile am Port ist nicht beschrieben: Nennt es genau ein bekanntes Port-Profil, ist das ein Hinweis, aber keine Zuordnung
    const own = [...new Set(flatCfg(i["interface-profile"] || {}).map((x) => x[1]).filter((n) => n && prof[n]))]; if (own.length === 1) i._hint = own[0]; if (i._hint) used.add(i._hint); });
  lost.forEach((i) => { const t = (desc[i.name] || "").toLowerCase(); if (i._hint || !t) return; const h = Object.keys(prof).filter((n) => n.toLowerCase() === t || String(prof[n].description || "").trim().toLowerCase() === t); if (h.length === 1 && prof[h[0]]["aaa-profile"]) { i._hint = h[0]; used.add(h[0]); } });
  const aRef = (i) => (i.aaa ? flatCfg({ aaa: i.aaa }).filter((x) => x[1] && /(^|\.)(aaa|name|[a-z-]*profile)$/.test(x[0]) && !/authentication|authorization/.test(x[0])).map((x) => x[1]) : []);   // AAA-Profil direkt am Port
  const an = new Set([...used].map((n) => (prof[n] || {})["aaa-profile"]).concat(...eth.map(aRef)).filter(Boolean)); await get("aaa-profile", "name", aaa, an);
  const refs = (k) => new Set([...an].map((n) => au(aaa[n])[k]).filter((v) => typeof v === "string" && v));
  await Promise.all([get("dot1xauth", "name", dx, refs("dot1x-auth")), get("macauth", "name", mx, refs("mac-auth"))]);
  const keys = (i) => Object.keys(i).filter((k) => k !== "name" && k[0] !== "_");
  return eth.map((i) => {
    const o = au(i.aaa), pn = i["sw-profile"] || "", ap = (prof[pn] && prof[pn]["aaa-profile"]) || aRef(i).find((n) => aaa[n]) || "", a = au(aaa[ap]);
    const at = (v, l, dflt) => { if (v == null) return false; if (typeof v === "object") { const e = yn(v.enable); return e == null ? false : e; } const e = l[v] ? yn(l[v].enable) : null; return e == null ? dflt : e; };   // Objekt = am Port, Text = Name eines Profils
    const or = (p, q) => (p || q ? true : p == null || q == null ? null : false), miss = (pn && !prof[pn]) || (ap && !aaa[ap]) || i._open ? null : false;   // Profil nicht lesbar: unbekannt
    // Am Port eingetragen, aber ohne Schalter (bei AOS-CX kennt mac-auth keinen): nicht als „aus“ werten
    const open1 = (k) => o[k] && typeof o[k] === "object" && yn(o[k].enable) == null ? null : false;
    const x = or(or(at(o["dot1x-auth"], dx, null), at(a["dot1x-auth"], dx, null)), or(miss, open1("dot1x-auth"))), m = or(or(at(o["mac-auth"], mx, true), at(a["mac-auth"], mx, true)), or(miss, open1("mac-auth")));
    const g = (k) => String(o[k] || a[k] || ""), r = { p: String(i.name), x, m };
    if (yn((o["web-auth"] || {}).enable)) r.w = 1;
    if (x || m || r.w) { const cl = yn(o["cloud-auth"]) || yn(a["cloud-auth"]), li = num(o["client-limit"] != null ? o["client-limit"] : a["client-limit"]); if (x) r.sg = g("dot1xauth-server-group"); if (m) r.mg = g("macauth-server-group"); if (cl) r.cl = 1; if (li) r.lim = li; }
    if (pn) r.prof = pn; if (ap) r.aaa = ap; if (i._via) r.via = { prof: i._via }; if (i._miss && !i._via) r.miss = 1;
    if (!x && !m && (i._miss || i._hint || desc[i.name])) { const f = (k) => o[k] && typeof o[k] === "object" && yn(o[k].enable) === false; r.cfg = { s: i._miss ? "l" : f("dot1x-auth") || f("mac-auth") ? "o" : "e", k: i._miss ? "" : keys(i).join(", ") };
      if (!i._miss && (i._hint || AUTH_RX.test(desc[i.name] || ""))) { const s = {}; ["interface-profile", "aaa"].forEach((k) => { if (i[k] != null) s[k] = i[k]; }); r.cfg.raw = flatCfg(s).filter((x) => !/dot1x-supp/.test(x[0])).map((x) => ({ k: x[0], prof: x[1], v: x[2] })); const c = eth.find((e) => e["sw-profile"] && !e._via && !e._miss && /^\d+\/1\//.test(e.name) && prof[e["sw-profile"]] && prof[e["sw-profile"]]["aaa-profile"]); if (c) { const A = keys(i), B = keys(c); r.cfg.cmp = { p: c.name, da: B.filter((k) => !A.includes(k)).join(", "), hier: A.filter((k) => !B.includes(k)).join(", ") }; } } }
    // Eigene AAA-Angaben am Port ohne eingeschaltetes Verfahren: Das ist eindeutig „ohne“, auch wenn die Beschreibung noch zu einem Port-Profil gehört
    if (x === false && m === false && !pn && !i._miss && Object.keys(o).length) r.off = 1;
    if (x === false && m === false && !r.w && !i._miss && (g("dot1xauth-server-group") || g("macauth-server-group"))) { r.pre = 1; r.sg = g("dot1xauth-server-group"); r.mg = g("macauth-server-group"); const li = num(o["client-limit"] != null ? o["client-limit"] : a["client-limit"]); if (li) r.lim = li; }   // Server eingetragen, aber kein Verfahren eingeschaltet
    if (i._hint && !x && !m) { const h = au(aaa[prof[i._hint]["aaa-profile"]]); r.hint = { prof: i._hint, x: at(h["dot1x-auth"], dx, null) ? 1 : 0, m: at(h["mac-auth"], mx, true) ? 1 : 0 }; }
    return r;
  });
}
// Inventar der Site: Kennung für die Konfiguration und ob der Switch im neuen Central konfiguriert ist
async function authInv(sid) {
  const l = await cList(`${NM}/device-inventory?limit=200&filter=${cEnc(`siteId eq '${sid}'`)}`);
  return (d) => {
    const ids = new Set([d.id, d.serial].concat(d.alt || []).filter(Boolean)), mine = l.filter((x) => ids.has(String(x.serialNumber || "")) || ids.has(String(x.id || "")) || (d.stackId && String(x.stackId || "") === d.stackId));
    mine.sort((a, b) => !!b.scopeId - !!a.scopeId || (String(b.serialNumber) === d.id) - (String(a.serialNumber) === d.id)); const x = mine[0];
    return { scope: String((x && x.scopeId) || ""), prov: x ? yn(x.isProvisioned) : null };
  };
}
async function authRun() {
  const S = CONFIG.SITE_ID, g = TGEN, k = TID + "|" + S, F = authFile(); if (authC.busy === k) return; authC.busy = k; authC.err = "";
  const gone = () => g !== TGEN || S !== CONFIG.SITE_ID;
  try {
    const sw = authSw().slice(0, authC.max), inv = await authInv(S), todo = sw.slice();
    const one = async (d) => {
      const i = inv(d), c = F.sw[d.id], old = !c || Date.now() - c.t > AUTH_TTL || c.t < freshAt || c.scope !== i.scope || c.v !== 6, L = (authC.live[d.id] = authC.live[d.id] || {});
      const pP = loadPorts(d, false, true).then((r) => { if (!gone()) L.ports = r.ports.map((p) => ({ id: p.id, up: p.up, dis: p.disabled, sfp: p.sfp, upl: p.uplink || p.vsf, vsf: p.vsf, lag: p.lag, nb: p.nbName, desc: p.desc, k: p.vsf ? 0 : /^(switch|gateway)$/.test((devById(p.nbId) || {}).type) || /switch|gateway/i.test(p.nbKind) ? 1 : 0 })); }).catch((e) => { if (e.lim) throw e; });
      pP.catch(() => null);
      if (c) c.prov = i.prov; L.err = "";
      if (old && !i.scope) F.sw[d.id] = { v: 6, t: Date.now(), scope: "", prov: i.prov, l: null };
      else if (old) try { const l = await authConf(i.scope, d, pP.catch(() => 0).then(() => L.ports || [])); if (gone()) return; F.sw[d.id] = { v: 6, t: Date.now(), scope: i.scope, prov: i.prov, l }; } catch (e) { if (e.lim) throw e; L.err = /\b403\b/.test(e.message) ? "Das API-Konto darf die Konfiguration nicht lesen (403)." : e.message; }
      await pP; L.done = Date.now(); authC.push = true;
    };
    await Promise.all([1, 2, 3].map(async () => { while (todo.length && !gone()) await one(todo.shift()); }));
    if (!gone()) { Object.keys(F.sw).forEach((id) => { if (Date.now() - F.sw[id].t > 30 * 864e5) delete F.sw[id]; }); authSave(); }
  } catch (e) { if (!gone()) { authC.err = e.message; authSave(); } }
  finally { if (authC.busy === k) authC.busy = ""; authC.push = true; }
}
const authSw = () => cache.devs.filter((d) => d.type === "switch").sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
// Ports zu Switches, Gateways und ins Internet, soweit die Topologie schon geladen ist: „Gerät|Port“
function authLinks() {
  const o = new Set(), t = topoC.key === topoKey() && topoC.v; if (!t || !t.nodes) return o; const ty = {}; t.nodes.forEach((n) => (ty[n.id] = n.type));
  t.links.forEach((l) => { if (/switch|gateway/.test(ty[l.b])) (l.ap || []).forEach((p) => o.add(l.a + "|" + p)); if (/switch|gateway/.test(ty[l.a])) (l.bp || []).forEach((p) => o.add(l.b + "|" + p)); });
  return o;
}
const AUTH_RX = /authenti|802\.?1x|dot1x|mac-?auth|clearpass|\bNAC\b/i;   // Beschreibung nennt eine Authentifizierung: dann nicht „ohne“ behaupten
// Stand für die Oberfläche. k = Uplink bzw. Verbindung zu einem Switch oder Gateway, a: b = beides, x = 802.1X, m = MAC-Auth, w = Web-Auth, p = vorbereitet (Server eingetragen, Verfahren aus), n = ohne, u = unbekannt
// Richtung einer Verbindung zu einem Switch oder Gateway: true = Uplink (Richtung Internet), false = zu einem anderen Switch, null = Gegenstelle unbekannt.
// Näher am Internet ist, was in der Topologie weniger Schritte vom erkannten Weg ins Internet entfernt ist. Bei Gleichstand oder ohne sicheren Weg: was mehr Switches verbindet
function authDir() {
  const t = topoC.key === topoKey() && topoC.v, by = {}, nb = {}, dep = {}, at = {}; if (!t || !t.nodes) return () => null;
  t.nodes.forEach((n) => (by[n.id] = n)); const net = (id) => by[id] && /switch|gateway/.test(by[id].type);
  t.links.forEach((l) => { [[l.a, l.b, l.ap], [l.b, l.a, l.bp]].forEach(([x, y, p]) => { (nb[x] = nb[x] || new Set()).add(y); (p || []).forEach((q) => (at[x + "|" + q] = y)); }); });
  const deg = (id) => [...(nb[id] || [])].filter(net).length, R = t.root; if (R && !/none|guess/.test(R.how)) { dep[R.id] = 0; const q = [R.id]; while (q.length) { const x = q.shift(); (nb[x] || []).forEach((y) => { if (dep[y] == null) { dep[y] = dep[x] + 1; q.push(y); } }); } }
  return (id, port, upl) => {
    const y = at[id + "|" + port], n = by[y]; if (!n) return null; const r = (up) => ({ up, nb: n.name || n.nb || "", ty: n.type });
    if (n.type === "gateway") return r(true); if (n.type !== "switch") return r(!!upl || !!R && R.id === y);
    if (dep[id] != null && dep[y] != null && dep[id] !== dep[y]) return r(dep[y] < dep[id]);
    const a = deg(id), b = deg(y); return r(a !== b ? b > a : !!by[id] && by[id].p === y);
  };
}
function authState() {
  const F = authFile(), all = authSw(), l = all.slice(0, authC.max), lk = authLinks(), dir = authDir(), pc = {}, busy = authC.busy === TID + "|" + CONFIG.SITE_ID;
  (cache.clients || []).forEach((x) => { if (x.wired && x.port) (pc[x.apId + "|" + x.port] = pc[x.apId + "|" + x.port] || []).push(x.role || ""); });
  const list = l.map((d) => {
    const c = F.sw[d.id], L = authC.live[d.id] || {}, conf = {}; if (c && c.l) c.l.forEach((x) => (conf[x.p] = x));
    const base = L.ports || (c && c.l ? c.l.map((x) => ({ id: x.p })) : portC[d.id] ? portC[d.id].map((p) => ({ id: p.id, up: p.up, dis: p.dis, sfp: p.sfp, upl: p.upl })) : []), sure = c && c.prov === true && !!c.l && c.l.length > 0;
    const vs = vsfPorts(base.map((b) => (b.vsf ? Object.assign({}, b, { vsf: false }) : b)), (id) => lk.has(d.id + "|" + id)); base.forEach((b) => { if (b.vsf) vs.add(b.id); });
    const ports = c || L.done ? base.map((b) => { const x = conf[b.id] || {}, a = x.x && x.m ? "b" : x.x ? "x" : x.m ? "m" : x.w ? "w" : sure && conf[b.id] && x.x !== null && x.m !== null && !x.miss && (x.off || (!x.hint && !AUTH_RX.test(b.desc || ""))) ? (x.pre ? "p" : "n") : "u"; return Object.assign({}, b, { a, why: a !== "u" ? "" : x.hint ? "h" : x.x === null || x.m === null ? "" : c && c.prov !== true ? "p" : x.miss ? "l" : AUTH_RX.test(b.desc || "") ? "d" : "p", off: x.off && (x.hint || AUTH_RX.test(b.desc || "")) ? 1 : 0, hint: x.hint || null, cfg: x.cfg || null, cli: pc[d.id + "|" + b.id] ? { n: pc[d.id + "|" + b.id].length, prof: [...new Set(pc[d.id + "|" + b.id])].filter(Boolean).slice(0, 4).join(", ") } : null, via: x.via || null, v: vs.has(b.id) ? 1 : 0, ks: b.k ? 1 : 0, k: b.k || b.upl || lk.has(d.id + "|" + b.id) ? 1 : 0, ref: x.x === null || x.m === null ? 1 : 0, sg: x.sg || "", mg: x.mg || "", cl: x.cl || 0, lim: x.lim || 0, prof: x.prof || "", aaa: x.aaa || "" }); }) : [];
    ports.forEach((p) => { if (!p.k || p.v) return; const r = dir(d.id, p.id, p.upl); p.ku = (r ? r.up : p.upl) ? 1 : 0; if (r) p.ks = r.ty === "switch" || (r.ty !== "gateway" && p.ks) ? 1 : 0; if (r && r.nb) p.nb = r.nb; });
    return { id: d.id, name: d.name, model: d.model, stk: stkOf(d), on: d.on, prov: c ? c.prov : null, t: c ? c.t : 0, none: !!c && (!c.l || !c.l.length), err: L.err || "", wait: busy && (!L.done || L.done < authC.t0), ports };
  });
  const kn = knownAll(), alle = [].concat(...list.map((x) => x.ports));
  list.forEach((x) => (x.kn = { n: x.ports.some((p) => authFree(p) && p.a === "n" && p.up) ? authExp(kn, x, "n") : null, p: authExp(kn, x, "p") }));
  const no = alle.length && !busy && !alle.some((p) => /[bxmwp]/.test(p.a)) ? kExp("Port-Authentifizierung", knownOf(kn, "authnone", { x: 1 })) : null;
  return { kn: no ? [no] : [], list, more: all.length - l.length, busy, err: authC.err, step: AUTH_MAX };
}
async function viewAuth() { await loadDevs(CONFIG.SITE_ID); authFile(); if (authC.busy !== TID + "|" + CONFIG.SITE_ID) { authC.t0 = Date.now(); authRun(); } return authState(); }
const authFree = (p) => !p.v && !(p.k && !(p.ks && p.up === false));   // kein Uplink und keine Stack-Verbindung
const authK = (p) => (p.v ? "n" : !authFree(p) && p.a === "p" ? "n" : p.a);   // so zählt ein Port im Bericht
// Erklärung zu den Ports eines Switches: n = ohne Authentifizierung, p = vorbereitet
function authExp(all, x, a) {
  if (a === "n") return kExp("Ports ohne Authentifizierung", knownOf(all, "authopen|" + x.id, { [x.id]: x.ports.filter((p) => authK(p) === "n").length }));
  const pre = x.ports.filter((p) => authFree(p) && p.a === "p"); return pre.length ? kExp("Authentifizierung vorbereitet", knownOf(all, "authpre|" + x.id, Object.fromEntries(pre.map((p) => [x.id + "|" + p.id, 1])))) : null;
}
function authKn(all, id, cur) {   // für die Seite eines Ports, aus dem gemerkten Stand der Konfiguration
  if (!cur || cur.uplink || cur.vsf || !["authopen", "authpre"].some((g) => all[g] || all[g + "|" + id])) return [];
  try { authFile(); const x = authState().list.find((y) => y.id === id), p = x && x.ports.find((y) => y.id === cur.id); return p && authFree(p) && (p.a === "p" || (p.a === "n" && cur.up)) ? [authExp(all, x, p.a)].filter(Boolean) : []; } catch (e) { return []; }
}
function authMore() { authC.max += AUTH_MAX; if (!authC.busy) { authC.t0 = Date.now(); authRun(); } }
// Zwei Vorlagen: "z" = Zustandsbericht, "s" = Security-Bericht (Zustandsbericht plus Sicherheitskapitel). Der Haken zeigt die letzte Wahl an dieser Site. null = abgebrochen
async function reportAsk() {
  const K = "centraldash_report", id = (DEMO ? "demo" : TID) + "|" + CONFIG.SITE_ID, V = ["z", "s"]; let m = {}; try { m = JSON.parse(kcGet(K)) || {}; } catch (e) {}
  const last = m[id] === 0 ? "s" : m[id] === 1 ? "z" : m[id];   // bis 1.20: 0 = mit, 1 = ohne Port-Authentifizierung
  const i = await pickSheet("PDF-Bericht erstellen", "Der Security-Bericht enthält zusätzlich Sicherheits-Updates und Port-Authentifizierung. Vorher fragt das Dashboard nach bekannten Themen.", [{ label: "Zustandsbericht" }, { label: "Security-Bericht" }], V.indexOf(last));
  if (i < 0) return null; delete m[id]; m[id] = V[i]; Keychain.set(K, JSON.stringify(Object.fromEntries(Object.entries(m).slice(-50)))); return V[i];
}
// Nirgends eingerichtet und alle Switches gelesen: Das Kapitel würde nur jeden Port als offen aufzählen
const authNone = (A) => !!A && A.list.length > 0 && !A.late.length && !A.more && !A.err && A.list.every((x) => !x.up.auth && !(x.n.b + x.n.x + x.n.m + x.n.w + x.n.p));
// Für den PDF-Bericht: Zahlen je Switch, Uplinks getrennt, dazu die Ports, an denen etwas zu tun ist. Liest höchstens AUTH_MAX Switches neu und wartet begrenzt
async function authReport(maxMs) {
  authFile(); const k = TID + "|" + CONFIG.SITE_ID, t0 = Date.now(); if (authC.busy !== k) { authC.t0 = t0; authRun(); }
  while (authC.busy === k && Date.now() - t0 < maxMs) await sleep(150);
  const cn = {}; (cache.clients || []).forEach((c) => { if (c.wired && c.port && c.name) (cn[c.apId + "|" + c.port] = cn[c.apId + "|" + c.port] || []).push(c.name); });
  const s = authState(), out = { list: [], pre: [], open: [], more: s.more, late: [], classic: [], err: s.err };
  s.list.forEach((x) => {
    if (x.wait || x.err || !x.t || !x.ports.length) { out.late.push({ name: x.name }); return; }
    const n = { b: 0, x: 0, m: 0, w: 0, p: 0, n: 0, u: 0 }, up = { all: 0, sw: 0, auth: 0, vsf: 0 }; let act = 0, on = 0;
    x.ports.forEach((p) => {
      n[authK(p)]++; if (p.v) { up.vsf++; return; } if (!authFree(p)) { if (!p.ks) up.all++; else up.sw++; if (/[bxmw]/.test(p.a)) up.auth++; return; }
      if (p.up) on++; if (!/[pn]/.test(p.a)) return; if (p.up) act++;
      const e = { sw: x.name, si: out.list.length, id: p.id, up: !!p.up, dis: !!p.dis, nb: p.nb || ((cn[x.id + "|" + p.id] || []).length === 1 ? cn[x.id + "|" + p.id][0] : ""), sg: [...new Set([p.sg, p.mg])].filter(Boolean).join(", "), desc: p.desc || "", cli: p.cli ? p.cli.n : 0, prof: p.prof || (p.hint ? p.hint.prof : "") };
      if (p.a === "p") out.pre.push(e); else if (p.up) out.open.push(e);
    });
    if (x.prov !== true) out.classic.push({ name: x.name });
    out.list.push({ id: x.id, name: x.name, n, act, on, up });
  });
  out.pre.sort((a, b) => b.up - a.up); return out;
}
// Portnamen zusammenfassen: 1/1/1, 1/1/2, 1/1/3, 1/1/7, 2/1/4 → ["1/1/1–3, 7", "2/1/4"], je Mitglied und Modul ein Eintrag
function portSpans(ids) {
  const g = new Map(); ids.forEach((id) => { const m = /^(.*?)(\d+)$/.exec(String(id)), k = m ? m[1] : "=" + id; if (!g.has(k)) g.set(k, []); if (m) g.get(k).push(Number(m[2])); });
  return [...g.keys()].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((k) => {
    if (k[0] === "=") return k.slice(1);
    const s = [...new Set(g.get(k))].sort((a, b) => a - b), o = []; s.forEach((n) => { const l = o[o.length - 1]; if (l && l[1] === n - 1) l[1] = n; else o.push([n, n]); });
    return k + o.map((x) => (x[0] === x[1] ? x[0] : x[0] + (x[1] === x[0] + 1 ? ", " : "–") + x[1])).join(", ");
  });
}
// ------------------------- Bekannte Themen in den Berichten -----------
// Vor dem Security-Bericht fragt das Dashboard, welche Themen schon bewusst sind. Antworten liegen je Tenant und Site in einer Datei:
// { "<Thema>": { c: Kommentar, r: "JJJJ-MM-TT" (Review), at: Zeitpunkt, t: Text des Themens, m: Umfang { id: Zahl } } }
const knownPath = () => fm.joinPath(fm.documentsDirectory(), `${DEMO ? KCP + "_known_demo" : tPrefix(TID) + "_known_" + CONFIG.SITE_ID}.json`);
const isoDay = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const inMonths = (n) => { const d = new Date(), t = d.getDate(); d.setHours(12); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(t, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return isoDay(d); };
// Lokaler Gesamtstand, gelöschte Themen als { del: 1, at }, damit ein anderes Gerät sie nicht zurückbringt. x = spätestes Review, das es je gab
function knownRaw(txt) {
  let m = {}; try { m = JSON.parse(txt == null ? (fm.fileExists(knownPath()) ? fm.readString(knownPath()) : "{}") : txt) || {}; } catch (e) { console.log("Bekannte Themen: " + e.message); }
  const old = isoDay(new Date(Date.now() - 180 * 864e5)); Object.keys(m).forEach((k) => { const e = m[k]; if (!e || !e.r || (e.x > e.r ? e.x : e.r) < old) delete m[k]; }); return m;   // ein halbes Jahr nach dem Review vergessen
}
const knownAll = () => Object.fromEntries(Object.entries(knownRaw()).filter((x) => !x[1].del));
const knownJson = (m) => JSON.stringify(Object.fromEntries(Object.keys(m).sort().map((k) => [k, m[k]])));
// iCloud: Ordner „Central Dashboard“ in Scriptable. Jedes Gerät schreibt nur seine eigene Datei und liest alle, je Thema gilt die neueste Antwort.
// So können sich zwei Geräte nicht überschreiben. Der Dateiname nutzt Cluster und Site-ID, denn die Tenant-Nummern sind je Gerät verschieden
function knownDevice() { const p = fm.joinPath(fm.documentsDirectory(), KCP + "_device.txt"); let s = ""; try { if (fm.fileExists(p)) s = String(fm.readString(p)); } catch (e) {} if (!/^[a-z0-9]{8}$/.test(s)) { s = (Math.random().toString(36).slice(2) + "00000000").slice(0, 8); fm.writeString(p, s); } return s; }
async function knownSync() {
  if (DEMO) { knC.cl = ""; return; }
  const path = knownPath(), k0 = knSite(); let all, cl = "ok", ic, dir;
  try { ic = FileManager.iCloud(); dir = ic.joinPath(ic.documentsDirectory(), "Central Dashboard"); } catch (e) { console.log("iCloud: " + e.message); knC.cl = "off"; return; }
  try {
    const pre = ("known_" + ((/\/\/([^./]+)/.exec(CONFIG.API_BASE) || [])[1] || "x") + "_" + CONFIG.SITE_ID).replace(/[^\w-]/g, "-") + "_", own = pre + knownDevice() + ".json"; let mine = null;
    const names = ic.fileExists(dir) ? [...new Set(ic.listContents(dir).map((n) => String(n).replace(/^\.(.+)\.icloud$/, "$1")))].filter((n) => n.startsWith(pre) && /^[a-z0-9]{8}( \d+)?\.json$/.test(n.slice(pre.length))) : [];   // „.name.icloud“ = noch nicht geladen
    const txt = await Promise.all(names.map(async (n) => {
      const f = ic.joinPath(dir, n);
      try { if (!ic.fileExists(f) || !ic.isFileDownloaded(f)) await Promise.race([ic.downloadFileFromiCloud(f), sleep(8000).then(() => { throw new Error("Zeit"); })]); const s = ic.readString(f); JSON.parse(s); return s; } catch (e) { console.log("iCloud " + n + ": " + e.message); cl = "part"; return null; }
    }));
    if (knSite() !== k0) return; all = knownRaw();   // erst jetzt lesen: Während des Wartens kann eine Antwort gespeichert worden sein
    txt.forEach((s, i) => { if (s == null) return; if (names[i] === own) mine = s; const m = knownRaw(s); Object.keys(m).forEach((k) => { if (!all[k] || (m[k].at || 0) > (all[k].at || 0)) all[k] = m[k]; }); });
    const js = knownJson(all); if (Object.keys(all).length || fm.fileExists(path)) fm.writeString(path, js);
    if (mine !== js && (mine != null || js !== "{}")) { if (!ic.fileExists(dir)) ic.createDirectory(dir, true); ic.writeString(ic.joinPath(dir, own), js); }
  } catch (e) { console.log("iCloud: " + e.message); cl = "off"; }
  knC.cl = cl;
}
// Themen, die je Switch beantwortet werden. Schlüssel „Thema|Switch“, Texte für mehrere Ports und für einen
const KN_GRP = {
  flap: ["Switch-Ports mit Link-Abbrüchen in 24 h", "Switch-Port mit Link-Abbrüchen in 24 h"], err: ["Switch-Ports mit Hinweis des Switches", "Switch-Port mit Hinweis des Switches"], dup: ["Switch-Ports im Halbduplex", "Switch-Port im Halbduplex"],
  authpre: ["aktive Ports: Authentifizierung vorbereitet, aber nicht eingeschaltet", "aktiver Port: Authentifizierung vorbereitet, aber nicht eingeschaltet"], authpre0: ["inaktive Ports: Authentifizierung vorbereitet, aber nicht eingeschaltet", "inaktiver Port: Authentifizierung vorbereitet, aber nicht eingeschaltet"],
  authopen: ["aktive Ports ohne Authentifizierung (ohne Uplinks)", "aktiver Port ohne Authentifizierung (ohne Uplinks)"],
};
const grpT = (g, n) => Number(n).toLocaleString(LANG === "en" ? "en-GB" : "de-DE") + " " + tr(KN_GRP[g][n === 1 ? 1 : 0]);
const alKey = (a) => ["al", a.title].concat((a.devs || []).map((x) => String(x.id || x.name)).sort()).join("|"), offKey = (x) => "off|" + x.id + "|" + x.name;
// Bis 1.28 galt eine Antwort für alle Switches zusammen. Sie wird einmalig auf die Switches verteilt, die sie damals umfasste
function knownSplit(R) {
  const all = knownRaw(), nm = {}; let ch = 0; [R.auth, R.sw].forEach((x) => ((x && x.list) || []).forEach((y) => (nm[y.id] = y.name)));
  ["flap", "err", "dup", "authpre", "authopen"].forEach((g) => {
    const e = all[g]; if (!e || e.del) return; const by = {}; Object.keys(e.m || {}).forEach((id) => { const s = id.split("|")[0]; (by[s] = by[s] || {})[id] = e.m[id]; }); if (!Object.keys(by).length) return;
    Object.keys(by).forEach((s) => { const k = g + "|" + s, t = tr(KN_GRP[g][0]); if (!all[k] || (all[k].at || 0) < (e.at || 0)) all[k] = Object.assign({}, e, { m: by[s], t: (nm[s] || (devById(s) || {}).name || s) + ": " + t }); });
    all[g] = { del: 1, at: (e.at || 0) + 1, r: e.r, x: e.x || e.r }; ch = 1;
  });
  if (ch) fm.writeString(knownPath(), knownJson(all));
}
// Erklärung zu einem Eintrag der Oberfläche. m = was der Eintrag betrifft, null = dazu gibt es keine Antwort
function knownOf(all, k, m) {
  const g = k.split("|")[0], e = all[k] || (KN_GRP[g] && all[g]); if (!e) return null;
  const ids = Object.keys(m).filter((x) => !/^(v:.*|[tvx])$/.test(x)); if (ids.length && !ids.some((x) => (e.m || {})[x] != null)) return null;
  const s = knownState(e, { k, m }); return { c: s.c, r: s.r, st: s.st, why: s.why || "" };
}
const kExp = (t, s) => (s ? Object.assign({ src: "k", t }, s) : null);   // aus den bekannten Themen
const cExp = (a) => ({ src: "c", t: a.title, st: a.def ? "def" : a.acked ? "clr" : "", note: a.note, rsn: a.rsn, user: a.user, until: a.until, at: a.t });   // in Central hinterlegt
const portKn = (all, p, flaps) => { const q = (g) => knownOf(all, g + "|" + p.swId, { [p.swId + "|" + p.id]: 1 }); return [p.err && kExp("Hinweis des Switches", q("err")), flaps > 0 && kExp("Link-Abbrüche", q("flap")), p.up && p.duplex === false && kExp("Halbduplex", q("dup"))].filter(Boolean).concat(portAl(p.swId, p.id)); };
const fwKn = (all, x) => (!x ? null : x.kind === "sec" ? kExp("Sicherheits-Update", knownOf(all, fwTopic(x), Object.assign({ [String(x.id)]: 1 }, x.rec ? { ["v:" + x.rec]: 1 } : {}))) : x.kind === "fail" ? kExp("Firmware-Update fehlgeschlagen", knownOf(all, "fwfail", { [String(x.id)]: 1 })) : null);
// Erklärungen zu einem Gerät, in Listen und auf der Geräteseite gleich. pq = belegter Anteil des PoE-Budgets, fw = Eintrag der Firmware-Liste
const devKn = (all, d, pq, fw) => [d.on === false && kExp("Gerät offline", knownOf(all, offKey(d), { t: d.seen || 0 })), pq >= 0.75 && kExp("PoE-Budget", knownOf(all, "poe|" + d.id, { v: pq >= 0.9 ? 2 : 1 })), fwKn(all, fw)].filter(Boolean);
const fwBy = () => new Map((fwList() || []).map((x) => [x.id, x]));
// Die Punkte unter „Was Aufmerksamkeit braucht“. k = woran ein Thema wiedererkannt wird, m = Umfang, sec = Sicherheitsthema
function repPoints(R) {
  const T = (s) => tr(s), LOC = LANG === "en" ? "en-GB" : "de-DE", o = R.ov, sw = R.sw, out = [], ids = (l) => Object.fromEntries(l.map((x) => [x, 1])), nf = (n) => Number(n).toLocaleString(LOC), W = (x) => (Math.round(x * 10) / 10).toLocaleString(LOC) + " W";
  const ago = (t) => { if (!t) return "–"; const m = Math.round((Date.now() - t) / 60000), x = m < 60 ? m + " min" : m < 2880 ? Math.round(m / 60) + " h" : Math.round(m / 1440) + (LANG === "en" ? " days" : " Tagen"); return LANG === "en" ? x + " ago" : "vor " + x; };
  // l = Einzelheiten für die Fragen vor dem Bericht: v + id öffnen die Ansicht, err/nb/desc/x werden angezeigt
  const PMAX = 200, dev = (x, ...i) => ({ v: x.id ? "device" : "", id: String(x.id || ""), t: x.name, x: i.filter(Boolean) }), prt = (id, p) => ({ v: "port", id: id + "|" + p.id, t: "Port " + p.id, err: p.err || "", nb: p.nb || "", desc: p.desc && p.desc !== p.nb ? p.desc : "", x: [p.flaps ? nf(p.flaps) + " " + T(p.flaps === 1 ? "Abbruch in 24 h" : "Abbrüche in 24 h") + (p.flapT ? ", " + T("zuletzt") + " " + ago(p.flapT) : "") : "", p.duplex === false && p.up ? T("Halbduplex") : "", !p.nb && p.cli ? nf(p.cli) + " " + T(p.cli === 1 ? "Client" : "Clients") : "", p.sg ? T("Server") + " " + p.sg : "", p.dis || p.disabled ? T("deaktiviert") : p.up ? T("aktiv") : T("inaktiv")].filter(Boolean) });
  const add = (k, tone, t, m, sec, l) => out.push({ k, tone, t, m: m || { x: 1 }, sec: !!sec, l: (l || []).slice(0, PMAX) }), grp = (k, g, tone, sw, id, l, m, sec) => out.push({ k: k + "|" + id, g, sw, n: l.length, d: portSpans(l.map((p) => p.id)).join(", "), tone, t: sw + ": " + grpT(g, l.length), m, sec: !!sec, l: l.slice(0, PMAX).map((p) => prt(id, p)) }), DT = { ap: "Access Point", switch: "Switch", gateway: "Gateway", bridge: "5G Bridge" };
  (o.offline || []).forEach((x) => add(offKey(x), "c", (DT[x.type] || "Gateway") + " " + x.name + " " + T("ist offline") + " (" + T("zuletzt gesehen") + " " + ago(x.seen) + ")", { t: x.seen || 0 }, 0, [dev(x, x.model, x.ip)]));
  (o.alarms || []).filter((a) => a.sev === "critical" && !a.acked).slice(0, 5).forEach((a) => add(alKey(a), "c", T("Kritischer Alarm:") + " " + a.title + (a.devs && a.devs.length ? " (" + a.devs.map((x) => x.name).slice(0, 3).join(", ") + ")" : ""), null, 0, [{ v: "alarms", id: a.id, t: a.reasons || a.title, x: [T("seit") + " " + ago(a.first || a.t).replace(/^vor /, "").replace(/ ago$/, "")].concat((a.cause || []).slice(0, 2)) }]));
  if (sw) {
    sw.list.filter((x) => x.on && x.poe && x.poe.max && x.poe.draw / x.poe.max >= 0.75).forEach((x) => { const c = x.poe.draw / x.poe.max >= 0.9; add("poe|" + x.id, c ? "c" : "w", T("PoE-Budget") + " " + x.name + ": " + Math.round((x.poe.draw / x.poe.max) * 100) + " % " + T("belegt") + " (" + W(x.poe.draw) + " " + T("von") + " " + W(x.poe.max) + ")", { v: c ? 2 : 1 }, 0, [dev(x, x.model, x.poePorts ? nf(x.poePorts) + " " + T("Ports mit PoE") : "")]); });
    const by = (k, l) => { const m = new Map(); l.forEach((p) => { if (!m.has(p.swId)) m.set(p.swId, []); m.get(p.swId).push(p); }); m.forEach((x, id) => grp(k, k, "w", x[0].sw, id, x, ids(x.map((p) => id + "|" + p.id)))); };
    by("flap", sw.ports.filter((p) => p.flaps > 0)); by("err", sw.ports.filter((p) => p.err)); by("dup", sw.ports.filter((p) => p.up && p.duplex === false));
  }
  if (R.fw) {
    const g = new Map(); fwSec(R.fw).forEach((x) => { const k = fwTopic(x); if (!g.has(k)) g.set(k, []); g.get(k).push(x); });
    g.forEach((l, k) => { const v = [...new Set(l.map((x) => x.rec).filter(Boolean))]; add(k, "c", T("Sicherheits-Update empfohlen:") + " " + nf(l.length) + " × " + (DT[l[0].type] || "Gateway") + (l[0].model ? " " + l[0].model : "") + (v.length === 1 ? ", " + T("Version") + " " + v[0] : ""), Object.assign(ids(l.map((x) => String(x.id))), ids(v.map((x) => "v:" + x))), 1, l.map((x) => dev(x, (x.ver || "–") + (x.rec ? " → " + x.rec : "")))); });
    const f = R.fw.list.filter((x) => x.kind === "fail"); if (f.length) add("fwfail", "c", nf(f.length) + " " + T(f.length === 1 ? "Gerät mit fehlgeschlagenem Firmware-Update" : "Geräte mit fehlgeschlagenem Firmware-Update"), ids(f.map((x) => String(x.id))), 0, f.map((x) => dev(x, x.model, (x.ver || "–") + (x.rec ? " → " + x.rec : ""), x.st ? String(x.st).replace(/_/g, " ") : "")));
  }
  if (R.auth) {
    const A = R.auth;
    if (A.none) add("authnone", "w", T("Port-Authentifizierung ist an keinem Switch eingerichtet"), null, 1);
    A.list.forEach((x, si) => { const l = A.pre.filter((p) => p.si === si), u = l.filter((p) => p.up); if (l.length) grp("authpre", u.length ? "authpre" : "authpre0", u.length ? "w" : "n", x.name, x.id, u.length ? u : l, ids(l.map((p) => x.id + "|" + p.id)), 1); });
    A.list.forEach((x, si) => { const l = A.open.filter((p) => p.si === si); if (l.length) grp("authopen", "authopen", "w", x.name, x.id, l, { [String(x.id)]: x.n.n }, 1); });   // Umfang = eingerichtete Ports, nicht die gerade aktiven: sonst wäre jeder eingesteckte Laptop eine Änderung
  }
  const rf = o.kpi.rf; if (rf && rf.max >= 70) add("rf", "w", T("Hohe Kanalauslastung: max.") + " " + rf.max + " %", { v: rf.max }, 0, [{ v: "", id: "", t: rf.maxAp, x: [rf.max + " %", nf(rf.busy) + " " + T("von") + " " + nf(rf.radios) + " " + T("Funkmodulen ab 50 %")] }]);
  return out;
}
// Für den Bericht: Switches mit gleicher Antwort zu einem Punkt zusammenfassen. Namen stehen dabei, wenn nicht alle Switches des Themas gemeint sind
function repMerge(l) {
  const out = [], all = {}; l.forEach((p) => { if (p.g) all[p.g] = (all[p.g] || 0) + 1; });
  l.forEach((p) => { const x = p.g && p.n0.st !== "more" && out.find((y) => y.g === p.g && y.n0.st === p.n0.st && y.n0.c === p.n0.c && y.n0.r === p.n0.r); if (x) { x.sws.push(p.sw); x.n += p.n; } else out.push(Object.assign({}, p, p.g ? { sws: [p.sw] } : {})); });
  out.forEach((p) => { if (p.g) { const s = p.sws; p.who = all[p.g] === s.length ? "" : s.slice(0, 4).join(", ") + (s.length > 4 ? " + " + (s.length - 4) : ""); p.t = (p.who ? p.who + ": " : "") + grpT(p.g, p.n); } }); return out;
}
const fwTopic = (x) => "fw|" + x.type + "|" + (x.model || "");
// Stand eines Themens: "" = noch keine Antwort, "ok" = bekannt, "due" = Review fällig, "more" = Umfang gewachsen
function knownState(e, p) {
  if (!e) return { st: "" }; const b = { c: e.c || "", r: e.r }; if (isoDay(new Date()) >= e.r) return Object.assign(b, { st: "due" });
  if (!p) return Object.assign(b, { st: "ok" }); const a = e.m || {}, K = p.k.split("|")[0], tol = K === "off" ? 36e5 : K === "rf" ? 14 : 0, n = Object.keys(p.m).filter((k) => p.m[k] > (a[k] || 0) + (a[k] == null ? 0 : tol));
  if (!n.length) return Object.assign(b, { st: "ok" }); const d = n.filter((k) => !/^v:/.test(k));
  const why = K === "off" ? tr("Seitdem erneut offline") : K === "poe" || K === "rf" ? tr("Seitdem weiter gestiegen") : !d.length ? tr("Neue empfohlene Version") : (K === "authopen" ? d.reduce((s, k) => s + p.m[k] - (a[k] || 0), 0) : d.length) + " " + tr("seitdem dazugekommen");
  return Object.assign(b, { st: "more", why });
}
// Zuletzt gezeigte Themen: knC.R = gesammelte Berichtsdaten, l = [{ k, p }] in der Reihenfolge der Ansicht
const knC = { key: "", R: null, l: [], cl: "" };
// Antworten anderer Geräte einmal je Site im Hintergrund holen, damit die Erklärungen im Dashboard auch ohne Bericht aktuell sind
let knBg = ""; function knownBg() { const k = knSite(); if (DEMO || knBg === k) return; knBg = k; knownSync().catch((e) => console.log("iCloud: " + e.message)); }
const knSite = () => (DEMO ? "demo" : TID) + "|" + CONFIG.SITE_ID;
function knownAsk(R) {   // true = es gibt Themen ohne gültige Antwort
  const all = knownAll(), seen = new Set(); knC.R = R; knC.key = knSite();
  knC.l = repPoints(R).filter((p) => !seen.has(p.k) && seen.add(p.k)).map((p) => ({ k: p.k, p })); return knC.l.some((x) => knownState(all[x.k], x.p).st !== "ok");
}
function viewInterview() {
  if (!knC.R || knC.key !== knSite()) throw new Error(tr("Bitte den Bericht neu starten."));
  const all = knownAll(); return { ask: 1, cl: knC.cl, min: isoDay(new Date(Date.now() + 864e5)), def: inMonths(3), q: [1, 3, 6, 12].map((n) => [n, inMonths(n)]), list: knC.l.map((x, i) => Object.assign({ i, t: x.p.t, tone: x.p.tone, sec: x.p.sec, l: x.p.l }, x.p.g ? { g: x.p.g, sw: x.p.sw, n: x.p.n, d: x.p.d, gt: KN_GRP[x.p.g].map(tr) } : {}, knownState(all[x.k], x.p))) };
}
async function viewKnown() {
  await knownSync();
  const all = knownAll(); knC.R = null; knC.key = knSite(); knC.l = Object.keys(all).sort((a, b) => (all[a].r < all[b].r ? -1 : 1)).map((k) => ({ k, p: null }));
  return { ask: 0, cl: knC.cl, min: isoDay(new Date(Date.now() + 864e5)), def: inMonths(3), q: [1, 3, 6, 12].map((n) => [n, inMonths(n)]), list: knC.l.map((x, i) => Object.assign({ i, t: all[x.k].t || x.k, tone: "n", sec: false }, KN_GRP[x.k.split("|")[0]] ? { g: x.k.split("|")[0], gt: KN_GRP[x.k.split("|")[0]].map(tr) } : {}, knownState(all[x.k], null))) };
}
// l = [{ i, on, c, r }] aus der Oberfläche; c = null heißt Kommentar unverändert
async function knownSave(l) {
  if (knC.key !== knSite()) throw new Error(tr("Die Site wurde inzwischen gewechselt.")); if (!l || !l.length) return 0;
  const all = knownRaw(), max = (a, b) => (a > b ? a : b); l.forEach((e) => {
    const x = knC.l[e.i]; if (!x) return; const o0 = all[x.k] || {}, o = o0.del ? {} : o0; if (!e.on) { if (o.r) all[x.k] = { del: 1, at: Date.now(), r: o.r, x: max(o.x || "", o.r) }; return; }
    let c = e.c == null ? o.c || "" : String(e.c).trim().slice(0, 500);
    if (e.c != null && ANON) [...anon.rev.entries()].sort((a, b) => b[0].length - a[0].length).forEach(([p, v]) => { if (p.length > 3 && c.includes(p)) c = c.split(p).join(v); });   // Platzhalter nicht speichern
    const r = /^\d{4}-\d\d-\d\d$/.test(e.r || "") ? e.r : inMonths(3); all[x.k] = { c, r, x: max(max(o0.x || "", o0.r || ""), r), at: Date.now(), t: x.p ? x.p.t : o.t, m: x.p ? x.p.m : o.m };
  });
  fm.writeString(knownPath(), knownJson(all)); await knownSync(); return l.length;
}
const knDay = (r) => { const p = String(r).split("-"); return new Date(+p[0], p[1] - 1, +p[2], 12).toLocaleDateString(LANG === "en" ? "en-GB" : "de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }); };
// Satz unter einem Thema im PDF
function knownText(n) {
  const c = n.c ? String(n.c).replace(/\s+/g, " ") : "", T = (s) => tr(s);
  if (n.st === "ok") return T("Bekannt") + (c ? ": " + c : "") + " (" + T("Review am") + " " + knDay(n.r) + ")";
  return (n.st === "due" ? T("Review fällig seit") : n.why) + (n.st === "due" ? " " + knDay(n.r) : "") + (c ? ". " + T("Bisheriger Kommentar:") + " " + c : "");
}
// Kapitel im PDF-Bericht. A = Ergebnis von authReport(), h = Zeichenhilfen des Berichts
function pdfAuth(A, h) {
  const { d, T, MUT, LOC, head, empty, table, para } = h, MAX = 60, nf = (n) => Number(n).toLocaleString(LOC), names = (l) => l.slice(0, 12).map((x) => x.name).join(", ") + (l.length > 12 ? " + " + (l.length - 12) : ""), cut = (t) => (t ? String(t) : "–");
  if (!A) return; head("Port-Authentifizierung", T("laut Konfiguration in Central"));
  if (A.none) { para(T("An keinem Switch-Port ist 802.1X oder MAC-Auth eingerichtet. Angeschlossene Geräte müssen sich nicht anmelden."), 9, h.INK); h.note("authnone"); return; }
  if (!A.list.length) { empty(A.err || A.late.length ? "Port-Konfiguration nicht abrufbar." : "Keine Port-Konfiguration vorhanden."); return; }
  const sum = { n: { b: 0, x: 0, m: 0, w: 0, p: 0, n: 0, u: 0 }, act: 0, up: { all: 0, sw: 0, auth: 0 } }; A.list.forEach((x) => { Object.keys(sum.n).forEach((k) => (sum.n[k] += x.n[k])); sum.act += x.act; sum.up.all += x.up.all; sum.up.sw += x.up.sw; sum.up.auth += x.up.auth; });
  const nac = (x) => x.n.b, one = (x) => x.n.x + x.n.m + x.n.w, cols = [["NAC aktiv", nac, 1.4]].concat(one(sum) ? [["nur eine Methode", one, 2.1]] : [], [["NAC nicht aktiv", (x) => x.n.p + x.n.n, 1.7]]).concat(sum.n.u ? [["unklar", (x) => x.n.u, 1.1]] : [], [["davon aktive Ports zu anderen Switches", (x) => x.up.sw, 4]]);
  const row = (x, nm, bold) => [{ t: nm, bold, tone: bold ? undefined : x.act ? "w" : nac(x) + one(x) ? "g" : "n" }].concat(cols.map((c) => ({ t: nf(c[1](x)), bold })));
  table([{ t: "Switch", w: one(sum) ? 2.6 : 3 }].concat(cols.map((c) => ({ t: c[0], w: c[2], r: 1 }))), A.list.map((x) => row(x, x.name)).concat(A.list.length > 1 ? [row(sum, T("Gesamt"), true)] : []));
  para(T("„NAC aktiv“ heißt: Am Port sind 802.1X und MAC-Auth eingeschaltet. Gezählt sind alle Ports des Switches, auch die zu anderen Switches."), 8, MUT); if (one(sum)) para(T("„Nur eine Methode“ heißt: Am Port ist nur 802.1X, nur MAC-Auth oder nur Web-Auth eingeschaltet."), 8, MUT);
  para(T("Bitte beachten: Ports zu anderen Switches erscheinen in der letzten Spalte nur, wenn Central die Gegenstelle erkennt. Nicht erkannte oder gerade inaktive Uplink-Ports, meist die letzten Ports eines Switches, fehlen dort. Prüfe sie bitte zusätzlich von Hand."), 8.5, h.INK);
  if (sum.up.all) para(T("Ebenfalls mitgezählt sind weitere Uplink-Ports, zum Beispiel zu Gateway oder Firewall:") + " " + nf(sum.up.all) + ".", 8, MUT);
  const vsf = A.list.reduce((s, x) => s + x.up.vsf, 0); if (vsf) para(T("In „NAC nicht aktiv“ enthalten sind Ports, die Stack-Mitglieder untereinander verbinden (VSF):") + " " + nf(vsf) + ".", 8, MUT); d.y -= 4;
  const dev = (p) => cut(p.nb || (p.cli ? nf(p.cli) + " " + T(p.cli === 1 ? "Client" : "Clients") : "")), st = (p) => T(p.dis ? "deaktiviert" : p.up ? "aktiv" : "inaktiv");
  // Eine Zeile je Switch mit Anzahl und Portbereichen, die meisten zuerst. ratio = Anteil an den aktiven Ports zeigen
  const M = d.M, CW = d.CW, bySw = (l, ratio) => {
    const m = new Map(); l.forEach((p) => { if (!m.has(p.si)) m.set(p.si, []); m.get(p.si).push(p); });
    const xN = M + 210, xP = M + 224, wP = CW - 224, th = () => { [["Switch", M, "l"], [ratio ? "offen / aktiv" : "Ports", xN, "r"], [ratio ? "Offene Ports" : "Portnummern", xP, "l"]].forEach(([t, x, align]) => d.text(x, d.y, T(t), { size: 8, bold: true, color: MUT, align })); d.y -= 5; d.line(M, d.y, M + CW, d.y, "#d8d8dc", 0.5); d.y -= 11; };
    d.need(34); th();
    [...m.values()].sort((a, b) => b.length - a.length || a[0].sw.localeCompare(b[0].sw, undefined, { numeric: true })).forEach((ps) => {
      const ls = []; portSpans(ps.map((p) => p.id)).forEach((s) => { let z = ""; s.split(", ").forEach((w) => { const t = z ? z + ", " + w : w; if (z && d.width(t + ",", 8.5) > wP) { ls.push(z + ","); z = w; } else z = t; }); ls.push(z); });
      if (d.y - (Math.min(ls.length, 6) - 1) * 11.5 < M + 34) { d.page(); th(); }
      h.mark(M + 3.5, d.y + 3, ps.some((p) => p.up) ? "w" : "n"); d.text(M + 11, d.y, ps[0].sw, { size: 9, bold: true, max: 142 }); d.text(xN, d.y, nf(ps.length) + (ratio ? " / " + nf(A.list[ps[0].si].on) : ""), { size: 9, align: "r" });
      ls.forEach((z, i) => { if (i) { d.y -= 11.5; if (d.y < M + 34) { d.page(); th(); } } d.text(xP, d.y, z, { size: 8.5 }); });
      d.y -= 4.5; d.line(M, d.y, M + CW, d.y, "#ececf0", 0.4); d.y -= 10.5;
    });
    d.y -= 4;
  };
  const list = (t, l) => { if (!l.length) return; head(t, nf(l.length) + " " + T(l.length === 1 ? "Port" : "Ports")); { para(T("An diesen Ports ist die Authentifizierung fast fertig eingerichtet. Es fehlt das Einschalten von 802.1X oder MAC-Auth, ein angeschlossenes Gerät muss sich deshalb nicht anmelden."), 8.5, MUT); h.notes("authpre"); d.y -= 5; } if (l.length > MAX) { bySw(l); return; } table([{ t: "Switch", w: 2 }, { t: "Port", w: 0.9 }, { t: "Status", w: 1.1 }, { t: "Angeschlossen", w: 2.2 }, { t: "Port-Profil", w: 2 }, { t: "Servergruppe", w: 2.4 }], l.map((p) => [{ t: p.sw, tone: p.up ? "w" : "n" }, { t: p.id, bold: true }, st(p), dev(p), cut(p.prof), cut(p.sg)])); };
  list("Vorbereitet, aber nicht eingeschaltet", A.pre);
  if (A.open.length) {
    const on = A.list.reduce((s, x) => s + x.on, 0), n = A.open.length, q = Math.round((n / on) * 100); head("Aktive Ports ohne Authentifizierung", nf(n) + " " + T("von") + " " + nf(on) + " " + T("aktiven Ports") + " (" + (q || "< 1") + " %)");
    para(T("Je Switch zusammengefasst, die meisten offenen Ports zuerst. Uplinks und aktive Ports zu anderen Switches sind hier nicht aufgeführt. Einzelheiten zu jedem Port zeigt die Ansicht „Port-Authentifizierung“."), 8.5, MUT); h.notes("authopen"); d.y -= 5; bySw(A.open, true);
  }
  if (A.classic.length) para(T("Nicht im neuen Central konfiguriert, Angaben nicht garantiert:") + " " + names(A.classic), 8, MUT);
  if (A.late.length) para(T("Nicht enthalten, weil die Konfiguration nicht vorlag:") + " " + names(A.late), 8, MUT);
  if (A.more) para("+ " + A.more + " " + T("weitere Switches, in der Ansicht „Port-Authentifizierung“ nachladbar"), 8, MUT);
}
// ------------------------- PDF-Bericht --------------------------------
// Eigener, schlanker PDF-Erzeuger (A4, Helvetica, WinAnsi) – keine Bibliothek, kein Netzwerk nötig.
const PDF_W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const PDF_MAP = { "€": 128, "‚": 130, "„": 132, "…": 133, "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "™": 153 };
const PDF_SUB = { "≥": ">=", "≤": "<=", "→": "->", "←": "<-", "↑": "", "↓": "", "≈": "~", "›": ">", "‹": "<", "✓": "", "✕": "x", "−": "-", "\u202f": " ", "\u2009": " ", "\u00a0": " " };
function pdfEnc(str) {
  const out = [];
  for (const ch of String(str == null ? "" : str)) {
    if (PDF_SUB[ch] != null) { for (const c of PDF_SUB[ch]) out.push(c.charCodeAt(0)); continue; }
    const c = ch.codePointAt(0);
    if (c >= 32 && c < 127) out.push(c); else if (PDF_MAP[ch]) out.push(PDF_MAP[ch]); else if (c >= 160 && c <= 255) out.push(c); else if (c === 10 || c === 9) out.push(32);
    // alles andere (Emojis, Symbole) fällt weg
  }
  return out;
}
function pdfWidth(codes, size, bold) {
  let w = 0;
  codes.forEach((c) => { w += c >= 32 && c < 127 ? PDF_W[c - 32] : c === 133 ? 1000 : c === 149 || c === 183 ? 350 : c === 150 ? 556 : c === 151 ? 1000 : c >= 192 && c <= 222 ? 722 : 556; });
  return (w * size) / 1000 * (bold ? 1.06 : 1);
}
function pdfDoc() {
  const PW = 595.28, PH = 841.89, M = 40;
  const pages = []; let ops = null;
  const f = (n) => (Math.round(n * 100) / 100).toString();
  const col = (hex) => { const h = String(hex || "#000").replace("#", ""); return [0, 2, 4].map((i) => f(parseInt(h.substr(i, 2), 16) / 255)).join(" "); };
  const pstr = (codes) => "(" + codes.map((c) => (c === 40 || c === 41 || c === 92 ? "\\" : "") + String.fromCharCode(c)).join("") + ")";
  const d = { PW, PH, M, y: 0, pages, CW: PW - 2 * M };
  d.page = () => { ops = []; pages.push(ops); d.y = PH - M; if (d.onPage) d.onPage(); };
  d.need = (h) => { if (!ops || d.y - h < M + 24) d.page(); };
  d.text = (x, y, str, o) => {
    o = o || {}; const size = o.size || 9.5; let c = pdfEnc(str);
    if (o.max && pdfWidth(c, size, o.bold) > o.max) { while (c.length && pdfWidth(c.concat([133]), size, o.bold) > o.max) c.pop(); c = c.concat([133]); }
    const w = pdfWidth(c, size, o.bold), xx = o.align === "r" ? x - w : o.align === "c" ? x - w / 2 : x;
    ops.push(col(o.color || "#1d1d1f") + " rg BT /" + (o.bold ? "F2" : "F1") + " " + f(size) + " Tf " + f(xx) + " " + f(y) + " Td " + pstr(c) + " Tj ET");
    return w;
  };
  d.width = (str, size, bold) => pdfWidth(pdfEnc(str), size || 9.5, bold);
  d.rect = (x, y, w, h, c) => ops.push(col(c) + " rg " + f(x) + " " + f(y) + " " + f(w) + " " + f(h) + " re f");
  d.rrect = (x, y, w, h, r, c) => { const k = 0.5523 * r; ops.push(col(c) + " rg " + f(x + r) + " " + f(y) + " m " + f(x + w - r) + " " + f(y) + " l " + f(x + w - r + k) + " " + f(y) + " " + f(x + w) + " " + f(y + r - k) + " " + f(x + w) + " " + f(y + r) + " c " + f(x + w) + " " + f(y + h - r) + " l " + f(x + w) + " " + f(y + h - r + k) + " " + f(x + w - r + k) + " " + f(y + h) + " " + f(x + w - r) + " " + f(y + h) + " c " + f(x + r) + " " + f(y + h) + " l " + f(x + r - k) + " " + f(y + h) + " " + f(x) + " " + f(y + h - r + k) + " " + f(x) + " " + f(y + h - r) + " c " + f(x) + " " + f(y + r) + " l " + f(x) + " " + f(y + r - k) + " " + f(x + r - k) + " " + f(y) + " " + f(x + r) + " " + f(y) + " c f"); };
  d.line = (x1, y1, x2, y2, c, lw) => ops.push(col(c) + " RG " + f(lw || 0.5) + " w " + f(x1) + " " + f(y1) + " m " + f(x2) + " " + f(y2) + " l S");
  d.circle = (x, y, r, c) => { const k = 0.5523 * r; ops.push(col(c) + " rg " + f(x + r) + " " + f(y) + " m " + f(x + r) + " " + f(y + k) + " " + f(x + k) + " " + f(y + r) + " " + f(x) + " " + f(y + r) + " c " + f(x - k) + " " + f(y + r) + " " + f(x - r) + " " + f(y + k) + " " + f(x - r) + " " + f(y) + " c " + f(x - r) + " " + f(y - k) + " " + f(x - k) + " " + f(y - r) + " " + f(x) + " " + f(y - r) + " c " + f(x + k) + " " + f(y - r) + " " + f(x + r) + " " + f(y - k) + " " + f(x + r) + " " + f(y) + " c f"); };
  d.poly = (pts, c) => ops.push(col(c) + " rg " + pts.map((p, i) => f(p[0]) + " " + f(p[1]) + (i ? " l" : " m")).join(" ") + " h f");
  d.build = (title, footer) => {
    pages.forEach((p, i) => { ops = p; if (footer) footer(d, i + 1, pages.length); });
    const objs = [];
    const add = (s) => { objs.push(s); return objs.length; };
    const cat = add(""), pg = add(""), f1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"), f2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    const info = add("<< /Title " + pstr(pdfEnc(title)) + " /Producer " + pstr(pdfEnc("Central Dashboard " + VERSION + " (Scriptable)")) + " >>");
    const kids = pages.map((p) => { const body = p.join("\n"); const c = add("<< /Length " + body.length + " >>\nstream\n" + body + "\nendstream"); return add("<< /Type /Page /Parent " + pg + " 0 R /MediaBox [0 0 " + f(PW) + " " + f(PH) + "] /Resources << /Font << /F1 " + f1 + " 0 R /F2 " + f2 + " 0 R >> >> /Contents " + c + " 0 R >>"); });
    objs[cat - 1] = "<< /Type /Catalog /Pages " + pg + " 0 R >>";
    objs[pg - 1] = "<< /Type /Pages /Kids [" + kids.map((k) => k + " 0 R").join(" ") + "] /Count " + kids.length + " >>";
    let out = "%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n"; const off = [];
    objs.forEach((o, i) => { off.push(out.length); out += (i + 1) + " 0 obj\n" + o + "\nendobj\n"; });
    const xref = out.length;
    out += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n" + off.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
    out += "trailer\n<< /Size " + (objs.length + 1) + " /Root " + cat + " 0 R /Info " + info + " 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
    return out;   // Zeichen 0–255 = Bytes
  };
  return d;
}
function b64Bytes(s) {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"; let o = "";
  for (let i = 0; i < s.length; i += 3) {
    const a = s.charCodeAt(i) & 255, b = i + 1 < s.length ? s.charCodeAt(i + 1) & 255 : 0, c = i + 2 < s.length ? s.charCodeAt(i + 2) & 255 : 0, n = (a << 16) | (b << 8) | c;
    o += A[(n >> 18) & 63] + A[(n >> 12) & 63] + (i + 1 < s.length ? A[(n >> 6) & 63] : "=") + (i + 2 < s.length ? A[n & 63] : "=");
  }
  return o;
}
// Inhalt des Berichts: Übersicht (wie im Dashboard), Switches, Hinweise. R ist bereits anonymisiert, falls der anonyme Modus an ist.
function reportPdf(R) {
  const T = (s) => tr(s), o = R.ov, k = o.kpi, sw = R.sw, d = pdfDoc(), M = d.M, CW = d.CW;
  const LOC = LANG === "en" ? "en-GB" : "de-DE";
  const C = CVD ? { g: "#2f6fd6", w: "#d4a017", c: "#b3134a", n: "#8e8e93" } : { g: "#0aac23", w: "#d4a017", c: "#dc3c3d", n: "#8e8e93" };
  const INK = "#1d1d1f", MUT = "#6e6e73", LINE = "#d8d8dc", CARD = "#f2f2f5", ACC = "#338ced";
  const nfx = (n) => (n == null ? "–" : Number(n).toLocaleString(LOC));
  const W = (x) => (Math.round(x * 10) / 10).toLocaleString(LOC) + " W";
  const when = (t) => (t ? new Date(t).toLocaleString(LOC, { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "–");
  const ago2 = (t) => { if (!t) return "–"; const m = Math.round((Date.now() - t) / 60000), x = m < 60 ? m + " min" : m < 2880 ? Math.round(m / 60) + " h" : Math.round(m / 1440) + (LANG === "en" ? " days" : " Tagen"); return LANG === "en" ? x + " ago" : "vor " + x; };
  // Statusmarke mit Form (✓-Kreis gut, Dreieck Warnung, Quadrat kritisch) – nicht nur Farbe
  const mark = (x, y, tone) => { const c = C[tone] || C.n; if (tone === "w") d.poly([[x - 3.6, y - 3], [x + 3.6, y - 3], [x, y + 3.6]], c); else if (tone === "c") d.rect(x - 3.1, y - 3.1, 6.2, 6.2, c); else d.circle(x, y, 3.2, c); };
  const head = (t, sub) => { d.need(72); d.y -= 14; d.text(M, d.y, T(t), { size: 12.5, bold: true }); if (sub) d.text(M + CW, d.y, T(sub), { size: 8.5, color: MUT, align: "r" }); d.y -= 6; d.line(M, d.y, M + CW, d.y, LINE, 0.6); d.y -= 13; };
  const empty = (t) => { d.need(14); d.text(M, d.y, T(t), { size: 9, color: MUT }); d.y -= 14; };
  const bar = (x, y, w, v, c) => { d.rrect(x, y - 1, w, 5, 2.5, "#e5e5ea"); if (v > 0) d.rrect(x, y - 1, Math.max(5, (w * Math.min(100, v)) / 100), 5, 2.5, c); };
  // Tabelle: cols = [{t, w, r}] (w = Anteil), rows = [[...]] – Zelle: String oder {t, tone, bold, color}
  const table = (cols, rows) => {
    const tw = cols.reduce((s, c) => s + c.w, 0), xs = []; let x = M; cols.forEach((c) => { xs.push(x); x += (c.w / tw) * CW; });
    const cw = (i) => (cols[i].w / tw) * CW;
    const hdr = () => { cols.forEach((c, i) => d.text(c.r ? xs[i] + cw(i) - 10 : xs[i] + (i && cols[i - 1].r ? 4 : 0), d.y, T(c.t), { size: 8, bold: true, color: MUT, align: c.r ? "r" : "l", max: cw(i) - 6 })); d.y -= 5; d.line(M, d.y, M + CW, d.y, LINE, 0.5); d.y -= 11; };
    d.need(34); hdr();
    rows.forEach((r) => {
      let more = [];
      r = r.map((c, i) => { const o = c && typeof c === "object" ? Object.assign({}, c) : { t: c }; if (cols[i].r || o.t == null || o.t === "") return o; const l = pdfLines(d, o.t, cw(i) - (o.tone ? 19 : 8), 9, o.bold); o.t = l[0]; l.slice(1).forEach((t, n) => (more[n] = more[n] || []).push([i, t, o])); return o; });
      if (d.y - more.length * 11.5 < M + 34) { d.page(); hdr(); }
      r.forEach((cell, i) => {
        const o2 = typeof cell === "object" && cell ? cell : { t: cell };
        let tx = xs[i] + (cols[i].r ? cw(i) - 10 : i && cols[i - 1].r ? 4 : 0);
        if (o2.tone && !cols[i].r) { mark(xs[i] + 3.5, d.y + 3, o2.tone); tx += 11; }
        d.text(tx, d.y, o2.t == null || o2.t === "" ? "–" : String(o2.t), { size: 9, bold: o2.bold, color: o2.color || INK, align: cols[i].r ? "r" : "l", max: cw(i) - (o2.tone ? 17 : 6) });
      });
      more.forEach((q) => { d.y -= 11.5; q.forEach(([i, t, o]) => d.text(xs[i] + (o.tone ? 11 : 0) + (i && cols[i - 1].r ? 4 : 0), d.y, t, { size: 9, bold: o.bold, color: o.color || INK })); });
      d.y -= 4.5; d.line(M, d.y, M + CW, d.y, "#ececf0", 0.4); d.y -= 10.5;
    });
    d.y -= 4;
  };
  const para = (str, size, color) => {
    const words = String(str).split(/\s+/); let line = "";
    const flush = () => { if (!line) return; d.need(size + 4); d.text(M, d.y, line, { size, color }); d.y -= size + 3.5; line = ""; };
    words.forEach((w) => { const t = line ? line + " " + w : w; if (d.width(t, size) > CW) { flush(); line = w; } else line = t; });
    flush();
  };

  // --- Kopf ---
  d.page();
  d.rect(0, d.PH - 6, d.PW, 6, ACC);
  d.text(M, d.y - 8, T(R.secu ? "Security-Bericht" : "Zustandsbericht"), { size: 21, bold: true });
  d.text(M + CW, d.y - 8, "HPE Aruba Networking Central", { size: 10, bold: true, color: ACC, align: "r" });
  d.y -= 26; d.text(M, d.y, [o.org, o.site].filter(Boolean).join(" · "), { size: 11.5, color: INK, max: CW });
  d.y -= 15; d.text(M, d.y, T("Erstellt am") + " " + when(o.t) + " · " + T("Zeitraum: aktueller Stand, Ereignisse der letzten 24 h") + (ANON ? " · " + T("anonymisiert") : "") + (DEMO ? " · " + T("Demo-Daten") : ""), { size: 8.5, color: MUT, max: CW });
  d.y -= 18;

  // --- Kennzahlen ---
  const dev = (x) => (!x || !x.total ? ["–", T("keine Geräte"), "n"] : [x.unk ? String(x.total) : x.on + " / " + x.total, x.total - x.on - (x.unk || 0) ? x.total - x.on - (x.unk || 0) + " " + T("offline") : x.unk ? T("Status unbekannt") : T("alle online"), x.total - x.on - (x.unk || 0) ? (x.on ? "w" : "c") : x.unk ? "n" : "g"]);
  const swp = sw ? sw.list.filter((x) => x.poe) : [], poe = swp.length ? swp.reduce((s, x) => s + x.poe.draw, 0) : null, est = sw && !poe ? sw.list.reduce((s, x) => s + (x.poeEst || 0), 0) : 0;
  const tiles = [
    [T("Access Points")].concat(dev(k.ap)), [T("Switches")].concat(dev(k.sw)), [T("Gateways")].concat(dev(k.gw)), ...(k.br && k.br.total ? [["5G Bridges"].concat(dev(k.br))] : []),
    [T("WLAN-Clients"), nfx(k.wifi), k.wired != null ? nfx(k.wired) + " " + T("LAN-Clients") : "", ""],
    [T("Offene Alarme"), nfx(k.alarms), k.alarms == null ? T("nicht verfügbar") : k.crit ? k.crit + " " + T("kritisch") : T("keine kritischen"), k.alarms == null ? "n" : k.crit ? "c" : k.alarms ? "w" : "g"],
    [T("Sites in Ordnung"), k.sites ? k.sites.ok + " / " + k.sites.total : "–", k.sites ? (k.sites.ok < k.sites.total ? k.sites.total - k.sites.ok + " " + T("mit Problemen") : T("alle in Ordnung")) : T("nicht verfügbar"), k.sites ? (k.sites.crit ? "c" : k.sites.ok < k.sites.total ? "w" : "g") : "n"],
    [T("Verbindungsfehler (24 h)"), nfx(k.fails), o.onboarding && o.onboarding.total != null ? T("bei") + " " + o.onboarding.clients + " " + T("Clients") : T("nicht verfügbar"), k.fails ? "w" : "g"],
    [T("Kanalauslastung"), k.rf ? "Ø " + k.rf.avg + " %" : "–", k.rf ? "max " + k.rf.max + " %" : T("keine Daten"), k.rf ? (k.rf.max >= 70 ? "c" : k.rf.max >= 50 ? "w" : "g") : "n"],
    [T("PoE-Verbrauch"), est ? "ca. " + W(est) : poe != null ? W(poe) : "–", est ? T("laut AP") : poe != null ? T("alle Switches") : T("keine Daten"), ""],
  ];
  const tw = (CW - 3 * 8) / 4, th = 50;
  tiles.forEach((t, i) => {
    const cx = M + (i % 4) * (tw + 8), cy = d.y - Math.floor(i / 4) * (th + 8) - th;
    d.rrect(cx, cy, tw, th, 6, CARD);
    d.text(cx + 9, cy + th - 14, t[0], { size: 8, color: MUT, max: tw - 18 });
    d.text(cx + 9, cy + th - 31, t[1], { size: 15, bold: true, max: tw - 18 });
    if (t[3]) mark(cx + 12.5, cy + 9.6, t[3]);
    d.text(cx + (t[3] ? 20 : 9), cy + 7, t[2], { size: 7.8, color: MUT, max: tw - (t[3] ? 28 : 18) });
  });
  d.y -= Math.ceil(tiles.length / 4) * (th + 8) + 4;

  // --- Was braucht Aufmerksamkeit --- offene Punkte zuerst, danach die bekannten mit Kommentar
  const att = repMerge(repPoints(R).map((p, i) => Object.assign({ n0: (R.kn || [])[i] || { st: "" } }, p))), kno = att.filter((a) => a.n0.st === "ok");
  const note = (n, x, who) => { if (!n || !n.st) return; pdfLines(d, (who ? who + ": " : "") + knownText(n), CW - x, 8.5).forEach((l) => { d.need(12); d.text(M + x, d.y, l, { size: 8.5, color: n.st === "ok" ? MUT : INK }); d.y -= 11.5; }); d.y -= 2; };
  head("Was Aufmerksamkeit braucht", att.length ? att.length + " " + T(att.length === 1 ? "Punkt" : "Punkte") + (kno.length ? ", " + T("davon bekannt:") + " " + kno.length : "") : "");
  if (!att.length) { mark(M + 3.5, d.y + 3, "g"); d.text(M + 12, d.y, T("Keine Auffälligkeiten."), { size: 9.5 }); d.y -= 15; }
  const attL = (l) => l.forEach((a) => { d.need(a.n0.st ? 28 : 14); mark(M + 3.5, d.y + 3, a.tone); d.text(M + 12, d.y, a.t, { size: 9.5, max: CW - 12 }); d.y -= 14; note(a.n0, 12); });
  attL(att.filter((a) => a.n0.st !== "ok")); if (kno.length) { d.need(46); if (kno.length < att.length) d.y -= 4; d.text(M, d.y, T("Bereits bekannt"), { size: 9, bold: true, color: MUT }); d.y -= 14; attL(kno); }

  // --- Geräte ---
  head("Geräte offline", (o.offline || []).length + "");
  if (!(o.offline || []).length) empty("Alle Geräte sind online.");
  else table([{ t: "Name", w: 3 }, { t: "Typ", w: 1.6 }, { t: "Modell", w: 1.6 }, { t: "IP", w: 1.6 }, { t: "Zuletzt gesehen", w: 2, r: 1 }],
    o.offline.map((x) => [{ t: x.name, tone: "c" }, x.type === "ap" ? "Access Point" : x.type === "switch" ? "Switch" : "Gateway", x.model, x.ip, when(x.seen)]));

  // --- Firmware und Sicherheit ---
  const H = { d, T, INK, MUT, LOC, mark, head, empty, table, para, note: (k) => note((att.find((a) => a.k === k) || {}).n0, 0), notes: (g) => att.filter((a) => a.g && a.k.split("|")[0] === g).forEach((a) => note(a.n0, 0, a.who)) };
  if (R.fw) pdfFw(R.fw, H, R.secu);
  if (R.auth) pdfAuth(R.auth, H);

  head("Access Points mit der höchsten Auslastung", T("max. Kanalauslastung je AP"));
  const aps = (o.aps || []).filter((a) => a.on && a.umax >= 0).slice().sort((a, b) => b.umax - a.umax).slice(0, 8);
  if (!aps.length) empty("Keine Daten.");
  aps.forEach((a) => { d.need(15); const t = a.umax >= 70 ? "c" : a.umax >= 50 ? "w" : "g"; mark(M + 3.5, d.y + 3, t); d.text(M + 12, d.y, a.name, { size: 9.5, max: 190 }); d.text(M + 250, d.y, nfx(a.clients) + " " + T("Clients"), { size: 9, color: MUT, align: "r" }); bar(M + 270, d.y + 1, CW - 320, a.umax, C[t]); d.text(M + CW, d.y, a.umax + " %", { size: 9.5, bold: true, align: "r" }); d.y -= 15; });

  // --- Topologie ---
  pdfTopo(R.topo, { d, T, C, INK, MUT, LINE, CARD, ACC, LOC, mark, head, empty, table, para });

  // --- Switches ---
  if (sw && sw.list.length) {
    head("Switches", T("PoE und Ports"));
    table([{ t: "Switch", w: 2.6 }, { t: "Modell", w: 1.8 }, { t: "Ports aktiv", w: 1.3, r: 1 }, { t: "PoE", w: 2.2, r: 1 }, { t: "belegt", w: 1, r: 1 }, { t: "Hinweise", w: 1.4, r: 1 }, { t: "Abbrüche 24 h", w: 1.6, r: 1 }],
      sw.list.map((x) => { const p = x.poe && x.poe.max ? Math.round((x.poe.draw / x.poe.max) * 100) : null; return [{ t: x.name, tone: !x.on ? "c" : x.errPorts || x.flaps || (p != null && p >= 75) ? "w" : "g" }, x.model, !x.on ? T("offline") : x.ports ? x.portsUp + " / " + x.ports : "–", x.poeEst ? "ca. " + W(x.poeEst) + " " + T("laut AP") : x.poe ? W(x.poe.draw) + (x.poe.max ? " / " + W(x.poe.max) : "") : "–", p != null ? p + " %" : "–", x.ports ? nfx(x.errPorts) : "–", x.ports ? nfx(x.flaps) : "–"]; }));
    if (sw.truncated) para(T("Ports und PoE sind nur für die ersten 20 Switches abgefragt, bei den übrigen steht „–“."), 8, MUT);
    const bad = sw.ports.filter((p) => p.err || p.flaps > 0 || p.duplex === false).sort((a, b) => b.flaps - a.flaps || !!b.err - !!a.err).slice(0, 15);
    if (bad.length) {
      head("Auffällige Switch-Ports", "24 h");
      table([{ t: "Switch", w: 2 }, { t: "Port", w: 1.4 }, { t: "Nachbar", w: 1.7 }, { t: "Abbrüche 24 h", w: 1.4, r: 1 }, { t: "Hinweis", w: 4 }],
        bad.map((p) => [{ t: p.sw, tone: p.flaps > 2 ? "c" : "w" }, { t: p.id, bold: true }, p.nb || "–", nfx(p.flaps), { wrap: 1, t: [p.err, p.duplex === false ? T("Halbduplex") : "", p.flaps ? T("Link-Abbrüche") : "", !p.up ? T("inaktiv") : ""].filter(Boolean).join(" · ") }]));
    }
    const top = sw.ports.filter((p) => p.poe || (p.poeOn && p.poeAp)).sort((a, b) => (b.poe || b.poeAp) - (a.poe || a.poeAp)).slice(0, 10);
    if (top.length) { head("Größte PoE-Verbraucher", ""); table([{ t: "Gerät am Port", w: 3 }, { t: "Switch", w: 2 }, { t: "Port", w: 1.6 }, { t: "PoE-Standard", w: 1.6 }, { t: "PoE", w: 1.2, r: 1 }], top.map((p) => [p.nb || p.desc || "–", p.sw, p.id, p.poeStd || "–", p.poe ? W(p.poe) : "ca. " + W(p.poeAp)])); }
  }

  // --- Alarme ---
  const opA = (o.alarms || []).filter((a) => !a.acked);
  head("Offene Alarme", k.alarms == null ? "" : opA.length + "");
  if (k.alarms == null) empty("Alarme nicht verfügbar.");
  else if (!opA.length) empty("Keine offenen Alarme.");
  else table([{ t: "Alarm", w: 3.2 }, { t: "Schwere", w: 1.3 }, { t: "Beschreibung", w: 4 }, { t: "Zuletzt", w: 2, r: 1 }],
    opA.slice(0, 20).map((a) => [{ t: a.title, tone: a.sev === "critical" ? "c" : a.sev === "warn" ? "w" : "n" }, a.sev === "critical" ? T("kritisch") : a.sev === "warn" ? T("Warnung") : T("Info"), [a.reasons || (a.devs || []).map((x) => x.name).join(", "), a.note ? T("Notiz in Central:") + " " + a.note : ""].filter(Boolean).join(" · "), when(a.t)]));
  if ((o.alH || []).length) {
    head("In Central bearbeitete Alarme", T("zurückgestellt oder in 24 h von Hand erledigt"));
    table([{ t: "Alarm", w: 2.6 }, { t: "Status", w: 1.6 }, { t: "Beschreibung", w: 3.2 }, { t: "Grund und Notiz in Central", w: 2.8 }, { t: "Bearbeitet von", w: 1.9 }],
      o.alH.map((a) => [{ t: a.title, tone: "n" }, a.def ? T("zurückgestellt") + (a.until ? " " + T("bis") + " " + when(a.until) : "") : T("erledigt") + " " + when(a.t), a.reasons || (a.devs || []).map((x) => x.name).join(", "), [a.rsn ? T(a.rsn) : "", a.note].filter(Boolean).join(" · "), a.user]));
  }

  // --- Clients ---
  head("Clients", nfx(k.wifi) + " " + T("WLAN-Clients verbunden"));
  const tot = (o.bands["24"] || 0) + (o.bands["5"] || 0) + (o.bands["6"] || 0), sgt = (o.sig.good || 0) + (o.sig.fair || 0) + (o.sig.poor || 0);
  const kvRow = (l, list) => { d.need(15); d.text(M, d.y, T(l), { size: 9, bold: true, color: MUT }); let x = M + 110; list.forEach((it) => { const s = it[0] + " " + it[1]; if (x + d.width(s, 9.5) > M + CW) return; if (it[2]) { mark(x + 3.5, d.y + 3, it[2]); x += 11; } d.text(x, d.y, s, { size: 9.5 }); x += d.width(s, 9.5) + 16; }); d.y -= 15; };
  if (tot) kvRow("Frequenzband", [["2,4 GHz", nfx(o.bands["24"])], ["5 GHz", nfx(o.bands["5"])], ["6 GHz", nfx(o.bands["6"])]]);
  if (sgt) kvRow("Signalstärke", [[T("gut"), nfx(o.sig.good), "g"], [T("mittel"), nfx(o.sig.fair), "w"], [T("schwach"), nfx(o.sig.poor), "c"]]);
  if ((o.ssids || []).length) kvRow("SSIDs", o.ssids.slice(0, 6).map((s) => [s.name, nfx(s.n)]));
  if ((o.oses || []).length) kvRow("Betriebssysteme", o.oses.slice(0, 6).map((s) => [s.name, nfx(s.n)]));
  if (o.onboarding && o.onboarding.top && o.onboarding.top.length) {
    head("Verbindungsfehler nach Art", "24 h");
    table([{ t: "Fehlerart", w: 4 }, { t: "Ereignisse", w: 1.2, r: 1 }, { t: "Clients", w: 1.2, r: 1 }], o.onboarding.top.slice(0, 8).map((x) => [{ t: x.label, tone: "w" }, nfx(x.n), nfx(x.c)]));
  }
  d.need(40); d.y -= 8;
  para(T("Hinweis: Daten aus HPE Aruba Networking Central zum Zeitpunkt der Erstellung. Verbindungsfehler und Link-Abbrüche beziehen sich auf die letzten 24 Stunden."), 8, MUT);

  return d.build(T(R.secu ? "Security-Bericht" : "Zustandsbericht") + " " + (o.site || ""), (dd, i, n) => {
    dd.line(M, M - 6, M + CW, M - 6, LINE, 0.5);
    dd.text(M, M - 18, "Central Dashboard " + VERSION + " · " + [o.org, o.site].filter(Boolean).join(" · ") + " · " + when(o.t), { size: 7.5, color: MUT, max: CW - 80 });
    dd.text(M + CW, M - 18, T("Seite") + " " + i + " / " + n, { size: 7.5, color: MUT, align: "r" });
  });
}
async function gatherReport(kind) {
  await knownSync();
  const secu = kind === "s";
  const ov = await loadOverview();
  const sw = ov.kpi.sw && ov.kpi.sw.total ? await viewSwitches().catch(() => null) : null;
  const topo = await topoLoad().catch(() => null), a0 = secu && ov.kpi.sw && ov.kpi.sw.total ? await authReport(45e3).catch(() => null) : null, auth = authNone(a0) ? { none: 1, list: [], pre: [], open: [], late: [], classic: [] } : a0;
  const G = { ov, sw, topo, auth, fw: await fwReport().catch(() => null), secu }; knownSplit(G); return G;
}
// G = Ergebnis von gatherReport(). Kommentare zu bekannten Themen kommen in jeden Bericht
function makeReport(G) {
  const all = knownAll(), secu = G.secu, R = toUI(Object.assign({}, G, { kn: repPoints(G).map((p) => knownState(all[p.k], p)) })), pdf = reportPdf(R);
  const dt = new Date(), p2 = (n) => String(n).padStart(2, "0");
  const name = (LANG === "en" ? (secu ? "Security-report_" : "Status-report_") : secu ? "Security-Bericht_" : "Zustandsbericht_") + String(R.ov.site || "Site").replace(/[^\wÄÖÜäöüß-]+/g, "-").slice(0, 40) + "_" + dt.getFullYear() + "-" + p2(dt.getMonth() + 1) + "-" + p2(dt.getDate()) + "_" + p2(dt.getHours()) + p2(dt.getMinutes()) + ".pdf";
  const path = fm.joinPath(fm.temporaryDirectory(), name);
  fm.write(path, Data.fromBase64String(b64Bytes(pdf)));
  return path;
}
// ------------------------- Konfigurationsvergleich -------------------
// Welche Konfigurationsprofile hängen an welcher Site, Gerätegruppe und welchem Gerät? (network-config, nur GET)
// Eine Abfrage liefert alle Zuordnungen des Kontos (config-assignments). Lokale Profile stehen dort nicht, sie kommen aus scope-maps. Diese Abfrage
// hat HPE abgekündigt: Fällt sie weg, fehlen nur die lokalen Profile. Inhalte werden erst beim Antippen gelesen.
// Welche Profilart sich über die Ebenen ersetzt und welche sich ergänzt, nennt die API nicht. Darum steht hier, was zugeordnet ist, und der wirksame Stand kommt von Central
const cfgFn = (v) => String(v == null ? "" : v).trim().toUpperCase().replace(/[\s-]+/g, "_");
// Gerätefunktion → Geräteart: ap, switch, gateway, sonst "" (Bridge, IoT und Weiteres). ALL gilt für jede Art
const cfgFnTy = (f) => (f === "ALL" ? "*" : /(^|_)AP$/.test(f) ? "ap" : /SWITCH$/.test(f) ? "switch" : /GW$|^VPNC$|_VPNC$/.test(f) ? "gateway" : "");
const cfgDevTy = (x) => { const t = cfgFn(pick(x, "deviceType")); return /ACCESS_POINT|(^|_)AP$/.test(t) ? "ap" : /SWITCH/.test(t) ? "switch" : /GATEWAY|GW/.test(t) ? "gateway" : ""; };
const cfgNum = (n) => /^\d+$/.test(n);
const cfgNat = (a, b) => String(a).localeCompare(String(b), undefined, { numeric: true });
const cfgC = { key: "", t: 0, d: null };
// Ebenen in Seiten zu 100. Beide Angaben sind hier Pflicht, darum nicht über cList, das den Versatz nur anhängt
async function cfgPages(path) {
  const o = []; for (let i = 0; i < 50; i++) { const r = await cGet(`${path}?limit=100&offset=${o.length}`), l = items(r); if (!l.length || (i && JSON.stringify(l[0]) === JSON.stringify(o[0]))) break; o.push(...l); const n = num(r.total); if (n ? o.length >= n : l.length < 100) break; }
  return o;
}
async function cfgData() {
  const V = "/network-config/v1", lst = (p) => cfgPages(`${V}/${p}`), id = (x) => String(pick(x, "scopeId", "scope-id") || ""), arr = (r, k) => (Array.isArray(r) ? r : (r && Array.isArray(r[k]) && r[k]) || items(r));
  const soft = (p) => p.catch((e) => { if (e.lim) throw e; console.log("Konfiguration: " + e.message); return null; });
  const [as, sm, gl, co, si, gr, inv] = await Promise.all([cGet(NC + "/config-assignments"), soft(cGet(NC + "/scope-maps")), soft(cGet(V + "/global")), soft(lst("site-collections")), lst("sites"), soft(lst("device-groups")), cList(`${NM}/device-inventory?limit=1000`)]);
  const A = arr(as, "config-assignment"), M = sm ? arr(sm, "scope-map") : [], S = [], by = new Map(), num0 = new Map();
  const put = (i, t, name, x) => { if (!i || by.has(i)) return by.get(i); const o = Object.assign({ id: i, t, name: String(name || "") }, x); by.set(i, o); S.push(o); const n = Number(i); num0.set(n, num0.has(n) ? null : o); return o; };
  const g0 = gl && (items(gl)[0] || gl), glId = g0 ? String(pick(g0, "scopeId", "scope-id", "id") || "") : ""; if (glId) put(glId, "global", "");
  (co || []).forEach((x) => put(id(x), "coll", pick(x, "scopeName", "scope-name")));
  si.forEach((x) => put(id(x), "site", pick(x, "scopeName", "scope-name"), { coll: String(pick(x, "collectionId") || "") }));
  const grp = new Map(); (gr || []).forEach((x) => { const o = put(id(x), "group", pick(x, "scopeName", "scope-name")); [id(x), String(pick(x, "id") || "")].forEach((k) => k && grp.set(k, o)); });
  // Geräte: verglichen werden nur die, die im neuen Central konfiguriert sind. Stack-Mitglieder teilen sich eine Kennung
  let skipN = 0; const LT = { GLOBAL: "global", ORG: "global", SITE_COLLECTION: "coll", SITE: "site", DEVICE_GROUP: "group", DEVICE_COLLECTION: "group", DEVICE: "dev" };
  inv.forEach((x) => { if (!id(x) || !yn(pick(x, "isProvisioned"))) { skipN++; return; } const f = cfgFn(pick(x, "deviceFunction")), g = grp.get(String(pick(x, "deviceGroupId") || ""));
    put(id(x), "dev", pick(x, "deviceName", "serialNumber"), { ty: cfgDevTy(x), fn: f, site: String(pick(x, "siteId") || ""), grp: g ? g.id : "", model: String(pick(x, "model") || ""), sn: String(pick(x, "serialNumber") || "") }); });
  // scope-maps nennt die Kennung als Zahl. Sehr lange Kennungen verlieren dabei Stellen, dann entscheidet der gerundete Wert
  const scope = (x) => { const v = pick(x, "scope-id", "scopeId"), s = String(v == null ? "" : v); return by.get(s) || (typeof v === "number" ? num0.get(v) : null) || put(s, LT[cfgFn(pick(x, "scope-type", "scopeType")).replace(/S$/, "")] || "other", pick(x, "scope-name", "scopeName"), { off: 1 }); };
  // Zeile = Profil (Art + Name). at: Ebene → { lib: Funktionen aus der Bibliothek, loc: lokal angelegt }
  const R = new Map(), row = (k, n) => { const q = k + "|" + n; if (!R.has(q)) R.set(q, { k, n, at: new Map() }); return R.get(q); }, at = (r, s) => { if (!r.at.has(s)) r.at.set(s, { lib: new Set(), loc: new Set() }); return r.at.get(s); };
  A.forEach((x) => { const s = scope(x), k = String(pick(x, "profile-type", "profileType") || ""); if (s && k) at(row(k, String(pick(x, "profile-instance", "profileInstance") || "")), s).lib.add(cfgFn(pick(x, "device-function", "deviceFunction"))); });
  M.forEach((x) => { const s = scope(x), q = String(pick(x, "resource") || "").replace(/^\/+/, ""), i = q.indexOf("/"), k = i < 0 ? q : q.slice(0, i), f = cfgFn(pick(x, "persona", "device-function")); if (!s || !k) return;
    const a = at(row(k, i < 0 ? "" : q.slice(i + 1)), s); if (!a.lib.has(f)) a.loc.add(f); });
  // Dasselbe Gerät auch ohne Bibliothekszuordnung: Funktionen, deren Schreibweise die Zuordnung kennt
  const known = new Set(); R.forEach((r) => r.at.forEach((a) => [a.lib, a.loc].forEach((s) => s.forEach((f) => known.add(f)))));
  const siteG = new Map(), siteD = new Map(); S.forEach((s) => { if (s.t !== "dev" || !s.site) return; if (!siteD.has(s.site)) siteD.set(s.site, []); siteD.get(s.site).push(s); if (s.grp) { if (!siteG.has(s.site)) siteG.set(s.site, new Set()); siteG.get(s.site).add(s.grp); } });
  if (ANON) S.forEach((s) => { if (s.name.length > 1 || /\D/.test(s.name)) aPseudo(s.t === "dev" ? "infra:" + (s.ty || "") : s.t === "site" ? "site" : "Gruppe", s.name); if (s.sn) aPseudo("sn", s.sn); });
  return { S, by, R, glId, known, siteG, siteD, skipN, noLoc: !sm, t: Date.now() };
}
async function cfgLoad(force) {
  const k = DEMO ? "demo" : TID; if (cfgC.key === k && cfgC.d && !force && Date.now() - cfgC.t < 590e3 && cfgC.t >= freshAt) return cfgC.d;
  const g = TGEN, d = await cfgData(); if (g !== TGEN) throw new Error("Tenant gewechselt");
  Object.assign(cfgC, { key: k, t: Date.now(), d }); return d;
}
// Name eines Profils für die Oberfläche: reine Nummern (VLANs) bleiben auch im anonymen Modus lesbar
const cfgNm = (n) => (!n ? {} : cfgNum(n) ? { vid: n } : { prof: n });
const cfgLv = (s) => ({ lv: s.t, id: s.id, name: s.t === "global" ? "" : s.name || "–" });
// Ebenen, von denen eine Site oder ein Gerät erbt, von oben nach unten
function cfgChain(d, s) {
  const o = [d.by.get(d.glId)], site = s.t === "dev" ? d.by.get(s.site) : s.t === "site" ? s : null;
  if (site) o.push(d.by.get(site.coll), site); if (s.t === "dev") o.push(d.by.get(s.grp)); if (!o.includes(s)) o.push(s); return o.filter(Boolean);
}
// Gilt eine Funktion für das Gerät? Kennt die Zuordnung die Schreibweise aus dem Inventar nicht, zählt die Geräteart
const cfgFits = (d, s) => (f) => s.t !== "dev" || f === "ALL" || (d.known.has(s.fn) ? f === s.fn : cfgFnTy(f) === s.ty);
// q: Beim Vergleich eines Geräts mit einer Site zählt an der Site nur, was für die Gerätefunktion des Geräts gilt
function cfgOf(d, s, q) {   // → Map Zeile → { lv: Ebenen, loc: lokale Ebenen, fn: Funktionen }
  const o = new Map(), ch = cfgChain(d, s), fit = cfgFits(d, q || s);
  d.R.forEach((r) => { let e = null; ch.forEach((c) => { const a = r.at.get(c); if (!a) return; const l = [...a.lib].filter(fit), q = [...a.loc].filter(fit); if (!l.length && !q.length) return; e = e || { lv: [], loc: [], fn: new Set() }; e.lv.push(c); if (q.length) e.loc.push(c.id); l.concat(q).forEach((f) => e.fn.add(f)); }); if (e) o.set(r, e); });
  return o;
}
// Belegung je Site: s = an der Site (oder ihrer Site Collection), g = über eine Gerätegruppe, d = an einzelnen Geräten, i = von Global geerbt, "" = fehlt
function cfgCodes(d, r, sites) {
  const ls = [...r.at.keys()], glob = ls.some((s) => s.t === "global"), grp = ls.filter((s) => s.t === "group"), coll = new Set(ls.filter((s) => s.t === "coll").map((s) => s.id)), ds = new Set(ls.filter((s) => s.t === "dev").map((s) => s.site));
  return sites.map((s) => (r.at.has(s) || (s.coll && coll.has(s.coll)) ? "s" : grp.some((x) => (d.siteG.get(s.id) || new Set()).has(x.id)) ? "g" : ds.has(s.id) ? "d" : glob ? "i" : ""));
}
async function viewConfig() {
  const d = await cfgLoad(), sites = d.S.filter((s) => s.t === "site"), rows = [], dev = new Map(); let same = 0; const sameK = new Map();
  const tys = (r) => { const o = new Set(); r.at.forEach((a) => [a.lib, a.loc].forEach((s) => s.forEach((f) => o.add(cfgFnTy(f))))); return ["ap", "switch", "gateway"].filter((t) => o.has(t) || o.has("*")); };
  d.R.forEach((r) => {
    const ls = [...r.at.keys()], glob = ls.some((s) => s.t === "global"), mid = ls.filter((s) => /^(site|coll|group|other)$/.test(s.t)), dv = ls.filter((s) => s.t === "dev");
    if (!mid.length && !glob) { const e = dev.get(r.k) || { ckind: r.k, n: 0, s: new Set() }; e.n++; dv.forEach((s) => e.s.add(s)); dev.set(r.k, e); return; }
    const c = cfgCodes(d, r, sites);
    const loc = mid.some((s) => r.at.get(s).loc.size);
    if (!loc && new Set(c).size < 2) { same++; sameK.set(r.k, (sameK.get(r.k) || 0) + 1); return; }
    rows.push(Object.assign({ ckind: r.k, ty: tys(r), c, loc: loc ? 1 : 0, has: c.filter(Boolean).length, gl: glob ? 1 : 0 }, cfgNm(r.n)));
  });
  rows.sort((a, b) => cfgNat(a.ckind, b.ckind) || cfgNat(a.prof || a.vid || "", b.prof || b.vid || ""));
  // Sites mit gleicher Belegung teilen sich eine Spalte. Die aktuelle Site steht vorn, danach die mit den meisten eigenen Profilen
  const cols = new Map(); sites.forEach((s, i) => { const k = rows.map((r) => r.c[i] || "-").join(""); if (!cols.has(k)) cols.set(k, []); cols.get(k).push(i); });
  const own = (g) => rows.reduce((n, r) => n + (/[sgd]/.test(r.c[g[0]]) ? 1 : 0), 0), cur = (g) => (g.some((i) => sites[i].id === CONFIG.SITE_ID) ? 1 : 0);
  const cg = [...cols.values()].map((g) => g.sort((a, b) => (sites[b].id === CONFIG.SITE_ID) - (sites[a].id === CONFIG.SITE_ID) || cfgNat(sites[a].name, sites[b].name))).sort((a, b) => cur(b) - cur(a) || own(b) - own(a) || cfgNat(sites[a[0]].name, sites[b[0]].name));
  rows.forEach((r) => { r.c = cg.map((g) => r.c[g[0]]); });
  const sn = (id) => (d.by.get(id) || {}).name || "", ord = { ap: 0, switch: 1, gateway: 2, "": 3 };
  return { t: cfgC.t, n: d.R.size, sites: sites.length, cols: cg.map((g) => g.map((i) => ({ id: sites[i].id, name: sites[i].name }))), rows, same, sameK: [...sameK].map(([ckind, n]) => ({ ckind, n })).sort((a, b) => cfgNat(a.ckind, b.ckind)),
    dev: [...dev.values()].map((e) => ({ ckind: e.ckind, n: e.n, d: e.s.size })).sort((a, b) => b.d - a.d || cfgNat(a.ckind, b.ckind)), noLoc: d.noLoc ? 1 : 0, skip: d.skipN, cur: CONFIG.SITE_ID,
    pickS: sites.map((s) => ({ id: s.id, name: s.name })).sort((a, b) => cfgNat(a.name, b.name)), pickD: d.S.filter((s) => s.t === "dev" && !s.off).map((s) => ({ id: s.id, name: s.name, ty: s.ty, site: sn(s.site), sid: s.site })).sort((a, b) => cfgNat(a.site, b.site) || ord[a.ty] - ord[b.ty] || cfgNat(a.name, b.name)) };
}
const cfgScope = (d, id) => { const s = d.by.get(String(id)); if (!s) throw new Error("Diese Site oder dieses Gerät ist nicht mehr vorhanden."); return s; };
const cfgHead = (d, s) => ({ id: s.id, lv: s.t, name: s.name, ty: s.ty || "", model: s.model || "", site: s.t === "dev" ? (d.by.get(s.site) || {}).name || "" : "" });
// Zwei Seiten im Vergleich, je Profil eine Zeile mit der Belegung beider Seiten (c, wie in der Übersicht). eq: kein Unterschied
// why: beide haben das Profil, aber lokal angelegt (loc) oder für andere Gerätefunktionen (fn), der Inhalt kann also abweichen
const CFG_CODE = { global: "i", coll: "s", site: "s", other: "s", group: "g", dev: "d" };
async function viewCfgCmp(id) {
  const d = await cfgLoad(), [a, b] = String(id).split("|").map((x) => cfgScope(d, x)), dev = a.t === "dev" ? a : b.t === "dev" ? b : null, two = !dev, A = cfgOf(d, a, dev && a.t !== "dev" ? dev : null), B = cfgOf(d, b, dev && b.t !== "dev" ? dev : null), rows = [];
  const eq = (p, q) => p.size === q.size && [...p].every((x) => q.has(x)), code = (e) => (e ? CFG_CODE[e.lv[e.lv.length - 1].t] : "");
  d.R.forEach((r) => {
    if (two && [...r.at.keys()].every((s) => s.t === "dev")) return;   // hängt nur an einzelnen Geräten, wie in der Übersicht
    const p = A.get(r), q = B.get(r), c = two ? cfgCodes(d, r, [a, b]) : [code(p), code(q)]; if (!c[0] && !c[1]) return;
    const why = !p || !q ? "" : p.loc.join() !== q.loc.join() ? "loc" : two && !eq(p.fn, q.fn) ? "fn" : "", same = !why && (two ? c[0] === c[1] : !!c[0] === !!c[1]);
    rows.push(Object.assign({ ckind: r.k, c, loc: (p && p.loc.length) || (q && q.loc.length) ? 1 : 0, why, eq: same ? 1 : 0 }, cfgNm(r.n)));
  });
  rows.sort((x, y) => cfgNat(x.ckind, y.ckind) || cfgNat(x.prof || x.vid || "", y.prof || y.vid || ""));
  return { a: cfgHead(d, a), b: cfgHead(d, b), rows, same: rows.filter((x) => x.eq).length, noLoc: d.noLoc ? 1 : 0, mix: a.t === "dev" && b.t === "dev" && a.ty !== b.ty ? 1 : 0, ds: a.t !== b.t ? 1 : 0 };
}
// Einträge einer Profilart. Die Hülle der Antwort heißt je Art anders: Gesucht wird die Liste, deren Einträge die erwarteten Namen tragen. Ohne Namen ist die Antwort selbst der eine Eintrag
async function cfgRead(kind, q, names) {
  const obj = (x) => x && typeof x === "object" && !Array.isArray(x), has = (x) => Object.values(x).some((v) => v != null && typeof v !== "object" && names.has(String(v)));
  const lists = (o, n, out) => { if (Array.isArray(o)) { if (o.some(obj)) out.push(o.filter(obj)); } else if (obj(o) && n < 3) Object.values(o).forEach((v) => lists(v, n + 1, out)); return out; };
  const out = [], seen = new Set();
  for (let i = 0; i < 20; i++) {
    const r = await cGet(`${NC}/${encodeURIComponent(kind)}?${q}${i ? "&offset=" + out.length : ""}`), c = lists(r, 0, []), l = names.size ? c.find((x) => x.some(has)) || c[0] || [] : obj(r) && Object.keys(r).length ? (c.length === 1 && Object.keys(r).length === 1 && Array.isArray(Object.values(r)[0]) ? c[0] : [r]) : [];
    const neu = l.filter((x) => { const s = JSON.stringify(x); return !seen.has(s) && seen.add(s); }); out.push(...neu); if (!names.size || !neu.length || (l.length % 10 && l.length % 16)) break;
  }
  // Feld mit dem Namen: das, in dem die meisten erwarteten Namen stehen
  const sc = {}; out.forEach((x) => Object.keys(x).forEach((k) => { if (x[k] != null && typeof x[k] !== "object" && names.has(String(x[k]))) sc[k] = (sc[k] || 0) + 1; }));
  const key = Object.keys(sc).sort((a, b) => sc[b] - sc[a] || /name|^id$/.test(b) - /name|^id$/.test(a))[0] || ["name", "profile-name", "id"].find((k) => out.length && out.every((x) => x[k] != null && typeof x[k] !== "object")) || "";
  const m = new Map(); out.forEach((x, i) => { let n = key && x[key] != null ? String(x[key]) : ""; while (m.has(n)) n += " (" + (i + 1) + ")"; m.set(n, x); }); return { m, key };
}
// Kennwörter, Schlüssel und Zertifikatsinhalte werden nie angezeigt, auch nicht verschlüsselt
const CFG_SEC = /passw|passphrase|phrase|secret|cipher|hash|token|communit|credential|private|psk|(^|[.\]-])(pin|pem|md5|sha\d*)($|[.\[])|(^|[.\]-])key(-string|-value|-data)?($|[.\[])|cert(ificate)?-(data|content|body)/i;
function cfgFlat(o, skip) {
  const out = new Map(), walk = (v, p, n) => {
    if (out.size >= 400) return;
    if (CFG_SEC.test(p)) { if (v != null && v !== "" && typeof v !== "boolean") { out.set(p, { sec: 1 }); return; } }
    if (Array.isArray(v)) { if (!v.length) out.set(p, { v: "[]" }); else if (v.every((x) => x === null || typeof x !== "object")) out.set(p, { txt: v.slice().sort(cfgNat).join(", ") }); else v.forEach((x, i) => { const id = x && typeof x === "object" && pick(x, "name", "id", "index", "vlan", "address"); walk(x, p + "[" + (id != null && typeof id !== "object" && cfgNum(String(id)) ? id : i + 1) + "]", n + 1); }); return; }
    if (v && typeof v === "object") { const k = Object.keys(v); if (!k.length) out.set(p, { v: "{}" }); else if (n < 8) k.forEach((x) => { if (n || x !== skip) walk(v[x], p ? p + "." + x : x, n + 1); }); return; }
    out.set(p, typeof v === "string" && v !== "" && !cfgNum(v) ? { txt: v.length > 300 ? v.slice(0, 300) + "…" : v } : { v: v == null || v === "" ? "–" : String(v) });
  };
  walk(o, "", 0); return out;
}
const cfgCell = (x) => (x ? (x.txt != null ? { desc: x.txt } : x) : null);   // „desc“ wird im anonymen Modus ersetzt
const cfgNames = (d, kind) => { const o = new Set(); d.R.forEach((r) => { if (r.k === kind && r.n) o.add(r.n); }); return o; };
// Wirksamer Stand einer Profilart laut Central, für eine Ebene oder zwei im Vergleich: „Art|Kennung“ bzw. „Art|Kennung|Kennung“
async function viewCfgKind(id) {
  const [kind, a0, b0] = String(id).split("|"), d = await cfgLoad(), ss = [a0, b0].filter(Boolean).map((x) => cfgScope(d, x)), names = cfgNames(d, kind), dv = ss.find((s) => s.t === "dev"), fq = (s) => (dv && s.t !== "dev" && d.known.has(dv.fn) ? "&device-function=" + dv.fn : "");
  const R = await Promise.all(ss.map((s) => cfgRead(kind, `view-type=LOCAL&scope-id=${encodeURIComponent(s.id)}${fq(s)}&effective=true`, names))), out = { ckind: kind, s: ss.map((s) => cfgHead(d, s)), items: [], same: 0, more: 0 };
  // Je Seite genau ein Eintrag mit verschiedenen Namen, etwa zwei DNS-Profile: Feld für Feld nebeneinander statt „nur hier“
  if (ss.length === 2 && R.every((r) => r.m.size === 1) && [...R[0].m.keys()][0] !== [...R[1].m.keys()][0]) R.forEach((r) => { const x = [...r.m.values()][0]; r.m = new Map([["", x]]); r.key = ""; });
  const all = [...new Set([].concat(...R.map((r) => [...r.m.keys()])))].sort(cfgNat);
  all.forEach((n) => {
    const x = R.map((r) => (r.m.has(n) ? cfgFlat(r.m.get(n), r.key) : null)), it = cfgNm(n);
    if (ss.length === 1) it.f = [...x[0]].map(([k, v]) => ({ k, a: cfgCell(v) }));
    else if (!x[0] || !x[1]) { it.only = x[0] ? "a" : "b"; it.f = [...(x[0] || x[1])].map(([k, v]) => ({ k, a: cfgCell(v) })); }
    else { const p = x.map((m) => JSON.stringify([...m].sort((u, v) => (u[0] < v[0] ? -1 : 1)))); if (p[0] === p[1]) { out.same++; return; } it.f = [...new Set([...x[0].keys(), ...x[1].keys()])].filter((k) => JSON.stringify(x[0].get(k)) !== JSON.stringify(x[1].get(k))).map((k) => ({ k, a: cfgCell(x[0].get(k)), b: cfgCell(x[1].get(k)) })); }
    if (out.items.length < 100) out.items.push(it); else out.more++;
  });
  return out;
}
// Ein Profil: wo es hängt und, bei Bibliotheksprofilen, was darin steht. „Art|Name“
async function viewCfgProf(id) {
  const s = String(id), i = s.indexOf("|"), kind = s.slice(0, i), name = s.slice(i + 1), d = await cfgLoad(), r = d.R.get(kind + "|" + name); if (!r) throw new Error("Dieses Profil ist nicht mehr vorhanden.");
  const ord = ["global", "coll", "site", "group", "dev", "other"], at = [...r.at].map(([q, a]) => Object.assign(cfgLv(q), { fn: [...new Set([...a.lib, ...a.loc])].sort(), loc: a.loc.size ? 1 : 0, lib: a.lib.size ? 1 : 0, site: q.t === "dev" ? (d.by.get(q.site) || {}).name || "" : "" })).sort((a, b) => ord.indexOf(a.lv) - ord.indexOf(b.lv) || cfgNat(a.name, b.name));
  const out = Object.assign({ ckind: kind, at, lib: at.some((x) => x.lib) ? 1 : 0, f: null, err: "" }, cfgNm(name));
  if (out.lib) try { const l = await cfgRead(kind, "view-type=LIBRARY", cfgNames(d, kind)), x = l.m.get(name) || (!name && [...l.m.values()][0]); if (x) out.f = [...cfgFlat(x, l.key)].map(([k, v]) => ({ k, a: cfgCell(v) })); } catch (e) { if (e.lim) throw e; out.err = e.message; }
  return out;
}

// ---------- Bericht zum Konfigurationsvergleich ----------
// id = „Kennung|Kennung“: zwei Seiten im Vergleich, mit full samt abweichenden Einstellungen. Ohne id: Unterschiede zwischen allen Sites. Ohne full reichen die Zuordnungen
const CFGR_MAX = 25;   // so viele Profilarten mit Inhalt, je zwei Abfragen
const CFGR_UP = new Set("aaa acl ap api arc arp bfd bgp cdp dap dhcp dns dsm evpn gw gpid gpids id ids ip ipm ipsla l2 l3 lacp lldp mac mka mpls mvrp nae nd ntp ospfv2 ospfv3 pim ptp qos rip rrm snmp stp ubt udp ufd usb vlan vrrp vsf vsx vxlan wlan".split(" "));
const cfgKind = (k) => String(k).split("-").map((w, i) => (w === "ssids" ? "SSIDs" : CFGR_UP.has(w) ? w.toUpperCase() : i ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");   // wie cfgK in der Oberfläche
async function cfgGather(id, full) {
  if (!id) return { all: await viewConfig() };
  const cmp = await viewCfgCmp(id), l = full ? [...new Set(cmp.rows.filter((r) => !r.eq).map((r) => r.ckind))] : [], kinds = [];
  for (const k of l.slice(0, CFGR_MAX)) { let c = null, err = ""; try { c = await viewCfgKind(k + "|" + id); } catch (e) { if (e.lim) throw e; err = e.message; } kinds.push({ ckind: k, c, err }); }
  return { cmp, kinds, full: full ? 1 : 0, cut: l.length > CFGR_MAX ? 1 : 0 };
}
function cfgPdf(G) {   // G ist bereits anonymisiert, falls der anonyme Modus an ist
  const T = (s) => tr(s), d = pdfDoc(), M = d.M, CW = d.CW, LOC = LANG === "en" ? "en-GB" : "de-DE", INK = "#1d1d1f", MUT = "#6e6e73", LINE = "#d8d8dc", ACC = "#338ced";
  const now = new Date().toLocaleString(LOC, { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }), nf = (n) => Number(n).toLocaleString(LOC), nm = (x) => x.prof || x.vid || T("Einstellungen");
  const para = (t, size, color, x = 0) => pdfLines(d, t, CW - x, size).forEach((l) => { d.need(size + 4); d.text(M + x, d.y, l, { size, color }); d.y -= size + 3.5; });
  const head = (t, sub) => { d.need(80); d.y -= 14; d.text(M, d.y, t, { size: 12.5, bold: true, max: CW - 150 }); if (sub) d.text(M + CW, d.y, sub, { size: 8.5, color: MUT, align: "r" }); d.y -= 6; d.line(M, d.y, M + CW, d.y, LINE, 0.6); d.y -= 13; };
  // Tabelle mit umbrechenden Zellen. Sehr lange Zellen laufen auf der nächsten Seite weiter
  const table = (cols, rows) => {
    const sum = cols.reduce((s, c) => s + c[1], 0), w = cols.map((c) => (c[1] / sum) * CW), xs = w.map((_, i) => M + w.slice(0, i).reduce((s, x) => s + x, 0));
    const hdr = () => { cols.forEach((c, i) => d.text(xs[i], d.y, c[0], { size: 8, bold: true, color: MUT, max: w[i] - 8 })); d.y -= 5; d.line(M, d.y, M + CW, d.y, LINE, 0.5); d.y -= 11; };
    d.need(40); hdr();
    rows.forEach((r) => {
      const c = r.map((t, i) => pdfLines(d, String(t == null || t === "" ? "–" : t), w[i] - 10, 8.5, i === 0)), n = Math.max(...c.map((l) => l.length));
      if (n <= 40 && d.y - n * 11 < M + 30) { d.page(); hdr(); }
      for (let k = 0; k < n; k++) { if (d.y < M + 30) { d.page(); hdr(); } c.forEach((l, i) => { if (l[k] != null) d.text(xs[i], d.y, l[k], { size: 8.5, bold: i === 0, color: i ? INK : "#3a3a3e" }); }); d.y -= 11; }
      d.y += 6; d.line(M, d.y, M + CW, d.y, "#ececf0", 0.4); d.y -= 10.5;
    });
    d.y -= 2;
  };
  // Punkte wie im Dashboard
  const dot = (c, x, y) => {
    const r = 3.6; d.circle(x, y, r, c === "" ? "#b9b9bf" : c === "i" ? "#8e8e93" : ACC); if (c === "s" || c === "i") return; d.circle(x, y, r - 0.9, "#ffffff");
    if (c === "g") d.poly([...Array(13)].map((_, i) => { const w = Math.PI * (0.5 + i / 12); return [x + (r - 0.4) * Math.cos(w), y + (r - 0.4) * Math.sin(w)]; }), ACC);
  };
  const legend = (dev) => { const l = [["s", "an der Site"], ["g", "über Gerätegruppe"], ["d", dev ? "am Gerät" : "an einzelnen Geräten"], ["i", "von Global geerbt"], ["", "fehlt"]]; let x = M; d.need(20); l.forEach(([c, t]) => { dot(c, x + 4, d.y + 2.8); x += 13 + d.text(x + 12, d.y, T(t), { size: 8.5, color: MUT }) + 14; }); d.y -= 20; };
  const matrix = (cols, rows) => {   // cols: Überschriften, rows: { ckind, Name, c, loc, why }
    const W0 = cols.length > 2 ? 190 : 255, cw = (CW - W0) / cols.length, X = (i) => M + W0 + cw * (i + 0.5), H = cols.map((c) => { const l = pdfLines(d, c, cw - 6, 8.5, true); return l.length > 3 ? l.slice(0, 2).concat(l.slice(2).join(" ")) : l; }), hn = Math.max(1, ...H.map((l) => l.length));
    const hdr = () => { const y0 = d.y; d.text(M, y0 - (hn - 1) * 10, T("Profil"), { size: 8, bold: true, color: MUT }); H.forEach((l, i) => l.forEach((t, k) => d.text(X(i), y0 - (hn - l.length + k) * 10, t, { size: 8.5, bold: true, align: "c", max: cw - 4 }))); d.y -= (hn - 1) * 10 + 6; d.line(M, d.y, M + CW, d.y, LINE, 0.6); d.y -= 13; };
    d.need(70 + hn * 10); hdr(); let last = null;
    rows.forEach((r) => {
      const nl = pdfLines(d, nm(r) + (r.loc ? " (" + T("lokal") + ")" : ""), W0 - 22, 9), l = nl.length > 4 ? nl.slice(0, 3).concat(nl.slice(3).join(" ")) : nl, sub = r.why ? T(r.why === "fn" ? "andere Gerätefunktionen" : "Inhalt kann abweichen") : "", h = l.length * 11 + (sub ? 10 : 0) + 6, first = r.ckind !== last;
      if (d.y - h - (first ? 20 : 0) < M + 24) { d.page(); hdr(); if (!first) { d.text(M, d.y, cfgKind(r.ckind), { size: 9.5, bold: true, max: CW }); d.y -= 14; } }
      if (first) { if (last !== null) d.y -= 5; d.text(M, d.y, cfgKind(r.ckind), { size: 9.5, bold: true, max: CW }); d.y -= 14; last = r.ckind; }
      r.c.forEach((c, i) => dot(c, X(i), d.y + 3)); l.forEach((t) => { d.text(M + 10, d.y, t, { size: 9, max: W0 - 18 }); d.y -= 11; }); if (sub) { d.text(M + 10, d.y + 0.5, sub, { size: 8, color: MUT, max: W0 - 18 }); d.y -= 10; }
      d.y += 6; d.line(M, d.y, M + CW, d.y, "#ececf0", 0.4); d.y -= 12;
    });
    d.y -= 4;
  };
  const C = G.cmp, title = T("Konfigurationsvergleich (Beta)"), what = C ? C.a.name + " – " + C.b.name : T("Alle Sites");
  d.page(); d.rect(0, d.PH - 6, d.PW, 6, ACC);
  d.text(M, d.y - 8, title, { size: 21, bold: true }); d.text(M + CW, d.y - 8, "HPE Aruba Networking Central", { size: 10, bold: true, color: ACC, align: "r" }); d.y -= 28;
  para([G.org, what].filter(Boolean).join(" · "), 11.5, INK);
  para(T("Erstellt am") + " " + now + (ANON ? " · " + T("anonymisiert") : "") + (DEMO ? " · " + T("Demo-Daten") : ""), 8.5, MUT);
  if (C) {
    const l = C.rows.filter((r) => !r.eq), n = l.length, info = (x) => x.name + (x.lv === "dev" ? " (" + [x.site, x.model].filter(Boolean).join(" · ") + ")" : "");
    if (C.a.lv === "dev" || C.b.lv === "dev") para([C.a, C.b].filter((x) => x.lv === "dev" && (x.site || x.model)).map(info).join(", "), 8.5, MUT);
    head(T(n ? "Unterschiede" : "keine Unterschiede"), n ? nf(n) : "");
    if (n) { legend(C.a.lv === "dev" || C.b.lv === "dev"); matrix([C.a.name, C.b.name], l); } else para(T("Beide haben dieselben Profile."), 9.5, INK);
    if (C.ds) para(T("An der Site zählen nur Profile, die für die Gerätefunktion dieses Geräts gelten."), 8.5, MUT);
    if (C.mix) para(T("Die Geräte sind verschiedener Art. Viele Profile gelten darum nur für eines davon."), 8.5, MUT);
    const sk = new Map(); C.rows.forEach((r) => r.eq && sk.set(r.ckind, (sk.get(r.ckind) || 0) + 1)); if (sk.size) { head(T("Gleiche Profile"), nf(C.same)); para([...sk].map(([k, m]) => cfgKind(k) + " (" + nf(m) + ")").join(", "), 9, INK); }
    const cell = (x) => (!x ? T("nicht gesetzt") : x.sec ? T("nicht angezeigt") : x.desc != null ? x.desc : x.v === "true" ? T("ja") : x.v === "false" ? T("nein") : x.v === "[]" || x.v === "{}" ? T("leer") : x.v);
    if (G.full && n) {
      head(T("Abweichende Einstellungen"), ""); let some = 0;
      G.kinds.forEach((g) => {
        const f = []; if (g.c) g.c.items.forEach((x) => { if (!x.only) x.f.forEach((y) => f.push([(x.prof || x.vid ? nm(x) + ": " : "") + y.k, cell(y.a), cell(y.b)])); }); if (!f.length && !g.err) return;
        some = 1; d.need(74); d.y -= 2; d.text(M, d.y, cfgKind(g.ckind), { size: 10, bold: true }); d.y -= 15;
        if (g.err) { para(T("Inhalt nicht abrufbar:") + " " + g.err, 8.5, MUT); d.y -= 6; return; }
        table([[T("Einstellung"), 1.2], [C.a.name, 1], [C.b.name, 1]], f.slice(0, 200)); if (f.length > 200) para(T("+ " + (f.length - 200) + " weitere"), 8.5, MUT); d.y -= 6;
      });
      if (!some) para(T("Profile, die beide haben, stimmen im Inhalt überein."), 9, INK);
      if (G.cut) para(T("Einstellungen sind nur für die ersten 25 Profilarten verglichen."), 8.5, MUT);
    }
  } else {
    // Sites mit gleicher Belegung teilen sich eine Spalte. Bei vielen Spalten stehen Nummern darüber und die Namen darunter
    const A = G.all, many = A.cols.length > 5 || A.cols.some((c) => c.length > 1), PER = 14, MAXC = PER * 3, K = A.cols.slice(0, MAXC), max = 30;
    head(T("Unterschiede zwischen Sites"), nf(A.rows.length)); if (!A.rows.length) para(T("Alle Sites haben dieselben Profile."), 9.5, INK);
    else {
      legend(false);
      if (many) { K.forEach((c, i) => para((i + 1) + ": " + c.slice(0, max).map((s) => s.name).join(", ") + (c.length > max ? " " + T("+ " + (c.length - max) + " weitere") : ""), 8.5, INK)); if (A.cols.length > K.length) para(T("+ " + (A.cols.length - K.length) + " weitere Spalten"), 8.5, MUT); d.y -= 8; }
      for (let i = 0; i < K.length; i += PER) { if (i) d.y -= 14; matrix(K.slice(i, i + PER).map((c, j) => (many ? String(i + j + 1) : c[0].name)), A.rows.map((r) => Object.assign({}, r, { c: r.c.slice(i, i + PER) }))); }
    }
    if (A.sameK.length) { head(T("An allen Sites gleich"), nf(A.same)); para(A.sameK.map((x) => cfgKind(x.ckind) + " (" + nf(x.n) + ")").join(", "), 9, INK); }
  }
  d.need(50); d.y -= 10; if ((C || G.all).noLoc) para(T("Lokale Profile waren nicht abrufbar. Angezeigt sind nur Profile aus der Bibliothek."), 8, MUT);
  para(T(C && G.full ? "Einstellungen: wirksamer Stand laut Central, über alle Ebenen zusammengeführt. Kennwörter und Schlüssel werden nicht angezeigt und nicht verglichen." : "Gezeigt wird, was in Central zugeordnet ist."), 8, MUT);
  return d.build(title + " " + what, (x, i, n) => { x.line(M, M - 6, M + CW, M - 6, LINE, 0.5); x.text(M, M - 18, "Central Dashboard " + VERSION + " · " + title + " · " + now, { size: 7.5, color: MUT, max: CW - 80 }); x.text(M + CW, M - 18, T("Seite") + " " + i + " / " + n, { size: 7.5, color: MUT, align: "r" }); });
}
async function cfgReportAsk() {   // → mit Einstellungen? null: abgebrochen
  const i = await pickSheet("PDF-Bericht erstellen", "Die Übersicht zeigt mit Punkten, welches Profil wo hängt. Mit Einstellungen folgen darunter die abweichenden Werte.", [{ label: "Nur Übersicht" }, { label: "Übersicht mit Einstellungen" }], -1); return i < 0 ? null : i === 1;
}
async function cfgReport(id, full) {
  const g = TGEN, G0 = await cfgGather(id, full); if (g !== TGEN) throw new Error("Tenant gewechselt");
  const G = toUI(Object.assign({ org: orgName() }, G0)), dt = new Date(), p2 = (n) => String(n).padStart(2, "0"), cl = (s) => String(s).replace(/[^\wÄÖÜäöüß-]+/g, "-").slice(0, 30);
  const path = fm.joinPath(fm.temporaryDirectory(), (LANG === "en" ? "Configuration-comparison_" : "Konfigurationsvergleich_") + (G.cmp ? cl(G.cmp.a.name) + "_" + cl(G.cmp.b.name) : LANG === "en" ? "all-sites" : "alle-Sites") + "_" + dt.getFullYear() + "-" + p2(dt.getMonth() + 1) + "-" + p2(dt.getDate()) + "_" + p2(dt.getHours()) + p2(dt.getMinutes()) + ".pdf");
  fm.write(path, Data.fromBase64String(b64Bytes(cfgPdf(G)))); return path;
}

const CSS = `
:root{--bg:#0e0e10;--card:#1a1a1d;--card2:#232327;--line:#2a2a2e;--t1:#efefef;--t2:#9c9c9c;--t3:#6e6e73;--ctl:#2a2a2e;--trk:#2c2c30;--hov:#232327;--deep:#151517;--dash:#3a3a3e;--warnbg:#3a2a10;--badT:#ff8a8b;--okT:#5fd872;--fT:#b9adf5;--spT:#c9c9cc;--shd:rgba(0,0,0,.5);color-scheme:dark;

--b24:#338ced;--b5:#e76624;--b6:#00a888;--acc:#338ced;--good:#0aac23;--goodRgb:10,172,35;--warn:#fbb315;--serious:#e8702a;--crit:#dc3c3d;
--u1:#338ced;--u2:#00a888;--u3:#c9b8ff;--u4:#d4a017;--u5:#6e6e73;}
html[data-theme=light]{--bg:#f2f2f7;--card:#ffffff;--card2:#f4f4f7;--line:#e3e3e8;--t1:#1c1c1e;--t2:#5e5e63;--t3:#8a8a8f;--ctl:#e9e9ee;--trk:#e6e6eb;--hov:#f0f0f4;--deep:#f5f5f8;--dash:#c7c7cc;--warnbg:#fff3d4;--badT:#c42b2c;--okT:#178a2c;--fT:#6a55d8;--spT:#3a3a3e;--shd:rgba(0,0,0,.15);--warn:#e8a200;color-scheme:light}
@media (prefers-color-scheme: light){html[data-theme=auto]{--bg:#f2f2f7;--card:#ffffff;--card2:#f4f4f7;--line:#e3e3e8;--t1:#1c1c1e;--t2:#5e5e63;--t3:#8a8a8f;--ctl:#e9e9ee;--trk:#e6e6eb;--hov:#f0f0f4;--deep:#f5f5f8;--dash:#c7c7cc;--warnbg:#fff3d4;--badT:#c42b2c;--okT:#178a2c;--fT:#6a55d8;--spT:#3a3a3e;--shd:rgba(0,0,0,.15);--warn:#e8a200;color-scheme:light}}
html[data-cvd="1"]{--good:#3d8ee8;--goodRgb:61,142,232;--okT:#7cb8ff;--crit:#c4304a;--badT:#ff8fa3}
html[data-cvd="1"][data-theme=light]{--good:#1f6fd1;--goodRgb:31,111,209;--okT:#1f5fb8;--crit:#b3263f;--badT:#b3263f}
@media (prefers-color-scheme: light){html[data-cvd="1"][data-theme=auto]{--good:#1f6fd1;--goodRgb:31,111,209;--okT:#1f5fb8;--crit:#b3263f;--badT:#b3263f}}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;background:var(--bg);color:var(--t1);font:15px/1.35 -apple-system,system-ui,sans-serif;-webkit-user-select:none;user-select:none;overflow:hidden}
.num{font-variant-numeric:tabular-nums}
.page{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;padding:max(14px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));background:var(--bg)}
#detail{z-index:5;transform:translateX(100%);transition:transform .28s cubic-bezier(.2,.8,.2,1)}
#detail.in{transform:none}
header{display:flex;align-items:center;gap:12px;min-height:44px;flex:none}
header h1{font-size:24px;font-weight:700;letter-spacing:-.4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
header .org{color:var(--t2);font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
header .sp{flex:1}
.stamp{color:var(--t2);font-size:13px;text-align:right;white-space:nowrap}
.btn{background:var(--ctl);color:var(--t1);border:0;border-radius:11px;padding:10px 14px;font:600 15px -apple-system,system-ui;display:inline-flex;align-items:center;gap:7px;min-height:44px;white-space:nowrap}
.btn:active,.tap:active{opacity:.6}
.btn svg{width:18px;height:18px}
.back{color:var(--acc);background:none;padding-left:0;font-size:17px}
.spin svg{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
.tap{cursor:pointer}
.chev::after{content:"›";color:var(--t3);font-size:20px;margin-left:auto;padding-left:8px;line-height:1}
.kpi .l.chev{display:block;overflow:hidden;text-overflow:ellipsis}.kpi .l.chev::after{position:absolute;right:9px;top:50%;transform:translateY(-50%);margin:0;padding:0}
@media (min-width:601px) and (max-width:1260px){.kpi{padding-right:7px}.kpi .l{font-size:12px;letter-spacing:-.15px}}
.tmap{overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y}.tmw{position:relative}.tmz{display:flex;gap:6px;justify-content:flex-end;margin-bottom:8px}.tmz .chip{min-width:44px;min-height:40px}.tmap svg{display:block}.tmap>div>svg{position:absolute;left:0;top:0}
.tn{position:absolute;background:var(--ctl);border:2px solid transparent;border-radius:13px;padding:7px 6px;text-align:center;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0}
.tn .ti{color:var(--t2);height:26px}.tn .ti svg{width:24px;height:24px}
.tn b{font-size:13px;font-weight:600;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tn small{font-size:11px;color:var(--t2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tn small .dot{margin-right:4px}
.tn.um{border:1.5px dashed var(--t3);background:none}.tn.on,.tn.sel{border:2px solid var(--acc)}.tn.on .ti,.tn.sel .ti{color:var(--acc)}.tn.sel{background:var(--hov)}
.tn.tg{border:1.5px solid var(--t3)}
.tnet{position:absolute;top:0;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:var(--trk);border-radius:20px;padding:7px 14px;font-size:13.5px;font-weight:600;white-space:nowrap}.tnet svg{width:20px;height:20px}.tnet.on{color:var(--acc)}
.tpl{position:absolute;transform:translateX(-50%);background:var(--card);border-radius:6px;padding:0 4px;font-size:11px;line-height:16px;color:var(--t2);white-space:nowrap;font-variant-numeric:tabular-nums}.tpl span{color:var(--t3);margin-left:4px}.tpl.on{color:var(--acc);font-weight:600}
.legend .tl{display:inline-block;width:18px;height:3px;border-radius:2px;background:var(--t3);vertical-align:middle;margin-right:6px}.legend .tl.ds{background:repeating-linear-gradient(90deg,var(--t3) 0 5px,transparent 5px 9px)}
.tway{font-size:14.5px;line-height:1.6}.tiso{display:flex;flex-wrap:wrap;gap:10px}.tiso .tn{position:relative;width:138px;height:84px}
.tmin{position:absolute;left:0;top:0;transform-origin:0 0}.tmin>svg{position:absolute;left:0;top:0}
.tn.sm{padding:5px 4px;border-radius:11px;gap:0}.tn.sm .ti{height:21px}.tn.sm .ti svg{width:19px;height:19px}.tn.sm b{font-size:11.5px}.tn.sm>.dot{position:absolute;right:6px;top:6px}.tn.sm small{font-size:10px;line-height:1.15}
.tnet.sm{padding:4px 11px;font-size:12px}.tnet.sm svg{width:16px;height:16px}
.tn.fl{flex-direction:row;gap:5px;padding:0 19px 0 7px}.tn.fl .ti{height:16px;flex:none}.tn.fl .ti svg{width:16px;height:16px}.tn.fl b{min-width:0;flex:1;text-align:left}.tn.sm.fl>.dot{top:50%;margin-top:-5px}
.insi{color:var(--acc);flex:none;display:flex}.insi svg{width:17px;height:17px}
.link[data-url]{word-break:normal;overflow-wrap:anywhere;cursor:pointer;text-decoration:underline;text-underline-offset:3px;font-weight:500}
@media (min-width:601px){.kvw .kv{grid-template-columns:minmax(150px,280px) 1fr;gap:6px 16px}}

.grid .card.wide{grid-column:span 2}
.tll{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--t2)}.tll>span{width:46px;flex:none}.tll>div{flex:1;position:relative;min-width:0}.tlt{height:28px;border-bottom:1px solid var(--line);cursor:pointer}.tlt em{font-style:normal;color:var(--t3);line-height:28px}
.tlt .dot{position:absolute;top:50%;transform:translate(-50%,-50%)}.tlt u{position:absolute;bottom:0;width:1.45%;transform:translateX(-50%);background:var(--t3);border-radius:2px 2px 0 0;overflow:hidden;text-decoration:none}.tlt s{position:absolute;left:0;right:0;bottom:0;background:var(--crit)}
.tlx{height:17px;font-size:11px;margin-bottom:6px}.tlx b{position:absolute;top:-6px;transform:translateX(-50%);font-weight:500;font-variant-numeric:tabular-nums}.tlx b.now{left:auto;right:0;transform:none}
@media (max-width:600px){.grid .card.wide{grid-column:auto}}
.dvs{display:flex;justify-content:space-between;margin:12px 0 2px}.dvs span+span{text-transform:none;letter-spacing:0;font-weight:500}
.dvr{padding:6px 0;border-bottom:1px solid var(--line)}.dvr:last-child{border-bottom:0}.dvh{display:flex;align-items:center;gap:8px;font-size:14px;min-width:0;min-height:20px}.dvh>b{flex:1;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.dv1,.dv2{flex:none;font-size:12.5px;color:var(--t2);white-space:nowrap;text-align:right}.dv1 b{font-weight:500}.dv2{width:104px;display:flex;align-items:center;justify-content:flex-end;gap:6px}.dvx.bad{color:var(--badT)}
.dv2 i{flex:1;height:5px;border-radius:3px;background:var(--trk);overflow:hidden}.dv2 u{display:block;height:100%;border-radius:3px}.dv2 em{font-style:normal;min-width:30px}
.mface{background:#1b1b1e;border:1px solid #3a3a3e;border-radius:7px;padding:5px;margin:5px 0 2px;display:flex;flex-direction:column;gap:6px}.mface>div{display:flex;gap:5px}.mface>div>div{display:flex;gap:2px;min-width:0}.mface .fup{padding-left:5px;border-left:1px solid #3a3a3e}
.mface span{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:2px}.mface i{height:10px;border-radius:2px;background:#3a3a40;display:flex;align-items:center;justify-content:center;box-sizing:border-box;overflow:hidden}.mface.big i{height:13px}.mface svg{height:8px;width:8px;flex:none;fill:#0a0a0b}.mface.big svg{height:10px;width:10px}
.mface i.up{background:var(--good)}.mface i.er{background:var(--warn)}.mface i.dis{background:none;border:1px solid #4a4a50}.mface i.no{visibility:hidden}
.tpl{overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}.tpl.sp{color:var(--t3)}.tpl.sp.on{color:var(--acc)}
.tn.sel{padding:7px 6px;border-radius:13px;background-image:none;font-size:inherit;max-width:none;min-height:0}
.vch{align-items:center;margin-bottom:10px}.vch .muted{font-size:13px;font-weight:600}.tn.vu{border:2px solid var(--acc)}.tn.vu .ti{color:var(--acc)}.tn.vp{border:1.5px solid var(--t3)}.tn.v0{opacity:.4}.tn.vu small{color:var(--t1)}
.tpl.off{opacity:.45}.tpl.vw{color:var(--warnT,var(--warn));font-weight:600}.item .dd.vwr{white-space:normal}
.dvi{color:var(--t2);display:flex;flex:none}.dvi svg{width:18px;height:18px}
.rst{display:flex;gap:5px;margin:5px 0 2px}.rst>div{flex:1 1 0;min-width:0;position:relative;overflow:hidden;display:flex;align-items:center;gap:5px;background:var(--ctl);border-radius:7px;padding:5px 7px 7px;font-size:11px;line-height:13px;white-space:nowrap;color:var(--t2);font-variant-numeric:tabular-nums}.rst b{font-weight:600;color:var(--t1)}.rst em{font-style:normal;margin-left:auto}.rst u{position:absolute;left:0;bottom:0;height:3px}.rst .off{opacity:.45}
.rst.n3{gap:4px}.rst.n3>div{font-size:10px;gap:3px;padding:5px 5px 7px;letter-spacing:-.1px}
.cp{display:flex;align-items:center;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:4px 0 6px}
.cph{flex:0 1 108px;min-width:96px;box-sizing:border-box;background:var(--ctl);border:1.5px solid transparent;border-radius:13px;padding:8px 6px;text-align:center}.cph .ti{color:var(--t2);display:flex;justify-content:center;height:24px}.cph .ti svg{width:22px;height:22px}.cph>div{min-width:0}.cph b{display:block;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cph small{display:block;font-size:11px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:14px}.cph small .dot{margin-right:4px}.cph.um{background:none;border:1.5px dashed var(--t3)}.cph.off{opacity:.55}
.cpl{flex:1 1 66px;min-width:66px;display:flex;flex-direction:column;font-size:11px;line-height:15px;color:var(--t2);font-variant-numeric:tabular-nums;white-space:nowrap}.cpl span.a,.cpl span.b{min-height:15px;padding:0 4px;overflow:hidden;text-overflow:ellipsis}.cpl span.b{text-align:right}.cpl i{height:2px;background:var(--t3);margin:3px 0;position:relative;font-style:normal}.cpl i em{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--card);padding:0 4px;font-style:normal;color:var(--t3)}
.cpl span.s{display:none}.cpn{font-size:12px;color:var(--t2);padding-top:4px}
.cpl.ds i{background:repeating-linear-gradient(90deg,var(--t3) 0 5px,transparent 5px 10px)}.cpl.hw i{background:var(--warn);height:3px}.cpl.hc i{background:var(--crit);height:3px}
@media (max-width:600px){.cp{flex-direction:column;align-items:stretch;overflow:visible}.cph{flex:none;display:flex;align-items:center;gap:10px;text-align:left;padding:9px 12px}.cph .ti{flex:none}.cpl{flex:none;flex-direction:row;align-items:center;min-height:34px;padding-left:46px;position:relative;font-size:12px}.cpl span.a,.cpl span.b{padding:0 10px 0 0;text-align:left}.cpl:not(.nx) span.a:not(:empty)+i+span.b:not(:empty)::before{content:"→ "}.cpl i{position:absolute;left:22px;top:0;bottom:0;width:2px;height:auto!important;margin:0}.cpl.ds i{background:repeating-linear-gradient(180deg,var(--t3) 0 5px,transparent 5px 10px)}.cpl i em{display:none}.cpl span.s{display:block;color:var(--t3)}}
.apr{padding:6px 0}.apr .h{display:flex;align-items:baseline;gap:8px;font-size:14px;margin-bottom:4px;min-width:0}.apr b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.apr small{font-size:12px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 9999 auto}.apr .h>.num{margin-left:auto;flex:none;font-weight:600;font-size:13px}.apr.on b{color:var(--acc)}
.apq{white-space:nowrap;margin-right:12px}
.apd{background:var(--ctl);border-radius:11px;padding:10px 12px;margin:4px 0 8px}
@media (min-width:901px) and (min-height:501px) and (min-aspect-ratio:1001/1000){.grid.a7{grid-template-columns:repeat(12,minmax(0,1fr))}.grid.a7 .card{grid-column:span 4}.grid.a7 .card:nth-child(n+4){grid-column:span 3}}
@media (min-width:601px) and (max-width:900px),(min-width:601px) and (max-aspect-ratio:1/1),(min-width:601px) and (max-height:500px){.grid.a7 #oAppC{grid-column:span 2}}
.kpw{overflow-x:auto;-webkit-overflow-scrolling:touch;padding:2px 2px 4px}.kp{display:grid;gap:4px 2px;min-width:0}.kp>span{font-size:10.5px;color:var(--t3);text-align:center;border-bottom:1px solid var(--line);padding-bottom:3px}.kp>span.u{color:var(--t1);font-weight:700}
.kpb{background:var(--ctl);border-radius:7px;padding:4px 6px 5px;min-width:0;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:6px;font-size:11.5px;line-height:15px}.kpb b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:clip}.kpb em{font-style:normal;color:var(--t2)}.kpb i{grid-column:1/-1;height:4px;border-radius:2px;background:var(--trk);overflow:hidden;margin-top:3px}.kpb u{display:block;height:100%}.kpb.on{outline:2px solid var(--acc)}
.hm{display:flex;align-items:center;gap:8px;padding:2px 0;font-size:12.5px}.hm .n{flex:0 0 150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hm .p{flex:0 0 44px;white-space:nowrap;text-align:right;font-weight:600}.hm .c{flex:1;display:flex;gap:1px;min-width:0}.hm .c i{flex:1;height:18px;border-radius:2px;background:var(--trk);min-width:0}.hm.ax{color:var(--t3);font-size:11px}.hm.ax .c{position:relative;height:16px}.hm.ax .c b{position:absolute;font-weight:500;white-space:nowrap}.hm.ax .p{font-weight:500}
@media (max-width:600px){.hm .n{flex-basis:104px}}

@media (min-width:601px){.tmz{position:absolute;right:0;top:0;z-index:3;margin:0}}
.tmin.lo .tpl{display:none}.tmin.lo path{vector-effect:non-scaling-stroke}
.tmin.xs .tn b,.tmin.xs .ti{display:none}.tmin.xs .tn{justify-content:center}.tmin.xs .tn small{font-size:0}.tmin.xs .tn small .dot{width:38px;height:38px;margin:0}
.stkl{display:flex;flex-direction:column;gap:14px;margin-bottom:10px}.chas{background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:10px 12px 12px}.chas .face{margin:0}
.chh{display:flex;align-items:center;gap:4px 8px;flex-wrap:wrap;margin-bottom:9px;font-size:13px;color:var(--t2)}.chh b{font-size:15px;color:var(--t1)}.chm{min-width:0;overflow:hidden;text-overflow:ellipsis}.chs{margin-left:auto;font-variant-numeric:tabular-nums}.chw{flex-basis:100%;color:var(--badT)}
@media (max-width:600px){.chs{margin-left:0;flex-basis:100%}}
.rj.sel{background-color:#0a0a0b;background-image:none;padding:0;min-height:0;max-width:none;border-radius:3px;border:1.5px solid #4a4a50}.legend{margin-top:8px}
.tn b.l2{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere;line-height:14.5px;font-size:12.5px;text-overflow:clip}.tn .ti.l2{height:20px}.tn .ti.l2 svg{width:20px;height:20px}
@media (min-width:900px){.face .fpc{width:100%;gap:12px}.face .fblk{flex:var(--n) 1 0;min-width:0;max-width:calc(var(--n)*42px)}.face .fblk.fup{padding-left:10px}.face .fcol{flex:1 1 0;min-width:0}.face .rj,.face .rj.sfp{width:100%}}
.tsr{display:flex;gap:8px;align-items:center;margin-bottom:8px}.tsr .search{flex:1;max-width:460px;min-width:0}.tsn{font-size:13px;margin:-2px 0 8px}
.tsl{border:1px solid var(--line);border-radius:12px;padding:0 12px;margin-bottom:10px;max-height:340px;overflow-y:auto}.tsl .item:last-child{border-bottom:0}
.tn.hit{border:2px solid var(--acc);box-shadow:0 0 0 3px var(--acc)}.tn.nohit{opacity:.35}.tn.nohit.sel,.tn.nohit.on{opacity:1}
#overview header .btn.gsb .txt{display:none}
#gRes{display:flex;flex-direction:column;gap:12px}.item .tm.gs{max-width:38%;overflow:hidden;text-overflow:ellipsis}.item .tm.gs.ot{color:var(--acc);font-weight:600}
.chgbar{display:none;align-items:center;gap:8px;background:var(--card);border-radius:12px;padding:4px 6px 4px 14px;font-size:13.5px;flex:none}.chgbar .cgo{flex:1;min-width:0;display:flex;align-items:center;gap:4px 16px;min-height:36px;flex-wrap:wrap}.chgbar b{font-weight:600}.cgl{display:flex;flex-wrap:wrap;gap:2px 14px;color:var(--t2);min-width:0}.cgi{white-space:nowrap}.cgi .dot{margin-right:5px}.chgbar .chip{min-width:40px;background:none}
@media (max-width:600px){#overview header>div:first-child{flex:0 0 calc(100% - 48px)!important}#overview header .btn.gsb{order:0;width:40px}.chgbar .cgo{padding:5px 0}}
.mstk{display:flex;flex-direction:column;gap:4px;margin:5px 0 2px}.mstk>div{display:flex;align-items:center;gap:6px}.mstk .mface{flex:1;min-width:0;margin:0}.mstk em{font-style:normal;font-size:11px;font-weight:600;color:var(--t2);width:9px;text-align:center;flex:none}.mstk small{font-size:11.5px;color:var(--t2);padding-left:15px}
.sbd{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:600;line-height:1;color:var(--acc);border:1px solid var(--acc);border-radius:6px;padding:2px 6px;margin-right:6px;vertical-align:1px;white-space:nowrap}td .sbd{margin:0 0 0 8px}.sbd svg{width:10px;height:10px;fill:currentColor}
#overview header>div:first-child{flex:0 1 auto}#overview header>div:first-child{flex-wrap:wrap;gap:1px 10px!important}#overview header #org{display:-webkit-box;flex:1 1 100%;min-width:0;font-size:13px;line-height:1.2;white-space:normal;overflow-wrap:anywhere;-webkit-line-clamp:2;-webkit-box-orient:vertical}#overview header #org:empty{display:none}
@media (min-width:601px){#overview header h1{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.12;padding-bottom:2px;overflow-wrap:break-word;font-size:22px}#overview header>div:first-child{flex-wrap:wrap;gap:1px 10px!important}}
@media (min-width:601px) and (max-width:1000px){#overview header h1{font-size:19px}#overview header .txt{display:none}#overview header .btn{padding:0 13px;min-height:44px}}
.mface i.tap,.asw{font-style:normal;font-weight:700;color:#0a0a0b}.acd .mface{padding:6px}.acd .mface i{height:19px;font-size:10px;line-height:1}.acd .mstk em{font-size:12px}
.mface i.ax,.asw.ax{background:var(--ax)}.mface i.am,.asw.am{background:var(--am)}.mface i.ab,.asw.ab{background:linear-gradient(135deg,var(--ax) 0 50%,var(--am) 50% 100%)}.mface i.aw,.asw.aw{background:var(--b6)}
.mface i.an,.asw.an{background:none;border:1px solid #55555b}.mface i.an.act,.asw.an.act{border:2px solid var(--warn)}.mface i.au,.asw.au{background:#3a3a40;color:#c9c9ce}.mface i.ak,.asw.ak{background:#6e6e74}
.mface i.psel{outline:2px solid #fff;outline-offset:1px;overflow:visible}
.asw{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;border-radius:3px;font-size:9.5px;line-height:1;flex:none;box-sizing:border-box;vertical-align:middle}.asw svg{width:9px;height:9px;fill:#0a0a0b}
.legend.aleg .asw{margin-right:6px}.fact .l .asw{margin-right:4px}.fact.asel{outline:2px solid var(--acc);outline-offset:-2px}
.ach{display:flex;align-items:center;flex-wrap:wrap;gap:5px 9px;margin-bottom:7px;font-size:13px}.ach>b{font-size:15.5px}.ach .sbd{margin:0}.acs{margin-left:auto;display:flex;gap:11px;font-variant-numeric:tabular-nums}.acn{display:inline-flex;align-items:center;gap:5px;color:var(--t2)}
.badge.awn{background:rgba(255,179,0,.16);color:var(--warnT,var(--warn))}.anote{display:flex;gap:8px;align-items:baseline}.acd .apd{margin-top:8px}
:root{--ax:#4d9bff;--am:#ff9f43}
@media (max-width:600px){.acs{margin-left:0;flex-basis:100%}.acd .mface{padding:4px;}.acd .mface>div{gap:3px}.acd .mface>div>div,.acd .mface span{gap:1.5px}.acd .mface i{font-size:8px;height:20px}.acd .mface .fup{padding-left:3px}.acd .mface svg{width:7px;height:7px}}
.rj>b{position:absolute;left:3px;right:3px;top:9px;height:13px;border-radius:2px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;color:#0a0a0b}.rj.b>b{top:auto;bottom:9px}.rj.sfp>b,.rj.b.sfp>b{height:10px;top:9px;bottom:auto}.rj.b.sfp>b{top:2px}.rj>b svg{width:9px;height:9px;fill:#0a0a0b}
.rj>b.ab{background:linear-gradient(135deg,var(--ax) 0 50%,var(--am) 50% 100%)}.rj>b.ax{background:var(--ax)}.rj>b.am{background:var(--am)}.rj>b.aw{background:var(--b6)}.rj>b.an{border:1px solid #55555b}.rj>b.an.act{border:2px solid var(--warn)}.rj>b.au{background:#4a4a52;color:#fff}.rj>b.ak{background:#8a8a92}
.acd .face{margin-top:2px}.acd .stkl{margin-bottom:0}.acd .chas .acs{margin-left:4px}@media (max-width:600px){.acd .chas .acs{margin-left:0}}
.adg{margin-top:8px;font-size:13px;line-height:1.55;color:var(--t2)}.adg summary{color:var(--acc);cursor:pointer;padding:6px 0;font-size:14px}.adg code{font-size:12px;overflow-wrap:anywhere}
.mface i.ap,.asw.ap,.rj>b.ap{background:#1b1b1e;border:2px solid var(--warn);color:var(--warn);font-weight:800}
@media (min-width:601px) and (max-width:899px){.face .fpc{width:100%;gap:7px}.face .fblk{flex:var(--n) 1 0;min-width:0;gap:2px;max-width:calc(var(--n)*40px)}.face .fblk.fup{padding-left:7px}.face .fcol{flex:1 1 0;min-width:0}.face .rj,.face .rj.sfp{width:100%}.face .rj::before{width:10px;margin-left:-5px}.face .rj>b{left:1.5px;right:1.5px}.face .rj i{left:2px;width:6px}.face .rj em{right:1px;font-size:9px}.face{padding-left:8px;padding-right:8px}}
.mface i.as,.asw.as,.rj>b.as{background:#55555c;color:#e6e6ea}
.dvr{container-type:inline-size}.dvr .mface{--p:min(17px,calc((100cqw - var(--g))/var(--c)));width:max-content;max-width:100%;box-sizing:border-box}.dvr .mstk .mface{flex:0 0 auto}.dvr .mface>div>div{flex:none!important}.dvr .mface span{flex:none;width:var(--p)}.dvr .mface i,.dvr .mface.big i{height:var(--p);border-radius:2.5px}.dvr .mface svg,.dvr .mface.big svg{width:78%;height:78%}
.fwo{color:var(--acc);display:inline-block}.fwo.bad{color:var(--warn)}.fwl .item{gap:10px}.fwn .item .dd{white-space:normal;overflow:visible}.fwn{margin-top:12px}.fsub.tap{color:var(--acc);cursor:pointer}.fwa{color:var(--t2);flex:none;align-self:center;font-size:13px;width:12px;text-align:center}.fwr{color:var(--t1);font-weight:600}.fwd{margin:0 0 6px 20px;padding-left:10px;border-left:2px solid var(--line)}.fsub.bad{color:var(--warn)}.fwl .item .dd{white-space:normal;overflow:visible;overflow-wrap:anywhere}
@media (max-width:1180px){#overview header .btn:not(.gsb) .txt{display:none}}
@media (min-width:601px) and (max-width:1000px){#overview header{gap:8px}#overview header .stamp{font-size:12px;max-width:140px;white-space:normal}}
@media (max-width:600px){#overview header .stamp{flex:1 1 0;min-width:0;white-space:normal}}
.gback{display:none;position:fixed;inset:0;z-index:2}
.gbox{display:none;position:fixed;z-index:4;align-items:center;overflow:hidden;background:var(--ctl);border-radius:12px;transition:width .22s cubic-bezier(.2,.8,.2,1);box-shadow:0 0 0 1.5px var(--acc),0 8px 24px var(--shd)}.gbox:not(.in){box-shadow:none}
.gbox svg{width:20px;height:20px;flex:none;margin:0 2px 0 12px;color:var(--t2)}.gbox input.search{flex:1;min-width:0;width:auto;background:none;padding:0 8px;min-height:0;height:100%;outline:none;box-shadow:none;border-radius:0}.gbox button{flex:none;width:44px;height:100%;border:0;background:none;color:var(--t2);font:600 15px -apple-system,system-ui}
.gpan{display:none;position:fixed;z-index:3;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px;box-shadow:0 14px 40px var(--shd)}
.gpan .card h2{flex-wrap:nowrap;white-space:nowrap}.gpan .card h2 .sub{flex:none!important;width:auto;margin-left:auto}.gpan .card{background:none;padding:0;border-radius:0}.gpan .loading{padding:14px 0}
@media (prefers-reduced-motion:reduce){.gbox{transition:none}}
@media (min-width:601px){#overview .card h2 .sub{min-width:0;overflow:hidden;text-overflow:ellipsis}}
.favs{display:none;gap:7px;overflow-x:auto;flex:none;scrollbar-width:none;-webkit-overflow-scrolling:touch}.favs::-webkit-scrollbar{display:none}
.favs .fv{flex:none;display:flex;align-items:center;gap:8px;background:var(--card);border-radius:12px;padding:7px 12px 7px 10px;max-width:280px;min-width:0}
.favs .fv .st{color:#d4a017;font-size:13px;line-height:1}.favs .fv b{display:block;font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.favs .fv small{display:block;font-size:11.5px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.btn.fav.on{color:#d4a017}.btn.fav.on svg{fill:#d4a017}
.kpis{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:7px;flex:none}
.kpi{background:var(--card);border-radius:14px;padding:11px 8px 11px 11px;display:flex;flex-direction:column;gap:3px;min-width:0}
.kpi{position:relative}.kpi .l{color:var(--t2);font-size:12.5px;font-weight:600;display:flex;align-items:center;white-space:nowrap;overflow:hidden}
.kpi .v{font-size:28px;white-space:nowrap;font-weight:700;letter-spacing:-1px;line-height:1.05}
.kpi .v small{font-size:16px;color:var(--t2);font-weight:600;letter-spacing:0}
.kpi .s{font-size:11.5px;color:var(--t2);display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dot{width:9px;height:9px;border-radius:50%;flex:none;display:inline-block}
.dot.g{background:var(--good)}.dot.w{background:var(--warn)}.dot.c{background:var(--crit)}.dot.n{background:var(--t3)}.dot.se{background:var(--serious)}
/* Form zusätzlich zur Farbe (Farbschwäche): ✓ ok, ◆ eingeschränkt, ▲ Warnung, ✕ kritisch */
.dot.g,.dot.w,.dot.c,.dot.se{width:11px;height:11px;border-radius:0}
.dot.g{clip-path:polygon(0 55%,16% 39%,38% 61%,84% 12%,100% 28%,38% 92%)}
.dot.w{clip-path:polygon(50% 2%,100% 96%,0 96%)}
.dot.se{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.dot.c{clip-path:polygon(20% 0,50% 30%,80% 0,100% 20%,70% 50%,100% 80%,80% 100%,50% 70%,20% 100%,0 80%,30% 50%,0 20%)}
.grid{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:12px}
.card{background:var(--card);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;min-height:0;min-width:0}
.card h2{font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;margin-bottom:8px;flex:none}
.card h2 .sub{color:var(--t2);font-weight:500;font-size:13px;margin-left:auto;white-space:nowrap}
@media (max-width:600px){.card h2{flex-wrap:wrap}.card h2 .sub{white-space:normal;margin-left:0;flex-basis:100%;line-height:1.35}}
@media (max-width:600px){.card h2.tap{position:relative}.card h2.tap::after{position:absolute;right:0;top:0}}
.card h2.tap::after{content:"›";color:var(--t3);font-size:20px;line-height:1}
.scroll{overflow-y:auto;-webkit-overflow-scrolling:touch;min-height:0;flex:1}
.empty{color:var(--t3);font-size:14px;padding:10px 0}
.note{color:var(--t3);font-size:12px;margin-top:10px}
.sec{color:var(--t2);font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;margin:10px 0 6px}
.sec:first-child{margin-top:0}
.track{height:8px;border-radius:4px;background:var(--trk);overflow:hidden;display:flex;gap:2px}
.track b{display:block;height:100%;border-radius:4px}
.stack{display:flex;height:14px;gap:2px;margin:4px 0 8px}
.stack span{height:100%}.stack span:first-child{border-radius:4px 0 0 4px}.stack span:last-child{border-radius:0 4px 4px 0}.stack span:only-child{border-radius:4px}
.legend{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px;color:var(--t2);margin-bottom:6px}
.legend b{color:var(--t1);font-weight:600}
.legend .sq{width:10px;height:10px;border-radius:3px;display:inline-block;margin-right:5px;vertical-align:-1px}
.row{display:grid;grid-template-columns:minmax(0,1fr) 110px 46px;align-items:center;gap:10px;padding:5px 0;font-size:14px}
.row .n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .n i{display:block;font-style:normal;color:var(--t2);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .p{text-align:right;font-weight:600}
.item{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line);min-width:0}
.item:last-child{border-bottom:0}
.item .tx{flex:1;min-width:0}
.item .tt{font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item .dd{font-size:12.5px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item .tm{font-size:12.5px;color:var(--t2);white-space:nowrap;text-align:right}
.item.dim>:not(.kni){opacity:.45}
.badge{font-size:11px;font-weight:700;padding:2px 7px;border-radius:6px;background:var(--trk);color:var(--t2);white-space:nowrap}
.badge.bad{background:rgba(220,60,61,.18);color:var(--badT)}.badge.ok{background:rgba(var(--goodRgb),.18);color:var(--okT)}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;color:var(--t2);font-size:12px;font-weight:600;padding:0 8px 6px;position:sticky;top:0;background:var(--card);z-index:1;white-space:nowrap}
td{padding:8px;border-top:1px solid var(--line);white-space:nowrap;vertical-align:middle}
td.nm{max-width:260px;overflow:hidden;text-overflow:ellipsis}
td.r,th.r{text-align:right}
tr.tap:active td{background:var(--hov)}
.muted{color:var(--t3)}
.ub{display:flex;align-items:center;gap:6px;min-width:90px}
.ub .track{flex:1;height:6px}
.ub em{font-style:normal;font-size:12px;color:var(--t2);width:32px;text-align:right}
.chart{position:relative;flex:1;min-height:80px}
.chart svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ts{position:relative;margin-top:4px;touch-action:pan-y}
.tsSel{position:absolute;background:rgba(51,140,237,.22);border-left:2px solid var(--acc);border-right:2px solid var(--acc);pointer-events:none}
.tip{position:absolute;pointer-events:none;background:var(--trk);border-radius:8px;padding:6px 9px;font-size:12px;white-space:nowrap;display:none;z-index:2}
.tip b{font-size:14px}
.warnbar{background:var(--warnbg);color:var(--warn);border-radius:10px;padding:8px 12px;font-size:13px;display:none;flex:none}
.err{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.6);z-index:20}
.err>div{background:var(--card);border-radius:18px;padding:24px 28px;max-width:540px}
.err h3{margin-bottom:8px}.err p{color:var(--t2);margin-bottom:16px}
.loading{display:flex;align-items:center;justify-content:center;color:var(--t2);font-size:17px;flex:1}
/* Detail */
.dbody>*{flex:none}
.dbody{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;padding-bottom:20px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));gap:12px;align-items:start}
.cols3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:start}
.cols21{grid-template-columns:2fr 1fr}.cols12{grid-template-columns:1fr 2fr}
.tw{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
.ico{display:none}.only-phone{display:none}
.facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.fact{background:var(--card);border-radius:14px;padding:10px 13px;min-width:0}
.fact .l{font-size:12px;color:var(--t2);font-weight:600}
.fact .v{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.fact.tap .v{color:var(--acc)}
.fact:not(.tap){cursor:pointer}
.fact.full{grid-column:span 2}
.fact.full .v{white-space:normal;overflow:visible;word-break:break-word}
.seg{display:flex;gap:4px;background:var(--card);border-radius:12px;padding:4px;position:sticky;top:0;z-index:4;flex:none;overflow-x:auto;box-shadow:0 6px 12px -6px var(--bg)}
.seg button{flex:1 0 auto;border:0;background:none;color:var(--t2);font:600 14px -apple-system,system-ui,sans-serif;padding:8px 12px;border-radius:9px;white-space:nowrap}
.seg button.on{background:var(--trk);color:var(--t1)}
.rbar{margin:2px 0 8px;align-items:center}
.expl{background:var(--hov);border-radius:9px;padding:8px 10px;margin-top:8px;font-size:13.5px;line-height:1.4;color:var(--t1);white-space:normal}.expl b{color:var(--t2);font-weight:600}
.chip.tlb{margin-left:auto;padding:4px 10px;font-size:12.5px;min-height:0}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:12px}
.scard{background:var(--card);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;min-width:0;border:2px solid transparent}
.scard.cur{border-color:var(--acc)}.scard .hd{display:flex;align-items:center;gap:8px;min-width:0}.scard .hd b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.scard .ad{font-size:12px;color:var(--t3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:-6px}
.scard .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.scard .nums div{background:var(--card2);border-radius:10px;padding:6px 8px;min-width:0}
.scard .nums i{display:block;font-style:normal;font-size:11.5px;color:var(--t2);font-weight:600}.scard .nums b{font-size:18px}.scard .nums small{color:var(--t2);font-size:12px}
.scard .row{grid-template-columns:minmax(0,1fr) 84px 72px}
.scard .iss{font-size:12.5px;color:var(--t2);line-height:1.35}.scard .iss .bad{color:var(--badT);font-weight:600}
.sel{background:var(--ctl);color:var(--t1);border:0;border-radius:18px;padding:7px 12px;font:500 14px -apple-system,system-ui,sans-serif;max-width:220px}
.kb{font-size:10.5px;font-weight:700;color:#0e0e10;border-radius:5px;padding:2px 5px;flex:none;width:44px;text-align:center}
.tli .tm{text-align:right}.chip.um{margin-top:4px;padding:3px 9px;font-size:12px;min-height:0}
.chv{overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:2px}.chvIn{display:flex;gap:3px;min-width:100%}
.chc{flex:1 0 26px;display:flex;flex-direction:column;align-items:stretch;border-radius:6px;padding:4px 1px 2px;cursor:pointer}
.chv.dense .chc{flex-basis:22px}.chc.on{background:var(--trk)}.chc.empty .chl{color:var(--t3)}
.chb{height:120px;display:flex;gap:2px;align-items:flex-end;justify-content:center;border-bottom:1px solid var(--line)}
.cho,.chf{width:42%;max-width:14px;display:flex;flex-direction:column-reverse;gap:1px}.cho span,.chf span{display:block;border-radius:2px 2px 0 0}
.chl{text-align:center;font-size:11px;font-weight:600;color:var(--t1);padding-top:3px}.chn{text-align:center;font-size:10.5px;color:var(--t2);line-height:1.2}.chn.f{color:var(--fT)}
.chd{background:var(--deep);border-radius:10px;padding:10px 12px;margin:8px 0 4px}.rhint{font-size:12.5px;margin-left:4px}
@media (max-width:600px){.seg button{font-size:13px;padding:7px 9px}.rhint{flex-basis:100%;margin:2px 0 0}}
.chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex:none}
.sett{max-width:760px;margin:0 auto;padding-bottom:30px;min-width:0;width:100%;box-sizing:border-box}
.sgT{font:600 12.5px -apple-system,system-ui;color:var(--t2);text-transform:uppercase;letter-spacing:.04em;margin:20px 16px 7px}
.sett .sgT:first-child{margin-top:4px}
.sgC{background:var(--card);border-radius:14px;overflow:hidden}
.srow{display:flex;align-items:center;gap:12px;padding:10px 14px;min-height:50px;border-bottom:1px solid var(--line)}
.srow:last-child{border-bottom:0}.srow.tap:active{background:var(--hov)}
.srow .ic{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex:none;color:#fff}.srow .ic svg{width:18px;height:18px}
.srow .lb{flex:1;min-width:0}.srow .lb b{display:block;font-weight:500;font-size:15.5px;color:var(--t1)}.srow .lb small{display:block;color:var(--t2);font-size:12.5px;margin-top:2px}
.srow.red .lb b{color:var(--crit)}
.srow .val{color:var(--t2);font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%}
.srow .chev{margin-left:-6px}
.srow.dis{opacity:.4;pointer-events:none}
.srow.tv .lb small{margin:0 0 2px}.srow.tv .lb b{word-break:break-all;font-size:15.5px}.srow.tv{align-items:center}
.cpb{color:var(--acc);display:inline-flex;flex:none}.cpb svg{width:20px;height:20px}
.btn.cpall{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:18px;min-height:48px;border-radius:14px;background:var(--card);color:var(--acc);font-weight:600;font-size:15.5px}
.fsub{font-size:12.5px;font-weight:400;color:var(--t2);margin-top:3px;white-space:normal;line-height:1.3}
.srow.tap::after{content:none}
.sw{width:51px;height:31px;border-radius:16px;background:var(--trk);border:0;position:relative;flex:none;transition:background .2s;padding:0}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.25);transition:left .2s}
.sw.on{background:var(--good)}.sw.on::after{left:22px}
.seg{display:flex;background:var(--ctl);border-radius:9px;padding:2px;flex:none}
.seg button{border:0;background:none;color:var(--t1);font:500 13.5px -apple-system,system-ui;padding:6px 13px;border-radius:7px}
.seg button.on{background:var(--card);box-shadow:0 1px 3px var(--shd);font-weight:600}
.sfoot{color:var(--t2);font-size:12.5px;margin:7px 16px 0;line-height:1.4}
@media (max-width:600px){.srow.wrapR{flex-wrap:wrap}.srow.wrapR .seg{width:calc(100% - 42px);margin-left:42px;box-sizing:border-box}.srow.wrapR .seg button{flex:1}.sgT{margin-left:6px}.sfoot{margin-left:6px;margin-right:6px}}
.ivr{border-bottom:1px solid var(--line);padding:11px 0}.ivr:last-child{border-bottom:0}.ivh{display:flex;gap:10px;align-items:center}.ivh .tx{flex:1;min-width:0}.ivh .tt{white-space:normal;overflow-wrap:anywhere}.ivh .fsub{white-space:normal;overflow-wrap:anywhere;margin-top:3px}.ivw{color:var(--warn)}.ivs{position:static;z-index:auto;box-shadow:none;flex:none}.ivs button{min-height:36px}.ivf{margin:10px 0 2px 20px}.ivf textarea{width:100%;box-sizing:border-box;background:var(--ctl);color:var(--t1);border:0;border-radius:11px;padding:10px 12px;font:16px/1.35 -apple-system,system-ui;resize:vertical;margin-bottom:8px;-webkit-user-select:text;user-select:text}.ivf input[type=date]{background:var(--ctl);color:var(--t1);border:0;border-radius:11px;padding:0 12px;font:16px -apple-system,system-ui;min-height:36px}.ivl{font-size:14px;color:var(--t2)}.ivb{position:sticky;bottom:-20px;margin-bottom:-20px;padding:10px 0 20px;background:var(--bg);z-index:5}.ivb .btn{width:100%;min-height:46px;justify-content:center}
@media (max-width:600px){.ivh{flex-wrap:wrap}.ivh .tx{flex:1 1 calc(100% - 30px)}.ivs{margin-left:20px;flex:1}.ivs button{flex:1}}
.ivg{margin:8px 0 0 20px;padding-left:12px;border-left:2px solid var(--line)}.ivg .ivr:last-child{padding-bottom:2px}.ivgb{margin:8px 0 0 20px}.ivd{margin:8px 0 0 20px;display:flex;flex-direction:column;gap:6px;align-items:flex-start}.ivp{display:flex;align-items:center;gap:8px;width:100%;background:var(--card2);border-radius:10px;padding:9px 12px;font-size:14px;line-height:1.35}.ivp .tx{flex:1;min-width:0;overflow-wrap:anywhere}.ivp .fsub{white-space:normal}.ive{color:var(--badT)}
.kni{flex:none;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;width:22px;height:22px;margin:-4px 0 -4px 7px;padding:0;border:1.5px solid var(--acc);border-radius:50%;background:none;color:var(--acc);font:700 13px/1 Georgia,serif;position:relative}.kni::after{content:"";position:absolute;inset:-11px}.ach .kni{margin-left:0}.kni.due{border-color:var(--warn);color:var(--warnT,var(--warn))}
.knp{display:none;position:fixed;inset:0;z-index:25;background:rgba(0,0,0,.45);align-items:center;justify-content:center;padding:20px}.knp.on{display:flex}.knb{width:min(520px,100%);max-height:80vh;overflow-y:auto;background:var(--card);border-radius:16px;padding:16px 18px;box-shadow:0 12px 40px var(--shd)}.knb .btn{width:100%;justify-content:center;margin-top:14px}
.kne{padding:10px 0;border-bottom:1px solid var(--line)}.kne:last-of-type{border-bottom:0}.kne b{display:block;font-size:14px}.kne p{font-size:16px;line-height:1.4;margin:4px 0;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}.kne .fsub{white-space:normal}
.ltx{font-size:15px;line-height:1.45;color:var(--t1)}
.offbar{display:none;align-items:center;gap:8px;background:var(--hov);color:var(--t1);border-radius:10px;padding:8px 12px;font-size:13.5px;flex:none}.offbar.off{background:var(--warnbg)}.offbar .lt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sel{-webkit-appearance:none;appearance:none;background:var(--ctl);color:var(--t1);border:0;border-radius:18px;padding:8px 30px 8px 14px;font:600 14px -apple-system,system-ui;min-height:36px;max-width:220px;background-image:linear-gradient(45deg,transparent 50%,var(--t2) 50%),linear-gradient(135deg,var(--t2) 50%,transparent 50%);background-position:calc(100% - 16px) 15px,calc(100% - 11px) 15px;background-size:5px 5px;background-repeat:no-repeat}.sel.on{background-color:var(--acc);color:#fff}
.licbar{display:none;align-items:center;gap:8px;background:var(--warnbg);color:var(--t1);border-radius:10px;padding:8px 12px;font-size:13.5px;flex:none;cursor:pointer}
.licbar .lt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.licbar::after{content:"›";color:var(--t3);font-size:20px;line-height:1}
.lrow{display:grid;grid-template-columns:minmax(0,1fr) 150px 84px;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}.lrow:last-child{border-bottom:0}
.lrow .nm b{display:block;font-weight:600;font-size:14.5px}.lrow .nm small{display:block;color:var(--t2);font-size:12.5px;margin-top:2px}.lrow .p{text-align:right;font-weight:600}
@media (max-width:600px){.lrow{grid-template-columns:minmax(0,1fr) 72px;}.lrow .track{grid-column:1/-1;order:3}}
.chip{background:var(--ctl);color:var(--t1);border:0;border-radius:18px;padding:8px 14px;font:600 14px -apple-system,system-ui;min-height:36px;white-space:nowrap}
.chip.on{background:var(--acc);color:#fff}
.chip .x{margin-left:6px;opacity:.7}
input.search{background:var(--ctl);border:0;border-radius:11px;color:var(--t1);font:16px -apple-system,system-ui;padding:9px 14px;min-height:40px;width:280px;-webkit-user-select:text;user-select:text}
.exp{display:none;background:var(--card2);border-radius:10px;padding:10px 12px;margin:2px 0 8px;font-size:13px;color:var(--t2)}
.exp.open{display:block}
.exp b{color:var(--t1);font-weight:600}
.kv{display:grid;grid-template-columns:150px 1fr;gap:4px 12px}
.kv div:nth-child(odd){color:var(--t3)}
.kv div:nth-child(even){color:var(--t1);word-break:break-word;-webkit-user-select:text;user-select:text}
.link{color:var(--acc);font-weight:600}
.anonBadge{display:none;background:#5b3df5;color:#fff;font-size:11px;font-weight:800;letter-spacing:.6px;padding:3px 8px;border-radius:6px;white-space:nowrap}
.anon .anonBadge{display:inline-block}
.demoBadge{display:none;background:#e8702a;color:#fff;font-size:11px;font-weight:800;letter-spacing:.4px;padding:3px 8px;border-radius:6px;white-space:nowrap;cursor:pointer}
.demo .demoBadge{display:inline-block}
.tour{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(620px,calc(100% - 24px));background:var(--card);color:var(--t1);border-radius:16px;padding:14px 16px 10px;box-shadow:0 12px 40px var(--shd);border:1px solid var(--line);z-index:30;display:none}
.tour .tt{display:flex;align-items:center;gap:10px;margin-bottom:6px}.tour .tt b{font-size:16px;flex:1}
.tour .tx{font-size:14.5px;line-height:1.45;color:var(--t1)}
.tour .tb{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.tour .tb .chip{min-height:34px;padding:6px 12px}
.tour .tp{height:3px;background:var(--trk);border-radius:2px;margin-top:10px;overflow:hidden}.tour .tp i{display:block;height:100%;width:0;background:var(--acc);animation:tp linear forwards}
.tour.paused .tp i{animation-play-state:paused}@keyframes tp{to{width:100%}}
.toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,140%);background:var(--trk);color:var(--t1);border-radius:14px;padding:14px 20px;font-size:15px;font-weight:600;max-width:70%;box-shadow:0 10px 30px var(--shd);transition:transform .3s,opacity .3s;z-index:30;opacity:0;pointer-events:none}
.toast.show{transform:translate(-50%,0);opacity:1}.toast.ok{border-left:4px solid var(--good)}.toast.bad{border-left:4px solid var(--crit)}
.btn.pri{background:var(--acc);color:#fff}
.ibtn{background:var(--ctl);color:var(--t2);border:0;border-radius:9px;padding:6px 10px;font:600 12px -apple-system,system-ui;min-height:32px;flex:none}
.mx{border-collapse:separate;border-spacing:4px}.mx td,.mx th{border:0;text-align:center;padding:6px}.mx td.c0{text-align:left}
.mx .cell{display:inline-flex;align-items:center;justify-content:center;min-width:64px;height:30px;border-radius:8px;font-size:12px;font-weight:700}
.cell.ok{background:rgba(var(--goodRgb),.22);color:var(--okT)}.cell.bad{background:rgba(220,60,61,.22);color:var(--badT)}.cell.none{background:var(--hov);color:var(--t3)}
.hero{display:flex;align-items:center;gap:22px}
.hero .big{font-size:52px;font-weight:700;letter-spacing:-1.5px}
.face{background:#1b1b1e;border:1px solid #3a3a3e;border-radius:12px;padding:10px 14px;overflow-x:auto;margin-bottom:10px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}
.fpc{display:flex;gap:18px;align-items:center;width:max-content}.fname{font-size:11px;font-weight:700;color:#8e8e93;writing-mode:vertical-rl;transform:rotate(180deg)}
.fblk{display:flex;gap:4px}.fblk.fup{padding-left:14px;border-left:1px solid #3a3a3e}
.fcol{display:flex;flex-direction:column;align-items:center;gap:3px}.flb{font-size:9.5px;line-height:11px;height:11px;color:#8e8e93;font-weight:600}
.rj{width:36px;height:30px;box-sizing:border-box;background:#0a0a0b;border:1.5px solid #4a4a50;border-radius:3px;position:relative}
.rj::before{content:"";position:absolute;left:50%;margin-left:-7px;width:14px;height:6px;background:#4a4a50;bottom:-1.5px}.rj.b::before{bottom:auto;top:-1.5px}
.rj i{position:absolute;left:3px;top:3px;width:8px;height:4px;border-radius:1px;background:#2e2e33}.rj.b i{top:auto;bottom:3px}
.rj.up{background:#0f1a12;border-color:#5a5a60}.rj.up i{background:var(--good);box-shadow:0 0 4px var(--good)}.rj.perr i{background:var(--warn);box-shadow:0 0 4px var(--warn)}
.rj em{position:absolute;right:3px;top:2px;font-style:normal;font-size:10px;line-height:1;color:#d4a017}.rj.b em{top:auto;bottom:2px}
.rj.dis{border-style:dashed;opacity:.55}.rj.empty{opacity:.25}.rj.sel{outline:2px solid var(--acc);outline-offset:2px}
.rj.sfp{width:40px;height:24px;border-radius:2px}.rj.sfp::before{display:none}
.fled{display:inline-block;width:10px;height:5px;border-radius:1px;background:#2e2e33;margin-right:5px;vertical-align:middle;border:1px solid #4a4a50}.fled.g{background:var(--good);border-color:var(--good)}.fled.w{background:var(--warn);border-color:var(--warn)}.fled.d{background:transparent;border-style:dashed}
.port{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px;margin-bottom:10px}
.port div{height:38px;border-radius:7px;background:var(--trk);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--t2);position:relative}
.port div.up{background:rgba(var(--goodRgb),.25);color:var(--okT)}
.port div.dis{background:var(--card);border:1px dashed var(--dash)}
.port div.poe::after{content:"⚡";position:absolute;top:1px;right:3px;font-size:9px}
.port div.sel{outline:2px solid var(--acc)}
/* iPad hochkant und schmale Fenster: scrollen statt quetschen */
@media (max-aspect-ratio:1/1),(max-width:900px),(max-height:500px){
  .page{overflow-y:auto;-webkit-overflow-scrolling:touch}
  #oMain{flex:none!important}
  .kpis{grid-template-columns:repeat(4,1fr)}
  .grid{grid-template-columns:1fr 1fr;grid-template-rows:none;flex:none}
  .grid .card{max-height:520px}
  .grid .card .scroll{max-height:440px}
  .grid .card .chart{min-height:160px;flex:none}
  .cols3,.cols12,.cols21{grid-template-columns:1fr}
}
/* iPhone (hoch): eine Spalte, kompakte Kopfzeile, Listen statt breiter Tabellen */
@media (max-width:600px){
  body{font-size:15px}
  .page{gap:10px;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}
  header{gap:8px;flex-wrap:wrap}
  header h1{font-size:21px}
  #overview header>div:first-child{flex:1 1 100%;order:0}
  #org,#overview header .sp{display:none}
  .stamp{order:2;text-align:left;font-size:11.5px;flex:1}
  #overview header .btn{order:3;padding:8px 11px;min-height:40px}
  .txt{display:none}
  .kpis{grid-template-columns:1fr 1fr;gap:8px}
  .kpi{padding:10px 12px}
  .kpi .v{font-size:26px}
  .grid{grid-template-columns:1fr;gap:10px}
  .grid .card{max-height:none}
  .grid .card .scroll{max-height:420px}
  .card{padding:12px 13px;border-radius:14px}
  .card h2{flex-wrap:wrap;row-gap:6px}
  .card h2 .btn{flex:1 1 100%;justify-content:center}
  .row{grid-template-columns:minmax(0,1fr) 80px 44px;gap:8px}
  #detail header{flex-wrap:nowrap}
  #dTitle{font-size:17px!important}
  .back{font-size:16px;max-width:30vw;overflow:hidden}
  #dHome{display:none!important}
  .dbody{gap:10px}
  .facts{grid-template-columns:1fr 1fr;gap:8px}
  .fact{padding:9px 11px}
  .fact .v{font-size:15px}
  .chips{gap:6px}
  .chip{padding:7px 11px;font-size:13px;min-height:34px}
  input.search{width:100%}
  .kv{grid-template-columns:110px 1fr}
  .item .tm{font-size:11.5px}
  .item .chev::after{display:none}
  .ibtn{padding:5px 8px}
  .hero{flex-direction:column;align-items:flex-start;gap:8px}
  .hero .big{font-size:42px}
  .hero>div:last-child{width:100%}
  .sleR{grid-template-columns:minmax(0,1fr) 80px 48px!important}
  .sleBig{gap:10px!important}.sleBig .spark{max-width:90px}
  .only-phone{display:block}.no-phone{display:none}
  td{padding:7px 6px}th{padding:0 6px 6px}
  td.nm{max-width:150px}
  .toast{max-width:92%;bottom:18px}
  .port{grid-template-columns:repeat(auto-fill,minmax(38px,1fr))}
}
/* iPhone quer: zwei Spalten, wenig Höhe */
@media (max-height:500px) and (min-width:601px){
  .kpis{grid-template-columns:repeat(4,1fr)}
  .kpi .v{font-size:24px}
  header h1{font-size:20px}
  .grid .card .scroll{max-height:300px}
}
.cfgp{margin-bottom:10px}.cfgp .btn:disabled{opacity:.4}
.cfgm{display:inline-block;width:12px;height:12px;border-radius:50%;box-sizing:border-box;vertical-align:-1px;border:1.5px solid var(--t3);opacity:.45}
.cfgm.s,.cfgm.g,.cfgm.d,.cfgm.i{opacity:1}.cfgm.s{background:var(--acc);border-color:var(--acc)}.cfgm.g{background:linear-gradient(90deg,var(--acc) 50%,transparent 50%);border-color:var(--acc)}.cfgm.d{border-color:var(--acc)}.cfgm.i{background:var(--t3)}
.cfgt table{table-layout:fixed}.cfgth{position:sticky;top:0;z-index:3;overflow:hidden;background:var(--card);padding-top:6px;border-bottom:1px solid var(--line)}.cfgt .cfgc2{width:24%}.cfgt th{white-space:normal;overflow-wrap:anywhere;vertical-align:bottom;border:0}.cfgt td.nm{white-space:normal;overflow-wrap:anywhere}.cfgt td.nm .dd{color:var(--t2);font-size:12.5px;margin:2px 0 0 19px}
.cfgt td.c,.cfgt th+th{text-align:center}.cfgt th+th{color:var(--t1)}.cfgt th b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}.cfgt th small{display:block;font-weight:400;color:var(--t2)}.cfgt th.on{color:var(--acc)}.cfgt tr:not(.cfgd)>td:first-child,.cfgt th:first-child{position:sticky;left:0;background:var(--card);z-index:1}.cfgt .cfgh td{color:var(--t2);font-size:12.5px;font-weight:600;padding-top:14px}
.cfgo{display:inline-block;width:7px;height:7px;border:solid var(--t3);border-width:0 1.8px 1.8px 0;transform:rotate(-45deg);margin:0 10px 1px 1px;transition:transform .15s}.on>td>.cfgo{transform:rotate(45deg);margin-bottom:3px}.cfgd>td{background:var(--card2);padding:12px 14px!important;white-space:normal}.cfgd .chips{margin-top:12px}
.smt td small{display:block;color:var(--t2);font-size:11px;line-height:1.3}.smt td small.src{color:var(--t1)}.smt td{padding-top:6px;padding-bottom:6px}.smt td.c{padding-left:3px;padding-right:3px}.smt th{font-size:12.5px}.smt .cfgh td{padding-top:12px;padding-bottom:9px}.smt .cfgh.tap{cursor:pointer}.smo{display:inline-block;border:5px solid transparent;border-left:7px solid var(--acc);border-right:0;margin-right:9px;transition:transform .15s}.cfgh.on .smo{transform:rotate(90deg)}.smn{font-weight:400;color:var(--t3);margin-left:3px}.smt td small.smx{color:var(--crit)}
.cfgl{margin-top:12px;display:flex;flex-wrap:wrap;gap:6px 16px}.cfgl>span{display:inline-flex;align-items:center;gap:6px}
.cfgv{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7px 14px;font-size:14px}.cfgv.two{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr)}.cfgv>*{overflow-wrap:anywhere;min-width:0}.cfgv .k{color:var(--t2)}
`;

// Läuft in der WebView (wird als Text eingebettet – nur Browser-APIs verwenden)
function UI() {
  const LOC = window.LANG === "en" ? "en-GB" : "de-DE";
  const Q = []; window.popEvent = () => (Q.length ? JSON.stringify(Q.shift()) : null);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nf = (n) => (n == null ? "–" : Number(n).toLocaleString(LOC));
  const fmac = (m) => (String(m || "").match(/.{2}/g) || []).join(":");
  const BAND = { 24: ["2,4 GHz", "var(--b24)"], 5: ["5 GHz", "var(--b5)"], 6: ["6 GHz", "var(--b6)"] };
  const bandTxt = (b) => (BAND[b] ? BAND[b][0] : b ? b + " GHz" : "–");
  const hm = (t) => new Date(t).toLocaleTimeString(LOC, { hour: "2-digit", minute: "2-digit" });
  const dt = (t) => (t ? new Date(t).toLocaleString(LOC, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "–");
  function ago(t) { if (!t) return ""; const s = (Date.now() - t) / 1000; if (s < 90) return "gerade eben"; if (s < 3600) return "vor " + Math.round(s / 60) + " min"; if (s < 86400) return "vor " + Math.round(s / 3600) + " h"; return "vor " + Math.round(s / 86400) + " d"; }
  function dur(s) { if (!s) return "–"; s = Math.round(s); const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60); return d ? d + " d " + h + " h" : h ? h + " h " + m + " min" : m + " min"; }
  // Frontansicht wie am echten Aruba-Switch: Ports ab 1, oben ungerade, unten gerade, Blöcke à 12, SFP-Ports rechts, je Stack-Mitglied eine Zeile
  function faceplate(ports, sel, members, det, own) {   // own: eigene Darstellung der Buchsen und Kopfzeilen (Port-Authentifizierung)
    const mem = {}, order = [];
    ports.forEach((p) => { const m = String(p.id).match(/^(\d+)\/\d+\/\d+$/), f = m ? m[1] : "1"; if (!mem[f]) { mem[f] = []; order.push(f); } mem[f].push(p); });
    const cell = (p, bot, sfp) => {
      if (!p) return '<div class="rj empty' + (bot ? " b" : "") + (sfp ? " sfp" : "") + '" style="visibility:hidden"></div>';
      return '<div class="rj tap' + (bot ? " b" : "") + (sfp ? " sfp" : "") + (own ? own.cls(p) : p.disabled ? " dis" : p.up ? (p.err ? " up perr" : " up") : "") + (sel === p.id ? " sel" : "") + '" onclick="' + (own ? own.click(p) : "setUi('port','" + (sel === p.id ? "" : esc(p.id)) + "')") + '" title="' + esc(p.id + (p.nbName ? " · " + p.nbName : "")) + '"><i></i>' + (own ? own.inner(p) : p.poeOn ? "<em>⚡</em>" : "") + "</div>";
    };
    const col = (t, b, sfp) => '<div class="fcol"><div class="flb">' + (t ? esc(portLbl(t.id)) : "") + "</div>" + cell(t, false, sfp) + cell(b, true, sfp) + '<div class="flb">' + (b ? esc(portLbl(b.id)) : "") + "</div></div>";
    const cols = (l, sfp) => { const o = []; for (let i = 0; i < l.length; i += 2) o.push(col(l[i], l[i + 1], sfp)); return o; };
    // Stack: jedes Mitglied ist ein eigenes Gehäuse mit Kopfzeile, die Angaben zum gewählten Port stehen direkt darunter
    const multi = order.length > 1, info = (f) => (members || []).find((m) => String(m.no) === f) || {};
    (members || []).forEach((m) => { if (!mem[m.no]) { mem[m.no] = []; order.push(String(m.no)); } }); if (multi) order.sort((a, b) => a - b);
    const head = (f, l) => { const m = info(f), w = l.reduce((s, p) => s + (p.poe || 0), 0), n = l.filter((p) => p.poeOn).length, bad = m.why || l.some((p) => p.up && p.err);
      return '<div class="chh"><span class="dot ' + (m.on === false ? "c" : bad ? "w" : "g") + '"></span><b>Mitglied ' + esc(f) + "</b>" + (m.role ? '<span class="badge">' + esc(m.role) + "</span>" : "") + '<span class="chm">' + [m.model, m.serial].filter(Boolean).map((x) => "<span>" + esc(x) + "</span>").join(" · ") + '</span><span class="chs">' + (m.on === false ? "offline" : "<span>" + l.filter((p) => p.up).length + " von " + l.length + " aktiv</span>" + (n ? " · <span>" + n + "× PoE" + (w ? " " + w.toLocaleString(LOC, { maximumFractionDigits: 1 }) + " W" : "") + "</span>" : "")) + "</span>" + (m.why ? '<div class="chw">' + esc(m.why) + "</div>" : "") + "</div>"; };
    return (multi ? '<div class="stkl">' : '<div class="face">') + order.map((f) => {
      const all = mem[f], rj = all.filter((p) => !p.sfp), up = all.filter((p) => p.sfp), blocks = [];
      cols(rj, false).forEach((c, i) => { const b = Math.floor(i / 6); (blocks[b] = blocks[b] || []).push(c); });
      const row = '<div class="fpc">' + blocks.map((b) => '<div class="fblk" style="--n:' + b.length + '">' + b.join("") + "</div>").join("") + (up.length ? '<div class="fblk' + (rj.length ? " fup" : "") + '" style="--n:' + Math.ceil(up.length / 2) + '">' + cols(up, true).join("") + "</div>" : "") + "</div>";
      return !multi ? row : '<div class="chas">' + (own ? own.head : head)(f, all) + (all.length ? '<div class="face">' + row + "</div>" : "") + (sel && all.some((p) => p.id === sel) ? '<div id="chDet">' + det + "</div>" : "") + "</div>";
    }).join("") + "</div>";
  }
  function portLbl(id) { const m = String(id).match(/^\d+\/(\d+)\/(\d+)$/); return m ? (m[1] === "1" ? m[2] : m[1] + "/" + m[2]) : String(id); }
  const okCol = (v) => (v >= 0.9 ? "var(--good)" : v >= 0.75 ? "var(--warn)" : v >= 0.5 ? "var(--serious)" : "var(--crit)");
  const utilCol = (u) => (u >= 70 ? "var(--crit)" : u >= 50 ? "var(--warn)" : "var(--acc)");
  // Signal: RSSI, wenn vorhanden, sonst SNR (gleiche Grenzen wie im Script-Teil)
  const sigQ = (c) => (c.rssi != null ? (c.rssi >= -67 ? "good" : c.rssi >= -75 ? "fair" : "poor") : c.snr != null ? (c.snr >= 25 ? "good" : c.snr >= 15 ? "fair" : "poor") : "");
  const sigCls = (c) => ({ good: "g", fair: "w", poor: "c" })[sigQ(c)] || "n";
  const sigTx = (c) => (c.rssi != null ? c.rssi + " dBm" : c.snr != null ? c.snr + " dB" : "–");
  const sigNum = (c) => (c.rssi != null ? c.rssi + 95 : c.snr != null ? c.snr : -1);
  const spdTx = (m) => (m >= 1000 ? (m / 1000).toLocaleString(LOC) + " Gbit/s" : Math.round(m) + " Mbit/s");
  // Topologie
  const TICO = { bridge: '<path d="M5 21h14M12 21v-9M8.5 8.5a5 5 0 0 1 7 0M5.6 5.6a9 9 0 0 1 12.8 0"/><circle cx="12" cy="12" r="1.2"/>', gateway: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 18h.01M10 18h.01M15 10v4M17.84 7.17a4 4 0 0 0-5.66 0M20.66 4.34a8 8 0 0 0-11.31 0"/>', switch: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>', ap: '<path d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0M8.5 16.429a5 5 0 0 1 7 0"/>', um: '<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5M12 17h.01"/>', other: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>', net: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>' };
  const tIco = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (TICO[k] || TICO.other) + "</svg>";
  const TN = (n) => n.name || n.nb || (n.mac ? fmac(n.mac) : "Fremdgerät"), tDot = (n) => (n.on === false ? "c" : n.h || (n.on ? "g" : "n")), spdS = (m) => (m >= 1000 ? (m / 1000).toLocaleString(LOC) + "G" : Math.round(m) + "M");
  const topV = () => stack[stack.length - 1];
  window.topoSel = (i) => { const v = topV(), id = v.data.nodes[i].id; v.ui.sel = v.ui.sel === id ? "" : id; v.ui._show = 1; if (phone()) v._sx = null; if (v._z < 0.55 && v.ui.sel) { v._z = 1; v._sx = null; v.ui._show = 0; } renderTop(); };
  // Zoom: Stufe je Ansicht gemerkt. Der Punkt unter den Fingern (sonst die Mitte) bleibt stehen
  const topoLod = (z) => "tmin" + (z < 0.34 ? " lo xs" : z < 0.55 ? " lo" : "");
  const midN = (s, n) => { s = String(s); n = Math.max(8, n); if (s.length <= n) return s; const e = Math.ceil((n - 1) * 0.6); return s.slice(0, n - 1 - e) + "…" + s.slice(-e); };
  function topoSetZ(z, cx, cy) {
    const v = topV(), m = $("tMap"), w = $("tMapW"), g = $("tMapI"), o = v && v._mz; if (!m || !o) return;
    z = Math.max(o.fit, Math.min(2.5, z)); if (cx == null) { cx = m.clientWidth / 2; cy = m.clientHeight / 2; }
    const off = (k) => Math.max(0, (m.clientWidth - o.mw * k) / 2), x = (m.scrollLeft + cx - off(v._z)) / v._z, y = (m.scrollTop + cy) / v._z;
    v._z = z; w.style.width = o.mw * z + "px"; w.style.height = o.mh * z + "px"; g.style.transform = "scale(" + z + ")"; g.className = topoLod(z);
    m.scrollLeft = v._sx = Math.max(0, x * z + off(z) - cx); m.scrollTop = v._sy = Math.max(0, y * z - cy); $("tMapZ").textContent = Math.round(z * 100) + " %";
  }
  window.topoZoom = (f) => topoSetZ(f === 0 ? 1 : f < 0 ? 0 : topV()._z * f);
  function topoPinch(m) {
    let p = null; const at = (e) => { const [a, b] = e.touches, r = m.getBoundingClientRect(); return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1, x: (a.clientX + b.clientX) / 2 - r.left, y: (a.clientY + b.clientY) / 2 - r.top }; };
    m.addEventListener("touchstart", (e) => { if (e.touches.length === 2) { e.preventDefault(); p = at(e); p.z = topV()._z; } }, { passive: false });
    m.addEventListener("touchmove", (e) => { if (!p || e.touches.length !== 2) return; e.preventDefault(); const q = at(e); m.scrollLeft -= q.x - p.x; m.scrollTop -= q.y - p.y; topoSetZ((p.z * q.d) / p.d, q.x, q.y); p.x = q.x; p.y = q.y; }, { passive: false });
    ["touchend", "touchcancel"].forEach((t) => m.addEventListener(t, (e) => { if (e.touches.length < 2) p = null; }));
    m.addEventListener("gesturestart", (e) => e.preventDefault());
    m.addEventListener("wheel", (e) => { if (!e.ctrlKey) return; e.preventDefault(); const r = m.getBoundingClientRect(); topoSetZ(topV()._z * Math.exp(-e.deltaY / 200), e.clientX - r.left, e.clientY - r.top); }, { passive: false });   // Trackpad
  }
  window.topoGrp = (k) => { topV().ui["g" + k] = 1; renderTop(); };
  window.topoAll = (a) => { const v = topV(); Object.keys(v.ui).forEach((k) => { if (/^g\d/.test(k)) delete v.ui[k]; }); v.ui.all = a; v._sx = null; renderTop(); };
  window.topoPin = (i) => { const v = topV(); send("toproot", { id: i < 0 ? "" : v.data.nodes[i].id }); v._sx = null; v.data = null; renderTop(); reloadTop(); };
  // Geräte, die Central nur im Zähler oder im Inventar der Site führt
  const otherCard = (o) => (!o || o.n <= 0 ? "" : '<div class="card"><h2>Weitere Geräte dieser Site <span class="sub">' + o.n + "</span></h2>" + o.list.map((x) => '<div class="item"><span class="dot ' + (x.on === false ? "c" : x.on ? "g" : "n") + '"></span><div class="tx"><div class="tt">' + esc(x.nb) + '</div><div class="dd">' + esc([x.kind, x.model, x.ip].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + esc(x.serial) + "</div></div>").join("")
    + '<div class="note">' + (o.list.length ? "Central zählt sie zur Site, führt sie aber nicht als Access Point, Switch oder Gateway." : "Central zählt an dieser Site mehr Geräte, als es unter Access Points, Switches und Gateways nennt. Das Inventar liefert dazu keinen Namen.") + (o.gwErr ? " Die Gateway-Liste war nicht abrufbar: " + esc(o.gwErr) : "") + "</div></div>");
  // Topologie ohne fremde Endgeräte. Sichtbar bleiben fremde Geräte auf dem Weg ins Internet, zwischen verwalteten Geräten und das gewählte Gerät.
  // Die Liste der Verbindungen bleibt ganz, weil die Geräte über ihre Nummer darauf verweisen
  let topoF = false;   // true = auch fremde zeigen, gilt bis zum Schließen des Dashboards
  function topoMg(d, sel) {
    const by = {}, keep = new Set(), deg = {}; d.nodes.forEach((n) => (by[n.id] = n));
    if (d.nodes.every((n) => n.type === "um")) return { d, hid: 0 };
    d.links.forEach((l) => [[l.a, l.b], [l.b, l.a]].forEach(([a, b]) => { if (by[a] && by[a].type === "um" && by[b] && by[b].type !== "um") (deg[a] = deg[a] || new Set()).add(b); }));
    const up = (n) => { while (n && !keep.has(n.id)) { keep.add(n.id); n = by[n.p]; } };
    d.nodes.forEach((n) => { if (n.type !== "um" || (d.root && d.root.id === n.id) || (deg[n.id] && deg[n.id].size > 1)) up(n); });
    // Uplink nicht erkannt: wenige fremde Nachbarn des obersten Geräts bleiben stehen, einer davon kann der Uplink sein
    if (d.root && /none/.test(d.root.how)) { const l = d.nodes.filter((n) => n.type === "um" && n.p === d.root.id); if (l.length <= 4) l.forEach(up); }
    const hid = d.nodes.length - keep.size; up(by[sel]);
    return { d: Object.assign({}, d, { nodes: d.nodes.filter((n) => keep.has(n.id)) }), hid };
  }
  window.topoFr = (a) => { topoF = !!a; const v = topV(); v._sx = null; v._z = null; if (!a && ((v.data.nodes.find((n) => n.id === v.ui.sel)) || {}).type === "um") v.ui.sel = ""; renderTop(); };
  // Kleine Karte auf der Übersicht: gleichartige Geräte immer gebündelt, passt sich der Breite an
  let topoSite = null;
  function drawTopo(d, cur) {
    const el = $("oTo"); if (!el) return;
    if (!d) { if (topoSite !== cur) { topoSite = cur; $("oToSub").textContent = ""; el.innerHTML = '<div class="empty">Topologie wird geladen …</div>'; } return; }
    topoSite = cur; d = topoMg(d).d;
    if (!d.nodes.length) { $("oToSub").textContent = ""; el.innerHTML = '<div class="empty">' + (d.err ? "Topologie nicht verfügbar." : "Central kennt an dieser Site keine Geräte.") + "</div>"; return; }
    const by = {}, kids = {}, linked = new Set(); d.nodes.forEach((n) => (by[n.id] = n)); d.nodes.forEach((n) => { if (n.p) (kids[n.p] = kids[n.p] || []).push(n); }); d.links.forEach((l) => { linked.add(l.a); linked.add(l.b); });
    const R = d.root, rn = R && by[R.id], sure = R && !/none|guess/.test(R.how), LIM = { ap: 1, um: 1, switch: 3, gateway: 3, bridge: 1, other: 1 }, nm = { ap: ["AP", "APs"], switch: ["Switch", "Switches"], gateway: ["Gateway", "Gateways"], bridge: ["Bridge", "Bridges"], um: ["fremdes", "fremde"], other: ["weiteres", "weitere"] };
    $("oToSub").textContent = R && R.how !== "none" ? "Internet über " + TN(rn) : "Uplink nicht erkannt";
    const all0 = (n) => (kids[n.id] || []).reduce((o, x) => o.concat(x, all0(x)), []);
    const mk = (LIM, MD) => { const tree = (n, dep) => { const out = []; ["gateway", "switch", "bridge", "other", "ap", "um"].forEach((t) => { const l = (dep >= MD ? all0(n) : kids[n.id] || []).filter((x) => x.type === t), leaf = l.filter((x) => !kids[x.id] || dep >= MD); l.filter((x) => !leaf.includes(x)).forEach((x) => out.push(tree(x, dep + 1))); if (leaf.length > LIM[t]) out.push({ t, l: leaf, k: [] }); else leaf.forEach((x) => out.push({ t, l: [x], k: [] })); }); return { t: n.type, l: [n], k: out }; };
    const F = d.nodes.filter((n) => !n.p && (n === rn || linked.has(n.id))).sort((a, b) => (b === rn) - (a === rn)).map((n) => tree(n, 1)); return F; };
    const iso = d.nodes.filter((n) => !n.p && n !== rn && !linked.has(n.id));
    let W = 92, H = 58, GY = 30, T0 = 48, x0 = 0, dep = 0; const GX = 8, all = [], ah = phone() ? 0 : el.clientHeight - (iso.length ? 56 : 4), lvls = (t) => 1 + Math.max(0, ...t.k.map(lvls)), wide = (t) => (t.k.length ? t.k.reduce((s, k) => s + wide(k), 0) : 1), one1 = { ap: 1, um: 1, switch: 1, gateway: 1, bridge: 1, other: 1 };
    let F = []; for (const [l, m] of [[LIM, 4], [one1, 4], [one1, 3], [one1, 2], [one1, 1]]) { F = mk(l, m); if (F.reduce((s, t) => s + wide(t), 0) * (112 + GX) * 0.62 <= Math.max(200, el.clientWidth - 2)) break; }
    const nl = Math.max(1, ...F.map(lvls)), flat = ah > 60 && T0 + nl * H + (nl - 1) * GY > ah;
    if (flat) { W = 112; H = 32; GY = 16; T0 = 40; }   // wenig Höhe: Symbol und Name in einer Zeile
    const place = (t, lv) => { t.lv = lv; dep = Math.max(dep, lv); all.push(t); if (!t.k.length) { t.x = x0 + W / 2; x0 += W + GX; } else { t.k.forEach((k) => place(k, lv + 1)); t.x = (t.k[0].x + t.k[t.k.length - 1].x) / 2; } };
    F.forEach((t) => place(t, 0));
    const tw = Math.max(x0 - GX, W), av = Math.max(200, el.clientWidth - 2), hh = T0 + nl * H + (nl - 1) * GY + 2, z = Math.max(0.62, Math.min(1.15, av / tw, ah > 60 ? Math.max(0.8, ah / hh) : 9)), w = Math.max(tw, av / z), pad = (w - tw) / 2, h = T0 + (dep + 1) * H + dep * GY + 2, X = (t) => t.x + pad, Y = (t) => T0 + t.lv * (H + GY);
    const hc = { c: "var(--crit)", w: "var(--warn)" }, cur4 = (x1, y1, x2, y2, col, dash) => '<path d="M' + x1 + " " + y1 + "C" + x1 + " " + (y1 + y2) / 2 + " " + x2 + " " + (y1 + y2) / 2 + " " + x2 + " " + y2 + '" fill="none" stroke="' + (col || "var(--t3)") + '" stroke-width="' + (col ? 2.5 : 1.6) + '"' + (dash ? ' stroke-dasharray="4 4"' : "") + "/>";
    let svg = rn && F[0] ? cur4(X(F[0]), 28, X(F[0]), T0, "", !sure || /wlan|cell/.test(R.how)) : "", m = rn && F[0] ? '<div class="tnet sm" style="left:' + X(F[0]) + 'px">' + tIco("net") + "Internet</div>" : "";
    all.forEach((t) => {
      t.k.forEach((k) => { const hs = k.l.map((x) => (d.links[x.l] || {}).h); svg += cur4(X(t), Y(t) + H, X(k), Y(k), hc[hs.includes("c") ? "c" : hs.includes("w") ? "w" : ""]); });
      const one = t.l.length === 1, n = t.l[0], off = t.l.filter((x) => x.on === false).length, ds = t.l.map(tDot), dot = ds.includes("c") ? (off && off < t.l.length ? "w" : "c") : ds.includes("w") ? "w" : ds.includes("g") ? "g" : "n";
      m += '<div class="tn sm tap' + (t.t === "um" ? " um" : "") + (one ? "" : " tg") + (flat ? " fl" : "") + '"' + G({ view: "topology", title: "Topologie", ui: one ? { sel: n.id } : {} }) + ' style="left:' + (X(t) - W / 2) + "px;top:" + Y(t) + "px;width:" + W + "px;height:" + H + 'px"><div class="ti">' + tIco(t.t) + "</div><b>" + (one ? esc(TN(n)) : t.l.length + " " + nm[t.t][1]) + '</b><i class="dot ' + dot + '"></i>' + (off && !one && !flat ? '<small>' + off + " offline</small>" : "") + "</div>";
    });
    el.innerHTML = '<div style="overflow-x:auto;overflow-y:hidden"><div style="position:relative;width:' + w * z + "px;height:" + h * z + 'px"><div class="tmin" style="width:' + w + "px;height:" + h + "px;transform:scale(" + z + ')"><svg width="' + w + '" height="' + h + '">' + svg + "</svg>" + m + "</div></div></div>"
      + (iso.length ? '<div class="item tap"' + G({ view: "topology", title: "Topologie" }) + '><span class="dot ' + (iso.some((x) => x.on === false) ? "c" : "n") + '"></span><div class="tx"><div class="tt">' + iso.length + (iso.length === 1 ? " Gerät" : " Geräte") + ' ohne erkannte Verbindung</div><div class="dd">' + esc(iso.slice(0, 3).map(TN).join(", ")) + "</div></div></div>" : "");
    const sc = el.firstElementChild; if (F[0] && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = X(F[0]) * z - sc.clientWidth / 2;   // passt es trotzdem nicht: Mitte zeigen
  }
  window.setTopo = (t, ports) => { if (!D) return; D.topo = t; drawTopo(t, D.cur); if (ports) { D.ports = ports; drawDevs(D); } };
  // Kleine Frontansicht ohne Beschriftung: gleiche Anordnung wie faceplate(). In der Karte „Devices“ sind alle Ports gleich große Quadrate, bemessen am Switch mit 48 + 4 Ports. Pfeil = Uplink, Blitz = PoE
  // Kennzeichen „Stack · 2“ beim Modell; 1 = Anzahl nicht bekannt
  const stkB = (x) => (x.stk ? '<span class="sbd"><svg viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="4" rx="1"/><rect x="1" y="7" width="10" height="4" rx="1"/></svg>Stack' + (x.stk > 1 ? " · " + x.stk : "") + "</span>" : "");
  const PICO = { up: '<svg viewBox="0 0 10 10"><path d="M5 1L9 5.4H6.3V9H3.7V5.4H1z"/></svg>', poe: '<svg viewBox="0 0 10 10"><path d="M6 0L1.8 5.8H4.6L4 10L8.2 4.2H5.4z"/></svg>' };
  function miniFace(ports, upl, cf) {   // cf: eigene Darstellung je Port
    const mem = {}, order = [];
    ports.forEach((p) => { const m = String(p.id).match(/^(\d+)\/\d+\/\d+$/), f = m ? m[1] : "1"; if (!mem[f]) { mem[f] = []; order.push(f); } mem[f].push(p); });
    const cell = cf || ((p) => '<i class="' + (!p ? "no" : p.dis ? "dis" : p.up ? (p.err ? "up er" : "up") : "") + '">' + (p && p.up ? (p.upl || upl.includes(p.id) ? PICO.up : p.poe ? PICO.poe : "") : "") + "</i>");
    const cols = (l) => { const o = []; for (let i = 0; i < l.length; i += 2) o.push("<span>" + cell(l[i]) + cell(l[i + 1]) + "</span>"); return o; };
    const blk = (c, x) => '<div style="flex:' + c.length + ' 1 0"' + (x ? ' class="fup"' : "") + ">" + c.join("") + "</div>";
    const MAX = cf ? 99 : 4, multi = order.length > 1; order.sort((a, b) => a - b);
    // Spalten und feste Abstände (px) für die Portgröße: Lücken in und zwischen den Blöcken, Trennlinie, Rahmen, beim Stack die Nummer
    const size = (n, s) => { const k = Math.ceil(n / 6) + (s ? 1 : 0); return [n + s, 2 * (n + s - k) + 5 * (k - 1) + (n && s ? 6 : 0) + 12 + (multi ? 15 : 0)]; };
    const sz = order.map((f) => { const s = mem[f].filter((p) => p.sfp).length; return size(Math.ceil((mem[f].length - s) / 2), Math.ceil(s / 2)); }).concat([size(24, 2)]).sort((a, b) => b[0] - a[0] || b[1] - a[1])[0];
    const box = (f) => {
      const rj = cols(mem[f].filter((p) => !p.sfp)), up = cols(mem[f].filter((p) => p.sfp)), b = [];
      for (let i = 0; i < rj.length; i += 6) b.push(blk(rj.slice(i, i + 6)));
      return '<div class="mface' + (mem[f].length > 32 ? "" : " big") + '" style="--c:' + sz[0] + ";--g:" + sz[1] + 'px"><div>' + b.join("") + (up.length ? blk(up, rj.length > 0) : "") + "</div></div>";
    };
    if (!multi) return order.map(box).join("");
    return '<div class="mstk">' + order.slice(0, MAX).map((f) => "<div><em>" + esc(f) + "</em>" + box(f) + "</div>").join("") + (order.length > MAX ? "<small>+ " + (order.length - MAX) + " weitere Chassis</small>" : "") + "</div>";
  }
  // Gegenstück zur Switch-Ansicht: ein Feld je Funkmodul mit Band, Kanal und Auslastung
  const radStrip = (l) => (l.length ? '<div class="rst' + (l.length > 2 ? " n3" : "") + '">' + l.map((r) => '<div class="' + (r.off ? "off" : "") + '"><b>' + BAND[r.b][0] + "</b>" + (r.off ? '<em>aus</em>' : (r.ch ? '<span>K ' + esc(r.ch) + "</span>" : "") + "<em>" + (r.u == null ? "–" : r.u + " %") + '</em><u style="width:' + Math.max(0, Math.min(100, r.u || 0)) + "%;background:" + utilCol(r.u || 0) + '"></u>') + "</div>").join("") + "</div>" : "");
  // Ports, über die ein Switch laut Topologie in Richtung Internet hängt
  function uplPorts(t, id) {
    if (!t || !t.root || /none|guess/.test(t.root.how)) return [];
    const n = t.nodes.find((x) => x.id === id), l = n && n.p && n.l != null ? t.links[n.l] : null;
    return l ? (l.a === id ? l.ap : l.bp) || [] : [];
  }
  // Karte „Devices“: je Geräteart ein Abschnitt, jede Zeile nach demselben Muster. Offline und Auffälliges zuerst
  // Client-Events als Balken. Ganz geladene Zeiträume werden aus den Events gezählt, der Rest kommt aus den Zählern von Central
  const evCov = (d, a, b) => !d.more || a >= d.since - 1000 || (d.wins || []).some((w) => !w.err && a >= w.since - 1000 && b <= w.b + 6e4);
  function evBars(d, r, l, u) {
    if (evCov(d, r.t0, r.t1)) {
      const N = Math.min(48, Math.max(12, Math.floor(($("dBody").clientWidth - 60) / 14))), w = (r.t1 - r.t0) / N, B = [];
      l.forEach((e) => { if (e.t < r.t0 || e.t > r.t1) return; const i = Math.min(N - 1, Math.floor((e.t - r.t0) / w)), b = (B[i] = B[i] || { a: r.t0 + i * w, b: r.t0 + (i + 1) * w, n: 0, bad: 0 }); b.n++; if (e.bad) b.bad++; });
      return B.filter(Boolean);
    }
    const s = d.evn && d.evn.l; if (!s || u.ap) return null;
    return s.filter((x) => x.b > r.t0 && x.a < r.t1).map((x) => ({ a: Math.max(x.a, r.t0), b: Math.min(x.b, r.t1), n: u.cbad ? x.cb : x.c, bad: x.cb })).filter((x) => x.n);
  }
  // Anzahl im Ausschnitt aus den Zählern: angeschnittene Abschnitte zählen anteilig, das Ergebnis ist dann ungefähr
  function evSum(d, r) {
    const s = d.evn && d.evn.l; if (!s || evCov(d, r.t0, r.t1)) return null; let c = 0, cb = 0, ca = false;
    s.forEach((x) => { const o = Math.min(x.b, r.t1) - Math.max(x.a, r.t0), f = o / (x.b - x.a); if (f <= 0) return; if (r.z && f < 0.999) ca = true; const g = r.z ? f : 1; c += x.c * g; cb += x.cb * g; });
    return { c: Math.round(c), cb: Math.round(cb), ca };
  }
  const tlTop = () => { const v = stack[stack.length - 1]; return v && v.view === "timeline" && v.data ? v : null; };
  window.setEvn = (h, e, dev, tl) => {
    if (h === 24 && D && tl) { D.evn = e; Object.assign(D.tl, tl); drawTl(D.tl); if ($("kEv")) $("kEv").textContent = evTxt(D); }
    const v = tlTop(); if (!v || !v.data.more || (v.data.span === "7d" ? 168 : 24) !== h) return;
    v.data.evn = e; if (dev) v.data.dev = dev; renderTop();
  };
  window.addEvw = (w) => { const v = tlTop(); if (!v) return; const d = v.data; d.ask = ""; (d.wins = d.wins || []).push(w); const K = (e) => [e.t, e.type, e.mac || e.devId || e.dev, e.text].join("|"); ["cli", "dev"].forEach((k) => { const s = new Set((d[k] || []).map(K)); d[k] = (d[k] || []).concat(w.list.filter((e) => !!e.cli === (k === "cli") && !s.has(K(e)))).sort((a, b) => b.t - a.t); }); renderTop(); };
  // Fehlende Events eines Ausschnitts anfordern, jeden Ausschnitt nur einmal
  function evAsk(d, r) {
    if (!r.z || evCov(d, r.t0, r.t1) || (d.wins || []).some((w) => Math.abs(w.a - r.t0) < 6e4 && Math.abs(w.b - r.t1) < 6e4)) return;
    const k = Math.round(r.t0 / 6e4) + "-" + Math.round(r.t1 / 6e4); if (d.ask === k) return; d.ask = k; send("evwin", { a: Math.round(r.t0), b: Math.round(r.t1) });
  }
  function evNote(d, r) {
    if (!d.more || !(d.since > r.T0) || evCov(d, r.t0, r.t1)) return ""; const w = (d.wins || []).filter((x) => Math.abs(x.a - r.t0) < 6e4 && Math.abs(x.b - r.t1) < 6e4)[0], n = d.evn && d.evn.l;
    const t = d.ask ? "Events dieses Ausschnitts werden geladen …" : w && w.err ? "Events dieses Ausschnitts nicht verfügbar." : w ? "In diesem Ausschnitt gibt es mehr als 1.000 Events. Die Liste zeigt die neuesten. Wähle einen kürzeren Zeitraum, um alle zu sehen."
      : n ? "Die Balken zählen alle Client-Events. Die Liste zeigt die neuesten 1.000. Ziehe im Diagramm über einen Zeitraum, um dessen Events zu laden." : d.evn ? "" : "Client-Events des ganzen Zeitraums werden gezählt …";
    return t ? '<div class="muted" style="font-size:12.5px;margin:-2px 0 8px">' + t + "</div>" : null;
  }
  // Kachel „Events“: Fehler über den ganzen Tag, sonst mindestens die der geladenen Events
  const evTxt = (d) => { const s = d.evn && d.evn.l, o = d.onboarding, part = !s && o.sample < o.all, n = s ? s.reduce((q, x) => q + x.cb, 0) : d.kpi.fails; return n ? (part ? "mind. " : "") + nf(n) + " Fehler · 24 h" : part ? "letzte 24 h" : "keine Fehler · 24 h"; };
  window.setLic = (l) => {
    if (D) D.lic = l; const b = $("licbar"), i = l && l.issues[0]; b.style.display = i ? "flex" : "none"; if (!i) return;
    b.classList.toggle("crit", i.tone === "c"); b.innerHTML = '<span class="dot ' + i.tone + '"></span><span class="lt"><span>' + esc(i.text) + "</span>" + (l.iss > 1 ? "<span> · +" + (l.iss - 1) + " weitere</span>" : "") + "</span>";
  };
  function drawDevs(d) {
    const P = {}, HOT = 70, off = [d.kpi.ap, d.kpi.sw, d.kpi.gw, d.kpi.br || { on: 0, total: 0 }].reduce((s, x) => s + x.total - x.on - (x.unk || 0), 0), any = d.kpi.ap.total + d.kpi.sw.total + d.kpi.gw.total + ((d.kpi.br || {}).total || 0);
    const Q = {}; (d.ports || []).forEach((x) => { if (x.ssids) Q[x.id] = x.ssids; else P[x.id] = x.ports; });
    // Passt die Kopfzeile nicht in eine Zeile, wird sie stufenweise kürzer: ohne „alle online“, dann „Updates“ statt „Firmware-Updates“
    const S = $("oApSub"), fwT = fwSub(d.fw); for (let k = 0; k < 3; k++) {
      const on = !k || off || !fwT ? "<span>" + (off ? off + " offline" : (d.kpi.br || {}).unk ? d.kpi.br.unk + " ohne Status" : "alle online") + "</span>" : "";
      S.innerHTML = !any ? "" : on + (fwT ? (on ? " · " : "") + '<span class="fwo tap' + (d.fw.sec || d.fw.fail ? " bad" : "") + '"' + G({ view: "firmware", title: "Firmware" }) + ">" + (k > 1 ? fwSub(d.fw, 1) : fwT) + "</span>" : "");
      if (phone() || S.scrollWidth <= S.clientWidth + 1) break;
    }
    // Wenig Höhe: erst Frontansicht nur beim ersten Switch, dann weniger Switches, zuletzt ganz ohne, bis mindestens zwei Access Points zu sehen sind
    const draw = (MAX, tight, flat) => {
    const strip = !tight && d.aps.length <= 6;   // bei vielen Access Points nur eine Zeile je Gerät
    const lvl = (x) => (x.on == null ? 3 : !x.on ? 0 : x.w ? 1 : 2);
    const row = (x, ui, a, b, more, c) => '<div class="dvr tap' + (c || "") + '"' + G({ view: "device", id: x.id, title: x.name, ui }) + '><div class="dvh"><span class="dot ' + "cwgn"[lvl(x)] + '"></span><b>' + esc(x.name) + "</b>" + (x.on == null ? '<span class="dv1 dvx">Status unbekannt</span>' : x.on ? (b == null ? '<span class="dv1 dvx">' + a + "</span>" : '<span class="dv1 num">' + a + '</span><span class="dv2 num">' + b + "</span>") : '<span class="dv1 dvx bad">offline' + (x.seen ? " · " + ago(x.seen) : "") + "</span>") + "</div>" + (more || "") + "</div>";
    const sec = (t, type, k, rows) => (k.total ? '<div class="sec tap dvs"' + G({ view: "devices", title: t, ui: { type } }) + "><span>" + t + "</span><span>" + (k.unk ? k.total : k.on + " von " + k.total + " online") + "</span></div>" + rows : "");
    const sw = d.sws.map((x) => { const p = P[x.id]; return Object.assign({}, x, { p, w: x.on && p ? p.filter((y) => y.up && y.err).length : 0 }); }).sort((a, b) => lvl(a) - lvl(b));
    const ap = d.aps.map((x) => Object.assign({}, x, { w: x.on && x.umax >= HOT })).sort((a, b) => lvl(a) - lvl(b));
    const hS = sec("Switches", "switch", d.kpi.sw, sw.slice(0, MAX).map((x, i) => {
      const p = x.p, ok = p && p.length, poe = ok ? p.filter((y) => y.poe).length : 0;
      return row(x, x.on ? { tab: "ports" } : {}, ok ? p.filter((y) => y.up).length + " / " + p.length + " Ports" : p === undefined ? "Ports werden geladen …" : "Ports nicht verfügbar", ok ? "<span>" + poe + "× PoE</span>" : null, x.on && ok && !(tight && i) && !flat ? miniFace(p, uplPorts(d.topo, x.id)) : "");
    }).join("") + (sw.length > MAX ? '<div class="dvr tap"' + G({ view: "devices", title: "Switches", ui: { type: "switch" } }) + '><span class="link">Alle ' + sw.length + " Switches ›</span></div>" : ""));
    const hA = sec("Access Points", "ap", d.kpi.ap, ap.map((x) => {
        const cli = "<b>" + nf(x.clients) + "</b> <span>" + (x.clients === 1 ? "Client" : "Clients") + "</span>";
        return strip ? row(x, {}, cli, Q[x.id] ? "<span>" + vCnt(Q[x.id], "SSID", "SSIDs") + "</span>" : "", x.on ? radStrip(x.rad || []) : "", " dva")
          : row(x, {}, cli, '<span>Kanal</span><i><u style="width:' + Math.max(0, x.umax) + "%;background:" + utilCol(x.umax) + '"></u></i><em>' + (x.umax < 0 ? "–" : x.umax + " %") + "</em>", "", " dva");
      }).join(""));
    const hR = sec("Gateways", "gateway", d.kpi.gw, (d.gws || []).slice().sort((a, b) => a.on - b.on).map((x) => row(x, {}, "online", null)).join(""))
      + sec("5G Bridges", "bridge", d.kpi.br || { total: 0 }, (d.brs || []).slice().sort((a, b) => a.on - b.on).map((x) => row(x, {}, "online", null)).join(""))
      // Was Central an der Site führt, das Dashboard aber keiner Geräteart zuordnen kann, mit der Bezeichnung aus Central
      + ((d.oths || []).length ? '<div class="sec tap dvs"' + G({ view: "devices", title: "Access Points", ui: { type: "ap" } }) + "><span>Weitere Geräte</span><span>" + d.oths.length + "</span></div>" + d.oths.slice(0, 3).map((x) => '<div class="dvr tap"' + G({ view: "topology", title: "Topologie", ui: { sel: x.id } }) + '><div class="dvh"><span class="dot ' + (x.on ? "g" : x.on === false ? "c" : "n") + '"></span><b>' + esc(x.nb) + '</b><span class="dv1 dvx">' + (esc([x.kind, x.model].filter(Boolean).join(" · ")) || "Art unbekannt") + "</span></div></div>").join("") : "");
    $("oAps").innerHTML = (d.aps.length > 6 ? hS + hR + hA : hS + hA + hR)
      || '<div class="empty">Keine Geräte an dieser Site.</div>';
    };
    draw(3, false); if (phone() || !d.aps.length || d.sws.length < 2) return;
    const box = $("oAps"), fits = () => { const l = box.querySelectorAll(".dva"), e = l[Math.min(1, l.length - 1)]; return !e || e.getBoundingClientRect().bottom <= box.getBoundingClientRect().bottom - box.scrollTop + 1; };
    for (const m of [3, 2, 1, 0]) { if (fits()) break; draw(Math.max(1, m), true, !m); }
  }
  // Zeitleiste auf der Übersicht: 24 h in halben Stunden, je Spur eine Art. Antippen öffnet die große Ansicht an dieser Stelle
  function drawTl(t) {
    const el = $("oTl"); if (!t) { el.innerHTML = ""; return; }
    const N = t.n, X = (i) => ((i + 0.5) / N) * 100, cls = ["n", "g", "w", "c"], mx = Math.max(1, ...(t.c || []).map((b) => b[1]));
    const lane = (nm, l, f) => '<div class="tll"><span>' + nm + '</span><div class="tlt" onclick="tlGo(event)">' + (l == null ? "<em>nicht verfügbar</em>" : l.length ? l.map(f).join("") : "<em>keine</em>") + "</div></div>";
    const pt = (b) => '<i class="dot ' + cls[b[2]] + '" style="left:' + X(b[0]) + '%"></i>';
    const bar = (b) => { const H = 4 + 20 * Math.sqrt(b[1] / mx), e = b[2] ? Math.max(3, (H * b[2]) / b[1]) : 0; return '<u style="left:' + X(b[0]) + "%;" + (t.wide ? "width:3.2%;" : "") + "height:" + H + 'px"><s style="height:' + e + 'px"></s></u>'; };
    const ax = []; for (let h = Math.ceil(t.t0 / 216e5) * 216e5 + new Date(t.t0).getTimezoneOffset() * 6e4 % 216e5; h < t.t1; h += 216e5) if (h > t.t0) ax.push(h);
    el.innerHTML = lane("Alarme", t.a, pt) + lane("Geräte", t.d, pt) + (t.f && t.f.length ? lane("Funk", t.f, pt) : "") + lane("Clients", t.c, bar)
      + '<div class="tll tlx"><span></span><div>' + ax.map((h) => { const x = ((h - t.t0) / (t.t1 - t.t0)) * 100; return x > 4 && x < 82 ? '<b style="left:' + x + '%">' + hm(h) + "</b>" : ""; }).join("") + '<b class="now">jetzt</b></div></div>'
      + (t.since ? '<div class="muted" style="font-size:12px">Central liefert höchstens 1.000 Events je Abfrage. Sie reichen hier zurück bis ' + hm(t.since) + ".</div>" : "");
  }
  window.tlGo = (e) => {
    e.stopPropagation(); const t = D.tl, r = e.currentTarget.getBoundingClientRect(), at = t.t0 + ((e.clientX - r.left) / r.width) * (t.t1 - t.t0), H = 36e5, w = (t.t1 - t.t0) / t.n;
    const hit = [].concat(t.a || [], t.d || [], t.f || [], t.c || []).some((b) => Math.abs(t.t0 + (b[0] + 0.5) * w - at) < H);
    TR.span = "1d"; TR.z = hit ? [Math.round(at - H), Math.round(at + H)] : null; go({ view: "timeline", title: "Ereignis-Zeitleiste" });
  };
  // Text mit antippbaren Links: nur http(s), alles andere bleibt Text. Satzzeichen am Ende gehören nicht zur Adresse.
  const lnk = (s) => String(s == null ? "" : s).split(/(https?:\/\/[^\s"'<>]+)/i).map((x, i) => { if (!(i % 2)) return esc(x); let u = x.replace(/[.,;:!?…]+$/, ""); while (/[)\]]$/.test(u) && u.split(/[(\[]/).length < u.split(/[)\]]/).length) u = u.slice(0, -1).replace(/[.,;:!?…]+$/, ""); return '<span class="link" data-url="' + esc(u) + '">' + esc(u).replace(/([^\/])\/(?=[^\/])/g, "$1/<wbr>") + "</span>" + esc(x.slice(u.length)); }).join("");
  // PoE: Widersprüche zwischen Access Point und Switch, darunter eingeklappt die Angaben von Central im Wortlaut
  const poeMore = (d, u) => {
    const W = (x) => (Math.round(x * 10) / 10).toLocaleString(LOC) + " W", sw = d.list.filter((x) => x.on && x.pinf && (!u.sw || x.id === u.sw)), ap = d.ports.filter((p) => p.poeAp && !p.poeOn && !p.poeDc && (!u.sw || p.swId === u.sw));
    let h = "";
    if (ap.length) h += '<div class="card"><h2>Access Points ohne PoE-Meldung</h2>' + ap.map((p) => '<div class="item tap"' + G({ view: "port", id: p.swId + "|" + p.id, title: "Port " + p.id }) + '><span class="dot w"></span><div class="tx"><div class="tt">' + esc(p.nbName || p.id) + '</div><div class="dd">' + esc(p.sw) + " · Port " + esc(p.id) + (p.poeSt ? " · PoE-Status: " + esc(p.poeSt) : "") + '</div></div><div class="tm num">' + W(p.poeAp) + "<br>laut AP</div></div>").join("") + '<div class="note">Der Access Point meldet einen Verbrauch, der Switch an diesem Port aber keine PoE-Leistung. Das passt auch zu einem Netzteil oder PoE-Injector.</div></div>';
    if (sw.length) h += '<div class="card"><div class="item tap" data-exp="poeRaw"><div class="tx"><div class="tt">Was Central zu PoE meldet</div></div><div class="tm">›</div></div><div class="exp" id="poeRaw">' + sw.map((x) => { const i = x.pinf, s = Object.keys(i.st).map((k) => i.st[k] + "× " + k).join(", "); return (sw.length > 1 ? '<div class="sec">' + esc(x.name) + "</div>" : "") + '<div class="kvw">' + kv([["Status der Ports", esc(s || "keine Angabe")], ["PoE-Klasse aktiver Ports", esc(i.cl || "keine Angabe")], ["Leistung je Port", i.err ? esc(i.err) : i.rows ? i.hit + " von " + i.rows + " Einträgen zugeordnet" : "keine Einträge"], ["Verbrauch Switch", i.use != null ? W(i.use) : "keine Angabe"], ["PoE-Budget", i.max != null ? W(i.max) : "keine Angabe"]]) + "</div>"; }).join("") + "</div></div>";
    return h;
  };
  const insItem = (x, all) => { const n = x.here, dv = (k) => (all ? x.sites.reduce((s, y) => s + y[k], 0) : n ? n[k] : 0), a = dv("dev"), c = dv("cli"), s = n && n.id || (x.sites[0] || {}).id || x.siteId;
    return '<div class="item tap"' + G({ view: "insight", id: x.id + "|" + s, title: "Insight" }) + '><span class="insi">' + INSI + '</span><div class="tx"><div class="tt">' + esc(x.title) + '</div><div class="dd">' + esc(x.text && x.text !== x.title ? x.text : x.cat) + "</div>" + (all && x.sites.length ? '<div class="dd">' + esc(x.sites.slice(0, 3).map((y) => y.name).filter(Boolean).join(", ") + (x.sites.length > 3 ? " +" + (x.sites.length - 3) : "")) + "</div>" : "") + '</div><div class="tm num">' + [a ? a + (a === 1 ? " Gerät" : " Geräte") : "", c ? c + (c === 1 ? " Client" : " Clients") : ""].filter(Boolean).join("<br>") + "</div></div>"; };
  const INSI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/></svg>';

  // ---------- VLAN-Ansicht der Topologie ----------
  // Zustand eines Ports für ein VLAN: "u" untagged, "t" tagged, "" nicht dabei, null unbekannt
  function vPort(p, v) { return !p || p.no ? null : p.u === v ? "u" : p.t.some((r) => v >= r[0] && v <= r[1]) ? "t" : p.q ? null : ""; }
  function vModel(d) {
    const X = {}, by = {}, nat = {}, L = d.links; ((d.vl && d.vl.dev) || []).forEach((x) => (X[x.id] = x)); d.nodes.forEach((n) => (by[n.id] = n));
    const isAp = (id) => (by[id] || {}).type === "ap", side = (id, ps) => { const x = X[id]; if (!x || !x.ports) return []; const l = ps.map((q) => x.ports.find((p) => p.p === q)).filter(Boolean); return l.length ? l : isAp(id) ? x.ports.filter((p) => p.upl) : []; };
    const any = (l, v) => { const s = l.map((p) => vPort(p, v)); return s.includes("u") ? "u" : s.includes("t") ? "t" : s.includes("") ? "" : null; };
    // Was der Access Point untagged sendet, landet im untagged VLAN des Switch-Ports
    L.forEach((l) => [[l.a, l.ap, l.b, l.bp], [l.b, l.bp, l.a, l.ap]].forEach(([a, ap, s, sp]) => { if (isAp(a) && !isAp(s)) { const me = side(a, ap)[0], sw = side(s, sp)[0]; if (me && me.u && sw && sw.u) nat[a] = [me.u, sw.u]; } }));
    const ev = (id, v) => (nat[id] && nat[id][0] === v ? nat[id][1] : v);
    // Verbindung: st = "u"/"t"/""/null, w = Hinweis, half = nur eine Seite bekannt
    const link = (l, v) => {
      const sa = side(l.a, l.ap), sb = side(l.b, l.bp); let a = any(sa, v), b = any(sb, v);
      if (isAp(l.a) !== isAp(l.b)) { const s = isAp(l.a) ? b : a; return s != null ? { st: s, w: "" } : { st: isAp(l.a) ? a : b, w: "", half: 1 }; }   // beim Access Point zählt der Switch-Port
      if (a == null || b == null) { const s = a == null ? b : a; return { st: s, w: "", half: s ? 1 : 0 }; }
      if (a === b) return { st: a, w: "" };
      return { st: a || b, w: a && b ? "einmal tagged, einmal untagged" : "nur auf einer Seite", miss: a && b ? "" : a ? l.b : l.a };
    };
    const node = (n, v) => {
      const x = X[n.id]; if (!x) return { r: "?" };
      if (n.type === "ap") {
        const wl = x.wl.filter((w) => w.v && ev(n.id, w.v) === v).map((w) => w.ssid), cl = x.cl.filter((c) => ev(n.id, c.v) === v).reduce((s, c) => s + c.n, 0), lan = (x.ports || []).filter((p) => !p.upl && p.up && p.u === v);
        return { r: wl.length || cl || lan.length ? "use" : x.ports || x.wl.length ? "" : "?", wl, cl, u: lan.map((p) => p.p), t: [] };
      }
      if (!x.ports) return { r: x.own.includes(v) ? "own" : "", u: [], t: [], wl: [], cl: 0 };
      const u = x.ports.filter((p) => vPort(p, v) === "u").map((p) => p.p), t = x.ports.filter((p) => vPort(p, v) === "t").map((p) => p.p), cl = x.cl.filter((c) => c.v === v).reduce((s, c) => s + c.n, 0);
      return { r: u.length || cl ? "use" : t.length ? "pass" : x.own.includes(v) ? "own" : x.ports.length && x.ports.every((p) => vPort(p, v) == null) ? "?" : "", u, t, cl, wl: [] };
    };
    // Alle VLANs, die irgendwo ausdrücklich vorkommen. „Alle erlaubt“ zählt dafür nicht
    const ids = new Set(), nm = {}; ((d.vl && d.vl.names) || []).forEach((x) => (nm[x.v] = x.desc));
    Object.values(X).forEach((x) => {
      x.own.forEach((v) => ids.add(v)); x.cl.forEach((c) => ids.add(ev(x.id, c.v))); x.wl.forEach((w) => w.v && ids.add(ev(x.id, w.v)));
      if (!isAp(x.id)) (x.ports || []).forEach((p) => { if (p.u) ids.add(p.u); if (p.t.reduce((s, r) => s + r[1] - r[0] + 1, 0) <= 64) p.t.forEach((r) => { for (let i = r[0]; i <= r[1]; i++) ids.add(i); }); });
    });
    const warn = (v) => {
      const o = []; L.forEach((l) => { const k = link(l, v); if (k.w) o.push([k.w === "nur auf einer Seite" ? "VLAN fehlt auf einer Seite" : "Einmal tagged, einmal untagged", TN(by[l.a]) + (l.ap[0] ? " " + l.ap[0] : "") + " ↔ " + TN(by[l.b]) + (l.bp[0] ? " " + l.bp[0] : "") + (k.miss ? " · fehlt auf " + TN(by[k.miss]) : "")]); 
        const a = isAp(l.a) ? l.a : isAp(l.b) ? l.b : "", s = a === l.a ? l.b : l.a; if (a && !isAp(s) && k.st === "" && !k.half) { const x = node(by[a], v); if (x.wl && x.wl.length) o.push(["Switch-Port führt das VLAN nicht", TN(by[a]) + " sendet " + x.wl.join(", ") + " · " + TN(by[s]) + " " + ((s === l.a ? l.ap : l.bp)[0] || "")]); } });
      return o;
    };
    return { ids: [...ids].sort((a, b) => a - b), nm, link, node, warn };
  }
  // 1/1/1, 1/1/2, 1/1/3 → 1/1/1–3
  function portRange(l) {
    const o = []; l.forEach((p) => { const m = String(p).match(/^(.*?)(\d+)$/), z = o[o.length - 1]; if (m && z && z.b === m[1] && z.e === +m[2] - 1) z.e = +m[2]; else o.push(m ? { b: m[1], s: +m[2], e: +m[2] } : { b: p }); });
    const t = o.map((x) => (x.s == null ? x.b : x.b + x.s + (x.e > x.s ? "–" + x.e : ""))); return t.slice(0, 8).join(", ") + (t.length > 8 ? " +" + (t.length - 8) : "");
  }
  const vCnt = (n, a, b) => n + " " + (n === 1 ? a : b);
  // Auswahl über der Karte
  function vPick(M, v) {
    if (!M.ids.length) return "";
    const nm = (i) => i + (M.nm[i] ? " " + M.nm[i] : "");
    return '<div class="chips vch"><span class="muted">VLAN</span>' + chip("aus", !v, "setUi('vlan',0)") + (M.ids.length <= (phone() ? 6 : 9) ? M.ids.map((i) => chip(esc(phone() ? i : nm(i)), v === i, "setUi('vlan'," + (v === i ? 0 : i) + ")")).join("")
      : '<select class="sel" onchange="setUi(\'vlan\',+this.value)"><option value="0">VLAN wählen …</option>' + M.ids.map((i) => '<option value="' + i + '"' + (i === v ? " selected" : "") + ">" + esc(nm(i)) + "</option>").join("") + "</select>") + "</div>";
  }
  // Karten darunter: Einzelheiten zum gewählten VLAN und alle VLANs der Site
  function vCards(d, M, v) {
    if (!M.ids.length) return ""; let h = "";
    if (v) {
      const L = d.nodes.map((n) => [n, M.node(n, v)]), us = L.filter((x) => /use|pass|own/.test(x[1].r)).sort((a, b) => (b[1].r === "use") - (a[1].r === "use")), un = L.filter((x) => x[1].r === "?"), w = M.warn(v);
      h += '<div class="card"><h2>VLAN ' + v + (M.nm[v] ? " · <span>" + esc(M.nm[v]) + "</span>" : "") + ' <span class="sub">' + vCnt(us.length, "Gerät", "Geräte") + "</span></h2>"
        + w.map((x) => '<div class="item"><span class="dot w"></span><div class="tx"><div class="tt">' + x[0] + '</div><div class="dd vwr">' + esc(x[1]) + "</div></div></div>").join("")
        + (us.length ? us.map(([n, x]) => '<div class="item tap" onclick="topoSel(' + n.i + ')"><span class="dvi">' + tIco(n.type) + '</span><div class="tx"><div class="tt">' + esc(TN(n)) + '</div><div class="dd vwr">'
          + [x.wl && x.wl.length ? "<span>SSID " + esc(x.wl.join(", ")) + "</span>" : "", x.u && x.u.length ? "<span>untagged: " + esc(portRange(x.u)) + "</span>" : "", x.t && x.t.length ? "<span>tagged: " + esc(portRange(x.t)) + "</span>" : "", x.r === "own" ? "<span>" + (n.type === "gateway" ? "auf dem Gateway angelegt" : "angelegt, aber an keinem Port") + "</span>" : ""].filter(Boolean).join(" · ") + '</div></div><div class="tm num">' + (x.cl ? vCnt(x.cl, "Client", "Clients") : "") + "</div></div>").join("") : '<div class="empty">An keinem Gerät gefunden.</div>')
        + (un.length ? '<div class="note"><span>Zu diesen Geräten nennt Central keine VLANs:</span> ' + esc(un.slice(0, 6).map((x) => TN(x[0])).join(", ") + (un.length > 6 ? " +" + (un.length - 6) : "")) + "</div>" : "")
        + (w.some((x) => /^Switch-Port/.test(x[0])) ? '<div class="note">Wird das WLAN zu einem Gateway getunnelt, muss der Switch-Port das VLAN nicht führen.</div>' : "") + "</div>";
    }
    const rows = M.ids.map((i) => { let u = 0, c = 0, g = 0; const s = new Set(); d.nodes.forEach((n) => { const x = M.node(n, i); if (/use|pass|own/.test(x.r)) g++; u += n.type === "ap" ? 0 : (x.u || []).length; c += x.cl || 0; (x.wl || []).forEach((y) => s.add(y)); }); return { i, u, c, g, s: [...s], w: M.warn(i).length }; });
    return h + '<div class="card"><h2>VLANs dieser Site <span class="sub">' + rows.length + "</span></h2><div class='tw'><table><thead><tr><th>VLAN</th><th>SSIDs</th>" + (phone() ? "" : "<th class='r'>Ports untagged</th>") + "<th class='r'>Clients</th><th class='r'>Geräte</th></tr></thead><tbody>"
      + rows.map((r) => '<tr class="tap" onclick="topoVlan(' + r.i + ')"><td class="nm">' + (r.w ? '<span class="dot w"></span> ' : "") + "<b>" + r.i + "</b> <span>" + esc(M.nm[r.i] || "") + '</span></td><td class="nm">' + esc(r.s.join(", ") || "–") + '</td>' + (phone() ? "" : '<td class="r num">' + (r.u || "–") + "</td>") + '<td class="r num">' + (r.c || "–") + '</td><td class="r num">' + r.g + "</td></tr>").join("") + "</tbody></table></div></div>";
  }
  // Suche in der Topologie: Trefferliste unter dem Feld, dazu Markierung in der Grafik. Zeichnet die Karte beim Tippen nicht neu
  const topoRes = () => {
    const v = topV(), w = String(v.ui.q || "").toLowerCase().split(/\s+/).filter(Boolean); if (!w.length || !v.data) return null;
    const hex = (s) => s.replace(/[^0-9a-f]/g, "");
    return v.data.nodes.map((n) => {
      const nm = String(TN(n)).toLowerCase(), t = [nm, n.nb, n.model, n.ip, n.dev ? n.id : "", typeT[n.type] || ""].join(" ").toLowerCase(), m = String(n.mac || "").toLowerCase();
      return w.every((x) => t.includes(x) || (m && /^[0-9a-f:.-]{4,}$/.test(x) && hex(x).length >= 4 && hex(m).includes(hex(x)))) ? [nm.startsWith(w[0]) ? 0 : nm.includes(w[0]) ? 1 : 2, nm, n] : null;
    }).filter(Boolean).sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1], undefined, { numeric: true })).map((x) => x[2]);
  };
  function topoMark() {
    const box = $("topoHits"); if (!box) return; const v = topV(), d = v.data, l = topoRes(), S = new Set((l || []).map((n) => String(n.i))), MAX = phone() ? 5 : 6, by = {};
    $("topoX").style.display = l ? "" : "none";
    document.querySelectorAll("#dBody .tn[data-n]").forEach((e) => { const h = e.getAttribute("data-n").split(" ").filter((i) => S.has(i)).length; e.classList.toggle("hit", !!l && h > 0); e.classList.toggle("nohit", !!l && l.length > 0 && !h); });
    if (!l || v.ui.qDone) { box.innerHTML = l ? '<div class="muted tsn">' + (l.length === 1 ? "1 Treffer" : l.length + " Treffer") + (l.length > 1 ? ' · <span class="link" onclick="topoMore()">Liste zeigen</span>' : "") + "</div>" : ""; return; }
    d.nodes.forEach((n) => (by[n.id] = n));
    box.innerHTML = l.length ? '<div class="tsl">' + l.slice(0, v.ui.qAll ? 200 : MAX).map((n) => { const p = n.p && by[n.p], k = p && d.links[n.l], pt = k ? (k.a === n.id ? k.bp : k.ap)[0] : "";
      return '<div class="item tap" onclick="topoHit(' + n.i + ')"><span class="dvi">' + tIco(n.type) + '</span><div class="tx"><div class="tt"><span class="dot ' + tDot(n) + '"></span> ' + esc(TN(n)) + '</div><div class="dd">' + [n.type === "um" ? "nicht verwaltet" : esc(n.model || typeT[n.type] || ""), n.ip ? esc(n.ip) : "", p ? "Uplink " + esc(TN(p)) + (pt ? " " + esc(portS(pt)) : "") : ""].filter(Boolean).join(" · ") + "</div></div></div>"; }).join("")
      + (l.length > MAX && !v.ui.qAll ? '<div class="item tap" onclick="topoMore()"><span class="link">Alle ' + l.length + " Treffer zeigen</span></div>" : "") + "</div>" : '<div class="muted tsn">Kein Gerät gefunden.</div>';
  }
  window.topoFind = (q, clear) => { const u = topV().ui; u.q = q; u.qDone = 0; u.qAll = 0; if (clear) { $("topoQ").value = ""; $("topoQ").focus(); } clearTimeout(window._tq); window._tq = setTimeout(() => { if (topV() && topV().view === "topology") topoMark(); }, clear ? 0 : 120); };
  window.topoMore = () => { const u = topV().ui; u.qDone = 0; u.qAll = 1; topoMark(); };
  // Treffer zeigen: Gerät auswählen, sein Bündel aufklappen und die Karte darauf ausrichten. Enter nimmt den ersten Treffer
  window.topoHit = (i) => {
    const v = topV(), d = v.data; if (i == null) { const l = topoRes(); if (!l || !l.length) return; i = l[0].i; }
    const n = d.nodes[i]; $("topoQ").blur();
    v.ui.sel = n.id; v.ui.qDone = 1; v.ui._show = 0; v._z = Math.max(1, v._z || 1); v._sx = null; renderTop();
    const e = document.querySelector("#dBody .tn.sel"), b = $("dBody"); if (e) { const r = e.getBoundingClientRect(), q = b.getBoundingClientRect(); b.scrollTop += r.top + r.height / 2 - q.top - q.height * 0.6; }   // auch auf kleinen Displays gleich sichtbar
  };
  // Große Netze: VLANs erst auf Wunsch, weil dafür jedes Gerät einzeln gefragt wird
  const vLater = (d) => (d.lean ? '<div class="chips vch"><span class="muted">VLAN</span><button class="chip" onclick="topoVl(this)">VLANs laden</button></div>' : "");
  window.topoVl = (b) => { b.disabled = true; b.textContent = "Wird geladen …"; topV().id = "vl"; reloadTop(); };
  window.topoVlan = (i) => { topV().ui.vlan = i; renderTop(); $("dBody").scrollTop = 0; };

  // Portnamen kürzen: GigabitEthernet1/0/1 → Gi1/0/1
  const portS = (p) => String(p).replace(/^(?:(Two|Ten|TwentyFive|Forty|Hundred)?(?:Gig|Gigabit|GigE)+Ethernet)(?=\d)/i, (m, a) => ({ two: "Tw", ten: "Te", twentyfive: "Twe", forty: "Fo", hundred: "Hu" })[String(a || "").toLowerCase()] || "Gi");
  // Verbindungspfad eines Clients: Client → SSID und Funkmodul → Access Point → Switch → Internet. iPad nebeneinander, iPhone untereinander
  function cliPath(d) {
    const p = d.path, c = d.c, on = d.connected; if (!p || !p.nodes.length) return "";
    const ico = { cli: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8M10 19v-4M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/></svg>', ssid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 16.1a10 10 0 0 1 0-12.2M7.8 13.2a6 6 0 0 1 0-6.4M19.1 3.9a10 10 0 0 1 0 12.2M16.2 6.8a6 6 0 0 1 0 6.4M12 12v9"/><circle cx="12" cy="10" r="2"/></svg>' };
    const box = (i, nm, sub, dot, go, cls) => '<div class="cph' + (go ? " tap" : "") + (cls || "") + '"' + (go ? G(go) : "") + '><span class="ti">' + i + '</span><div><b>' + nm + "</b><small>" + (dot ? '<span class="dot ' + dot + '"></span>' : "") + sub + "</small></div></div>";
    const con = (a, b, mid, o) => { o = o || {}; return '<div class="cpl' + (o.dash ? " ds" : "") + (o.nx ? " nx" : "") + (o.h ? " h" + o.h : "") + '"><span class="a">' + (a || "") + "</span><i>" + (mid ? "<em>" + mid + "</em>" : "") + '</i><span class="b">' + (b || "") + "</span>" + (mid ? '<span class="s">' + mid + "</span>" : "") + "</div>"; };
    const vl = c.vlan ? "VLAN " + esc(c.vlan) : "", sq = sigQ(c), u = p.util;
    let h = box(ico.cli, esc(c.name), on ? (c.wired ? "LAN" : "WLAN") : "nicht verbunden", on ? "g" : "n", null, on ? "" : " off");
    if (c.wired) h += con(vl, c.port ? esc(portS(c.port)) : "", "", { dash: !on });
    else {
      h += con(on && sq ? (c.rssi != null ? "" : "SNR ") + sigTx(c) : "", "", "", { dash: !on, h: on && sq === "poor" ? "w" : "" })
        + box(ico.ssid, esc(p.ssid || "SSID unbekannt"), p.band ? "<span>" + bandTxt(p.band) + "</span>" + (p.ch ? " · <span>K " + p.ch + "</span>" : "") : "Band unbekannt", "", p.ssid ? { view: "clients", title: p.ssid, ui: { ssid: p.ssid } } : null)
        + con(vl, u != null ? "<span>" + u + " % belegt</span>" : "", "", { h: u >= 70 ? "w" : "", nx: 1 });
    }
    p.nodes.forEach((n, i) => {
      const um = n.type === "um" || !n.dev;
      h += box(tIco(n.type), esc(TN(n)), n.on === false ? "offline" : um ? "nicht verwaltet" : esc(n.model || typeT[n.type] || ""), tDot(n), n.dev ? { view: "device", id: n.id, title: TN(n) } : { view: "topology", title: "Topologie", ui: { sel: n.id } }, um ? " um" : "");
      const l = p.links[i]; if (l) h += con(l.me[0] ? esc(portS(l.me[0])) : "", l.ot[0] ? esc(portS(l.ot[0])) : "", l.speed ? spdS(l.speed) : "", { h: l.h, dash: l.stp === "block" });
    });
    const R = p.root, sure = R && !/none|guess/.test(R.how), wl = R && /wlan|cell/.test(R.how);
    h += con(R && R.port ? esc(portS(R.port)) : wl ? (R.how === "cell" ? "Mobilfunk" : "WLAN") : "", wl && R.ssid ? esc(R.ssid) : p.noT ? "noch nicht geladen" : !R || R.how === "none" ? "nicht erkannt" : sure ? "" : "vermutet", "", { dash: !sure || wl })
      + box(tIco("net"), "Internet", "", "", { view: "topology", title: "Topologie", ui: { sel: p.nodes[0].id } }, sure ? "" : " um");
    return '<div class="card"><h2>' + (on ? "Verbindungspfad" : "Letzter bekannter Pfad") + ' <button class="chip tlb"' + G({ view: "topology", title: "Topologie", ui: { sel: p.nodes[0].id } }) + ">Topologie ›</button></h2>"
      + (on ? "" : '<div class="muted" style="font-size:13px;margin:-2px 0 8px">' + (c.seen ? "<span>Derzeit nicht verbunden, zuletzt gesehen</span> " + ago(c.seen) : "Derzeit nicht verbunden.") + "</div>") + '<div class="cp">' + h + "</div>" + p.links.map((l, i) => (l.h ? '<div class="cpn"><span class="dot ' + l.h + '"></span> ' + esc(TN(p.nodes[i])) + " ↔ " + esc(TN(p.nodes[i + 1])) + ": <span>" + (l.hr ? esc(l.hr) : l.h === "c" ? "Verbindung gestört" : "Verbindung auffällig") + "</span></div>" : "")).join("") + "</div>";
  }

  // Applikationen: Karte auf der Übersicht (nur wenn Central welche erkennt), Liste und Details
  const nB = (n) => { if (n == null) return "–"; const u = ["B", "kB", "MB", "GB", "TB"]; let i = 0; while (n >= 999.5 && i < 4) { n /= 1000; i++; } return n.toLocaleString(LANG === "en" ? "en-US" : "de-DE", { maximumFractionDigits: n < 10 && i ? 1 : 0 }) + " " + u[i]; };
  const appRow = (a, mx, go, on, sub) => '<div class="apr tap' + (on ? " on" : "") + '"' + go + '><div class="h"><b>' + (/[cw]/.test(a.rl) ? '<span class="dot ' + a.rl + '"></span> ' : "") + esc(a.name) + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + '<span class="num">' + nB(a.n) + "</span></div>" + bar((a.n / mx) * 100, "var(--acc)") + "</div>";
  function drawApps(a, ins) {
    const on = !!(a && a.n), g = $("oAppC").parentElement; $("oAppC").style.display = on ? "" : "none";
    g.classList.toggle("a7", on && !!ins); $("oTlC").classList.toggle("wide", !on && !ins);
    if (!on) return;
    $("oAppSub").textContent = nB(a.sum) + " · " + (a.span === "7d" ? "7 Tage" : "24 h");
    const mx = Math.max(1, a.top[0].n), go = (q) => G({ view: "apps", title: "Applikationen", span: a.span, ui: q });
    $("oApps").innerHTML = a.top.map((x) => appRow(x, mx, go({ asel: x.name }), false, esc(x.cat))).join("") + (a.n > a.top.length ? '<div class="item tap"' + go({}) + '><div class="tx"><div class="tt link">Alle ' + nf(a.n) + " Applikationen ›</div></div></div>" : "");
  }
  window.setApps = (a) => { if (!D) return; D.apps = a; drawApps(a, (D.ins || []).length); };
  const RISK = { c: "auffälliges Risiko", w: "mittleres Risiko", g: "geringes Risiko", n: "nicht bewertet" };
  function appList(l, u, lim) {
    if (!l.length) return '<div class="empty">Keine Treffer.</div>';
    const mx = Math.max(1, l[0].n);
    return l.slice(0, lim).map((a) => {
      const on = u.asel === a.name, e = a.exp, ex = e ? [["good", "g", "gut"], ["fair", "w", "mittel"], ["poor", "c", "schlecht"]].filter((x) => e[x[0]]).map((x) => '<span class="apq"><span class="dot ' + x[1] + '"></span> <span>' + x[2] + "</span> " + nf(e[x[0]]) + "</span>").join("") : "";
      return appRow(a, mx, ' data-app="' + esc(a.name) + '" onclick="appSel(this)"', on, esc(a.cats[0] || "")) + (on ? '<div class="apd">' + kv([["Empfangen (RX)", nB(a.rx)], ["Gesendet (TX)", nB(a.tx)], ["Kategorien", esc(a.cats.join(", "))], ["Risiko", a.risk ? '<span class="dot ' + a.rl + '"></span> ' + esc(a.risk) : ""], ["Qualität", ex], ["Zuletzt genutzt", a.seen ? ago(a.seen) : ""], ["Status", esc(a.state)], ["Hosting", esc(a.host)], ["Zielländer", esc(a.land.join(", "))], ["TLS-Version", esc(a.tls)], ["Zertifikat gültig bis", a.cert ? dt(a.cert) : ""]].filter((x) => x[1])) + "</div>" : "");
    }).join("") + (l.length > lim ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + (lim + 50) + ')">Weitere anzeigen</button></div>' : "");
  }
  window.appSel = (el) => { const v = stack[stack.length - 1], n = el.dataset.app; v.ui.asel = v.ui.asel === n ? "" : n; renderTop(); };
  const appSpan = () => '<div class="chips">' + chip("24 h", TR.span !== "7d", "setSpan('1d')") + chip("7 Tage", TR.span === "7d", "setSpan('7d')") + "</div>";

  window.setAir = (f) => { if (!D || !D.tl) return; D.tl.f = f; drawTl(D.tl); };
  // ---------- Funk ----------
  const AIRK = { air: ["AirMatch-Optimierung", "var(--acc)"], noise: ["Störung oder Rauschen", "var(--warn)"], radar: ["Radar (DFS)", "var(--crit)"] };
  const dBm = (v) => (v == null ? "?" : v.toLocaleString(LOC)) + " dBm";
  const airLab = (e) => (e.kind === "radar" && e.ev && !e.ch0 ? "Radar erkannt" : e.ch0 ? "Kanalwechsel" : e.w0 ? "Kanalbreite geändert" : e.pw ? "Sendeleistung geändert" : e.ev ? "Störung erkannt" : "Kanalplan übernommen");
  const airWhat = (e) => [e.ch0 ? "Kanal " + e.ch0 + " → " + e.ch : e.ch ? "Kanal " + e.ch : "", e.w0 ? e.w0 + " → " + e.w + " MHz" : "", e.pw && (e.dbm0 != null || e.dbm != null) ? dBm(e.dbm0) + " → " + dBm(e.dbm) : e.first && e.dbm != null ? dBm(e.dbm) : ""].filter(Boolean).join(" · ");
  // Grund in Klartext, der Originalwert steht dahinter (z. B. CHANNEL_ASSIGNMENT_REASON_SOLVER)
  const airWhy = (s) => { if (!s) return ""; const k = s.replace(/^.*_REASON_/, ""), t = /SOLVER|SCHEDUL|OPTIMI/i.test(k) ? "Von AirMatch berechnet" : /RADAR|DFS/i.test(k) ? "Radar erkannt" : /NOISE/i.test(k) ? "Zu starkes Rauschen" : /INTERF/i.test(k) ? "Störung erkannt" : /MANUAL|STATIC|USER|CONFIG/i.test(k) ? "Durch Konfiguration vorgegeben" : /^[A-Z0-9_ ]+$/.test(k) ? k.charAt(0) + k.slice(1).toLowerCase().replace(/_/g, " ") : ""; return (t ? "<span>" + esc(t) + "</span><br>" : "") + '<code class="muted" style="font-size:11.5px">' + esc(s) + "</code>"; };
  const airDet = (e) => kv([["Zeit", dt(e.t)], ["Access Point", '<span class="link"' + G({ view: "device", id: e.apId, title: e.ap, ui: { tab: "rf", band: e.band } }) + ">" + esc(e.ap) + " ›</span>"], ["Band", bandTxt(e.band)], [e.first ? "Übernommen" : "Änderung", esc(airWhat(e))], ["Anlass", AIRK[e.kind][0]], ["Grund laut Central", airWhy(e.reason)], ["Hinweis", e.first ? "Central nennt nur den neuen Stand. Welcher Kanal davor lief, ist nicht bekannt, weil es keinen älteren Eintrag gibt." : ""]].filter((x) => x[1]));
  const airList = (l, idp) => l.map((e, i) => '<div class="item tap" data-exp="' + idp + i + '"><span class="sq" style="flex:none;width:10px;height:10px;border-radius:3px;background:' + AIRK[e.kind][1] + '"></span><div class="tx"><div class="tt">' + airLab(e) + '</div><div class="dd">' + esc([e.ap, bandTxt(e.band), airWhat(e)].filter(Boolean).join(" · ")) + '</div></div><div class="tm">' + tsFull(e.t, spanMs()) + "<br>" + ago(e.t) + '</div></div><div class="exp" id="' + idp + i + '">' + airDet(e) + "</div>").join("");
  // Kanalplan: jedes Funkmodul als Balken über die Kanäle, die es mit seiner Kanalbreite belegt
  function chanPlan(b, radios, sel) {
    const own = radios.filter((r) => r.band === b && !r.off && r.ch), g24 = b === "24";
    let list = g24 ? Array.from({ length: 17 }, (_, i) => i - 1) : CHANS[b].slice(); own.forEach((r) => { if (!list.includes(r.ch)) list.push(r.ch); }); list.sort((a, c) => a - c);
    const sp = (r) => { if (g24) return [Math.max(0, r.ch - 1), Math.min(16, r.ch + 3)]; const c = covered(b, r.ch, r.width); return [list.indexOf(c[0]), list.indexOf(c[c.length - 1])]; };
    let cut = 0; if (b === "6" && own.length) { const s = own.map(sp), i0 = Math.floor(Math.min(...s.map((x) => x[0])) / 8) * 8, i1 = Math.ceil((Math.max(...s.map((x) => x[1])) + 1) / 8) * 8; cut = list.length - list.slice(i0, i1).length; list = list.slice(i0, i1); }
    const nm = own.map((r) => r.ap); let px = nm.length > 1 ? nm.reduce((a, s) => { let i = 0; while (i < a.length && a[i] === s[i]) i++; return a.slice(0, i); }) : ""; px = px.replace(/\d+$/, "");
    const rows = [], bars = own.map((r) => ({ r, s: sp(r) })).sort((a, c) => a.s[0] - c.s[0] || c.s[1] - a.s[1] || String(a.r.ap).localeCompare(c.r.ap, undefined, { numeric: true })).map((x) => { let i = rows.findIndex((e) => e < x.s[0]); if (i < 0) i = rows.push(-1) - 1; rows[i] = x.s[1]; return Object.assign(x, { row: i }); });
    return '<div class="kpw"><div class="kp" style="grid-template-columns:repeat(' + list.length + ",minmax(" + (g24 ? 20 : 26) + 'px,1fr))">' + list.map((c, i) => '<span class="num' + (own.some((r) => r.ch === c) ? " u" : "") + '" style="grid-column:' + (i + 1) + ';grid-row:1">' + (g24 && (c < 1 || c > 13) ? "" : c) + "</span>").join("")
      + bars.map((x) => { const r = x.r, short = r.ap.slice(px.length) || r.ap, u = r.util.all == null ? null : Math.round(r.util.all), k = r.apId + ":" + b, wide = x.s[1] - x.s[0] >= 3; return '<div class="kpb tap' + (sel === k ? " on" : "") + '" style="grid-column:' + (x.s[0] + 1) + "/" + (x.s[1] + 2) + ";grid-row:" + (x.row + 2) + '" onclick="setUi(\'rad\',\'' + (sel === k ? "" : esc(k)) + '\')"><b>' + esc(wide && !phone() ? r.ap : short) + "</b>" + (wide && u != null ? '<em class="num">' + u + " %</em>" : "") + '<i><u style="width:' + (u || 0) + "%;background:" + utilCol(u || 0) + '"></u></i></div>'; }).join("") + "</div></div>" + (cut ? '<div class="note" style="margin-top:4px">' + cut + " weitere Kanäle im 6-GHz-Band ohne eigenes Funkmodul.</div>" : "");
  }
  const ovlap = (a, r) => a !== r && !a.off && a.band === r.band && a.ch && (r.band === "24" ? Math.abs(a.ch - r.ch) < 5 : covered(a.band, a.ch, a.width).some((c) => covered(r.band, r.ch, r.width).includes(c)));
  function radDet(k, radios) {
    const r = radios.find((x) => x.apId + ":" + x.band === k); if (!r) return ""; const cv = r.band === "24" ? [r.ch] : covered(r.band, r.ch, r.width), o = radios.filter((a) => ovlap(a, r));
    return '<div class="apd">' + kv([["Access Point", '<span class="link"' + G({ view: "device", id: r.apId, title: r.ap, ui: { tab: "rf", band: r.band } }) + ">" + esc(r.ap) + " ›</span>"], ["Kanal", r.ch + " · " + (r.width || 20) + " MHz"], ["Belegte Kanäle", cv.length > 1 ? cv.join(", ") : ""], ["Sendeleistung", r.power != null ? dBm(r.power) : ""], ["Rauschpegel", r.noise != null ? r.noise + " dBm" : ""], ["Clients", nf(r.clients)], ["Auslastung", r.util.all != null ? utilBar(r.util) : ""], ["Teilt Kanäle mit", o.length ? esc(o.map((x) => x.ap + " (" + x.ch + ")").join(", ")) : "keinem eigenen Access Point"]].filter((x) => x[1])) + "</div>";
  }
  window.rfTab = (t) => { const v = stack[stack.length - 1]; if (!v || v.id === t) return; v.id = t; v.data = null; renderTop(); reloadTop(); };
  // Auslastung im Verlauf: je Funkmodul eine Zeile, je Spalte ein Zeitabschnitt mit dem höchsten Wert
  function heatRows(l, r) {
    const N = phone() ? 24 : 48, w = (r.t1 - r.t0) / N, col = (v) => (v >= 70 ? "var(--crit)" : v >= 50 ? "var(--warn)" : "var(--acc)");
    return l.map((x) => { const c = Array(N).fill(null); x.pts.forEach((p) => { if (p[1] == null || p[0] < r.t0 || p[0] > r.t1) return; const i = Math.min(N - 1, Math.floor((p[0] - r.t0) / w)); c[i] = c[i] == null ? p[1] : Math.max(c[i], p[1]); }); const have = c.filter((v) => v != null), pk = have.length ? Math.max(...have) : null;
      return { pk, h: '<div class="hm tap"' + G({ view: "device", id: x.apId, title: x.ap, ui: { tab: "rf", band: x.band } }) + '><span class="n">' + bandSq(x.band) + esc(x.ap) + '</span><div class="c">' + c.map((v) => (v == null ? "<i></i>" : '<i style="background:' + col(v) + ";opacity:" + (v >= 50 ? 0.9 : 0.12 + (v / 50) * 0.68).toFixed(2) + '"></i>')).join("") + '</div><span class="num p">' + (pk == null ? "–" : pk + " %") + "</span></div>" }; }).sort((a, b) => (b.pk == null ? -1 : b.pk) - (a.pk == null ? -1 : a.pk)).map((x) => x.h).join("");
  }
  const midTicks = (t0, t1, px) => { if (t1 - t0 <= 2 * 864e5) return null; const l = [], d = new Date(t0); d.setHours(24, 0, 0, 0); while (d.getTime() < t1) { l.push(d.getTime()); d.setDate(d.getDate() + 1); } const k = Math.max(1, Math.ceil((l.length * 46) / px)); return l.filter((_, i) => (l.length - 1 - i) % k === 0); };
  const heatAxis = (r) => { const s = r.t1 - r.t0, l = midTicks(r.t0, r.t1, phone() ? 180 : 700) || [0, 1, 2, 3].map((i) => r.t0 + (s * i) / 4); return '<div class="hm ax"><span class="n"></span><div class="c">' + l.map((t) => '<b style="left:' + (((t - r.t0) / s) * 100).toFixed(1) + '%">' + tsTick(t, s) + "</b>").join("") + '</div><span class="p">max</span></div>'; };
  function apTrend(d, bf) {
    const r = range(), t = d.uh; if (!t || (!t.list.length && !t.err)) return ""; const l = t.list.filter((x) => !bf || x.band === bf);
    return '<div class="card"><h2>Kanalauslastung im Verlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + rangeBar(lastHourPresets()) + (t.err ? '<div class="empty">Verlauf nicht verfügbar: ' + esc(t.err) + "</div>" : legendOf(l.map((x) => [BAND[x.band][0], BAND[x.band][1]])) + tsChart({ h: 190, t0: r.t0, t1: r.t1, pl: 46, zoom: 1, yMin: 0, yMax: 100, fmt: (v) => Math.round(v) + " %", refs: [{ v: 70, col: "var(--crit)" }], series: l.map((x) => ({ name: BAND[x.band][0], col: BAND[x.band][1], pts: x.pts })) })) + "</div>";
  }

  // letzter bekannter Stand je Funkmodul, auch wenn im Zeitraum nichts passiert ist
  const airState = (l) => (!l.length ? "" : '<div class="card"><h2>Stand je Funkmodul <span class="sub">rechts die letzte bekannte Änderung</span></h2>' + l.map((s, i) => {
    const c = s.chg, id = "as" + i;
    return '<div class="item tap" data-exp="' + id + '">' + bandSq(s.band) + '<div class="tx"><div class="tt">' + esc(s.ap) + " · " + bandTxt(s.band) + '</div><div class="dd">' + esc(["Kanal " + (s.ch || "–"), s.w ? s.w + " MHz" : "", s.dbm != null ? dBm(s.dbm) : ""].filter(Boolean).join(" · ")) + '</div></div><div class="tm">' + (c ? dt(c.t) + "<br>" + ago(c.t) : s.t0 ? (s.n > 1 ? "unverändert seit<br>" + dt(s.t0) : dt(s.t0) + "<br>" + ago(s.t0)) : "keine bekannt") + '</div></div><div class="exp" id="' + id + '">'
      + kv([["Letzte Änderung", c ? esc(airWhat(c)) : s.n ? "Kanalplan übernommen. Welcher Kanal davor lief, ist nicht bekannt." : ""], ["Zeit", c ? dt(c.t) : ""], ["Anlass", c ? AIRK[c.kind][0] : ""], ["Grund laut Central", c ? airWhy(c.reason) : ""], ["AirMatch-Einträge", s.n ? nf(s.n) : ""], ["Ältester Eintrag", s.t0 ? dt(s.t0) : ""], ["Neuester Eintrag", s.t1 ? dt(s.t1) : ""], ["Kanal laut AirMatch vom", s.ct ? dt(s.ct) + (s.cr ? "<br>" + airWhy(s.cr) : "") : ""], ["Leistung laut AirMatch vom", s.pt ? dt(s.pt) + (s.pr ? "<br>" + airWhy(s.pr) : "") : ""]].filter((x) => x[1])) + "</div>"; }).join("") + "</div>");

  // ---------- Datenverkehr im Verlauf ----------
  const fmtR = (v) => { const u = ["bit/s", "kbit/s", "Mbit/s", "Gbit/s"]; let i = 0; while (v >= 999.5 && i < 3) { v /= 1000; i++; } return v.toLocaleString(LOC, { maximumFractionDigits: v >= 100 || !i ? 0 : 1 }) + " " + u[i]; };
  const ERRN = [[/disc|drop/i, "Verworfen"], [/crc/i, "CRC-Fehler"], [/runt/i, "Zu kurze Frames"], [/giant/i, "Zu lange Frames"], [/colli/i, "Kollisionen"], [/err/i, "Fehler"]];
  const errN = (k) => ERRN.find((x) => x[0].test(k))[1] + (/^(tx|out)/i.test(k) ? " (TX)" : /^(rx|in)/i.test(k) ? " (RX)" : "");
  function trafCard(t, r, o) {
    if (!t) return ""; o = o || {}; const inZ = (l) => l.filter((p) => p[0] >= r.t0 && p[0] <= r.t1);
    let h = '<div class="card"><h2>Datenverkehr <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + (o.nobar ? "" : rangeBar(lastHourPresets()));
    if (!t.pts) return h + '<div class="empty">Verlauf nicht verfügbar: ' + esc(t.msg || "") + "</div></div>";
    const tried = t.tried && t.tried.length ? '<div class="item tap" data-exp="trfTry"><div class="tx"><div class="tt">Was Central zum Port-Verlauf meldet</div></div><div class="tm">›</div></div><div class="exp" id="trfTry">' + t.tried.map((x) => '<div class="item"><div class="tx"><div class="tt" style="white-space:normal;overflow-wrap:anywhere">' + esc(x[0]) + '</div><div class="dd" style="white-space:normal">' + esc(x[1]) + "</div></div></div>").join("") + "</div>" : "";
    const no = t.all === false ? "Central hat für diesen Switch keine Messwerte je Port." : "Central liefert für diesen Port keine Messwerte.", apL = () => '<span class="link"' + G({ view: "device", id: t.viaId, title: t.via }) + ">" + esc(t.via) + "</span>";
    if (t.src === "none") return h + '<div class="empty">' + no + "</div>" + tried + "</div>";
    if (t.src === "apport") h += '<div class="note" style="margin:0 0 8px">' + no + " Gemessen wird deshalb am anderen Ende der Leitung: " + apL() + ", Port <span>" + esc(t.apPort) + "</span>. Gesendet und empfangen sind aus Sicht des Switches angegeben.</div>";
    if (t.src === "ap") h += '<div class="note" style="margin:0 0 8px">' + no + " Gezeigt wird der Verkehr der WLAN-Clients am angeschlossenen Access Point " + apL() + ".</div>";
    if (t.src === "cli") h += '<div class="note" style="margin:0 0 8px">' + no + ' Gezeigt wird der Verkehr der LAN-Clients an diesem Port.</div>';
    const l = inZ(t.pts), sum = (i) => l.reduce((a, p) => a + (p[i] || 0), 0), rate = (b) => (b == null ? null : (b * 8000) / t.step), tx = sum(1), rx = sum(2);
    if (!l.length) return h + '<div class="empty">Kein Datenverkehr im Zeitraum.</div>' + tried + "</div>";
    const pk = l.reduce((a, p) => { const m = Math.max(p[1] || 0, p[2] || 0); return !a || m > a.m ? { m, t: p[0] } : a; }, null), ld = o.speed && pk && /port$/.test(t.src) ? (rate(pk.m) / (o.speed * 1e6)) * 100 : null;
    if (tx || rx) h += '<div class="facts" style="margin-bottom:10px">' + fact("Gesendet (TX)", nB(tx)) + fact("Empfangen (RX)", nB(rx)) + fact("Spitze", pk && pk.m ? fmtR(rate(pk.m)) + '<div class="fsub">' + tsFull(pk.t, spanMs()) + (ld != null ? " · " + (ld < 1 ? "unter 1" : Math.round(ld)) + " % der Leitung" : "") + "</div>" : "–") + "</div>";
    if (!tx && !rx) h += '<div class="empty">Kein Datenverkehr im Zeitraum.</div>';
    else h += legendOf([["Gesendet (TX)", "var(--acc)"], ["Empfangen (RX)", BAND["5"][1]]]) + tsChart({ h: 180, t0: r.t0, t1: r.t1, pl: 76, zoom: 1, yMin: 0, fmt: fmtR, series: [["Gesendet (TX)", "var(--acc)", 1], ["Empfangen (RX)", BAND["5"][1], 2]].map((s) => ({ name: s[0], col: s[1], area: 1, pts: gap(t.pts.map((p) => [p[0], rate(p[s[2]])]), t.step) })) }) + '<div class="note" style="margin-top:4px">Mittlere Datenrate je Abschnitt von ' + (t.step >= 36e5 ? Math.round(t.step / 36e5) + " h" : Math.round(t.step / 6e4) + " min") + ". Kurze Spitzen können höher liegen.</div>";
    if (t.src === "port" && t.hasErr) {
      const e = Object.keys(t.err).map((k) => ({ n: errN(k), l: inZ(t.err[k]) })).map((x) => Object.assign(x, { s: x.l.reduce((a, p) => a + p[1], 0) })).filter((x) => x.s);
      h += '<div class="sec">Fehler und verworfene Pakete</div>' + (e.length ? '<div class="facts" style="margin-bottom:8px">' + e.map((x) => fact(x.n, '<span style="color:var(--badT)">' + nf(x.s) + "</span>")).join("") + "</div>" + tsChart({ h: 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: [], marks: [].concat(...e.map((x) => x.l.map((p) => ({ t: p[0], col: "var(--crit)", label: x.n, sub: nf(p[1]) })))) }) : '<div class="kvl"><span class="dot g"></span> keine im Zeitraum</div>');
    }
    return h + tried + "</div>";
  }
  const gap = (l, step) => { const o = []; l.forEach((p, i) => { if (i && p[0] - l[i - 1][0] > step * 2.5) o.push([l[i - 1][0] + step, null]); o.push(p); }); return o; };   // Lücken bleiben Lücken
  // ---------- Suche über alle Sites ----------
  const GK = { site: "Sites", ap: "Access Points", switch: "Switches", gateway: "Gateways", bridge: "5G Bridges", client: "Clients" };
  // Feld und Treffer liegen über der Übersicht, Detailseiten schieben sich darüber: „Zurück“ führt wieder zu den Treffern
  const GS = { ui: {}, hits: null, info: null, open: false };
  function gPlace() {   // rechte Kante = Lupe, nach links so breit wie möglich, höchstens 460 px; die Treffer enden über der Tastatur
    const b = document.querySelector("#overview .gsb").getBoundingClientRect(), x = $("gBox"), p = $("gPan"), vv = window.visualViewport, m = innerWidth <= 600 ? 12 : 18, r = innerWidth - b.right, w = Math.min(460, b.right - m);
    x.style.top = b.top + "px"; x.style.right = p.style.right = r + "px"; x.style.height = b.height + "px"; x.style.width = (GS.open ? w : b.width) + "px";
    p.style.top = b.bottom + 8 + "px"; p.style.width = w + "px"; p.style.maxHeight = Math.max(140, (vv ? vv.height + vv.offsetTop : innerHeight) - b.bottom - 20) + "px";
  }
  // Der Cursor muss im selben Antippen ins Feld, sonst öffnet iOS die Tastatur nicht
  window.openSearch = () => {
    if (GS.open) return $("gQ").focus();
    const x = $("gBox"); GS.ui = {}; GS.hits = null; $("gQ").value = ""; clearTimeout(GS.t); gPlace(); x.style.display = "flex"; $("gBack").style.display = "block"; x.getBoundingClientRect();
    GS.open = true; x.classList.add("in"); gPlace(); $("gQ").focus({ preventScroll: true }); gDraw(); send("find", { q: "" });
  };
  window.closeSearch = () => {
    if (!GS.open) return; GS.open = false; clearTimeout(window._gt); $("gQ").blur(); $("gBack").style.display = "none"; $("gBox").classList.remove("in"); gPlace(); gDraw();
    GS.t = setTimeout(() => { if (!GS.open) $("gBox").style.display = "none"; }, 240);
  };
  ["resize", "scroll"].forEach((e) => { if (window.visualViewport) visualViewport.addEventListener(e, () => { if (GS.open) gPlace(); }); }); addEventListener("resize", () => { if (GS.open) gPlace(); });
  window.gType = (q, now) => { GS.ui.q = q; GS.ui.more = ""; clearTimeout(window._gt); if (!q.trim()) { GS.hits = null; gDraw(); return; } if (!GS.hits) gDraw(); window._gt = setTimeout(() => send("find", { q }), now ? 0 : 200); };
  window.gClear = () => { const i = $("gQ"); if (!i.value) return closeSearch(); i.value = ""; gType(""); i.focus(); };   // ✕: erst leeren, dann schließen
  window.showHits = (r) => { GS.info = r; if (!GS.open) return; if ((GS.ui.q || "") === r.q) GS.hits = r.q.trim() ? r : null; gDraw(); };
  window.gMore = (k) => { GS.ui.more = k; gDraw(); };
  window.gOpen = (i) => {
    const h = GS.hits.hits[i], view = h.k === "client" ? "client" : "device", o = { view, id: h.id, title: h.name }; $("gQ").blur(); if (h.k === "site" || !h.cur) closeSearch();
    if (h.k === "site") return send("setsite", { id: h.id });
    if (h.cur) return go(o); send("hit", Object.assign({ sid: h.sid }, { v: o }));
  };
  window.gEnter = () => { const h = GS.hits; if (h && h.hits.length === 1) gOpen(0); else $("gQ").blur(); };
  function gDraw() {
    const b = $("gRes"), v = GS, r = v.hits; let h = ""; $("gPan").style.display = v.open && (v.ui.q || "").trim() ? "block" : "none"; if (!v.open) return;
    if (!r) { b.innerHTML = (v.ui.q || "").trim() ? '<div class="loading">Wird gesucht …</div>' : ""; return; }
    if (!r.ready && !r.fail) h += '<div class="note">Bisher nur an dieser Site gesucht, die übrigen Sites werden geladen …</div>';
    if (r.part) h += '<div class="note"><span class="dot w"></span> <span>Nicht vollständig geladen:</span> ' + esc(r.part) + "</div>";
    if (!r.hits.length) h += r.ready || r.fail ? '<div class="card"><div class="empty">Nichts gefunden.</div></div>' : "";
    Object.keys(GK).forEach((k) => {
      const l = r.hits.map((x, i) => [x, i]).filter(([x]) => x.k === k); if (!l.length) return; const MAX = v.ui.more === k ? 999 : 6, n = r.n[k] || l.length;
      h += '<div class="card"><h2>' + GK[k] + ' <span class="sub">' + nf(n) + "</span></h2>" + l.slice(0, MAX).map(([x, i]) => {
        const d = k === "site" ? [x.note ? esc(x.note) : "", x.devs != null ? "<span>" + vCnt(x.devs, "Gerät", "Geräte") + "</span>" : ""] : k === "client" ? [x.wired ? "LAN" : esc(x.ssid || "WLAN"), x.on ? "" : "nicht verbunden", x.sw ? esc(x.sw) : "", x.ip ? esc(x.ip) : "", x.mac !== x.name ? esc(x.mac) : ""] : [esc(x.model || ""), x.on ? "" : "offline", x.ip ? esc(x.ip) : "", x.serial ? esc(x.serial) : ""];
        return '<div class="item tap" onclick="gOpen(' + i + ')"><span class="dot ' + (x.on == null ? "n" : x.on ? "g" : k === "client" ? "n" : "c") + '"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + d.filter(Boolean).map((y) => "<span>" + y + "</span>").join(" · ") + "</div></div>" + (k !== "site" && x.site ? '<div class="tm gs' + (x.cur ? "" : " ot") + '">' + esc(x.site) + "</div>" : "") + "</div>"; }).join("")
        + (l.length > MAX ? '<div class="item tap" onclick="gMore(\'' + k + '\')"><span class="link">Weitere zeigen</span></div>' : n > l.length ? '<div class="note">Nur die ersten ' + l.length + " Treffer. Ein genauerer Suchtext hilft.</div>" : "") + "</div>";
    });
    if (r.hits.some((x) => !x.cur && x.k !== "site")) h += '<div class="note">Blau = andere Site. Antippen wechselt das Dashboard dorthin und öffnet den Treffer.</div>';
    if (r.ready && r.sites > 1) h += '<div class="note">über alle ' + r.sites + " Sites</div>";
    b.innerHTML = h;
  }
  // ---------- Was hat sich geändert ----------
  const CK = { off: ["offline", "Jetzt offline", "c"], gone: ["nicht mehr da", "Nicht mehr an dieser Site", "w"], on: ["wieder online", "Wieder online", "g"], neu: ["neu", "Neue Geräte", "g"], upl: ["× Uplink", "Anderer Uplink", "w"], ver: ["× Firmware", "Andere Firmware", "n"], boot: ["× Neustart", "Neu gestartet", "w"], ser: ["× Seriennummer", "Andere Seriennummer", "w"], name: ["× Name", "Umbenannt", "n"] };
  const cWhen = (t) => new Date(t).toLocaleString(LOC, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  window.setChg = (c) => {
    const b = $("chg"); if (!b) return; if (D) D.chg = c; b.style.display = c ? "flex" : "none"; if (!c) { b.innerHTML = ""; return; }
    const l = Object.keys(CK).filter((k) => c.n[k]);
    b.innerHTML = '<div class="tap cgo"' + G({ view: "changes", title: "Was hat sich geändert" }) + "><b><span>Geändert seit</span> " + cWhen(c.t) + '</b><span class="cgl">' + l.map((k) => '<span class="cgi"><span class="dot ' + CK[k][2] + '"></span><span>' + c.n[k] + (CK[k][0][0] === "×" ? "" : " ") + CK[k][0] + "</span></span>").join("") + '</span></div><button class="chip" onclick="cSeen()" aria-label="Als gesehen markieren">✕</button>';
  };
  window.cSeen = () => { setChg(null); send("chgseen"); if (topV() && topV().view === "changes") home(); };
  window.cMore = (k) => { topV().ui["m" + k] = 1; renderTop(); };
  // ---------- Firmware ----------
  const FK = { fail: ["Update fehlgeschlagen", "c"], sec: ["Sicherheit", "c"], bug: ["Fehlerbehebung", "w"], upd: ["Update empfohlen", "w"], feat: ["Verbesserung", "w"], run: ["Update läuft", "n"], na: ["keine Angabe", "n"], ok: ["aktuell", "g"] }, FT = { ap: "Access Points", switch: "Switches", gateway: "Gateways", bridge: "5G Bridges" };
  const fwSub = (f, kurz) => (!f ? "" : f.upd || f.fail ? (f.upd ? '<span>' + (kurz ? vCnt(f.upd, "Update", "Updates") : vCnt(f.upd, "Firmware-Update", "Firmware-Updates")) + "</span>" : "") + (f.upd && f.fail ? ", " : "") + (f.fail ? "<span>" + f.fail + " fehlgeschlagen</span>" : "") : f.run ? "<span>" + vCnt(f.run, "Update läuft", "Updates laufen") + "</span>" : f.ok ? "<span>Firmware aktuell</span>" : "");
  // AOS-CX-Versionen beginnen mit 10, AOS-S mit 15 oder 16. Der Feature Navigator nimmt im Link weder Modell noch Version an.
  const fwCx = (m, v) => !/^[a-z]*[._-]?1[56]\./i.test(v || "") && (/cx/i.test(m || "") || /^[a-z]*[._-]?10\./i.test(v || ""));
  window.fwNav = () => Q.push({ type: "url", u: "https://feature-navigator.arubanetworking.hpe.com/wired" });
  window.setFw = (f) => { if (!D) return; D.fw = f; drawDevs(D); };
  window.fwOpen = (k) => { const u = topV().ui; u.open = u.open === k ? "" : k; renderTop(); };
  // ---------- Port-Authentifizierung ----------
  const AK = { b: ["802.1X + MAC-Auth", "802.1X und MAC-Auth"], x: ["802.1X", "Nur 802.1X"], m: ["MAC-Auth", "Nur MAC-Auth"], w: ["Web-Auth", "Nur Web-Auth"], p: ["nicht eingeschaltet", "Vorbereitet, nicht eingeschaltet"], n: ["ohne", "Ohne Authentifizierung"], u: ["unbekannt", "Nicht sicher bekannt"], k: ["Uplinks und Switch-Links", "Uplinks und Switch-Links"], s: ["Stack-Verbindung", "Verbindungen im Stack (VSF)"] };
  const aCls = (p) => (p.v ? "s" : p.k && /[npu]/.test(p.a) ? "k" : p.a);   // ein Uplink ohne Authentifizierung ist kein Befund
  const aTxt = (p) => '<span>' + AK[p.a][0] + "</span>";
  const aCell = (swi, sel) => (p) => { if (!p) return '<i class="no"></i>'; const c = aCls(p); return '<i class="tap a' + c + (c === "n" && p.up ? " act" : "") + (sel === p.id ? " psel" : "") + '" onclick="aSel(' + swi + ",'" + esc(p.id) + '\')">' + ({ x: "X", m: "M", u: "?", p: "!", s: "S" }[c] || (c === "k" ? PICO.up : "")) + "</i>"; };
  // Buchse der großen Frontansicht: Leuchte = Link, Farbfeld = Authentifizierung
  const aJack = (i, l, sel) => {
    const by = {}; l.forEach((p) => (by[p.id] = p));
    return { click: (p) => "aSel(" + i + ",'" + esc(p.id) + "')", cls: (p) => (p.dis ? " dis" : p.up ? " up" : ""), inner: (p) => { const c = aCls(p); return '<b class="a' + c + (c === "n" && p.up ? " act" : "") + '">' + ({ x: "X", m: "M", u: "?", p: "!", w: "W", s: "S" }[c] || (c === "k" ? PICO.up : "")) + "</b>"; },
      head: (f, m) => '<div class="chh"><b>Mitglied ' + esc(f) + '</b><span class="chs"><span>' + m.filter((p) => p.up).length + " von " + m.length + ' aktiv</span></span><span class="acs">' + aSum(m) + "</span></div>" };
  };
  const aSw = (c) => '<i class="asw a' + c + '">' + ({ x: "X", m: "M", u: "?", p: "!", s: "S" }[c] || (c === "k" ? PICO.up : "")) + "</i>";
  const aSum = (l) => { const c = {}; l.forEach((p) => { const k = aCls(p); c[k] = (c[k] || 0) + 1; }); return ["b", "x", "m", "w", "p", "n", "u", "k", "s"].map((k) => (c[k] ? '<span class="acn">' + aSw(k) + "<span>" + c[k] + "</span></span>" : "")).join(""); };
  window.aSel = (i, p) => { const v = topV(), k = v.data.list[i].id + "|" + p; v.ui.sel = v.ui.sel === k ? "" : k; const q = () => [...document.querySelectorAll("#dBody .acd .face")], x = q().map((e) => e.scrollLeft); renderTopPub(); q().forEach((e, j) => (e.scrollLeft = x[j] || 0)); };   // seitlich gescrollte Gehäuse bleiben stehen
  window.aDg = (o) => { topV().ui.dg = o ? 1 : 0; };
  window.aOne = (i) => { const v = topV(); v.ui.sw = v.data.list[i].id; renderTopPub(); $("dBody").scrollTop = 0; };
  window.showAuth = (d) => { const v = stack.find((x) => x.view === "auth"); if (!v || !v.data) return; v.data = d; if (v === topV()) renderTopPub(); };
  const aDet = (x, p) => '<div class="apd"><div class="sec" style="margin-top:0">Port ' + esc(p.id) + kI(aKn(x, p)) + '</div><div class="kvw">' + kv([
    ["Methode", aTxt(p) + (p.a === "p" ? ' <span class="muted">Server sind eingetragen, aber weder 802.1X noch MAC-Auth ist eingeschaltet.</span>' : p.off ? ' <span class="muted">Der Port hat eigene Einstellungen, darin ist weder 802.1X noch MAC-Auth eingeschaltet.</span>' : p.ref ? ' <span class="muted">Port verweist auf ein Profil oder einen Schalter, der nicht lesbar ist.</span>' : p.why === "l" ? ' <span class="muted">Dieser Port fehlt in der Port-Konfiguration von Central.</span>' : p.why === "d" ? ' <span class="muted">Die Beschreibung nennt eine Authentifizierung, die Port-Konfiguration in Central nicht.</span>' : p.why === "h" ? ' <span class="muted">Central ordnet dem Port kein Port-Profil zu, andere Angaben passen aber zu einem.</span>' : p.a === "u" ? ' <span class="muted">In Central ist nichts hinterlegt.</span>' : "")], p.hint ? [p.off ? "Weicht ab vom Port-Profil" : "Vermutetes Port-Profil", esc(p.hint.prof) + (p.hint.x || p.hint.m ? " · <span>" + AK[p.hint.x && p.hint.m ? "b" : p.hint.x ? "x" : "m"][0] + "</span>" : "")] : null,
    p.sg ? ["Server 802.1X", esc(p.sg)] : null, p.mg ? ["Server MAC-Auth", esc(p.mg)] : null, p.cl ? ["Cloud-Auth", "aktiv"] : null, p.lim ? ["Client-Limit", String(p.lim)] : null,
    p.prof ? ["Port-Profil", esc(p.prof)] : null, p.a === "u" && p.cfg ? ["In Central hinterlegt", "<span>" + { l: "Port nicht eingetragen", o: "Authentifizierung am Port ausdrücklich aus", e: "Port eingetragen, ohne Angabe zur Authentifizierung" }[p.cfg.s] + "</span>"] : null, p.via ? ["Interface-Profil", esc(p.via.prof)] : null, p.aaa ? ["AAA-Profil", esc(p.aaa)] : null, p.v ? ["Art", "Verbindung zwischen Stack-Mitgliedern (VSF)"] : p.k ? ["Art", p.ku ? "Uplink" : "Verbindung zu einem anderen Switch"] : null, p.up == null ? null : ["Status", p.dis ? "deaktiviert" : p.up ? "aktiv" : "inaktiv"], p.cli ? ["Verbundene Clients", p.cli.n + (p.cli.prof ? " · <span>Rolle</span> " + esc(p.cli.prof) : "")] : null, p.nb ? ["LLDP-Nachbar", esc(p.nb)] : null, p.desc ? ["Beschreibung am Switch", esc(p.desc)] : null].filter(Boolean)) + "</div>" + ((p.a === "u" || p.off) && p.cfg && p.cfg.k ? '<details class="adg"' + (topV().ui.dg ? " open" : "") + ' ontoggle="aDg(this.open)"><summary>Rohangaben aus Central</summary>' + (p.cfg.raw || []).map((r) => "<div><code>" + esc(r.k) + "</code> = <b>" + esc(r.prof || r.v) + "</b></div>").join("") + (p.cfg.cmp ? '<div><span>Vergleichsport</span> ' + esc(p.cfg.cmp.p) + ": <span>nur dort</span> <code>" + esc(p.cfg.cmp.da || "–") + "</code>, <span>nur hier</span> <code>" + esc(p.cfg.cmp.hier || "–") + "</code></div>" : "") + "<div><span>Felder:</span> <code>" + esc(p.cfg.k) + "</code></div></details>" : "") + '<div style="margin-top:10px"><button class="chip"' + G({ view: "port", id: x.id + "|" + p.id, title: "Port " + p.id }) + ">Port öffnen ›</button></div></div>";
  // Erklärungen zu einem Problem: aus den bekannten Themen (src k) oder in Central am Alarm hinterlegt (src c). kI = Symbol zum Antippen, kCard = ausgeschrieben
  const kRow = (x) => { const S = { def: "in Central zurückgestellt", clr: "in Central erledigt" }, day = (t) => new Date(t).toLocaleString(LOC, { dateStyle: "short", timeStyle: "short" });
    return '<div class="kne"><b>' + esc(x.t) + "</b>" + (x.src === "c"
      ? (x.note ? "<p>" + esc(x.note) + "</p>" : "") + (x.rsn ? '<div class="fsub"><span>Grund:</span> <span>' + esc(x.rsn) + "</span></div>" : "") + '<div class="fsub">' + [x.st ? "<span>" + S[x.st] + "</span>" + (x.st === "clr" ? " " + day(x.at) : x.until ? " <span>bis</span> " + day(x.until) : "") : "<span>Notiz aus Central</span>", x.user ? "<span>bearbeitet von</span> " + esc(x.user) : ""].filter(Boolean).join(" · ") + "</div>"
      : "<p>" + (x.c ? esc(x.c) : "<span>Bekannt, ohne Kommentar</span>") + '</p><div class="fsub">' + (x.st === "due" ? '<span class="ivw">Review fällig seit</span> ' : "<span>Review am</span> ") + ivDay(x.r) + (x.st === "more" ? ' · <span class="ivw">' + esc(x.why) + "</span>" : "") + "</div>") + "</div>"; };
  const kL = (l) => [].concat(l || []).filter(Boolean);
  const kI = (l) => { l = kL(l); return l.length ? '<button class="kni' + (l.some((x) => /due|more/.test(x.st)) ? " due" : "") + '" aria-label="Erklärung anzeigen" data-kn="' + esc(JSON.stringify(l)) + '" onclick="event.stopPropagation();kPop(this)">i</button>' : ""; };
  const kCard = (l) => (kL(l).length ? '<div class="card"><h2>Erklärung</h2>' + kL(l).map(kRow).join("") + "</div>" : "");
  window.kPop = (e) => { const p = $("knP"); p.innerHTML = '<div class="knb" onclick="event.stopPropagation()">' + JSON.parse(e.dataset.kn).map(kRow).join("") + '<button class="btn" onclick="document.getElementById(\'knP\').classList.remove(\'on\')">Schließen</button></div>'; p.classList.add("on"); };
  const aKn = (x, p) => { const c = aCls(p); return !x.kn ? null : c === "n" && p.up ? x.kn.n : c === "p" ? x.kn.p : null; };
  const toneDot = (t) => (t === "bad" ? "c" : t === "good" ? "g" : "n");
  const sevC = { critical: "c", warn: "w", info: "n" }, sevT = { critical: "Kritisch", warn: "Warnung", info: "Info" };
  const BRK = { isProvisioned: "In Central eingerichtet", deviceFunction: "Gerätefunktion", partNumber: "Teilenummer", deployment: "Betriebsart", configStatus: "Konfiguration", firmwareUpgradeStatus: "Firmware-Update", notes: "Notiz", ipv6: "IPv6-Adresse", tier: "Abonnement" };
  const typeT = { ap: "Access Point", switch: "Switch", gateway: "Gateway", bridge: "5G Bridge" };
  const bar = (v, col) => '<div class="track"><b style="width:' + Math.max(2, Math.min(100, v)) + "%;background:" + col + '"></b></div>';
  function fact(l, v, go) { return '<div class="fact' + (go ? " tap" : "") + '"' + (go ? " data-go='" + esc(JSON.stringify(go)) + "'" : "") + '><div class="l">' + esc(l) + '</div><div class="v">' + (v == null || v === "" ? "–" : v) + "</div></div>"; }
  function kv(pairs) { return '<div class="kv">' + pairs.filter((p) => p[1] != null && p[1] !== "").map((p) => "<div>" + esc(p[0]) + "</div><div>" + p[1] + "</div>").join("") + "</div>"; }
  function busy(b) { document.querySelectorAll(".rf").forEach((x) => x.classList.toggle("spin", b)); }

  // ---------- Navigation ----------
  const phone = () => window.matchMedia("(max-width:600px)").matches;
  let wasPhone = phone();
  window.addEventListener("resize", () => { if (phone() !== wasPhone) { wasPhone = phone(); renderTop(); } });
  const stack = []; let rid = 0;
  // Gemeinsamer Zeitraum aller Zeit-Ansichten: Spanne (24 h / 7 Tage) und Zoom-Ausschnitt
  const TR = { span: "1d", z: null };
  const TIMEV = { client: 1, device: 1, timeline: 1, port: 1, apps: 1, rf: 1 };
  const spanMs = () => (TR.span === "7d" ? 7 : 1) * 864e5;
  // aktueller Ausschnitt: [T0, T1, t0, t1, z]
  function range() { const T1 = Date.now(), T0 = T1 - spanMs(); let z = TR.z; if (z && (z[1] < T0 || z[0] > T1)) z = null; return { T0, T1, t0: z ? Math.max(T0, z[0]) : T0, t1: z ? Math.min(T1, z[1]) : T1, z }; }
  const spanTxt = () => (TR.span === "7d" ? "7 Tage" : "24 h");
  window.send = (type, extra) => { Q.push(Object.assign({ type }, extra || {})); if (type === "refresh") busy(true); };
  function go(v) {
    v.rid = ++rid; v.data = null; v.ui = v.ui || {}; if (v.span && v.span !== TR.span) { TR.span = v.span; TR.z = null; }
    v.lspan = TR.span; const o = stack[stack.length - 1]; if (o) o._st = $("dBody").scrollTop;
    stack.push(v); $("detail").classList.add("in"); renderTop(); Q.push({ type: "open", view: v.view, id: v.id, rid: v.rid, span: TR.span });
  }
  window.go = go;
  window.back = () => {
    stack.pop(); if (!stack.length) { $("detail").classList.remove("in"); return; }
    const v = stack[stack.length - 1];
    if (TIMEV[v.view] && (v.lspan !== TR.span)) { v.data = null; renderTop(); reloadTop(); } else { renderTop(); if (v.view === "interview") $("dBody").scrollTop = v._st || 0; }   // Zeitraum wurde unterwegs geändert
  };
  window.home = () => { stack.length = 0; $("detail").classList.remove("in"); };
  window.openSettings = () => { const t = stack[stack.length - 1]; if (t && t.view === "settings") return; go({ view: "settings", title: "Einstellungen" }); };
  window.sAct = (a, el) => {   // sofort sichtbar umschalten, dann an das Script
    if (el && el.classList.contains("sw")) { el.classList.toggle("on"); el.setAttribute("aria-checked", el.classList.contains("on")); }
    if (el && el.parentNode && el.parentNode.classList.contains("seg")) { el.parentNode.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === el)); }
    send("setact", { a });
  };
  // Einstellungen neu zeichnen, ohne Ladeanzeige (Antwort auf eine Aktion)
  window.setRefresh = (d) => { const v = stack[stack.length - 1]; if (!v || v.view !== "settings") return; v.data = d; const sc = $("dBody").scrollTop; showView(v.rid, d); $("dBody").scrollTop = sc; };
  window.reloadTop = (fresh) => { const v = stack[stack.length - 1]; if (!v) return; v.rid = ++rid; v.lspan = TR.span; busy(true); Q.push({ type: "open", view: v.view, id: v.id, rid: v.rid, span: TR.span, fresh: !!fresh }); };
  window.setZoom = (a, b) => { TR.z = a == null ? null : [Math.round(a), Math.round(b)]; renderTop(); };
  window.setSpan = (sp) => { if (sp === TR.span) return; TR.span = sp; TR.z = null; const v = stack[stack.length - 1]; if (!v) return; v.data = null; renderTop(); reloadTop(); };
  window.viewOpen = () => stack.length > 0;
  window.limited = (r, s) => {   // Central hat gebremst: Fehlendes nach der Pause nachladen, höchstens fünfmal
    const v = stack[stack.length - 1]; if (!v || v.rid !== r || (v.lim = (v.lim || 0) + 1) > 5) return;
    toast("Central bremst gerade. Fehlendes wird in " + s + " s nachgeladen.", "");
    setTimeout(() => { if (stack[stack.length - 1] === v && v.rid === r) reloadTop(); }, s * 1000);
  };
  window.showView = (r, data) => { busy(false); const v = stack.find((x) => x.rid === r); if (!v) return; v.data = data; v.err = null; if (v === stack[stack.length - 1]) renderTop(); };
  window.viewErr = (r, msg) => { busy(false); const v = stack.find((x) => x.rid === r); if (!v) return; v.err = msg; if (v === stack[stack.length - 1]) renderTop(); };
  document.addEventListener("click", (e) => {
    const lk = e.target.closest("[data-url]"); if (lk) { e.stopPropagation(); send("url", { u: lk.getAttribute("data-url") }); return; }
    const ex = e.target.closest("[data-exp]"), el = e.target.closest("[data-go]");
    const fc = e.target.closest(".fact");
    if (fc && !el && !ex) { const vv = fc.querySelector(".v"); if (fc.classList.contains("full") || (vv && vv.scrollWidth > vv.clientWidth + 1)) fc.classList.toggle("full"); return; }
    const toggle = () => { const t = document.getElementById(ex.getAttribute("data-exp")); if (t) t.classList.toggle("open"); };
    if (ex && el && el !== ex && el.contains(ex)) { e.stopPropagation(); toggle(); return; }   // Details-Knopf in einer anspringbaren Zeile
    if (el) { e.stopPropagation(); go(JSON.parse(el.getAttribute("data-go"))); return; }
    if (ex) toggle();
  });
  const G = (o) => " data-go='" + esc(JSON.stringify(o)) + "'";

  function renderTop() {
    const v = stack[stack.length - 1]; if (!v) return;
    const prev = stack.length > 1 ? stack[stack.length - 2].title : "Übersicht";
    $("dBack").innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>' + esc(prev.length > (phone() ? 10 : 18) ? prev.slice(0, phone() ? 9 : 17) + "…" : prev);
    $("dHome").style.display = stack.length > 1 ? "" : "none";
    $("dTitle").textContent = v.title || ""; $("dSub").textContent = v.sub || "";
    const b = $("dBody"), keep = b.scrollTop, same = b.dataset.rid === String(v.rid) || b.dataset.key === v.view + (v.id || "");
    if (v.err) { b.innerHTML = '<div class="card"><h2>Laden fehlgeschlagen</h2><p class="muted" style="margin-bottom:12px">' + esc(v.err) + '</p><div><button class="btn" onclick="reloadTop()">Erneut versuchen</button></div></div>'; return; }
    if (!v.data) { b.innerHTML = '<div class="loading">Wird geladen …</div>'; b.dataset.key = ""; return; }
    TS.length = 0;
    try { b.innerHTML = VIEWS[v.view](v.data, v); } catch (e) { b.innerHTML = '<div class="card"><h2>Darstellungsfehler</h2><p class="muted">' + esc(e.message) + "</p></div>"; }
    b.dataset.key = v.view + (v.id || ""); b.scrollTop = same ? keep : 0;
    if (v.after) v.after();
    drawTs(); updFav();
  }
  // SSIDs je Access Point: Gruppe i oder alle ein- und ausklappen, seitlich verschobene Spalten bleiben stehen
  const smDo = (fn) => { const v = stack[stack.length - 1], w = () => document.querySelector("#dBody .smt .tw"), x = w() ? w().scrollLeft : 0; if (!v || !v.sm) return; v.ui.cl = v.ui.cl || {}; fn(v.ui.cl, v.sm); renderTop(); if (x && w()) { w().scrollLeft = x; w().previousElementSibling.scrollLeft = x; } };
  window.smTog = (i) => smDo((c, g) => { c[g[i]] = c[g[i]] ? 0 : 1; });
  window.smAll = (o) => smDo((c, g) => g.forEach((k) => { c[k] = o; }));
  window.setUi = (k, val) => { const v = stack[stack.length - 1]; v.ui[k] = val; renderTop(); };

  // ---------- Übersicht ----------
  let D = null, nextAt = 0;
  function kpi(label, val, sub, cls, goTo) { return '<div class="kpi' + (goTo ? " tap" : "") + '"' + (goTo ? G(goTo) : "") + '><div class="l' + (goTo ? " chev" : "") + '">' + label + '</div><div class="v num">' + val + '</div><div class="s">' + (cls ? '<span class="dot ' + cls + '"></span>' : "") + sub + "</div></div>"; }
  function devKpi(label, o, t) {
    const goTo = { view: "devices", title: label, ui: { type: t } };
    if (!o.total) return kpi(label, "–", "keine Geräte", "n", goTo);
    const off = o.total - o.on - (o.unk || 0); if (o.unk && !off) return kpi(label, String(o.total), "Status unbekannt", "n", goTo);
    return kpi(label, o.on + "<small> / " + o.total + "</small>", (off ? off + " offline" : "alle online"), off ? (o.on ? "w" : "c") : "g", goTo);
  }
  window.render = (d) => {
    D = d; busy(false); $("oLoading").style.display = "none"; $("oMain").style.display = "flex";
    $("site").textContent = d.site; $("org").textContent = d.org;
    nextAt = Date.now() + d.refresh * 1000; tick();
    const w = $("warn"); w.style.display = d.warn.length ? "block" : "none"; w.textContent = "Teilweise nicht geladen: " + d.warn.join(" · ");
    const ob = $("offbar"), os = d.cacheOff || d.stale;
    ob.style.display = os ? "flex" : "none"; ob.classList.toggle("off", !!d.cacheOff);
    if (os) { const mins = Math.round((Date.now() - os.t) / 60000); ob.innerHTML = '<span class="dot ' + (d.cacheOff ? "w" : "n") + '"></span><span class="lt">' + (d.cacheOff ? "Offline · Stand " : "Stand ") + hm(os.t) + " Uhr (" + (mins < 1 ? "gerade eben" : mins < 120 ? "vor " + mins + " min" : "vor " + Math.round(mins / 60) + " h") + ")" + (d.cacheOff ? " · Keine Verbindung zu Central" : " · wird aktualisiert …") + "</span>"; ob.title = d.cacheOff ? d.cacheOff.err || "" : ""; }
    setLic(d.lic);
    setChg(d.chg || null); FAVK = new Set(d.favKeys || []); updFav();
    const fv = $("favs"), fl = d.favs || [];
    fv.style.display = fl.length ? "flex" : "none";
    fv.innerHTML = fl.map((f) => {
      const sub = f.k === "d" ? (f.tone === "n" ? "nicht gefunden" : !f.on ? "offline · zuletzt " + hm(f.seen) : (f.type === "ap" ? nf(f.clients) + " Clients" + (f.umax >= 0 ? " · max " + f.umax + " %" : "") : "online"))
        : f.on ? [f.ap, f.rssi != null ? f.rssi + " dBm" : f.snr != null ? "SNR " + f.snr + " dB" : ""].filter(Boolean).join(" · ") : f.fail ? "fehlgeschlagen: " + f.fail : "nicht verbunden" + (f.last ? " · zuletzt " + hm(f.last) : "");
      return '<div class="fv tap"' + G({ view: f.k === "d" ? "device" : "client", id: f.id, title: f.name }) + '><span class="st">★</span><span class="dot ' + f.tone + '"></span><div style="min-width:0"><b>' + esc(f.name) + "</b><small>" + esc(sub) + "</small></div></div>";
    }).join("");
    const k = d.kpi, badS = k.sites && k.sites.total - k.sites.ok;
    $("kpis").innerHTML = devKpi("Access Points", k.ap, "ap") + devKpi("Switches", k.sw, "switch") + (!k.gw.total && k.br && k.br.total ? devKpi("5G Bridges", k.br, "bridge") : devKpi("Gateways", k.gw, "gateway"))
      + kpi("Clients", nf(k.wifi), "WLAN" + (k.wired != null ? " · " + nf(k.wired) + " LAN" : ""), "", { view: "clients", title: "Clients" })
      + kpi("Events", d.onboarding.total == null ? "–" : nf(d.onboarding.all), d.onboarding.total == null ? "nicht verfügbar" : '<span id="kEv">' + evTxt(d) + "</span>", d.onboarding.total == null ? "n" : k.fails ? "w" : "g", { view: "timeline", title: "Ereignis-Zeitleiste" })
      + kpi("Offene Alarme", nf(k.alarms), k.alarms == null ? "nicht verfügbar" : k.crit ? k.crit + " kritisch" : k.alarms ? "keine kritischen" : "alles ruhig", k.alarms == null ? "n" : k.crit ? "c" : k.alarms ? "w" : "g", { view: "alarms", title: "Alarme" })
      + kpi("Kanalauslastung", k.rf ? "<small>Ø </small>" + k.rf.avg + "<small> %</small>" : "–", k.rf ? "max " + k.rf.max + " %" : "keine Daten", k.rf ? (k.rf.max >= 70 ? "c" : k.rf.max >= 50 ? "w" : "g") : "n", { view: "rf", title: "Funk" })
      + kpi("Sites OK", k.sites ? k.sites.ok + "<small> / " + k.sites.total + "</small>" : "–", !k.sites ? "nicht verfügbar" : badS ? badS + " mit Problemen" : "alle in Ordnung", !k.sites ? "n" : k.sites.crit ? "c" : badS ? "w" : "g", { view: "sites", title: "Alle Sites" });
    // Alarme
    const al = d.alarms.filter((a) => !a.acked);
    $("oAlSub").textContent = k.alarms == null ? "" : nf(k.alarms) + " offen";
    $("oAl").innerHTML = (k.alarms == null ? '<div class="empty">Alarme nicht verfügbar.</div>' : al.length ? al.map((a) => '<div class="item tap"' + G({ view: "alarms", title: "Alarme", ui: { open: a.id } }) + '><span class="dot ' + sevC[a.sev] + '"></span><div class="tx"><div class="tt">' + esc(a.title) + '</div><div class="dd">' + esc(a.reasons || a.group) + '</div></div>' + kI(a.kn) + '<div class="tm">' + ago(a.t) + "</div></div>").join("") : '<div class="empty"><span class="dot g"></span> Keine offenen Alarme.</div>')
      + (d.offline.length ? '<div class="sec">Offline-Geräte</div>' + d.offline.slice(0, 20).map((x) => '<div class="item' + (x.id ? ' tap"' + G({ view: "device", id: x.id, title: x.name }) : '"') + '><span class="dot c"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + esc([typeT[x.type], x.model].filter(Boolean).join(" · ")) + '</div></div>' + kI(x.kn) + '<div class="tm">' + ago(x.seen) + "</div></div>").join("") : "");
    // Insights: Karte nur, wenn es welche gibt. Sonst nutzt die Zeitleiste den Platz
    const ins = d.ins || [];
    $("oInsC").style.display = ins.length ? "" : "none"; drawApps(d.apps, ins.length);
    $("oInsSub").textContent = nf(d.insN || ins.length);
    $("oIns").innerHTML = ins.map((x) => insItem(x)).join("") + (d.insN > ins.length ? '<div class="item tap"' + G({ view: "insights", title: "Insights" }) + '><div class="tx"><div class="tt link">Alle ' + d.insN + " Insights ›</div></div></div>" : "");
    drawTl(d.tl);
    // Clients
    const tot = d.bands["24"] + d.bands["5"] + d.bands["6"];
    $("oCliSub").textContent = nf(k.wifi) + " verbunden";
    let h = "";
    if (k.wifi == null) h = '<div class="empty">Clients nicht verfügbar.</div>';
    else if (!k.wifi) h = '<div class="empty">Keine WLAN-Clients verbunden.</div>';
    else {
      h = '<div class="sec" style="margin-top:0">Frequenzband</div>';
      if (tot) h += '<div class="stack">' + ["24", "5", "6"].filter((b) => d.bands[b]).map((b) => '<span class="tap" style="flex:' + d.bands[b] + ";background:" + BAND[b][1] + '"' + G({ view: "clients", title: "Clients " + BAND[b][0], ui: { band: b } }) + "></span>").join("") + "</div>";
      h += '<div class="legend">' + ["24", "5", "6"].map((b) => '<span class="tap"' + G({ view: "clients", title: "Clients " + BAND[b][0], ui: { band: b } }) + '><span class="sq" style="background:' + BAND[b][1] + '"></span>' + BAND[b][0] + ' <b class="num">' + d.bands[b] + "</b></span>").join("") + "</div>";
      const sg = [["good", "var(--good)", "gut"], ["fair", "var(--warn)", "mittel"], ["poor", "var(--crit)", "schwach"]], sl = (x) => G({ view: "clients", title: "Signal " + x[2], ui: { sig: x[0] } });
      if (d.sig.good + d.sig.fair + d.sig.poor) h += '<div class="sec">Signalstärke</div><div class="stack">' + sg.filter((x) => d.sig[x[0]]).map((x) => '<span class="tap" style="flex:' + d.sig[x[0]] + ";background:" + x[1] + '"' + sl(x) + "></span>").join("") + '</div><div class="legend">' + sg.map((x) => '<span class="tap"' + sl(x) + '><span class="sq" style="background:' + x[1] + '"></span>' + esc(x[2]) + ' <b class="num">' + d.sig[x[0]] + "</b></span>").join("") + "</div>";
      const rowsOf = (t, l, ui) => { const m = Math.max(1, ...l.map((s) => s.n)); return l.length ? '<div class="sec">' + t + "</div>" + l.map((s) => '<div class="row tap"' + G({ view: "clients", title: s.name, ui: ui(s.name) }) + '><div class="n">' + esc(s.name) + "</div>" + bar((s.n / m) * 100, "var(--acc)") + '<div class="p num">' + s.n + "</div></div>").join("") : ""; };
      h += rowsOf("SSIDs", d.ssids.slice(0, 8), (n) => ({ ssid: n })) + rowsOf("Betriebssysteme", d.oses.slice(0, 6), (n) => ({ q: n }));
    }
    $("oCli").innerHTML = h;
    // Topologie
    drawTopo(d.topo, d.cur);
    drawDevs(d);
    // Onboarding
    const o = d.onboarding;
    if (o.total == null) $("oOnb").innerHTML = '<div class="empty">Client-Events nicht verfügbar.</div>';
    else {
      let s = '<div class="legend"><span><b class="num">' + nf(o.total) + "</b> Client-Events</span><span><b class=\"num\">" + nf(o.fails) + "</b> Fehler</span><span class=\"tap lnk\"" + G({ view: "clients", title: "Clients", ui: { tab: "off" } }) + "><b class=\"num\">" + nf(o.clients) + "</b> betroffene Clients ›</span>" + (o.sample < o.all ? '<span class="muted">(ausgewertet: neueste ' + nf(o.sample) + ")</span>" : "") + "</div>";
      if (!o.top.length) s += '<div class="empty"><span class="dot g"></span> Keine Verbindungsfehler.</div>';
      else {
        const m2 = Math.max(...o.top.map((x) => x.n));
        s += '<div class="sec">Häufigste Fehler</div>' + o.top.map((x) => '<div class="row tap"' + G({ view: "events", title: "Events", ui: { tab: "fail", type: x.type } }) + '><div class="n">' + esc(x.label) + "<i>" + x.c + " Clients</i></div>" + bar((x.n / m2) * 100, "var(--serious)") + '<div class="p num">' + x.n + "</div></div>").join("");
        s += '<div class="sec">Zuletzt</div>' + o.latest.map((e) => '<div class="item' + (e.mac ? " tap" : "") + '"' + (e.mac ? G({ view: "client", id: e.mac, title: e.cname }) : "") + '><span class="dot c"></span><div class="tx"><div class="tt">' + esc(e.cname || "Client") + '</div><div class="dd">' + esc(e.label) + (e.ap ? " · " + esc(e.ap) : "") + '</div></div><div class="tm">' + ago(e.t) + "</div></div>").join("");
      }
      $("oOnb").innerHTML = s;
    }
  };
  function tick() { if (!D) return; const s = Math.max(0, Math.round((nextAt - Date.now()) / 1000)); $("stamp").innerHTML = "Stand " + hm(D.t) + " Uhr<br>nächste in " + s + " s · " + D.calls + " API-Aufrufe"; }
  setInterval(tick, 1000);
  window.addEventListener("resize", () => { drawTs(); });
  window.showErr = (m) => { busy(false); $("errMsg").textContent = m; $("err").style.display = "flex"; };
  window.hideErr = () => { $("err").style.display = "none"; };
  let toastT = 0;
  window.toast = (m, tone) => { const t = $("toast"); t.textContent = m; t.className = "toast show " + (tone || ""); clearTimeout(toastT); toastT = setTimeout(() => (t.className = "toast"), tone ? 9000 : 6000); };
  // ---------- Detailansichten ----------
  // 802.11-Reason-Codes (für Deauth/Disassoc)
  const RC80211 = { 1: "Unbekannter Grund", 2: "Vorherige Authentifizierung nicht mehr gültig", 3: "Client hat das Netz verlassen (abgemeldet)", 4: "Inaktivität – Client war zu lange still", 5: "AP ist ausgelastet (zu viele Clients)", 6: "Falscher Frame vor der Authentifizierung", 7: "Falscher Frame vor der Anmeldung", 8: "Client verlässt den AP (z. B. Roaming)", 9: "Client nicht authentifiziert", 10: "Sendeleistung nicht akzeptabel", 11: "Unterstützte Kanäle nicht akzeptabel", 13: "Ungültiges Informationselement", 14: "MIC-Fehler (Schlüssel passt nicht)", 15: "4-Way-Handshake-Timeout – meist falsches Passwort", 16: "Group-Key-Handshake-Timeout", 17: "Informationselement im Handshake abweichend", 18: "Ungültige Gruppen-Verschlüsselung", 19: "Ungültige paarweise Verschlüsselung", 20: "Ungültiges AKM", 21: "RSN-Version nicht unterstützt", 22: "Ungültige RSN-Fähigkeiten", 23: "802.1X-Authentifizierung fehlgeschlagen", 24: "Verschlüsselung durch Richtlinie abgelehnt", 32: "Unbekannter QoS-Grund", 33: "Zu wenig Bandbreite am AP", 34: "Schlechte Funkbedingungen (zu viele unbestätigte Frames)", 35: "Übertragung außerhalb der erlaubten TXOPs", 36: "Gegenstelle verlässt den BSS", 39: "Timeout", 45: "Peer-Schlüssel nicht erreichbar" };
  function evExplain(e) {
    const t = String(e.text || "") + " " + String(e.type || "") + " " + String(e.label || "");
    const rules = [
      [/bandsteer|band steer/i, "Band Steering: Der AP hat die Anmeldung auf diesem Band absichtlich abgelehnt" + (e.ch && +e.ch <= 14 ? " (Kanal " + e.ch + ", also 2,4 GHz)" : "") + ", damit der Client ein schnelleres Band (5 oder 6 GHz) nutzt. Das ist meist harmlos, wenn sich der Client kurz danach dort verbindet. Häufen sich die Meldungen ohne Erfolg, ist das Signal auf 5/6 GHz am Standort des Clients zu schwach oder der Client kommt mit Band Steering nicht zurecht – dann Band Steering für diese SSID prüfen."],
      [/max(imum)?[ _-]?clients?|client[ _-]?limit|too many clients/i, "Client-Limit erreicht: Der AP bzw. die SSID nimmt keine weiteren Clients an."],
      [/min(imum)?[ _-]?rssi|rssi.{0,12}(low|weak)|weak signal|low rssi/i, "Signal zu schwach: Der AP lehnt Clients unter einem Mindestpegel ab (Min-RSSI). Der Client ist zu weit weg oder hört einen anderen AP besser."],
      [/4-?way|handshake|mic failure|psk|wrong (password|key)|passphrase/i, "Schlüssel-Handshake gescheitert: Meist ist das WLAN-Passwort (PSK) auf dem Gerät falsch oder veraltet."],
      [/radius|eap|802\.1x|dot1x|reject/i, "802.1X/RADIUS: Die Anmeldung am RADIUS-Server ist gescheitert oder er hat nicht geantwortet (Zugangsdaten, Zertifikat oder Erreichbarkeit des Servers prüfen)."],
      [/\bacl\b|block|blacklist|banned|deny list/i, "Der Client ist gesperrt (Block-Liste oder Zugriffsregel)."],
      [/dhcp/i, "DHCP: Der Client hat keine (gültige) IP-Adresse bekommen. DHCP-Server, VLAN und Adresspool prüfen."],
      [/dns/i, "DNS: Namensauflösung hat nicht geklappt. DNS-Server und Erreichbarkeit prüfen."],
      [/\barp\b/i, "ARP: Das Gateway hat auf ARP nicht geantwortet – Problem im VLAN oder am Gateway."],
    ];
    const hit = rules.find((r) => r[0].test(t));
    if (hit) return hit[1];
    if (/DEAUTH|DISASSOC|DEASSOC/i.test(e.type) && e.rc != null && RC80211[e.rc]) return "802.11-Reason-Code " + e.rc + ": " + RC80211[e.rc] + ".";
    if (/AUTH_DENIED/i.test(e.type)) return "Der AP hat die 802.11-Anmeldung des Clients abgelehnt. Der Text von Central nennt den Grund.";
    return "";
  }
  // Was ist danach mit dem Client passiert? (nächstes Ereignis desselben Clients nach diesem)
  function evAfter(e, list) {
    if (e.tone !== "bad" || !e.mac) return "";
    const nx = list.filter((x) => x.mac === e.mac && x.t > e.t).sort((a, b) => a.t - b.t);
    const ok = nx.find((x) => x.tone === "good");
    if (!nx.length) return "Danach keine weiteren Ereignisse dieses Clients im Zeitraum.";
    const d = (x) => { const s = Math.round((x.t - e.t) / 1000); return s < 90 ? s + " s" : Math.round(s / 60) + " min"; };
    if (ok) return "Nach " + d(ok) + ": " + ok.label + [ok.band ? bandTxt(ok.band) + (ok.ch ? " · Kanal " + ok.ch : "") : "", ok.ap].filter(Boolean).map((x) => " · " + x).join("") + ".";
    return "Danach " + nx.length + " weitere Ereignisse, keine erfolgreiche Verbindung im Zeitraum.";
  }
  // Detail-Block eines Client- oder Geräte-Ereignisses (Protokoll und Zeitleiste)
  function evDet(e, kind, list) {
    return kind === "dev"
        ? kv([["Zeit", dt(e.t)], ["Typ", "<code>" + esc(e.type) + "</code>"], ["Gerät", e.devId ? '<span class="link"' + G({ view: "device", id: e.devId, title: e.dev }) + ">" + esc(e.dev) + " ›</span>" : esc(e.dev)], ["Port", e.port && e.devId && e.dtype === "switch" ? '<span class="link"' + G({ view: "port", id: e.devId + "|" + e.port, title: "Port " + e.port }) + ">" + esc(e.port) + " ›</span>" : esc(e.port)], ["Text", esc(e.text)]])
        : kv([["Zeit", dt(e.t)], ["Typ", "<code>" + esc(e.type) + "</code>"], ["Client", e.mac && !(stack.length && stack[stack.length - 1].view === "client" && stack[stack.length - 1].id === e.mac) ? '<span class="link"' + G({ view: "client", id: e.mac, title: e.cname }) + ">" + esc(e.cname) + " ›</span>" : esc(e.cname)], [e.dtype === "switch" ? "Switch" : "Access Point", e.apId ? '<span class="link"' + G({ view: "device", id: e.apId, title: e.ap }) + ">" + esc(e.ap) + " ›</span>" : esc(e.ap)], ["SSID", esc(e.ssid)], ["Band / Kanal", e.band ? esc(bandTxt(e.band) + (e.ch ? " · Kanal " + e.ch : "")) : ""], ["Reason-Code", e.rc != null ? esc(e.rc) : ""], ["Text", esc(e.text)]])
          + (evExplain(e) ? '<div class="expl"><b>Was bedeutet das?</b> ' + esc(evExplain(e)) + "</div>" : "")
          + (evAfter(e, list) ? '<div class="expl"><b>Danach:</b> ' + esc(evAfter(e, list)) + "</div>" : "")
          + (e.raw ? '<div class="sec" style="margin:10px 0 2px">Weitere Felder von Central</div>' + kv(Object.keys(e.raw).sort().map((k) => [k, esc(e.raw[k])])) : "");
  }
  function eventList(list, kind, ui, idp, jumpDev) {
    if (!list.length) return '<div class="empty">Keine Events im Zeitraum.</div>';
    return list.slice(0, ui.limit || 200).map((e, i) => {
      const id = idp + i;
      const head = kind === "dev"
        ? '<div class="tt">' + esc(e.label) + '</div><div class="dd">' + esc(e.dev) + (e.port ? " · Port " + esc(e.port) : "") + (e.text ? " · " + esc(e.text) : "") + "</div>"
        : '<div class="tt">' + esc(kind === "site" ? (e.cname || "Client") + " – " + e.label : e.label) + '</div><div class="dd">' + [e.ap, e.ssid, e.band ? bandTxt(e.band) : "", e.text].filter(Boolean).map(esc).join(" · ") + "</div>";
      const det = evDet(e, kind, list);
      // Antippen klappt die Details auf; Client, AP und Gerät sind dort verlinkt
      return '<div class="item tap" data-exp="' + id + '"><span class="dot ' + toneDot(e.tone) + '"></span><div class="tx">' + head + '</div><div class="tm">' + hm(e.t) + "<br>" + ago(e.t) + '</div></div><div class="exp" id="' + id + '">' + det + "</div>";
    }).join("") + (list.length > (ui.limit || 200) ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + ((ui.limit || 200) + 300) + ')">Weitere anzeigen</button></div>' : "");
  }
  // Konfigurationsvergleich: Profilart lesbar („wlan-ssids“ → „WLAN SSIDs“), Name eines Profils, Ebene, Tabelle der Einstellungen
  const CFGU = "aaa acl ap api arc arp bfd bgp cdp dap dhcp dns dsm evpn gw gpid gpids id ids ip ipm ipsla l2 l3 lacp lldp mac mka mpls mvrp nae nd ntp ospfv2 ospfv3 pim ptp qos rip rrm snmp ssids stp ubt udp ufd usb vlan vrrp vsf vsx vxlan wlan".split(" ");
  const cfgK = (k) => String(k).split("-").map((w, i) => (w === "ssids" ? "SSIDs" : CFGU.indexOf(w) >= 0 ? w.toUpperCase() : i ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
  const cfgN = (x) => x.prof || x.vid || "", CFGL = { global: "Global", coll: "Site Collection", site: "Site", group: "Gerätegruppe", dev: "Gerät", other: "andere Ebene" };
  // Punkte-Tabelle: Die Überschrift ist eine eigene Tabelle, damit sie beim Blättern oben stehen bleibt und trotzdem seitlich mitläuft. H: [Name, Zusatz, Attribute] je Spalte
  const CFGT = { s: "an der Site", g: "über Gerätegruppe", i: "von Global geerbt", "": "fehlt" }, cfgDot = (c) => '<i class="cfgm ' + c + '"></i>';
  const cfgMx = (H, body) => { const n = H.length, st = ' style="min-width:' + (n > 2 ? 200 + n * 92 : 0) + 'px"', cg = "<colgroup><col" + (n > 2 ? ' style="width:' + Math.round(260 / (3 + n) + 8) + '%"' : "") + ">" + H.map(() => (n > 2 ? "<col>" : '<col class="cfgc2">')).join("") + "</colgroup>";
    return '<div class="cfgt"><div class="cfgth"><table' + st + ">" + cg + "<thead><tr><th>Profil</th>" + H.map((x) => "<th" + x[2] + "><b>" + x[0] + "</b>" + (x[1] ? "<small>" + x[1] + "</small>" : "") + '</th>').join("") + '</tr></thead></table></div><div class="tw" onscroll="this.previousElementSibling.scrollLeft=this.scrollLeft"><table' + st + ">" + cg + "<tbody>" + body + "</tbody></table></div></div>"; };
  const cfgKr = (k, n) => '<tr class="cfgh"><td>' + esc(cfgK(k)) + "</td>" + "<td></td>".repeat(n) + "</tr>", cfgLeg = (dt) => '<div class="legend cfgl">' + ["s", "g", "d", "i", ""].map((c) => "<span>" + cfgDot(c) + "<span>" + (c === "d" ? dt : CFGT[c]) + "</span></span>").join("") + "</div>";
  // Aufgeklappte Zeile im Vergleich. x: Inhalt der Profilart (viewCfgKind), 1 = lädt noch
  const cfgDet = (d, r, x) => {
    if (!x || x === 1) return '<div class="muted">Wird geladen …</div>'; if (x.err) return '<div class="muted"><span>Inhalt nicht abrufbar:</span> <span>' + esc(x.err) + "</span></div>";
    const n = cfgN(r), it = x.items.find((y) => cfgN(y) === n) || x.items.find((y) => !cfgN(y)), all = '<div class="chips"><button class="chip"' + G({ view: "cfgkind", id: r.ckind + "|" + d.a.id + "|" + d.b.id, title: cfgK(r.ckind) }) + ">Ganze Profilart vergleichen</button></div>";
    return (it ? (it.only ? '<div class="muted">nur ' + esc(it.only === "a" ? d.a.name : d.b.name) + "</div>" : "") + cfgTab(it.f, it.only ? null : [d.a.name, d.b.name]) : '<div class="muted">' + (r.c.some((c) => c === "g" || c === "d") && d.a.lv === "site" && d.b.lv === "site" ? "Kein Unterschied für die Site als Ganzes. Das Profil gilt dort nur für einen Teil der Geräte." : x.same ? "Der Inhalt ist an beiden gleich." : "Central nennt dazu keinen Inhalt.") + "</div>") + all;
  };
  window.cfgOpen = (i) => { const v = stack[stack.length - 1]; if (!v || v.view !== "cfgcmp" || !v.det) return; const r = v.data.rows[i], E = v.det; E.o[i] = !E.o[i]; if (E.o[i] && (!E.k[r.ckind] || E.k[r.ckind].err)) { E.k[r.ckind] = 1; send("cfgin", { k: r.ckind, id: v.id, rid: v.rid }); } renderTop(); };
  window.setCfgIn = (r, k, x) => { const v = stack.find((y) => y.rid === r); if (!v || !v.det || v.det.rid !== r) return; v.det.k[k] = x; if (v === stack[stack.length - 1]) renderTop(); };
  const cfgTab = (f, hd) => {
    const c = (x) => (!x ? '<span class="muted">nicht gesetzt</span>' : x.sec ? '<span class="muted">nicht angezeigt</span>' : x.desc != null ? esc(x.desc) : x.v === "true" ? "ja" : x.v === "false" ? "nein" : x.v === "[]" || x.v === "{}" ? '<span class="muted">leer</span>' : esc(x.v)), l = f.slice(0, 150);
    return '<div class="cfgv' + (hd ? " two" : "") + '">' + (hd ? "<b></b>" + hd.map((x) => "<b>" + esc(x) + "</b>").join("") : "") + l.map((x) => '<div class="k">' + esc(x.k) + "</div><div>" + c(x.a) + "</div>" + (hd ? "<div>" + c(x.b) + "</div>" : "")).join("") + "</div>" + (f.length > l.length ? '<div class="note">+ ' + (f.length - l.length) + " weitere</div>" : "");
  };
  const chip = (label, on, js) => '<button class="chip' + (on ? " on" : "") + '" onclick="' + js + '">' + label + "</button>";

  // ---------- Zeitreihen-Diagramme (Linien, Punkte, Zeitleiste) mit Fadenkreuz ----------
  const TS = [];
  function tsChart(cfg) { TS.push(cfg); return '<div class="ts" data-ts="' + (TS.length - 1) + '" style="height:' + (cfg.h || 180) + 'px"><div class="tip"></div></div>'; }
  function niceMax(v) { if (!(v > 0)) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); for (const m of [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p; return 10 * p; }
  const tsTick = (t, span) => (span > 2 * 864e5 ? new Date(t).toLocaleDateString(LOC, { weekday: "short", day: "2-digit" }) : hm(t));
  const tsFull = (t, span) => (span > 2 * 864e5 ? new Date(t).toLocaleDateString(LOC, { weekday: "short", day: "2-digit", month: "2-digit" }) + " " + hm(t) : hm(t));
  function drawTs() {
    document.querySelectorAll("#dBody .ts").forEach((el) => {
      const c = TS[+el.dataset.ts]; if (!c) return;
      el.querySelectorAll("svg").forEach((x) => x.remove());
      const W = el.clientWidth, H = el.clientHeight, tip = el.querySelector(".tip");
      if (W < 50) return;
      const pl = c.tl ? 2 : c.pl || 66, pr = 8, pt = 8, pb = 20, t0 = c.t0, t1 = c.t1, span = t1 - t0;
      const X = (t) => pl + (W - pl - pr) * ((t - t0) / Math.max(1, span));
      let g = "";
      const n = W < 420 ? 3 : W < 700 ? 4 : 6;
      const mid = midTicks(t0, t1, W - pl - pr); if (mid) mid.forEach((t) => { const x = X(t); g += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + (H - pb) + '" y2="' + (H - pb + 4) + '" stroke="var(--t3)"/><text x="' + Math.min(W - 24, Math.max(24, x)).toFixed(1) + '" y="' + (H - 5) + '" fill="var(--t3)" font-size="11" text-anchor="middle">' + tsTick(t, span) + "</text>"; }); else for (let i = 0; i <= n; i++) { const t = t0 + (span * i) / n; g += '<text x="' + X(t).toFixed(1) + '" y="' + (H - 5) + '" fill="var(--t3)" font-size="11" text-anchor="' + (i === 0 ? "start" : i === n ? "end" : "middle") + '">' + tsTick(t, span) + "</text>"; }
      let Y = null;
      if (c.tl) {
        (c.segs || []).forEach((sg) => { const x0 = X(Math.max(t0, sg.t0)), x1 = X(Math.min(t1, sg.t1)), w = Math.max(2, x1 - x0 - 2); g += '<rect x="' + x0.toFixed(1) + '" y="' + pt + '" width="' + w.toFixed(1) + '" height="18" rx="4" fill="' + sg.col + '"' + (sg.op ? ' fill-opacity="' + sg.op + '"' : "") + '/>' + (w > 60 ? '<text x="' + (x0 + 6).toFixed(1) + '" y="' + (pt + 13) + '" fill="#0e0e10" font-size="11" font-weight="600">' + esc(sg.label.length > w / 7 ? sg.label.slice(0, Math.floor(w / 7) - 1) + "…" : sg.label) + "</text>" : ""); });
        const my = c.bars ? H - pb - 2 : c.segs && c.segs.length ? pt + 36 : pt + 10;
        g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + my + '" y2="' + my + '" stroke="var(--line)"/>';
        if (c.bars) { const mx = Math.max(1, ...c.bars.map((b) => b.n)); c.bars.forEach((b) => { const x0 = X(b.a), w = Math.max(2, X(b.b) - x0 - 1.5), bh = 4 + (my - pt - 6) * Math.sqrt(b.n / mx), e = b.bad ? Math.max(2, (bh * b.bad) / b.n) : 0; g += '<rect x="' + x0.toFixed(1) + '" y="' + (my - bh).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="2" fill="var(--good)" class="evb"/>' + (e ? '<rect x="' + x0.toFixed(1) + '" y="' + (my - e).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + e.toFixed(1) + '" rx="1" fill="var(--crit)"/>' : ""); }); }
        const many = (c.marks || []).length > W / 9;   // viele Punkte: kleiner, sonst verdecken sie sich
        (c.marks || []).forEach((m) => { g += '<circle cx="' + X(m.t).toFixed(1) + '" cy="' + my + '" r="' + (many ? 3 : 4.5) + '" fill="' + m.col + '" stroke="var(--card)" stroke-width="' + (many ? 0.5 : 2) + '"/>'; });
      } else {
        const all = []; c.series.forEach((sr) => (sr.pts || []).forEach((q) => q[1] != null && all.push(q[1])));
        const lo = c.yMin != null ? c.yMin : 0, mx = Math.max(0, ...all), hi = c.yMax != null ? c.yMax : mx > 0 ? niceMax(mx * 1.05) : 1;
        Y = (v) => pt + (H - pt - pb) * (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo || 1));
        for (let i = 0; i <= 2; i++) { const v = lo + ((hi - lo) * i) / 2; g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="var(--line)"/><text x="' + (pl - 6) + '" y="' + (Y(v) + 4).toFixed(1) + '" fill="var(--t3)" font-size="11" text-anchor="end">' + c.fmt(v) + "</text>"; }
        (c.refs || []).forEach((r) => { g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(r.v).toFixed(1) + '" y2="' + Y(r.v).toFixed(1) + '" stroke="' + r.col + '" stroke-dasharray="4 4" opacity=".7"/>'; });
        c.series.forEach((sr) => {
          const pts = (sr.pts || []).filter((q) => q[0] >= t0 && q[0] <= t1);
          if (sr.dots) { pts.forEach((q) => { if (q[1] != null) g += '<circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="4" fill="' + sr.col + '" stroke="var(--card)" stroke-width="2"/>'; }); return; }
          // zusammenhängende Abschnitte (Lücken bleiben Lücken)
          const runs = []; let cur = null;
          pts.forEach((q) => { if (q[1] == null) { cur = null; return; } if (!cur) runs.push((cur = [])); cur.push(q); });
          runs.forEach((rn) => {
            const d = rn.map((q, i) => (i ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1)).join("");
            if (sr.area && rn.length > 1) g += '<path d="' + d + "L" + X(rn[rn.length - 1][0]).toFixed(1) + " " + Y(lo).toFixed(1) + "L" + X(rn[0][0]).toFixed(1) + " " + Y(lo).toFixed(1) + 'Z" fill="' + sr.col + '" opacity=".14"/>';
            g += rn.length > 1 ? '<path d="' + d + '" fill="none" stroke="' + sr.col + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' : '<circle cx="' + X(rn[0][0]).toFixed(1) + '" cy="' + Y(rn[0][1]).toFixed(1) + '" r="2" fill="' + sr.col + '"/>';
          });
        });
        if (!all.length) g += '<text x="' + ((W + pl) / 2) + '" y="' + (H / 2) + '" fill="var(--t3)" font-size="13" text-anchor="middle">Keine Daten im Zeitraum</text>';
      }
      el.insertAdjacentHTML("beforeend", '<svg width="' + W + '" height="' + H + '" style="position:absolute;left:0;top:0">' + g + '<line class="xh" y1="' + pt + '" y2="' + (H - pb) + '" stroke="var(--t2)" stroke-width="1" style="display:none"/></svg>');
      const xh = el.querySelector(".xh");
      const move = (e) => {
        const r = el.getBoundingClientRect(), cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
        const t = t0 + ((cx - pl) / Math.max(1, W - pl - pr)) * span; if (t < t0 - span * 0.02 || t > t1 + span * 0.02) return out();
        let html = "", tx = t;
        if (c.tl) {
          const m = (c.marks || []).reduce((a, x) => (Math.abs(X(x.t) - cx) < 14 && (!a || Math.abs(x.t - t) < Math.abs(a.t - t)) ? x : a), null);
          const sg = (c.segs || []).find((x) => t >= x.t0 && t <= x.t1);
          if (m) { tx = m.t; html = tsFull(m.t, span) + '<br><b>' + esc(m.label) + "</b>" + (m.sub ? "<br>" + esc(m.sub) : ""); }
          else if (c.bars) { const b = c.bars.find((q) => t >= q.a && t < q.b); if (!b) return out(); tx = (b.a + b.b) / 2; html = tsFull(b.a, span) + " – " + hm(b.b) + "<br><b>" + nf(b.n) + "</b> <span>Client-Events</span><br><b>" + nf(b.bad) + "</b> <span>Fehler</span>"; }
          else if (sg) html = esc(sg.label) + "<br>" + tsFull(sg.t0, span) + " – " + tsFull(sg.t1, span);
          else return out();
        } else {
          c.series.forEach((sr) => {
            const q = (sr.pts || []).filter((x) => x[1] != null).reduce((a, x) => (!a || Math.abs(x[0] - t) < Math.abs(a[0] - t) ? x : a), null);
            if (!q || (sr.dots && Math.abs(X(q[0]) - cx) > 16)) return;
            if (!html) { html = tsFull(q[0], span); tx = q[0]; }
            html += '<br><span class="sq" style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + sr.col + '"></span> ' + esc(sr.name) + ": <b>" + c.fmt(q[1]) + "</b>";
          });
          if (!html) return out();
        }
        xh.setAttribute("x1", X(tx)); xh.setAttribute("x2", X(tx)); xh.style.display = "";
        tip.innerHTML = html; tip.style.display = "block";
        tip.style.left = Math.min(W - tip.offsetWidth, Math.max(0, X(tx) - tip.offsetWidth / 2)) + "px"; tip.style.top = "-6px";
      };
      const out = () => { xh.style.display = "none"; tip.style.display = "none"; };
      if (!c.zoom) { el.ontouchstart = el.ontouchmove = move; el.onmousemove = move; el.ontouchend = el.onmouseleave = out; return; }
      // Ziehen = Zeitraum wählen und hineinzoomen; Tippen/Halten = Werte
      let sel = null, sx0 = 0, sy0 = 0, mode = 0;
      const pos = (e) => { const r = el.getBoundingClientRect(), p = e.touches ? e.touches[0] || e.changedTouches[0] : e; return [p.clientX - r.left, p.clientY - r.top]; };
      const tAt = (x) => t0 + ((Math.max(pl, Math.min(W - pr, x)) - pl) / Math.max(1, W - pl - pr)) * span;
      const start = (e) => { const [x, y] = pos(e); sx0 = x; sy0 = y; mode = 0; move(e); };
      const drag = (e) => {
        const [x, y] = pos(e);
        if (mode === 0 && (Math.abs(x - sx0) > 10 || Math.abs(y - sy0) > 10)) mode = Math.abs(x - sx0) > Math.abs(y - sy0) ? 1 : 2;
        if (mode === 1) {
          if (e.cancelable) e.preventDefault();
          if (!sel) { sel = document.createElement("div"); sel.className = "tsSel"; el.appendChild(sel); }
          const a = Math.max(pl, Math.min(sx0, x)), b = Math.min(W - pr, Math.max(sx0, x));
          sel.style.left = a + "px"; sel.style.width = b - a + "px"; sel.style.top = pt + "px"; sel.style.height = H - pt - pb + "px";
          tip.innerHTML = tsFull(tAt(a), span) + " – " + tsFull(tAt(b), span); tip.style.display = "block"; tip.style.left = Math.min(W - tip.offsetWidth, Math.max(0, a)) + "px"; tip.style.top = "-6px"; xh.style.display = "none";
        } else if (mode === 0 || e.type === "mousemove") move(e);
      };
      const end = (e) => {
        if (mode === 1 && sel) { const [x] = pos(e); const a = tAt(Math.min(sx0, x)), b = tAt(Math.max(sx0, x)); sel.remove(); sel = null; mode = 0; if (Math.abs(x - sx0) > 16 && b - a > 6e4 * 10) { window.setZoom(a, b); return; } }
        mode = 0; out();
      };
      el.ontouchstart = start; el.ontouchmove = drag; el.ontouchend = end; el.ontouchcancel = end;
      let down = false;
      el.onmousedown = (e) => { down = true; start(e); }; el.onmousemove = (e) => { if (down) drag(e); else move(e); }; el.onmouseup = (e) => { down = false; end(e); }; el.onmouseleave = () => { down = false; if (sel) { sel.remove(); sel = null; } mode = 0; out(); };
    });
  }
  const legendOf = (l) => '<div class="legend" style="margin:2px 0 8px">' + l.map((x) => '<span><span class="sq" style="background:' + x[1] + '"></span>' + esc(x[0]) + "</span>").join("") + "</div>";
  const fmtNum = (v) => Math.round(v).toLocaleString(LOC);
  // Tabs auf langen Detailseiten: Abschnitte sind mit <!--T:schlüssel--> markiert, der Rest gehört zu „ov“
  function tabbed(h, v, tabs) {
    const parts = {}, bits = h.split(/<!--T:(\w+)-->/);
    parts.ov = bits[0]; for (let i = 1; i < bits.length; i += 2) parts[bits[i]] = (parts[bits[i]] || "") + bits[i + 1];
    const av = tabs.filter((t) => parts[t[0]] && parts[t[0]].trim());
    const cur = av.find((t) => t[0] === v.ui.tab) ? v.ui.tab : av[0][0];
    return '<div class="seg">' + av.map((t) => '<button class="' + (t[0] === cur ? "on" : "") + '" onclick="setTab(\'' + t[0] + '\')">' + t[1] + "</button>").join("") + "</div>" + parts[cur];
  }
  window.setTab = (t) => { const v = stack[stack.length - 1]; if (!v) return; v.ui.tab = t; renderTop(); $("dBody").scrollTop = 0; };
  // Zeitraum-Leiste: 24 h / 7 Tage, Zoom-Ausschnitt oder Hinweis – gilt für alle Ansichten
  function rangeBar(presets) {
    const r = range();
    return '<div class="chips rbar">' + chip("24 h", TR.span === "1d", "setSpan('1d')") + chip("7 Tage", TR.span === "7d", "setSpan('7d')")
      + (r.z ? chip("🔍 " + tsFull(r.t0, r.T1 - r.T0) + " – " + tsFull(r.t1, r.T1 - r.T0) + '<span class="x">✕</span>', true, "setZoom(null)") : "")
      + (r.z ? "" : (presets || []).map((p) => chip(p[0], false, "setZoom(" + p[1] + "," + p[2] + ")")).join(""))
      + (r.z ? "" : '<span class="muted rhint">Im Diagramm waagerecht ziehen = Zeitraum wählen · gilt für alle Ansichten</span>') + "</div>";
  }
  const lastHourPresets = () => { const T1 = Date.now(); return TR.span === "7d" ? [["Letzte 24 h", T1 - 864e5, T1]] : [["Letzte Stunde", T1 - 36e5, T1], ["Letzte 6 h", T1 - 6 * 36e5, T1]]; };
  // AP-Zustand: Neustarts, Abbrüche, Offline-Abschnitte aus den Geräte-Events
  const isRestart = (e) => /RESTART|REBOOT/i.test(e.type);
  const isDown = (e) => /DISCONNECT|(^|_)DOWN$|OFFLINE/i.test(e.type) && !/PORT|LINK|INTERFACE/i.test(e.type);
  const isUp = (e) => /(^|_)(RE)?CONNECTED$|(^|_)UP$|ONLINE/i.test(e.type) && !/DISCONNECT|PORT|LINK|INTERFACE/i.test(e.type);
  // Port-Link: Down bis zum nächsten Up als Fläche
  const isLink = (e) => /PORT|LINK|INTERFACE/i.test(e.type), portDown = (e) => isLink(e) && (/DOWN/i.test(e.type) || /\bdown\b/i.test(e.text)), portUp = (e) => isLink(e) && !portDown(e) && (/(^|_)UP(_|$)/i.test(e.type) || /\bup\b/i.test(e.text));
  // Was über den Link belegbar ist: Stand jetzt, Switch-Start und Beginn der bekannten Events
  const linkCtx = (dev, p, from, r) => ({ up: dev && dev.on && p ? (p.disabled ? null : p.up) : null, from: Math.max(r.T0, from || 0), boot: dev && dev.on && dev.up ? Date.now() - dev.up * 1000 : 0 });
  const linkLeg = (l) => { const n = (t) => l.some((x) => x.segs.some((s) => s.label === t)); return [["Up", "var(--good)"], ["Down", "var(--crit)"]].concat(n("Kein Link") ? [["Kein Link", "#9c9c9c"]] : [], [["Sonstiges", "#9c9c9c"]]).slice(0, n("Kein Link") ? 3 : 9); };
  function portTl(ev, T1, o) {
    const l = ev.slice().sort((a, b) => a.t - b.t), segs = []; let down = null;
    l.forEach((e) => { if (portDown(e)) { if (down == null) down = e.t; } else if (portUp(e) && down != null) { segs.push({ t0: down, t1: e.t, label: "Down", col: "var(--crit)", down: 1 }); down = null; } });
    if (down != null) segs.push({ t0: down, t1: T1, label: "Down", col: "var(--crit)", down: 1 });
    let how = "";
    if (o) {
      const k = l.filter((e) => portDown(e) || portUp(e)), st = Math.max(o.from, o.boot), add = (a, b, x) => { if (b > a) segs.push(Object.assign({ t0: a, t1: b, label: "Up", col: "var(--good)" }, x)); };
      if (!k.length) {   // kein Wechsel gemeldet: der heutige Stand gilt, soweit die Daten zurückreichen
        const w = o.boot > o.from ? " seit dem Neustart des Switches" : "";
        if (o.up) { add(st, T1); how = "Central meldet" + w + " keinen Link-Wechsel und der Port ist aktiv, daher durchgehend „Up“."; }
        else if (o.up === false) { add(st, T1, { label: "Kein Link", col: "#9c9c9c" }); how = "Central meldet" + w + " keinen Link-Wechsel und der Port ist inaktiv."; }
      } else k.forEach((e, i) => {
        if (!i && portDown(e)) add(o.boot < e.t ? st : o.from, e.t);   // vor dem ersten Abbruch stand die Verbindung
        if (portUp(e) && !(i && portUp(k[i - 1]))) { const n = k.slice(i + 1).find(portDown); if (n) add(e.t, n.t); else if (o.up) add(e.t, T1); }
      });
      segs.sort((a, b) => (a.down || 0) - (b.down || 0) || a.t0 - b.t0);   // kurze Abbrüche liegen obenauf
    }
    return { segs, how, marks: l.map((e) => ({ t: e.t, col: portDown(e) ? "var(--crit)" : portUp(e) ? "var(--good)" : "#9c9c9c", label: e.label, sub: e.text })) };
  }
  function swHist(d) {
    const r = range(), ev = (d.events || []).filter((e) => e.t >= r.T0 && e.port), by = {};
    ev.forEach((e) => (by[e.port] = by[e.port] || []).push(e));
    const ports = Object.keys(by).sort((a, b) => by[b].length - by[a].length).slice(0, 12), go = (p) => G({ view: "port", id: d.d.id + "|" + p, title: "Port " + p });
    let h = '<div class="card"><h2>Ports im Zeitverlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + rangeBar(lastHourPresets());
    if (d.events == null) h += '<div class="empty">Events nicht verfügbar.</div>';
    else if (!ports.length) h += '<div class="empty">Keine Port-Ereignisse im Zeitraum.</div>';
    else { ports.forEach((p) => { const tl = portTl(by[p], r.T1, linkCtx(d.d, (d.ports || []).find((x) => x.id === p), d.evFrom, r)); h += '<div class="sec tap"' + go(p) + ">" + esc(p) + " · " + by[p].length + " Ereignisse ›</div>" + tsChart({ h: tl.segs.length ? 64 : 48, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: tl.segs, marks: tl.marks }); });
      h += legendOf(linkLeg([])); }
    const pl = (d.ports || []).filter((p) => p.up || by[p.id]);
    if (pl.length) h += '<div class="sec">Port-Verlauf je Port</div><div class="chips">' + pl.map((p) => '<button class="chip"' + go(p.id) + ">" + esc(portLbl(p.id)) + (p.uplink ? " ⬆" : "") + "</button>").join("") + "</div>";
    return h + "</div>";
  }
  function healthTl(ev, T0, T1) {
    const l = ev.slice().sort((a, b) => a.t - b.t), segs = []; let down = null;
    l.forEach((e) => { if (isDown(e)) { if (down == null) down = e.t; } else if (isUp(e) && down != null) { segs.push({ t0: down, t1: e.t, label: "offline", col: "var(--crit)" }); down = null; } });
    if (down != null) segs.push({ t0: down, t1: T1, label: "offline", col: "var(--crit)" });
    const marks = l.filter((e) => isRestart(e) || isDown(e) || isUp(e) || /CONFIG|UPGRADE|FIRMWARE/i.test(e.type)).map((e) => ({ t: e.t, col: isRestart(e) ? "var(--serious)" : isDown(e) ? "var(--crit)" : isUp(e) ? "var(--good)" : "#9c9c9c", label: e.label, sub: e.text }));
    return { segs, marks };
  }
  const CH5 = [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177];
  const CHANS = { 24: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 5: CH5, 6: Array.from({ length: 59 }, (_, i) => 1 + i * 4) };
  // Kanäle, die ein Funkmodul mit seiner Kanalbreite belegt (5/6 GHz: Blöcke im Kanalraster)
  function covered(band, ch, width) {
    ch = +ch; const n = Math.max(1, Math.round((+width || 20) / 20));
    if (band === "24" || n === 1) return [ch];
    const l = band === "6" ? CHANS[6] : CH5, i = l.indexOf(ch); if (i < 0) return [ch];
    const st = Math.floor(i / n) * n; return l.slice(st, st + n);
  }
  const AP_COLS = ["#00a888", "#c9b8ff", "#d4a017", "#338ced", "#e76624", "#8e8e93"];
  // Verbindungsverlauf eines Clients: AP-Abschnitte und Ereignisse
  function clientTimeline(ev, t0, t1, connectedAp) {
    const l = ev.slice().sort((a, b) => a.t - b.t), segs = [], cols = {};
    const colOf = (ap) => (cols[ap] = cols[ap] || AP_COLS[Object.keys(cols).length % AP_COLS.length]);
    l.forEach((e) => {
      if (!e.ap) return;
      const cur = segs[segs.length - 1];
      if (cur && cur.label === e.ap && !/DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type)) { cur.t1 = e.t; return; }
      if (cur && /DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type) && cur.label === e.ap) { cur.t1 = e.t; cur.closed = true; return; }
      if (cur && !cur.closed) cur.t1 = e.t;
      if (!/DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type)) segs.push({ t0: e.t, t1: e.t + 6e5, label: e.ap, col: colOf(e.ap) });
    });
    const last = segs[segs.length - 1];
    if (last && !last.closed && connectedAp && last.label === connectedAp) last.t1 = t1;
    const marks = l.map((e) => ({ t: e.t, col: e.tone === "bad" ? "var(--crit)" : /ROAM/i.test(e.type) ? "var(--acc)" : e.tone === "good" ? "var(--good)" : "#9c9c9c", label: e.label, sub: [e.ap, e.ssid, e.rssi != null ? e.rssi + " dBm" : ""].filter(Boolean).join(" · ") }));
    return { segs, marks, legend: Object.keys(cols).map((k) => [k, cols[k]]) };
  }
  // ---------- Funk ----------
  const UTIL = [["tx", "Senden", "var(--u1)"], ["rx", "Empfang (eigene und fremde WLANs)", "var(--u2)"], ["nonWifi", "Nicht-WLAN-Störer", "var(--u4)"]];
  const utilLegend = () => '<div class="legend" style="margin-top:10px">' + UTIL.map((x) => '<span><span class="sq" style="background:' + x[2] + '"></span>' + x[1] + "</span>").join("") + "</div>";
  const bandSq = (b) => "<span class='sq' style='display:inline-block;width:9px;height:9px;border-radius:2px;background:" + (BAND[b] ? BAND[b][1] : "var(--t3)") + "'></span> ";
  function utilBar(ut) {
    ut = ut || {}; const all = ut.all != null ? Math.round(ut.all) : null;
    const segs = UTIL.filter((x) => ut[x[0]] > 0.5).map((x) => '<span style="flex:' + ut[x[0]] + ";background:" + x[2] + '"></span>').join("");
    return '<div style="display:flex;align-items:center;gap:8px"><div class="track" style="flex:1;height:12px;background:var(--trk)">' + (all ? '<div style="display:flex;gap:2px;width:' + Math.min(100, all) + '%">' + segs + "</div>" : "") + '</div><b class="num" style="width:42px;text-align:right">' + (all != null ? all + "%" : "–") + "</b></div>";
  }
  function bandChips(bands, cur) {
    const have = ["24", "5", "6"].filter((b) => bands.includes(b));
    if (have.length < 2) return "";
    return '<div class="chips" style="margin-bottom:8px">' + chip("Alle Bänder", !cur, "setUi('band','')") + have.map((b) => chip(bandSq(b) + bandTxt(b), cur === b, "setUi('band','" + b + "')")).join("") + "</div>";
  }
  function radioTable(list, withAp) {
    if (!list.length) return '<div class="empty">Keine Funkdaten.</div>';
    return "<div class='tw'><table><thead><tr>" + (withAp ? "<th>Access Point</th>" : "") + "<th>Band</th><th>Kanal</th><th>Breite</th><th>Sendeleistung</th><th>Rauschpegel</th><th class='r'>Clients</th><th style='width:38%'>Auslastung</th></tr></thead><tbody>" + list.map((r) => "<tr" + (withAp ? ' class="tap"' + G({ view: "device", id: r.apId, title: r.ap, ui: { tab: "rf", band: r.band } }) : "") + ">" + (withAp ? '<td class="nm">' + esc(r.ap) + "</td>" : "") + "<td>" + bandSq(r.band) + bandTxt(r.band) + "</td>"
      + (r.off ? "<td colspan='6' class='muted'>" + (r.on === false ? "offline" : "Funkmodul deaktiviert") + "</td>" : '<td class="num">' + (r.ch || "–") + '</td><td class="num">' + (r.width ? r.width + " MHz" : "–") + '</td><td class="num">' + (r.power != null ? r.power.toLocaleString(LOC) + " dBm" : "–") + '</td><td class="num">' + (r.noise != null ? r.noise + " dBm" : "–") + '</td><td class="r num">' + nf(r.clients) + "</td><td>" + utilBar(r.util) + "</td>") + "</tr>").join("") + "</tbody></table></div>" + utilLegend();
  }
  // Symbole: Lucide Icons (ISC-Lizenz, lucide.dev), einfarbige Linien
  const SICO = {"layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />", "file-down": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M12 18v-6\" /> <path d=\"m9 15 3 3 3-3\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />", "hash": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/> <line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/> <line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/> <line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>", "server": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"/> <rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"/> <line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"/> <line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"/>", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>", "receipt-text": "<path d=\"M13 16H8\"/> <path d=\"M14 8H8\"/> <path d=\"M16 12H8\"/> <path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>", "smartphone": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"/> <path d=\"M12 18h.01\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/> <path d=\"M2 12h20\"/>", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/> <circle cx=\"12\" cy=\"12\" r=\"3\"/>", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\"/>", "trash-2": "<path d=\"M10 11v6\"/> <path d=\"M14 11v6\"/> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/> <path d=\"M3 6h18\"/> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "venetian-mask": "<path d=\"M18 11c-1.5 0-2.5.5-3 2\"/> <path d=\"M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z\"/> <path d=\"M6 11c1.5 0 2.5.5 3 2\"/>", "clapperboard": "<path d=\"m12.296 3.464 3.02 3.956\"/> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\"/> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/> <path d=\"m6.18 5.276 3.1 3.899\"/>", "plug": "<path d=\"M12 22v-5\"/> <path d=\"M15 8V2\"/> <path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\"/> <path d=\"M9 8V2\"/>", "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/> <circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/> <path d=\"M18 17V9\"/> <path d=\"M13 17V5\"/> <path d=\"M8 17v-3\"/>", "building-2": "<path d=\"M10 12h4\"/> <path d=\"M10 8h4\"/> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/> <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/> <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>", "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/> <path d=\"M20 2v4\"/> <path d=\"M22 4h-4\"/> <circle cx=\"4\" cy=\"20\" r=\"2\"/>", "sun-moon": "<path d=\"M12 2v2\"/> <path d=\"M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715\"/> <path d=\"M16 12a4 4 0 0 0-4-4\"/> <path d=\"m19 5-1.256 1.256\"/> <path d=\"M20 12h2\"/>", "router": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\"/> <path d=\"M6.01 18H6\"/> <path d=\"M10.01 18H10\"/> <path d=\"M15 10v4\"/> <path d=\"M17.84 7.17a4 4 0 0 0-5.66 0\"/> <path d=\"M20.66 4.34a8 8 0 0 0-11.31 0\"/>"};
  const osFam = (c) => { const o = String(c.os || "").trim(); return o ? (o.match(/^(iPadOS|iOS|macOS|Mac OS X|Android|Windows|Linux|ChromeOS|Chrome OS)/i) || [o.split(" ")[0]])[0] : ""; };
  // Ursache eines fehlgeschlagenen Onboardings (aus Typ, Text und 802.11-Reason-Code)
  const FAIL_CAUSE = [["psk", "Falsches Passwort (PSK)"], ["radius", "RADIUS / 802.1X"], ["auth", "Anmeldung abgelehnt"], ["dhcp", "DHCP"], ["dns", "DNS"], ["gw", "Gateway / ARP"], ["steer", "Band Steering"], ["other", "Sonstige"]];
  const failCause = (e) => {
    const t = (e.type || "") + " " + (e.text || "");
    if (/psk|4-?way|handshake|mic[ _]failure|wrong (password|key)|passphrase/i.test(t) || e.rc === 14 || e.rc === 15) return "psk";
    if (/radius|eap|802\.?1x|dot1x/i.test(t) || e.rc === 23) return "radius";
    if (/dhcp/i.test(t)) return "dhcp";
    if (/dns/i.test(t)) return "dns";
    if (/\barp\b|gateway/i.test(t)) return "gw";
    if (/bandsteer|band steer/i.test(t)) return "steer";
    if (/AUTH|ASSOC|DENIED|REJECT/i.test(t)) return "auth";
    return "other";
  };
  // Nicht verbundene Clients mit fehlgeschlagenem Onboarding (eine Zeile je Gerät)
  function failClients(fails, connected, u) {
        // eine Zeile je Gerät: Ursache (häufigste), Versuche, letzter Versuch, danach verbunden?
        const per = {}, cli = fails;
        fails.forEach((e) => { if (!e.mac) return; const c = (per[e.mac] = per[e.mac] || { mac: e.mac, name: e.cname || fmac(e.mac), n: 0, last: 0, ssid: "", ap: "", causes: {}, text: "" }); const k = failCause(e);
          c.n++; c.causes[k] = (c.causes[k] || 0) + 1; if (e.t > c.last) { c.last = e.t; c.ssid = e.ssid || c.ssid; c.ap = e.ap || c.ap; c.text = e.text || e.label; } });
        const okAt = {}; cli.forEach((e) => { if (e.mac && e.tone === "good") okAt[e.mac] = Math.max(okAt[e.mac] || 0, e.t); });
        const conn = connected ? new Set(connected) : null;
        const all = Object.values(per).map((c) => Object.assign(c, { cause: Object.entries(c.causes).sort((a, b) => b[1] - a[1])[0][0], ok: conn ? conn.has(c.mac) : (okAt[c.mac] || 0) > c.last }));
        const cnt = {}; all.filter((c) => u.withOk || !c.ok).forEach((c) => (cnt[c.cause] = (cnt[c.cause] || 0) + 1));
        const showAll = !!u.withOk;
        const l = all.filter((c) => (!u.cause || c.cause === u.cause) && (showAll || !c.ok)).sort((a, b) => (a.ok - b.ok) || b.last - a.last);
        const cl = (k) => (FAIL_CAUSE.find((x) => x[0] === k) || [k, k])[1];
        let r = '<div class="chips">' + chip("Alle Ursachen (" + all.filter((c) => u.withOk || !c.ok).length + ")", !u.cause, "setUi('cause','')") + FAIL_CAUSE.filter(([k]) => cnt[k]).map(([k, t]) => chip(t + " (" + cnt[k] + ")", u.cause === k, "setUi('cause','" + (u.cause === k ? "" : k) + "')")).join("")
          + '<span style="width:8px"></span>' + chip("Auch inzwischen verbundene (" + all.filter((c) => c.ok).length + ")", !!u.withOk, "setUi('withOk'," + (u.withOk ? 0 : 1) + ")") + "</div>";
        r += '<div class="card"><h2>' + (showAll ? "Clients, deren Verbindung fehlgeschlagen ist" : "Fehlgeschlagen und jetzt nicht verbunden") + ' <span class="sub">' + l.length + " Geräte · antippen = Client</span></h2>";
        if (!l.length) r += '<div class="empty">' + (!showAll && !u.cause && all.length ? "Alle Geräte mit Fehlern sind inzwischen verbunden." : "Keine fehlgeschlagenen Verbindungen für diese Auswahl.") + "</div>";
        else if (phone()) r += l.map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><span class="dot ' + (c.ok ? "w" : "c") + '"></span><div class="tx"><div class="tt">' + esc(c.name) + '</div><div class="dd">' + esc([cl(c.cause), c.ssid].filter(Boolean).join(" · ")) + '</div><div class="dd">' + (c.ok ? "jetzt verbunden" : "nicht verbunden") + '</div></div><div class="tm num">' + c.n + "×<br>" + ago(c.last) + "</div></div>").join("");
        else r += "<div class='tw'><table><thead><tr><th>Gerät</th><th>SSID</th><th>Ursache</th><th>Letzte Meldung</th><th class='r'>Versuche</th><th class='r'>Letzter Versuch</th><th>Jetzt</th></tr></thead><tbody>"
          + l.map((c) => '<tr class="tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><td class="nm"><span class="dot ' + (c.ok ? "w" : "c") + '"></span> ' + esc(c.name) + '</td><td class="nm" style="max-width:140px">' + esc(c.ssid || "–") + "</td><td>" + esc(cl(c.cause)) + (Object.keys(c.causes).length > 1 ? ' <span class="muted">+' + (Object.keys(c.causes).length - 1) + "</span>" : "") + '</td><td class="nm muted" style="max-width:260px">' + esc(c.text || "") + '</td><td class="r num">' + c.n + '</td><td class="r">' + ago(c.last) + "</td><td>" + (c.ok ? '<span class="muted">jetzt verbunden</span>' : '<span style="color:var(--badT)">nicht verbunden</span>') + "</td></tr>").join("") + "</tbody></table></div>";
        r += "</div><div class=\"note\">Ursache aus Ereignistyp und Text geschätzt. „Jetzt verbunden“ kommt aus der aktuellen Client-Liste der Site. Zeitraum der Fehler: letzte 24 h, ausgewertet werden die neuesten Ereignisse.</div>";
        return r;
  }
  const VIEWS = {
    auth(d, v) {
      const u = v.ui, L = d.list.map((x, i) => Object.assign({ i }, x)), S = u.sw ? L.filter((x) => x.id === u.sw) : L, n = { b: 0, x: 0, m: 0, w: 0, p: 0, n: 0, u: 0, k: 0, s: 0 }, act = {}; let tot = 0;
      S.forEach((x) => x.ports.forEach((p) => { const c = aCls(p); tot++; n[c]++; if (p.up) act[c] = (act[c] || 0) + 1; }));
      const wait = L.filter((x) => x.wait).length, ts = L.map((x) => x.t).filter(Boolean), on = n.b + n.x + n.m + n.w;
      v.sub = d.busy ? (L.length - wait) + " von " + L.length + " Switches geladen" : ts.length ? "Konfiguration vom " + cWhen(Math.min(...ts)) : ""; $("dSub").textContent = v.sub;
      if (!L.length) return '<div class="card"><div class="empty">An dieser Site gibt es keine Switches.</div></div>';
      const swat = (c) => '<i class="asw a' + c + '">' + ({ x: "X", m: "M", u: "?", p: "!", s: "S" }[c] || (c === "k" ? PICO.up : "")) + "</i>";
      const tile = (c) => (n[c] || /[bxmn]/.test(c) ? '<div class="fact tap' + (u.f === c ? " asel" : "") + '" onclick="setUi(\'f\',\'' + (u.f === c ? "" : c) + '\')"><div class="l">' + swat(c) + " <span>" + AK[c][/[ks]/.test(c) ? 0 : 1] + '</span></div><div class="v num">' + nf(n[c]) + '</div><div class="fsub"><span>' + nf(act[c] || 0) + " aktiv</span></div></div>" : "");
      let h = '<div class="note anote"><span class="dot ' + (L.some((x) => x.t && x.prov !== true) ? "w" : "n") + '"></span><span>Die Angaben stammen aus der Konfiguration in Central. Garantiert sind sie nur bei Switches, die im neuen Central konfiguriert sind.</span></div>';
      if (d.err) h += '<div class="note anote"><span class="dot w"></span><span><span>Laden abgebrochen:</span> ' + esc(d.err) + "</span></div>";
      h += kCard(d.kn);
      h += '<div class="facts">' + ["b", "x", "m", "w", "p", "n", "u", "k", "s"].map(tile).join("") + "</div>";
      if (u.sw) h += '<div class="chips"><button class="chip on" onclick="setUi(\'sw\',\'\')">' + esc((S[0] || {}).name || "") + ' ✕</button></div>';
      if (u.f) {   // Liste der Ports einer Art
        const l = [].concat(...S.map((x) => x.ports.filter((p) => aCls(p) === u.f && (!u.up || p.up)).map((p) => [x, p]))), MAX = u.all ? 9999 : 60;
        h += '<div class="card"><h2><span>' + AK[u.f][1] + '</span> <span class="sub">' + nf(l.length) + '</span></h2><div class="chips" style="margin-bottom:4px">' + chip("Nur aktive Ports", !!u.up, "setUi('up'," + (u.up ? 0 : 1) + ")") + chip("Alle Switches zeigen", false, "setUi('f','')") + "</div>"
          + (l.slice(0, MAX).map(([x, p]) => '<div class="item tap"' + G({ view: "port", id: x.id + "|" + p.id, title: "Port " + p.id }) + ">" + swat(u.f) + '<div class="tx"><div class="tt">' + esc(x.name) + " · " + esc(p.id) + '</div><div class="dd">' + [u.f === "k" ? "<span>" + (p.ku ? "Uplink" : "Switch-Link") + "</span>" + (p.sfp ? " · SFP" : "") : "", p.sg || p.mg ? esc([...new Set([p.sg, p.mg])].filter(Boolean).join(", ")) : "", p.nb ? esc(p.nb) : "", p.desc ? esc(p.desc) : "", p.prof ? "<span>Profil</span> " + esc(p.prof) : "", p.off && p.hint ? "<span>weicht ab von</span> " + esc(p.hint.prof) : ""].filter(Boolean).join(" · ") + '</div></div>' + kI(aKn(x, p)) + '<div class="tm">' + (p.up == null ? "" : p.dis ? "deaktiviert" : p.up ? "aktiv" : "inaktiv") + "</div></div>").join("") || '<div class="empty">Keine Ports dieser Art.</div>')
          + (l.length > MAX ? '<div class="item tap" onclick="setUi(\'all\',1)"><span class="link">Weitere zeigen</span></div>' : "") + "</div>";
        return h;
      }
      const big = u.sw || S.reduce((a, x) => a + new Set(x.ports.map((p) => (String(p.id).match(/^(\d+)\/\d+\/\d+$/) || [0, 1])[1])).size, 0) <= 6;   // viele Gehäuse: kompakt, Antippen des Namens öffnet die große Ansicht
      h += S.map((x) => {
        const s = u.sel && x.ports.find((p) => x.id + "|" + p.id === u.sel);
        const prov = !x.t ? "" : x.prov === true ? '<span class="badge ok">im neuen Central konfiguriert</span>' : x.prov === false ? '<span class="badge awn">nicht im neuen Central konfiguriert</span>' : '<span class="badge awn">Konfigurationsweg unbekannt</span>';
        return '<div class="card acd"><div class="ach tap"' + (big ? G({ view: "device", id: x.id, title: x.name, ui: { tab: "ports" } }) : ' onclick="aOne(' + x.i + ')"') + '><b>' + esc(x.name) + "</b>" + (x.kn ? kI([x.kn.n, x.kn.p]) : "") + stkB(x) + '<span class="muted">' + esc(x.model) + "</span>" + prov + '<span class="acs">' + aSum(x.ports) + "</span></div>"
          + (x.err ? '<div class="note"><span>Konfiguration nicht abrufbar:</span> ' + esc(x.err) + "</div>" : x.none && !x.wait ? '<div class="note">Central hat für diesen Switch keine Port-Konfiguration hinterlegt.</div>' : "")
          + (x.ports.length && big ? faceplate(x.ports, s ? s.id : "", [], s ? aDet(x, s) : "", aJack(x.i, x.ports, s)) : x.ports.length ? miniFace(x.ports, [], aCell(x.i, s ? s.id : "")) : x.wait ? '<div class="empty">Wird geladen …</div>' : '<div class="empty">Keine Ports bekannt.</div>') + (s && !(big && x.ports.some((p) => String(p.id).split("/")[0] !== String(x.ports[0].id).split("/")[0])) ? aDet(x, s) : "") + "</div>";
      }).join("");
      if (d.more && !u.sw) h += '<div class="chips"><button class="chip" onclick="send(\'authmore\')">' + (d.busy ? "Wird geladen …" : "Weitere Switches laden (" + d.more + ")") + "</button></div>";
      return h + '<div class="legend aleg"><span>' + swat("b") + "802.1X und MAC-Auth</span><span>" + swat("x") + "802.1X</span><span>" + swat("m") + "MAC-Auth</span><span>" + swat("n") + '<span>ohne, inaktiv</span></span><span><i class="asw an act"></i>ohne, aktiv</span><span>' + swat("k") + "<span>Uplink oder Switch-Link</span></span>" + (n.s ? "<span>" + swat("s") + "Stack-Verbindung</span>" : "") + (n.p ? "<span>" + swat("p") + "<span>vorbereitet, nicht eingeschaltet</span></span>" : "") + (n.u ? "<span>" + swat("u") + "nicht sicher bekannt</span>" : "") + (big ? '<span><i class="fled g"></i>Link aktiv</span>' : '<span class="muted">Switch antippen = große Ansicht</span>') + '<span class="muted">Port antippen = Details</span></div>';
    },
    changes(d, v) {
      v.sub = d.t ? "seit " + cWhen(d.t) : ""; $("dSub").textContent = v.sub; if (!d.list.length) return '<div class="card"><div class="empty">Keine Änderungen seit dem letzten Besuch.</div></div>';
      const arrow = (a, b) => (a ? esc(a) : "–") + " → <b>" + (b ? esc(b) : "–") + "</b>", up = (u) => [u.nb, u.port ? portS(u.port) : ""].filter(Boolean).join(" ");
      let h = '<div class="chips"><button class="chip" onclick="cSeen()">Als gesehen markieren</button><span class="muted" style="font-size:12.5px">Vergleich mit deinem letzten Besuch dieser Site</span></div>';
      Object.keys(CK).forEach((k) => {
        const l = d.list.filter((x) => x.k === k); if (!l.length) return; const MAX = v.ui["m" + k] ? 9999 : 20;
        h += '<div class="card"><h2><span class="dot ' + CK[k][2] + '"></span> <span>' + CK[k][1] + '</span> <span class="sub">' + l.length + "</span></h2>" + l.slice(0, MAX).map((x) => {
          const s = k === "ver" ? arrow(x.v0.ver, x.v1.ver) : k === "upl" ? arrow(up(x.u0), up(x.u1)) : k === "name" ? "<span>bisher</span> " + esc(x.n0.nb) : k === "ser" ? arrow(x.s0.serial, x.s1.serial) : k === "neu" && !x.on ? "offline" : "";
          return '<div class="item' + (x.id ? " tap" : "") + '"' + (x.id ? G({ view: "device", id: x.id, title: x.nb }) : "") + '><span class="dvi">' + tIco(x.type) + '</span><div class="tx"><div class="tt">' + esc(x.nb) + '</div><div class="dd vwr">' + [esc(x.model || typeT[x.type] || ""), s].filter(Boolean).join(" · ") + "</div></div>" + (x.t ? '<div class="tm">' + ago(x.t) + "</div>" : "") + "</div>"; }).join("")
          + (l.length > MAX ? '<div class="item tap" onclick="cMore(\'' + k + '\')"><span class="link">Weitere zeigen</span></div>' : "") + "</div>";
      });
      return h + (d.list.some((x) => x.k === "ser") ? '<div class="note">Andere Seriennummer bei gleichem Namen: Gerät getauscht oder bei einem Stack ein neuer Conductor.</div>' : "") + '<div class="note">Der Vergleich beginnt neu, wenn das Dashboard mehr als 30 Minuten nicht offen war. Der Stand liegt nur auf diesem Gerät.</div>';
    },
    tenants(d, v) {
      v.sub = d.list.length + (d.list.length === 1 ? " Tenant" : " Tenants"); $("dSub").textContent = v.sub;
      if (d.demo) return '<div class="card"><div class="empty">Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“.</div></div>';
      let h = '<div class="chips"><button class="chip" onclick="sAct(\'tadd\')">+ Tenant hinzufügen</button>' + (d.list.length > 1 ? '<span class="muted" style="font-size:12.5px">Tenant antippen = Dashboard dieses Tenants</span>' : "") + "</div>";
      h += '<div class="sgrid">' + d.list.map((t) => '<div class="scard tap' + (t.cur ? " cur" : "") + '" onclick="send(\'tenant\',{id:\'' + t.id + '\'})">'
        + '<div class="hd"><b>' + esc(t.name) + "</b>" + (t.cur ? ' <span class="badge">aktuell</span>' : "") + '<button class="chip" style="margin-left:auto;flex:none" onclick="event.stopPropagation();sAct(\'tedit:' + t.id + '\')">Bearbeiten</button></div>'
        + '<div class="nums" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr)"><div><i>Site</i><b style="font-size:15px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (t.site ? esc(t.site) : "–") + '</b></div><div><i>Cluster</i><b style="font-size:15px">' + (t.host ? esc(t.host) : "–") + "</b></div></div>"
        + (t.at && !t.cur ? '<div class="iss">zuletzt abgerufen ' + ago(t.at) + "</div>" : "") + "</div>").join("") + "</div>";
      return h + '<div class="note">Zugangsdaten, Site, Favoriten, Verlauf und Benachrichtigungen sind je Tenant getrennt und liegen nur auf diesem Gerät.</div><div class="note">Widgets: Trage als Widget-Parameter den Namen eines Tenants ein, damit das Widget immer dieses Konto zeigt. Zusammen mit dem Sites-Widget geht „sites, Name“. Ohne Parameter zeigt ein Widget den gewählten Tenant.</div>';
    },
    sites(d, v) {
      const u = v.ui, so = u.sort || "prob", l = d.sites.slice();
      l.sort(so === "name" ? (a, b) => a.name.localeCompare(b.name) : so === "cli" ? (a, b) => (b.clients || 0) - (a.clients || 0) : (a, b) => b.L - a.L || b.iss.length - a.iss.length || a.name.localeCompare(b.name));
      const tot = (k) => l.reduce((s2, x) => s2 + (x[k] || 0), 0);
      v.sub = l.length + " Sites"; $("dSub").textContent = v.sub;
      let h = '<div class="facts">' + fact("Sites", nf(l.length)) + fact("Access Points online", d.devErr ? "–" : nf(tot("apOn")) + " / " + nf(tot("ap"))) + fact("Clients", nf(tot("clients")))
        + fact("Sites mit Problemen", '<span class="dot ' + (l.some((x) => x.L === 2) ? "c" : l.some((x) => x.L) ? "w" : "g") + '"></span> ' + nf(l.filter((x) => x.L).length)) + "</div>";
      if (d.tenants) h += '<div class="chips"><span class="muted" style="font-size:13px">Tenant:</span>' + d.tenants.map((t) => chip(esc(t.name), t.cur, "send('tenant',{id:'" + t.id + "'})")).join("") + '<button class="chip"' + G({ view: "tenants", title: "Tenants" }) + ">Verwalten ›</button></div>";
      h += '<div class="chips">' + chip("Probleme zuerst", so === "prob", "setUi('sort','prob')") + chip("Name", so === "name", "setUi('sort','name')") + chip("Clients", so === "cli", "setUi('sort','cli')") + '<span class="muted" style="font-size:12.5px">Site antippen = Dashboard dieser Site</span></div>';
      const dv = (on, all) => (all ? '<b class="num">' + on + '</b><small> / ' + all + "</small>" : '<b class="muted">–</b>');
      const meter = (lab, val, col, txt) => '<div class="row" style="padding:2px 0"><div class="n">' + lab + "</div>" + (val == null ? '<div></div><div class="p num muted">–</div>' : bar(val, col) + '<div class="p num">' + txt + "</div>") + "</div>";
      const okM = (lab, x) => meter(lab, x == null ? null : x * 100, x == null ? "" : okCol(x), x == null ? "" : Math.round(x * 100) + "%");
      h += '<div class="sgrid">' + l.map((x) => '<div class="scard tap' + (x.id === d.cur ? " cur" : "") + '" onclick="send(\'setsite\',{id:' + esc(JSON.stringify(x.id)) + '})">'
        + '<div class="hd"><span class="dot ' + (x.L === 2 ? "c" : x.L ? "w" : "g") + '"></span><b>' + esc(x.name) + "</b>" + (x.id === d.cur ? ' <span class="badge">aktuell</span>' : "") + "</div>"
        + (x.note ? '<div class="ad">' + esc(x.note) + "</div>" : "")
        + '<div class="nums"><div><i>Clients</i><b class="num">' + nf(x.clients) + "</b></div>" + (d.devErr ? "<div><i>Geräte</i><b class=\"num\">" + nf(x.devs) + "</b></div>" : "<div><i>APs online</i>" + dv(x.apOn, x.ap) + "</div><div><i>" + (x.sw || !x.gw ? "Switches" : "Gateways") + "</i>" + (x.sw || !x.gw ? dv(x.swOn, x.sw) : dv(x.gwOn, x.gw)) + "</div>") + "</div>"
        + okM("Geräte ok", x.devOk) + okM("Clients ok", x.cliOk)
        + meter("Funk Ø / max", x.util ? x.util.max : null, x.util ? utilCol(x.util.max) : "", x.util ? x.util.avg + " / " + x.util.max + "%" : "")
        + '<div class="iss">' + (x.iss.length ? x.iss.map((i) => (i[1] === 2 ? '<span class="bad">' + esc(i[0]) + "</span>" : esc(i[0]))).join(" · ") : '<span class="dot g"></span> Keine Auffälligkeiten') + "</div></div>").join("") + "</div>";
      return h + '<div class="note">„ok“ ist der Anteil, den Central als „Good“ bewertet.' + (d.devErr ? " Geräte je Typ waren nicht abrufbar." : "") + "</div>";
    },
    settings(d, v) {
      v.sub = "Version " + d.version; $("dSub").textContent = v.sub;
      const ic = (e, c) => '<span class="ic" style="background:' + c + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (SICO[e] || "") + "</svg></span>";
      const lb = (t, sub) => '<span class="lb"><b>' + esc(t) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</span>";
      const sw = (on, a) => '<button class="sw' + (on ? " on" : "") + '" role="switch" aria-checked="' + !!on + '" onclick="event.stopPropagation();sAct(\'' + a + "',this)\"></button>";
      const seg = (opts, cur, pre) => '<span class="seg">' + opts.map(([k, t]) => '<button class="' + (k === cur ? "on" : "") + '" onclick="sAct(\'' + pre + k + "',this)\">" + esc(t) + "</button>").join("") + "</span>";
      const row = (inner, a, cls) => '<div class="srow' + (a ? " tap" : "") + (cls ? " " + cls : "") + '"' + (a ? " onclick=\"" + a + "\"" : "") + ">" + inner + "</div>";
      const nav = (e, c, t, val, a, cls, sub) => row(ic(e, c) + lb(t, sub) + (val ? '<span class="val">' + esc(val) + "</span>" : "") + '<span class="chev"></span>', a, cls);
      const tog = (e, c, t, sub, on, a) => row(ic(e, c) + lb(t, sub) + sw(on, a), "this.querySelector('.sw').click()");
      const grp = (t, rows, foot) => '<div class="sgT">' + esc(t) + '</div><div class="sgC">' + rows.join("") + "</div>" + (foot ? '<div class="sfoot">' + esc(foot) + "</div>" : "");
      const nt = (k) => d.notify.indexOf(k) >= 0;
      let h = '<div class="sett">';
      h += grp("Darstellung", [
        row(ic("sun-moon", "#5e5ce6") + lb("Hell / Dunkel") + seg([["auto", "Automatisch"], ["light", "Hell"], ["dark", "Dunkel"]], d.theme, "theme:"), null, "wrapR"),
        row(ic("globe", "#338ced") + lb("Sprache") + seg([["de", "Deutsch"], ["en", "English"]], d.lang, "lang:"), null, "wrapR"),
        tog("eye", "#8e8e93", "Rot-Grün-Schwäche", "Blau und Karmin statt Grün und Rot", d.cvd, "cvd"),
      ], "Automatisch folgt der hellen bzw. dunklen Darstellung von iOS.");
      h += grp("Datenschutz", [
        tog("venetian-mask", "#636366", "Anonymer Modus", "Namen, SSIDs, MAC- und IP-Adressen als Platzhalter", d.anon, "anon"),
        nav("trash-2", "#e0352b", "Client-Verlauf dieser Site löschen", "", "sAct('clearhist')", "red"),
      ], "Die Zugangsdaten liegen in der iOS-Keychain. Gespeicherter Client-Verlauf: nur die Anzahl fürs Widget.");
      h += grp("Benachrichtigungen", [
        tog("router", "#e8702a", "Gerät offline / wieder online", "", nt("dev"), "notify:dev"),
        tog("smartphone", "#00a888", "Neue Clients", "", nt("cli"), "notify:cli"),
        tog("star", "#d4a017", "Probleme bei Favoriten", "offline, schwaches Signal, fehlgeschlagen", !nt("nofav"), "notify:fav"),
        nav("bell", "#d4a017", "Testbenachrichtigung senden", "", "sAct('notetest')"),
      ], "Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert (meist alle 15–30 Minuten). Ohne Widget auf dem Home-Bildschirm kommen Meldungen nur, solange das Dashboard offen ist.");
      const dis = d.demo ? "dis" : "";
      h += grp("Verwaltung", [
        nav("file-down", "#5e5ce6", "PDF-Bericht erstellen", "zum Weitergeben", "send('report')"),
        nav("eye", "#5e5ce6", "Bekannte Themen", "", "go({view:'known',title:'Bekannte Themen'})", "", "Kommentare und Review-Daten für die Berichte"),
        nav("layers", "#00a888", "Tenants", d.tenant, "go({view:'tenants',title:'Tenants'})", dis, "Central-Konten speichern und wechseln"),
        nav("receipt-text", "#00a888", "Subscriptions", d.lic ? (d.lic.iss ? d.lic.iss + (d.lic.iss === 1 ? " Hinweis" : " Hinweise") : d.lic.n ? d.lic.n + " aktiv" : "") : "", "go({view:'subs',title:'Subscriptions'})"),
        nav("layers", "#5e5ce6", "Konfigurationsvergleich", "", "go({view:'config',title:'Konfigurationsvergleich'})", "", "Profile je Site und Gerät"),
        nav("building-2", "#338ced", "Site", d.site, "sAct('site')", dis),
        nav("key-round", "#8e8e93", "Zugangsdaten ändern", "", "sAct('cred')", dis),
        nav("cloud", "#5ac8fa", "Central-Cluster", d.host, "sAct('base')", dis),
      ], d.demo ? "Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“." : "Das Dashboard liest nur. Es verändert in Central nichts.");
      h += grp("Demo & Tour", d.demo ? [
        nav("play", "#e8702a", "Tour starten", "", "startTour()"),
        nav("plug", "#00a888", "Demo-Modus beenden und mit Central verbinden", "", "sAct('demoend')"),
      ] : [
        nav("clapperboard", "#e8702a", "Demo-Modus mit Tour starten", "", "sAct('demo:tour')"),
        nav("clapperboard", "#8e8e93", "Demo-Modus ohne Tour starten", "", "sAct('demo:plain')"),
      ], d.demo ? "Der Demo-Modus ist aktiv. Es werden keine echten Daten abgefragt." : "Der Demo-Modus zeigt erfundene Testdaten, ganz ohne Central-Zugang. Deine Zugangsdaten bleiben gespeichert und unverändert.");
      h += grp("Info", [
        nav("sparkles", "#c9b8ff", "Was ist neu", "Version " + d.version, "go({view:'news',title:'Was ist neu'})"),
        row(ic("chart-column", "#8e8e93") + lb("API-Aufrufe in dieser Sitzung") + '<span class="val num">' + fmtNum(d.apiCalls) + "</span>"),
      ]);
      return h + "</div>";
    },
    news(d, v) {
      v.sub = "Version " + d.version; $("dSub").textContent = v.sub;
      return d.notes.map((n, i) => '<div class="card"><h2>Version ' + esc(n.v) + (i === 0 ? ' <span class="badge" style="color:var(--acc)">aktuell</span>' : "") + ' <span class="sub">' + new Date(n.date).toLocaleDateString(LOC, { day: "2-digit", month: "long", year: "numeric" }) + "</span></h2>"
        + n.items.map((x) => '<div class="item"><span class="dot" style="background:' + (i === 0 ? "var(--acc)" : "var(--t3)") + '"></span><div class="tx"><div class="tt" style="font-weight:500;white-space:normal">' + esc(x) + "</div></div></div>").join("") + "</div>").join("");
    },
    clients(d, v) {
      const u = v.ui, q = (u.q || "").toLowerCase(), tab = u.tab || "";
      const conMacs = d.list.concat(d.wired).map((c) => c.mac), offN = d.fails ? new Set(d.fails.map((e) => e.mac).filter((m) => m && !conMacs.includes(m))).size : null;
      const tabsH = '<div class="chips">' + chip("WLAN (" + d.list.length + ")", !tab, "setUi('tab','')") + chip("LAN (" + d.wired.length + ")", tab === "lan", "setUi('tab','lan')") + chip("Nicht verbunden" + (offN != null ? " (" + offN + ")" : ""), tab === "off", "setUi('tab','off')") + "</div>";
      if (tab === "off") { v.sub = (offN || 0) + " nicht verbunden · 24 h"; $("dSub").textContent = v.sub; return tabsH + (d.fails ? failClients(d.fails, conMacs, u) : '<div class="card"><div class="empty">Client-Events nicht verfügbar.</div></div>'); }
      const lan = tab === "lan", all = lan ? d.wired : d.list;
      const l = all.filter((c) => (lan || ((!u.ssid || c.ssid === u.ssid) && (!u.band || c.band === u.band) && (!u.os || osFam(c) === u.os) && (!u.sig || sigQ(c) === u.sig))) && (!u.ap || c.apMac === u.ap)
        && (!q || [c.name, fmac(c.mac), c.ip, c.mfr, c.os, c.family, c.user, c.role, c.ssid, c.ap, c.port, c.vlan].join(" ").toLowerCase().includes(q)));
      const opts = (key, label, vals, cur) => '<select class="sel' + (cur ? " on" : "") + '" onchange="setUi(\'' + key + '\',this.value)"><option value="">' + esc(label) + "</option>" + vals.map(([val, t]) => '<option value="' + esc(val) + '"' + (val === cur ? " selected" : "") + ">" + esc(t) + "</option>").join("") + "</select>";
      const uniq = (f) => [...new Set(all.map(f).filter(Boolean))].sort((x, y) => String(x).localeCompare(String(y)));
      const apL = [...new Map(all.filter((c) => c.apMac).map((c) => [c.apMac, c.ap])).entries()].sort((x, y) => x[1].localeCompare(y[1]));
      const selH = '<div class="chips">' + (lan ? opts("ap", "Alle Switches", apL, u.ap || "") : opts("ssid", "Alle SSIDs", uniq((c) => c.ssid).map((x) => [x, x]), u.ssid || "") + opts("ap", "Alle Access Points", apL, u.ap || "")
        + opts("os", "Alle Betriebssysteme", uniq(osFam).map((x) => [x, x]), u.os || "") + opts("sig", "Jedes Signal", [["good", "Signal gut"], ["fair", "Signal mittel"], ["poor", "Signal schwach"]], u.sig || ""))
        + (u.ssid || u.ap || u.os || u.sig || u.band || u.q ? chip("Filter zurücksetzen", false, "Object.assign(stack[stack.length-1].ui,{ssid:'',ap:'',os:'',sig:'',band:'',q:''});renderTopPub()") : "") + "</div>";
      const sorts = { name: (a, b) => a.name.localeCompare(b.name), sig: (a, b) => sigNum(a) - sigNum(b), ap: (a, b) => a.ap.localeCompare(b.ap) || String(a.port).localeCompare(String(b.port), undefined, { numeric: true }) || a.name.localeCompare(b.name), up: (a, b) => b.up - a.up };
      l.sort(sorts[u.sort] || sorts.name);
      v.sub = l.length + " von " + all.length + " Clients"; $("dSub").textContent = v.sub;
      v.after = () => { const i = $("cliQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      const link = (c) => G({ view: "client", id: c.mac, title: c.name }), none = '<div class="empty">' + (all.length ? "Keine Clients für diese Auswahl." : lan ? "Keine LAN-Clients verbunden." : "Keine WLAN-Clients verbunden.") + "</div>";
      let h = tabsH + '<div class="chips"><input class="search" id="cliQ" placeholder="Suchen: Name, MAC, IP, Hersteller …" value="' + esc(u.q || "") + '" oninput="stack[stack.length-1].ui.q=this.value;stack[stack.length-1].ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + (lan ? "" : ["24", "5", "6"].map((b) => chip(bandTxt(b), u.band === b, "setUi('band','" + (u.band === b ? "" : b) + "')")).join(""))
        + '<span style="margin-left:auto;color:var(--t2);font-size:13px">Sortieren:</span>' + [["name", "Name"]].concat(lan ? [["ap", "Port"]] : [["sig", "Signal"], ["ap", "AP"]], [["up", "Dauer"]]).map((s) => chip(s[1], (u.sort || "name") === s[0], "setUi('sort','" + s[0] + "')")).join("") + "</div>" + selH;
      if (phone()) return h + '<div class="card">' + (l.length ? l.map((c) => '<div class="item tap"' + link(c) + '><span class="dot ' + (lan ? "g" : sigCls(c)) + '"></span><div class="tx"><div class="tt">' + esc(c.name) + '</div><div class="dd">' + esc((lan ? [c.mfr || c.os, c.ip, c.vlan ? "VLAN " + c.vlan : ""] : [c.mfr || c.os, c.ssid, c.band ? bandTxt(c.band) : ""]).filter(Boolean).join(" · ")) + '</div><div class="dd">' + esc([c.ap, lan && c.port ? "Port " + c.port : ""].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + (lan ? "" : sigTx(c) + "<br>") + (c.up ? dur(c.up) : "") + "</div></div>").join("") : none) + "</div>";
      h += '<div class="card" style="padding-top:8px">';
      if (!l.length) return h + none + "</div>";
      if (lan) return h + "<div class='tw'><table><thead><tr><th>Name</th><th>Hersteller / OS</th><th>IP</th><th>Switch</th><th>Port</th><th>VLAN</th><th class='r'>Verbunden</th></tr></thead><tbody>" + l.map((c) => '<tr class="tap"' + link(c) + '><td class="nm">' + esc(c.name) + '</td><td class="nm" style="max-width:200px">' + esc([c.mfr, c.os || c.family].filter(Boolean).join(" · ") || "–") + '</td><td class="num">' + esc(c.ip || "–") + '</td><td class="nm" style="max-width:200px">' + esc(c.ap || "–") + '</td><td class="num">' + esc(c.port || "–") + "</td><td>" + esc(c.vlan || "–") + '</td><td class="r">' + dur(c.up) + "</td></tr>").join("") + "</tbody></table></div></div>";
      return h + "<div class='tw'><table><thead><tr><th>Name</th><th>Hersteller / OS</th><th>IP</th><th>SSID</th><th>Band</th><th>Access Point</th><th class='r'>Signal</th><th class='r'>Verbunden</th></tr></thead><tbody>"
        + l.map((c) => '<tr class="tap"' + link(c) + '><td class="nm">' + esc(c.name) + '</td><td class="nm" style="max-width:200px">' + esc([c.mfr, c.os].filter(Boolean).join(" · ") || "–") + '</td><td class="num">' + esc(c.ip || "–") + '</td><td class="nm" style="max-width:160px">' + esc(c.ssid || "–") + "</td><td>" + (c.band ? bandSq(c.band) + esc(bandTxt(c.band)) : "–") + '</td><td class="nm" style="max-width:180px">' + esc(c.ap || "–") + '</td><td class="r num"><span class="dot ' + sigCls(c) + '"></span> ' + sigTx(c) + '</td><td class="r">' + dur(c.up) + "</td></tr>").join("") + "</tbody></table></div></div>";
    },
    client(d, v) {
      const c = d.c, u = v.ui, evs = d.events || [], disc = evs.find((e) => /DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type));
      v.sub = d.connected ? "verbunden" + (c.ssid ? " mit " + c.ssid : c.wired ? " per LAN" : "") : "derzeit nicht verbunden"; $("dSub").textContent = v.sub;
      const stSub = d.connected ? (disc && c.at && disc.t > c.at - 3600000 && disc.t < c.at + 30000 ? "neu verbunden um " + hm(c.at) + " nach Trennung um " + hm(disc.t) : "") : c.seen ? "zuletzt gesehen " + ago(c.seen) : disc ? "getrennt um " + hm(disc.t) : "";
      const discWhy = disc ? (disc.rc != null && RC80211[disc.rc] ? RC80211[disc.rc] + " (" + disc.rc + ")" : disc.label) : "";
      let h = '<div class="facts">'
        + fact("Status", '<span class="dot ' + (d.connected ? "g" : "n") + '"></span> ' + (d.connected ? "Verbunden" : /fail/i.test(c.status || "") ? "Fehlgeschlagen" : "Nicht verbunden") + (stSub ? '<div class="fsub">' + esc(stSub) + "</div>" : ""))
        + fact("Gerät", esc([c.mfr, c.family].filter(Boolean).join(" ") || "–")) + fact("Betriebssystem", esc(c.os || "–"))
        + fact("MAC", '<span class="num">' + esc(fmac(c.mac)) + "</span>") + fact("IP-Adresse", esc(c.ip || "–")) + fact("Benutzer", esc(c.user || "–"));
      const dl = c.apId ? { view: "device", id: c.apId, title: c.ap } : null;
      if (c.wired) h += fact("Switch", esc(c.ap || "–"), dl) + fact("Port", esc(c.port || "–"), c.apId && c.port ? { view: "port", id: c.apId + "|" + c.port, title: "Port " + c.port } : null) + fact("VLAN", esc(c.vlan || "–")) + fact("Rolle", esc(c.role || "–"));
      else h += fact("SSID / VLAN", esc((c.ssid || "–") + (c.vlan ? " · VLAN " + c.vlan : ""))) + fact("Rolle", esc(c.role || "–")) + fact("Access Point", esc(c.ap || "–"), dl)
        + fact("Band / Kanal", esc(c.band ? bandTxt(c.band) + (c.ch ? " · Kanal " + c.ch : "") + (c.proto ? " · 11" + c.proto : "") : "–"))
        + fact("Signal", sigQ(c) ? '<span class="dot ' + sigCls(c) + '"></span> ' + [c.rssi != null ? c.rssi + " dBm" : "", c.snr != null ? "SNR " + c.snr + " dB" : ""].filter(Boolean).join(" / ") : "–") + fact("Sicherheit", esc(c.key || "–"));
      h += fact("Verbunden seit", d.connected && c.at ? (d.now - c.at < 864e5 ? hm(c.at) : dt(c.at)) + '<div class="fsub">' + dur((d.now - c.at) / 1000) + "</div>" : "–") + (disc ? fact("Letzte Trennung", hm(disc.t) + " · " + esc(discWhy)) : "") + "</div>";
      h += cliPath(d);
      const bad = evs.filter((e) => e.tone === "bad"), good = evs.filter((e) => e.tone === "good");
      h += '<div class="card"><h2>Verbindungsverlauf <span class="sub">' + spanTxt() + "</span></h2>" + (d.events == null ? '<div class="empty">Events nicht verfügbar: ' + esc(d.evErr || "") + "</div>" :
        '<div class="facts" style="grid-template-columns:repeat(3,1fr)">' + fact("Events", nf(evs.length)) + fact("Fehler", bad.length ? '<span style="color:var(--badT)">' + bad.length + "</span>" : "0") + fact("Roamings", nf(evs.filter((e) => /ROAM/i.test(e.type)).length)) + "</div>"
        + '<div style="margin-top:10px">' + kv([["Letzter Erfolg", good[0] ? esc(good[0].label) + " · " + ago(good[0].t) : ""], ["Letzter Fehler", bad[0] ? '<span style="color:var(--badT)">' + esc(bad[0].label) + "</span> · " + ago(bad[0].t) : "keiner"], [c.wired ? "Geräte genutzt" : "APs genutzt", esc([...new Set(evs.map((e) => e.ap).filter(Boolean))].join(", "))]]) + "</div>") + "</div>";
      if (d.events) {   // Protokoll direkt in der Übersicht: die neuesten Ereignisse, alles mit Filter im Verlauf
        const OVN = 15;
        h += '<div class="card"><h2>Verbindungsprotokoll <span class="sub">neueste ' + Math.min(OVN, evs.length) + " von " + evs.length + " · antippen für Details</span></h2>" + eventList(evs.slice(0, OVN), "client", {}, "co")
          + (evs.length > OVN || bad.length ? '<div style="padding-top:10px"><button class="chip" onclick="setTab(\'hist\')">Alle ' + evs.length + " Ereignisse mit Filter im Verlauf ›</button></div>" : "") + "</div>";
      }
      h += "<!--T:hist-->";
      const r = range(), ev = evs.filter((e) => e.t >= r.T0), tl = clientTimeline(ev, r.t0, r.t1, d.connected ? c.ap : "");
      h += '<div class="card"><h2>' + (c.wired ? "Verbindungen" : "Verbindungen und Access Points") + ' <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + rangeBar(lastHourPresets())
        + (ev.length ? tsChart({ h: 74, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: tl.segs, marks: tl.marks }) + legendOf(tl.legend.concat([["Erfolg", "var(--good)"], ["Roaming", "var(--acc)"], ["Fehler", "var(--crit)"]])) : '<div class="empty">Keine Ereignisse im Zeitraum.</div>') + "</div>";
      h += trafCard(d.traf, r, { nobar: 1 });
      const inZ = ev.filter((e) => e.t >= r.t0 && e.t <= r.t1), bz = inZ.filter((e) => e.tone === "bad");
      h += '<div class="card" id="cliLog"><h2>Verbindungsprotokoll <span class="sub">Antippen für Details</span></h2><div class="chips" style="margin-bottom:6px">' + chip("Alle (" + inZ.length + ")", !u.bad, "setUi('bad',0)") + chip("Nur Fehler (" + bz.length + ")", !!u.bad, "setUi('bad',1)") + "</div>" + (d.events == null ? '<div class="empty">Events nicht verfügbar.</div>' : eventList(u.bad ? bz : inZ, "client", u, "ce")) + "</div>";
      h += "<!--T:apps-->" + appSpan();
      const al = d.apps, as = al && al.reduce((x, y) => x + y.n, 0);
      h += '<div class="card"><h2>Genutzte Applikationen <span class="sub">' + (al && al.length ? nf(al.length) + " · " + nB(as) + " · " : "") + spanTxt() + "</span></h2>" + (!al ? '<div class="empty">Applikationen nicht verfügbar: ' + esc(d.appErr) + "</div>" : al.length ? appList(al, u, u.limit || 30) : '<div class="empty">Central meldet für diesen Client keine Applikationen im Zeitraum.</div>') + "</div>";
      return tabbed(h, v, [["ov", "Übersicht"], ["hist", "Verlauf"], ["apps", "Applikationen"]]);
    },
    rf(d, v) {
      const u = v.ui, bf = u.band || "", inB = (x) => !bf || x.band === bf, tab = v.id === "hist" || v.id === "air" ? v.id : "plan", r = range(), all = d.radios, act = all.filter((x) => !x.off && x.ch && inB(x));
      v.sub = nf(all.filter((x) => !x.off).length) + " aktive Funkmodule"; $("dSub").textContent = v.sub;
      let h = '<div class="seg">' + [["plan", "Kanalplan"], ["hist", "Auslastung"], ["air", "AirMatch"]].map((t) => '<button class="' + (t[0] === tab ? "on" : "") + '" onclick="rfTab(\'' + t[0] + '\')">' + t[1] + "</button>").join("") + "</div>";
      if (!all.length) return h + '<div class="card"><div class="empty">Central meldet an dieser Site keine Funkmodule.</div></div>';
      const bands = bandChips(all.filter((x) => !x.off).map((x) => x.band), bf);
      if (tab !== "air") h += kCard(d.kn);
      if (tab === "plan") {
        const wu = act.filter((x) => x.util.all != null), worst = wu.reduce((a, x) => (!a || x.util.all > a.util.all ? x : a), null), avg = wu.length ? Math.round(wu.reduce((s, x) => s + x.util.all, 0) / wu.length) : null, ns = act.filter((x) => x.noise != null), sh = act.filter((x) => act.some((a) => ovlap(a, x))).length;
        h += '<div class="facts">' + fact("Ø Auslastung", avg != null ? '<span class="dot ' + (avg >= 70 ? "c" : avg >= 50 ? "w" : "g") + '"></span> ' + avg + " %" : "–") + fact("Höchste Auslastung", worst ? Math.round(worst.util.all) + " % · " + esc(worst.ap) : "–", worst ? { view: "device", id: worst.apId, title: worst.ap, ui: { tab: "rf", band: worst.band } } : null)
          + fact("Funkmodule ab 50 %", nf(wu.filter((x) => x.util.all >= 50).length)) + fact("Ø Rauschpegel", ns.length ? Math.round(ns.reduce((s, x) => s + x.noise, 0) / ns.length) + " dBm" : "–") + fact("Teilen sich Kanäle", nf(sh) + '<div class="fsub">von ' + act.length + " Funkmodulen</div>") + "</div>" + bands;
        ["24", "5", "6"].filter((b) => act.some((x) => x.band === b)).forEach((b) => { h += '<div class="card"><h2><span>' + bandSq(b) + bandTxt(b) + '</span> <span class="sub">Balken antippen für Details</span></h2>' + chanPlan(b, all, u.rad || "") + (String(u.rad || "").endsWith(":" + b) ? radDet(u.rad, all) : "") + "</div>"; });
        const rl = all.filter(inB).slice().sort((a, b) => a.off - b.off || (b.util.all || 0) - (a.util.all || 0));
        return h + '<div class="card"><h2>Alle Funkmodule <span class="sub">nach Auslastung</span></h2>' + radioTable(rl, true) + "</div>";
      }
      if (tab === "hist") {
        h += rangeBar(lastHourPresets()) + bands; const t = d.tr; if (!t) return h;
        const l = t.list.filter(inB); if (t.err) return h + '<div class="card"><div class="empty">Verlauf nicht verfügbar: ' + esc(t.err) + "</div></div>";
        let pk = null; l.forEach((x) => x.pts.forEach((p) => { if (p[1] != null && p[0] >= r.t0 && p[0] <= r.t1 && (!pk || p[1] > pk.v)) pk = { v: p[1], t: p[0], x }; }));
        const step = (r.T1 - r.T0) / 96, mean = (b) => { const m = {}; l.filter((x) => x.band === b).forEach((x) => x.pts.forEach((p) => { if (p[1] == null) return; const i = Math.floor((p[0] - r.T0) / step), q = (m[i] = m[i] || [0, 0]); q[0] += p[1]; q[1]++; })); return Object.keys(m).map(Number).sort((a, c) => a - c).map((i) => [r.T0 + (i + 0.5) * step, Math.round(m[i][0] / m[i][1])]); };
        const bs = ["24", "5", "6"].filter((b) => l.some((x) => x.band === b && x.pts.length));
        if (!bs.length) return h + '<div class="card"><div class="empty">Central liefert für diesen Zeitraum keinen Verlauf.</div></div>';
        h += '<div class="card"><h2>Mittel je Band <span class="sub">' + (pk ? "Spitze " + pk.v + " % · " + esc(pk.x.ap) + " · " + tsFull(pk.t, spanMs()) : "") + "</span></h2>" + legendOf(bs.map((b) => [BAND[b][0], BAND[b][1]])) + tsChart({ h: 180, t0: r.t0, t1: r.t1, pl: 46, zoom: 1, yMin: 0, yMax: 100, fmt: (x) => Math.round(x) + " %", refs: [{ v: 70, col: "var(--crit)" }], series: bs.map((b) => ({ name: BAND[b][0], col: BAND[b][1], pts: mean(b) })) }) + "</div>";
        return h + '<div class="card"><h2>Je Funkmodul <span class="sub">höchster Wert je Abschnitt · Zeile antippen = Access Point</span></h2>' + heatRows(l, r) + heatAxis(r) + '<div class="legend" style="margin-top:8px"><span><span class="sq" style="background:var(--acc);opacity:.5"></span>unter 50 %</span><span><span class="sq" style="background:var(--warn)"></span>ab 50 %</span><span><span class="sq" style="background:var(--crit)"></span>ab 70 %</span></div>' + (d.all > t.n ? '<div class="note">Gezeigt werden die ' + t.n + " derzeit vollsten von " + d.all + " Funkmodulen.</div>" : "") + "</div>";
      }
      h += rangeBar(lastHourPresets()) + bands; const A = d.air; if (!A) return h;
      if (!A.ev) return h + '<div class="card"><div class="empty">AirMatch-Verlauf nicht verfügbar: ' + esc(A.err) + "</div></div>";
      if (A.none) return h + '<div class="card"><div class="empty">Central liefert für die Access Points dieser Site keine AirMatch-Daten.</div></div>';
      const ev = A.ev.filter(inB), inZ = ev.filter((e) => e.t >= r.t0 && e.t <= r.t1), n = (f) => nf(inZ.filter(f).length);
      if (inZ.length) h += '<div class="facts">' + (inZ.some((e) => e.first) ? fact("Kanalplan übernommen", n((e) => e.first)) : "") + fact("Kanalwechsel", n((e) => e.ch0)) + fact("Sendeleistung geändert", n((e) => e.pw)) + fact("Störung oder Rauschen", n((e) => e.kind === "noise")) + fact("Radar (DFS)", n((e) => e.kind === "radar")) + fact("Access Points betroffen", nf(new Set(inZ.map((e) => e.apId)).size)) + "</div>";
      h += '<div class="card"><h2>Änderungen <span class="sub">' + nf(inZ.length) + " · " + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>";
      if (!ev.length) h += '<div class="empty">Keine Änderungen an Kanal oder Sendeleistung in diesem Zeitraum.</div>';
      else h += tsChart({ h: 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: [], marks: ev.map((e) => ({ t: e.t, col: AIRK[e.kind][1], label: airLab(e), sub: [e.ap, bandTxt(e.band), airWhat(e)].filter(Boolean).join(" · ") })) }) + legendOf(Object.values(AIRK)) + airList(inZ.slice(0, u.limit || 100), "am") + (inZ.length > (u.limit || 100) ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + ((u.limit || 100) + 100) + ')">Weitere anzeigen</button></div>' : "");
      return h + (A.all > A.n ? '<div class="note">Ausgewertet sind ' + A.n + " von " + A.all + " Funkmodulen, die mit den jüngsten Änderungen zuerst.</div>" : "") + "</div>" + airState((A.state || []).filter(inB));
    },
    apps(d, v) {
      const u = v.ui, l = d.list, q = (u.q || "").toLowerCase(), sum = l.reduce((s, a) => s + a.n, 0), rk = (k) => l.filter((a) => a.rl === k).length;
      v.sub = nf(l.length) + " Applikationen erkannt · " + spanTxt(); $("dSub").textContent = v.sub;
      v.after = () => { const i = $("appQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      const none = '<div class="card"><div class="empty">Central meldet in diesem Zeitraum keine Applikationen. Dafür muss auf den Access Points die Applikationserkennung (Application Visibility) aktiv sein.</div></div>';
      if (!l.length) return appSpan() + none;
      const f = l.filter((a) => (!q || (a.name + " " + a.cats.join(" ")).toLowerCase().includes(q)) && (!u.cat || a.cats.includes(u.cat)) && (!u.risk || a.rl === u.risk));
      const land = {}; l.forEach((a) => a.land.forEach((x) => (land[x] = (land[x] || 0) + 1))); const ll = Object.entries(land).sort((a, b) => b[1] - a[1]).slice(0, 10);
      const cm = Math.max(1, ...d.cats.map((c) => c.n)), pickC = (c) => ' data-cat="' + esc(c) + '" onclick="setUi(\'cat\',this.classList.contains(\'on\')?\'\':this.dataset.cat)"';
      let h = '<div class="facts">' + fact("Datenmenge", nB(sum)) + fact("Applikationen", nf(l.length)) + fact("Top-Applikation", esc(l[0].name)) + fact("Top-Kategorie", d.cats.length ? esc(d.cats[0].name) : "–") + "</div>";
      h += '<div class="chips"><input class="search" id="appQ" placeholder="Suchen: Name, Kategorie …" value="' + esc(u.q || "") + '" oninput="stack[stack.length-1].ui.q=this.value;stack[stack.length-1].ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + chip("24 h", TR.span !== "7d", "setSpan('1d')") + chip("7 Tage", TR.span === "7d", "setSpan('7d')") + (u.cat ? chip(esc(u.cat) + '<span class="x">✕</span>', true, "setUi('cat','')") : "") + (u.risk ? chip(RISK[u.risk] + '<span class="x">✕</span>', true, "setUi('risk','')") : "") + "</div>";
      h += '<div class="cols cols21"><div class="card"><h2>Top-Applikationen <span class="sub">' + (f.length < l.length ? nf(f.length) + " von " + nf(l.length) + " · " : "") + "antippen für Details</span></h2>" + appList(f, u, u.limit || 30) + "</div><div>";
      h += '<div class="card" style="margin-bottom:12px"><h2>Kategorien</h2>' + (d.cats.length ? d.cats.slice(0, 12).map((c) => '<div class="apr tap' + (u.cat === c.name ? " on" : "") + '"' + pickC(c.name) + '><div class="h"><b>' + esc(c.name) + '</b><span class="num">' + nB(c.n) + "</span></div>" + bar((c.n / cm) * 100, "var(--u3)") + "</div>").join("") + '<div class="note">Eine Applikation kann in mehreren Kategorien zählen.</div>' : '<div class="empty">Keine Daten.</div>') + "</div>";
      h += '<div class="card" style="margin-bottom:12px"><h2>Risiko <span class="sub">laut Central</span></h2>' + ["c", "w", "g", "n"].filter(rk).map((k) => '<div class="item tap" onclick="setUi(\'risk\',\'' + (u.risk === k ? "" : k) + '\')"><span class="dot ' + k + '"></span><div class="tx"><div class="tt">' + RISK[k] + '</div></div><div class="tm num">' + nf(rk(k)) + "</div></div>").join("") + "</div>";
      if (ll.length) h += '<div class="card"><h2>Zielländer <span class="sub">Anzahl Applikationen</span></h2>' + ll.map((x) => '<div class="apr"><div class="h"><b>' + esc(x[0]) + '</b><span class="num">' + nf(x[1]) + "</span></div>" + bar((x[1] / ll[0][1]) * 100, "var(--u2)") + "</div>").join("") + "</div>";
      return h + "</div></div>";
    },
    switches(d, v) {
      const u = v.ui, L = d.list, on = L.filter((x) => x.on);
      const pmax = on.reduce((s, x) => s + ((x.poe && x.poe.max) || 0), 0), pdraw = on.reduce((s, x) => s + ((x.poe && x.poe.draw) || 0), 0);
      const est = on.reduce((s, x) => s + (x.poeEst || 0), 0), estS = on.filter((x) => !u.sw || x.id === u.sw).reduce((s, x) => s + (x.poeEst || 0), 0);
      const pcol = (p) => (p >= 90 ? "var(--crit)" : p >= 75 ? "var(--warn)" : "var(--good)"), pdot = (p) => (p >= 90 ? "c" : p >= 75 ? "w" : "g");
      const W = (x) => (Math.round(x * 10) / 10).toLocaleString(LOC) + " W";
      const pg = (p) => G({ view: "port", id: p.swId + "|" + p.id, title: "Port " + p.id });
      const bad = d.ports.filter((p) => p.err || p.flaps > 0 || p.duplex === false);
      const score = (p) => p.flaps * 10 + (p.err ? 5 : 0) + (p.duplex === false ? 3 : 0);
      const totErr = d.ports.filter((p) => p.err).length, totFlap = d.ports.reduce((s, p) => s + p.flaps, 0);
      v.sub = on.length + " von " + L.length + " online" + (pmax ? " · PoE " + Math.round((pdraw / pmax) * 100) + " % belegt" : ""); $("dSub").textContent = v.sub;
      if (!L.length) return '<div class="card"><div class="empty">An dieser Site gibt es keine Switches.</div></div>';
      const swChips = (key) => (L.length > 1 ? '<div class="chips">' + chip("Alle Switches", !u.sw, "setUi('sw','')") + L.map((x) => chip(esc(x.name), u.sw === x.id, "setUi('sw','" + (u.sw === x.id ? "" : x.id) + "')")).join("") + "</div>" : "");
      const badTxt = (p) => [p.err, p.flaps ? p.flaps + "× Link-Abbruch (24 h)" : "", p.duplex === false ? "Halbduplex" : ""].filter(Boolean).join(" · ");
      // Übersicht
      let h = '<div class="facts">' + fact("Switches", '<span class="dot ' + (on.length === L.length ? "g" : on.length ? "w" : "c") + '"></span> ' + on.length + " / " + L.length)
        + fact("PoE gesamt", pmax ? '<span class="dot ' + pdot((pdraw / pmax) * 100) + '"></span> ' + W(pdraw) + '<div class="fsub">von ' + W(pmax) + " · " + Math.round((pdraw / pmax) * 100) + " %</div>" : pdraw ? W(pdraw) : est ? "≈ " + W(est) + '<div class="fsub">laut AP</div>' : "–")
        + fact("Ports aktiv", d.portErr ? "–" : nf(d.ports.filter((p) => p.up).length) + " / " + nf(d.ports.length))
        + fact("Ports mit Hinweis", d.portErr ? "–" : '<span class="dot ' + (totErr ? "w" : "g") + '"></span> ' + nf(totErr))
        + fact("Link-Abbrüche · 24 h", d.flapErr ? "–" : '<span class="dot ' + (totFlap ? "w" : "g") + '"></span> ' + nf(totFlap)) + "</div>";
      h = h.replace('<div class="fact"><div class="l">PoE gesamt', '<div class="fact tap" onclick="setTab(\'poe\')"><div class="l">PoE gesamt');
      h += '<div class="chips"><button class="chip"' + G({ view: "auth", title: "Port-Authentifizierung" }) + ">Port-Authentifizierung ›</button></div>";
      h += '<div class="cols"><div class="card"><h2>PoE je Switch <span class="sub">antippen = Ports</span></h2>' + (L.some((x) => x.poe) ? L.filter((x) => x.poe).map((x) => {
        const pc = x.poe.max ? (x.poe.draw / x.poe.max) * 100 : 0;
        return '<div class="lrow tap"' + G({ view: "device", id: x.id, title: x.name, ui: { tab: "ports" } }) + '><div class="nm"><b><span class="dot ' + (!x.on ? "c" : x.poe.max ? pdot(pc) : "g") + '"></span> ' + esc(x.name) + "</b><small>" + stkB(x) + esc(x.model) + " · " + x.poePorts + " PoE-Ports" + (x.poe.max ? " · " + Math.round(pc) + " % belegt" : "") + (x.on ? "" : " · offline") + "</small></div>"
          + (x.poe.max ? bar(pc, pcol(pc)) : '<div></div>') + '<div class="p num">' + W(x.poe.draw) + (x.poe.max ? '<small style="display:block;color:var(--t2);font-weight:500">von ' + W(x.poe.max) + "</small>" : "") + "</div></div>";
      }).join("") : '<div class="empty">' + (d.ports.some((p) => p.poeOn) ? "PoE ist an " + d.ports.filter((p) => p.poeOn).length + (d.ports.filter((p) => p.poeOn).length === 1 ? " Port" : " Ports") + " aktiv. Central liefert dafür keine Wattwerte." + (est ? " Die Access Points melden selbst " + W(est) + "." : "") : "Kein Switch meldet PoE.") + "</div>") + "</div>";
      const top = bad.slice().sort((a, b) => score(b) - score(a)).slice(0, 6);
      h += '<div class="card"><h2>Auffällige Ports <span class="sub">antippen = Verlauf</span></h2>' + (d.portErr ? '<div class="empty">Ports nicht verfügbar.</div>' : top.length ? top.map((p) => '<div class="item tap"' + pg(p) + '><span class="dot ' + (p.flaps > 2 ? "c" : "w") + '"></span><div class="tx"><div class="tt">' + esc(p.sw) + " · " + esc(p.id) + '</div><div class="dd">' + esc(badTxt(p) + (p.nb ? " · " + p.nb : "")) + '</div></div>' + kI(p.kn) + '<span class="chev"></span></div>').join("")
        + (bad.length > top.length ? '<div class="item tap" onclick="setTab(\'err\')"><div class="tx"><div class="tt link">Alle ' + bad.length + " auffälligen Ports ›</div></div></div>" : "") : '<div class="empty">Keine Hinweise und keine Link-Abbrüche.</div>') + "</div></div>";
      h += '<div class="card"><h2>Switches <span class="sub">antippen = Details</span></h2>' + L.map((x) => '<div class="item tap' + (x.on ? "" : " dim") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><span class="dot ' + (x.on ? (x.errPorts || x.flaps ? "w" : "g") : "c") + '"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + stkB(x) + esc([x.model, x.ip, x.ver, x.on ? x.portsUp + " / " + x.ports + " Ports aktiv" : "offline · zuletzt " + ago(x.seen), x.errPorts ? x.errPorts + " mit Hinweis" : "", x.hd ? x.hd + "× Halbduplex" : ""].filter(Boolean).join(" · ")) + '</div></div>' + kI(x.kn) + '<span class="chev"></span></div>').join("") + "</div>";
      // PoE
      const pp = d.ports.filter((p) => p.poeOn && (!u.sw || p.swId === u.sw)).sort((a, b) => (b.poe || b.poeAp || 0) - (a.poe || a.poeAp || 0)), pm = Math.max(1, ...pp.map((p) => p.poe || p.poeAp || 0));
      h += "<!--T:poe-->" + swChips() + '<div class="card"><h2>PoE-Verbraucher <span class="sub">' + pp.length + (pp.length === 1 ? " Port · " : " Ports · ") + (estS && !pp.some((p) => p.poe) ? "≈ " + W(estS) + " laut AP" : W(pp.reduce((s, p) => s + (p.poe || 0), 0) || on.filter((x) => !u.sw || x.id === u.sw).reduce((s, x) => s + ((x.poe && x.poe.draw) || 0), 0))) + "</span></h2>"
        + (!pp.length ? '<div class="empty">Central meldet an keinem Port, dass er Strom liefert.</div>' : pp.map((p) => '<div class="lrow tap"' + pg(p) + '><div class="nm"><b>' + esc(p.nb || p.desc || p.id) + "</b><small>" + esc((L.length > 1 ? p.sw + " · " : "") + p.id + (p.usage ? " · " + p.usage : "") + (p.up ? "" : " · inaktiv")) + (p.poeStd || p.poeCls ? "<br>" + esc(poeKl(p).join(" · ")) : "") + "</small></div>" + bar(((p.poe || p.poeAp || 0) / pm) * 100, "var(--acc)") + '<div class="p num">' + (p.poe != null ? W(p.poe) : p.poeAp ? "≈ " + W(p.poeAp) + '<small style="display:block;color:var(--t2);font-weight:500">laut AP</small>' : "aktiv") + "</div></div>").join("")) + "</div>" + poeMore(d, u);
      // Port-Fehler
      const bl = bad.filter((p) => !u.sw || p.swId === u.sw).sort((a, b) => score(b) - score(a));
      h += "<!--T:err-->" + swChips() + '<div class="card"><h2>Auffällige Ports <span class="sub">Link-Abbrüche 24 h · Hinweise des Switches</span></h2>'
        + (d.portErr ? '<div class="empty">Ports nicht verfügbar.</div>' : !bl.length ? '<div class="empty">Keine Hinweise und keine Link-Abbrüche.</div>' : phone()
          ? bl.map((p) => '<div class="item tap"' + pg(p) + '><span class="dot ' + (p.flaps > 2 ? "c" : "w") + '"></span><div class="tx"><div class="tt">' + esc(p.sw) + " · " + esc(p.id) + '</div><div class="dd">' + esc(badTxt(p) + (p.nb ? " · " + p.nb : "")) + '</div></div>' + kI(p.kn) + '<span class="chev"></span></div>').join("")
          : "<div class='tw'><table><thead><tr><th>Switch</th><th>Port</th><th>Status</th><th>Nachbar</th><th class='r'>Link-Abbrüche</th><th>Hinweis</th></tr></thead><tbody>"
            + bl.map((p) => '<tr class="tap"' + pg(p) + '><td class="nm">' + esc(p.sw) + '</td><td class="num"><b>' + esc(p.id) + "</b>" + kI(p.kn) + (p.uplink ? ' <span class="badge">Uplink</span>' : "") + '</td><td><span class="dot ' + (p.up ? "g" : "n") + '"></span> ' + (p.disabled ? "deaktiviert" : p.up ? (p.speed ? spdTx(p.speed) : "aktiv") : "inaktiv") + '</td><td class="nm" style="max-width:220px">' + esc(p.nb || p.desc || "–") + '</td><td class="r num"' + (p.flaps ? ' style="color:var(--badT)"' : "") + ">" + nf(p.flaps) + '</td><td class="nm" style="max-width:260px">' + esc([p.err, p.duplex === false ? "Halbduplex" : ""].filter(Boolean).join(" · ") || "–") + "</td></tr>").join("") + "</tbody></table></div>")
        + '<div class="muted" style="font-size:12.5px;margin-top:8px">Link-Abbrüche stammen aus den Switch-Events der letzten 24 h. Port antippen zeigt den Verlauf.' + (d.truncated ? " Es wurden nur die Ports der ersten " + d.truncated + " Switches geladen." : "") + "</div></div>";
      return tabbed(h, v, [["ov", "Übersicht"], ["poe", "PoE (" + d.ports.filter((p) => p.poeOn).length + ")"], ["err", "Auffällig (" + bad.length + ")"]]);
    },
    devices(d, v) {
      const u = v.ui, t = u.type || "ap";
      const q = (u.q || "").toLowerCase(), MANY = 20, HOT = 50;
      const all = d.list.filter((x) => x.type === t);
      const l = all.filter((x) => (!q || [x.name, x.model, x.ip, x.serial, x.ver, fmac(x.mac)].join(" ").toLowerCase().includes(q)) && (!u.st || (u.st === "on" ? x.on : x.on === false))
        && (t !== "switch" || !u.stk || x.stk) && (!u.hot || (x.on && x.umax >= HOT)) && (!u.many || (x.on && (x.clients || 0) >= MANY))).sort((a, b) => (u.sort === "util" ? b.umax - a.umax : u.sort === "cli" ? (b.clients || 0) - (a.clients || 0) : a.on - b.on) || a.name.localeCompare(b.name));
      v.after = () => { const i = $("devQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      const fH = '<div class="chips"><input class="search" id="devQ" placeholder="Suchen: Name, Modell, IP, Seriennummer …" value="' + esc(u.q || "") + '" oninput="stack[stack.length-1].ui.q=this.value;stack[stack.length-1].ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + chip("Online (" + all.filter((x) => x.on).length + ")", u.st === "on", "setUi('st','" + (u.st === "on" ? "" : "on") + "')") + chip("Offline (" + all.filter((x) => x.on === false).length + ")", u.st === "off", "setUi('st','" + (u.st === "off" ? "" : "off") + "')")
        + (t === "switch" && all.some((x) => x.stk) && all.some((x) => !x.stk) ? chip("Stacks (" + all.filter((x) => x.stk).length + ")", !!u.stk, "setUi('stk'," + (u.stk ? 0 : 1) + ")") : "")
        + (t === "ap" ? chip("Auslastung ≥ " + HOT + " % (" + all.filter((x) => x.on && x.umax >= HOT).length + ")", !!u.hot, "setUi('hot'," + (u.hot ? 0 : 1) + ")") + chip("≥ " + MANY + " Clients (" + all.filter((x) => (x.clients || 0) >= MANY).length + ")", !!u.many, "setUi('many'," + (u.many ? 0 : 1) + ")") + '<span style="margin-left:auto;color:var(--t2);font-size:13px">Sortieren:</span>' + [["", "Name"], ["util", "Auslastung"], ["cli", "Clients"]].map((s) => chip(s[1], (u.sort || "") === s[0], "setUi('sort','" + s[0] + "')")).join("") : "") + "</div>";
      v.title = typeT[t] ? (t === "ap" ? "Access Points" : t === "switch" ? "Switches" : t === "bridge" ? "5G Bridges" : "Gateways") : t; $("dTitle").textContent = v.title;
      v.sub = l.length === all.length ? all.filter((x) => x.on).length + " von " + all.length + " online" : l.length + " von " + all.length + " " + (t === "ap" ? "Access Points" : t === "switch" ? "Switches" : t === "bridge" ? "5G Bridges" : "Gateways"); $("dSub").textContent = v.sub;
      return '<div class="chips">' + [["ap", "Access Points"], ["switch", "Switches"], ["gateway", "Gateways"]].concat(d.list.some((y) => y.type === "bridge") ? [["bridge", "5G Bridges"]] : []).map((x) => chip(x[1] + " (" + d.list.filter((y) => y.type === x[0]).length + ")", t === x[0], "setUi('type','" + x[0] + "')")).join("") + (t === "ap" && all.length ? '<button class="chip"' + G({ view: "ssidmap", title: "SSIDs je Access Point" }) + ">SSIDs je Access Point ›</button>" : "") + (t === "switch" && all.length ? '<button class="chip"' + G({ view: "switches", title: "PoE & auffällige Ports" }) + ">PoE & auffällige Ports ›</button>" + '<button class="chip"' + G({ view: "auth", title: "Port-Authentifizierung" }) + ">Port-Authentifizierung ›</button>" : "") + '<button class="chip"' + G({ view: "topology", title: "Topologie" }) + ">Topologie ›</button>" + '<button class="chip"' + G({ view: "firmware", title: "Firmware" }) + ">Firmware ›</button></div>" + fH
        + (phone() ? "" : '<div class="card" style="padding-top:8px">' + (l.length ? "<div class='tw'><table><thead><tr><th>Name</th><th>Modell</th><th>IP</th><th>Firmware</th>" + (t === "ap" ? "<th class='r'>Clients</th><th class='r'>max. Auslastung</th>" : "") + "<th class='r'>Laufzeit / zuletzt</th></tr></thead><tbody>"
        + l.map((x) => '<tr class="tap' + (x.on !== false ? "" : " muted") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><td class="nm"><span class="dot ' + (x.on == null ? "n" : x.on ? "g" : "c") + '"></span> ' + esc(x.name) + kI(x.kn) + "</td><td>" + esc(x.model) + stkB(x) + '</td><td class="num">' + esc(x.ip || "–") + "</td><td>" + esc(x.ver || "–") + "</td>" + (t === "ap" ? '<td class="r num">' + (x.on ? nf(x.clients) : "–") + "</td>" + '<td class="r num">' + (x.on && x.umax >= 0 ? '<span style="color:' + (x.umax >= 50 ? "var(--warn)" : "var(--t2)") + '">' + x.umax + " %</span>" : "–") + "</td>" : "") + '<td class="r">' + (x.on ? dur(x.up) : x.seen ? ago(x.seen) : esc(x.status) || (x.on == null ? "Status unbekannt" : "")) + "</td></tr>").join("") + "</tbody></table></div>" : '<div class="empty">Keine Geräte dieses Typs an der Site.</div>') + "</div>")
        + (phone() ? '<div class="card">' + (l.length ? l.map((x) => '<div class="item tap' + (x.on !== false ? "" : " dim") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><span class="dot ' + (x.on == null ? "n" : x.on ? "g" : "c") + '"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + stkB(x) + esc([x.model, x.ip, x.ver, x.type === "ap" && x.on && x.umax >= 0 ? "Auslastung " + x.umax + " %" : ""].filter(Boolean).join(" · ")) + '</div></div>' + kI(x.kn) + '<div class="tm num">' + (t === "ap" && x.on ? nf(x.clients) + " Clients<br>" : "") + (x.on ? dur(x.up) : x.seen ? ago(x.seen) : esc(x.status) || (x.on == null ? "Status unbekannt" : "")) + "</div></div>").join("") : '<div class="empty">Keine Geräte dieses Typs an der Site.</div>') + "</div>" : "")
        + otherCard(d.other);
    },
    topology(d0, v) {
      const u = v.ui, ph = phone(), by = {}, kids = {}, MG = topoMg(d0, u.sel), d = topoF ? d0 : MG.d, vis = new Set(d.nodes.map((n) => n.id)), nV = d.links.filter((l) => vis.has(l.a) && vis.has(l.b)).length; d0.nodes.forEach((n, i) => { n.i = i; by[n.id] = n; }); d.nodes.forEach((n) => { if (n.p) (kids[n.p] = kids[n.p] || []).push(n); });
      const rk = { gateway: 0, switch: 1, bridge: 2, other: 2, ap: 3, um: 4 }, cmp = (a, b) => rk[a.type] - rk[b.type] || String(TN(a)).localeCompare(TN(b), undefined, { numeric: true });
      Object.values(kids).forEach((l) => l.sort(cmp));
      const R = d.root, rn = R && by[R.id], sure = R && !/none|guess/.test(R.how), LIM = ph ? 2 : 5;
      const linked = new Set(); d.links.forEach((l) => { linked.add(l.a); linked.add(l.b); });
      const tops = d.nodes.filter((n) => !n.p && (n === rn || linked.has(n.id))), iso = d.nodes.filter((n) => !n.p && n !== rn && !linked.has(n.id)).sort(cmp);
      v.sub = d.nodes.length + (d.nodes.length === 1 ? " Gerät" : " Geräte") + " · " + nV + (nV === 1 ? " Verbindung" : " Verbindungen"); $("dSub").textContent = v.sub;
      if (!d.nodes.length) return '<div class="card"><div class="empty">Central kennt an dieser Site keine Geräte.</div></div>';
      // Baum aufbauen: viele Geräte gleicher Art ohne eigene Nachbarn werden gebündelt
      let grouped = false;
      const tree = (n) => {
        const ks = kids[n.id] || [], out = [], sel = by[u.sel];
        ["gateway", "switch", "bridge", "other", "ap", "um"].forEach((t) => {
          const l = ks.filter((x) => x.type === t), leaf = l.filter((x) => !(kids[x.id] || []).length), key = n.i + t;
          l.filter((x) => !leaf.includes(x)).forEach((x) => out.push(tree(x)));
          if ((t === "ap" || t === "um") && leaf.length > LIM) { grouped = true; if (!u.all && u["g" + key] !== 1 && !leaf.includes(sel)) { out.push({ g: key, t, l: leaf, k: [] }); return; } }
          leaf.forEach((x) => out.push({ n: x, k: [] }));
        });
        return { n, k: out };
      };
      const F = tops.sort((a, b) => (b === rn) - (a === rn)).map(tree);
      const avail = Math.max(280, ($("dBody").clientWidth || 360) - (ph ? 28 : 40)), leaves = (t) => (t.k.length ? t.k.reduce((s, k) => s + leaves(k), 0) : 1), nL = F.reduce((s, t) => s + leaves(t), 0) || 1;
      const H = 84, GX = ph ? 8 : 14, GY = 104, top0 = 74, W = ph ? 108 : Math.max(112, Math.min(138, Math.floor((avail - 4) / nL - GX)));   // etwas schmaler, wenn dann alles passt
      let x0 = 0, depth = 0; const all = [];
      const place = (t, lv) => { t.lv = lv; depth = Math.max(depth, lv); all.push(t); if (!t.k.length) { t.x = x0 + W / 2; x0 += W + GX; } else { t.k.forEach((k) => place(k, lv + 1)); t.x = (t.k[0].x + t.k[t.k.length - 1].x) / 2; } };
      F.forEach((t) => place(t, 0));
      const tw = Math.max(x0 - GX, W), pad = Math.max(0, (avail - tw) / 2), mw = Math.max(tw, avail), mh = top0 + (depth + 1) * H + depth * GY + 4;
      const X = (t) => t.x + pad, Y = (t) => top0 + t.lv * (H + GY);
      const path = new Set(); let c = by[u.sel], g = 0; while (c && g++ < 40) { path.add(c.id); c = by[c.p]; }
      const VM = vModel(d0), V = VM.ids.includes(u.vlan) ? u.vlan : 0; if (V) path.clear();
      const full = path.size && rn && path.has(rn.id), hc = { c: "var(--crit)", w: "var(--warn)" };
      let svg = "", lab = "";
      const line = (x1, y1, x2, y2, o) => { const m = (y1 + y2) / 2; svg += '<path d="M' + x1 + " " + y1 + "C" + x1 + " " + m + " " + x2 + " " + m + " " + x2 + " " + y2 + '" fill="none" stroke="' + (o.on ? "var(--acc)" : o.col || "var(--t3)") + '" stroke-width="' + (o.on ? 3.5 : o.col ? 2.5 : 1.8) + '"' + (o.dash ? ' stroke-dasharray="5 5"' : "") + "/>"; };
      // Verbindung im Baum: gleich unter dem oberen Gerät zur Spalte des unteren, dann senkrecht. So haben beide Ports Platz
      const drop = (x1, y1, x2, y2, o) => { svg += '<path d="M' + x1 + " " + y1 + (x1 === x2 ? "" : "C" + x1 + " " + (y1 + 22) + " " + x2 + " " + (y1 + 4) + " " + x2 + " " + (y1 + 28)) + "L" + x2 + " " + y2 + '" fill="none" stroke="' + (o.on ? "var(--acc)" : o.col || "var(--t3)") + '" stroke-width="' + (o.on ? 3.5 : o.col ? 2.5 : 1.8) + '"' + (o.dash ? ' stroke-dasharray="5 5"' : "") + (o.dim ? ' opacity=".35"' : "") + "/>"; };
      if (F[0] && rn) line(X(F[0]), 38, X(F[0]), top0, { on: full, dash: !sure || /wlan|cell/.test(R.how) });
      const VS = {}, vl = (n) => { const l = d.links[n.l]; return l ? (VS[n.l] = VS[n.l] || VM.link(l, V)) : { st: null, w: "" }; };
      const vLine = (k) => { const s = (k.n ? [k.n] : k.l).map(vl), w = s.some((x) => x.w), on = s.some((x) => x.st), nk = s.every((x) => x.st == null); return { on: on && !w, col: w ? "var(--warn)" : "", dash: nk || s.every((x) => x.half), dim: !on && !w && !nk }; };
      const posOf = {}; all.forEach((t) => { if (t.n) posOf[t.n.id] = t; else t.l.forEach((x) => (posOf[x.id] = t)); });
      all.forEach((t) => t.k.forEach((k) => {
        const l = k.n && d.links[k.n.l], worst = k.g ? k.l.reduce((m, x) => { const h = (d.links[x.l] || {}).h; return h === "c" ? "c" : h || m; }, "") : l && l.h;
        drop(X(t), Y(t) + H, X(k), Y(k), V ? vLine(k) : { on: k.n && path.has(k.n.id), col: hc[worst], dash: l && l.stp === "block" });
        // Beide Ports, jeder bei seinem Gerät: oben der des oberen, unten der des unteren, dazwischen die Geschwindigkeit
        if (l) {
          const pp = l.a === t.n.id ? l.ap : l.bp, cp = l.a === t.n.id ? l.bp : l.ap, y1 = Y(t) + H + (t.k.length > 1 ? 30 : 6), y2 = Y(k) - 22, vs = V ? vl(k.n) : null, on = V ? (vs.st && !vs.w ? " on" : vs.st === "" ? " off" : "") : path.has(k.n.id) ? " on" : "";
          const tag = (y, x, c) => '<div class="tpl' + c + on + '" style="left:' + X(k) + "px;top:" + y + "px;max-width:" + (W + GX - 4) + 'px">' + x + "</div>", port = (p) => esc(portS(p[0])) + (p.length > 1 ? " +" + (p.length - 1) : "");
          lab += (pp.length ? tag(y1, port(pp), "") : "") + (cp.length ? tag(y2, port(cp), "") : "") + (V ? tag((y1 + y2) / 2, vs.w ? (vs.miss ? "einseitig" : "ungleich") : vs.st === "u" ? "untagged" : vs.st === "t" ? "tagged" : vs.st === "" ? "–" : "?", vs.w ? " vw" : " sp") : l.speed ? tag((y1 + y2) / 2, spdS(l.speed), " sp") : "");
        }
      }));
      // Querverbindungen, die nicht zum Baum gehören
      const used = new Set(d.nodes.map((n) => n.l).filter((x) => x != null)), extra = d.links.filter((l, i) => !used.has(i) && vis.has(l.a) && vis.has(l.b));
      extra.forEach((l) => { const a = posOf[l.a], b = posOf[l.b]; if (!a || !b || a === b) return; const p = X(a) < X(b) ? a : b, q = p === a ? b : a, y1 = Y(p) + H / 2, y2 = Y(q) + H / 2, x1 = X(p) + W / 2, x2 = X(q) - W / 2;
        if (p.lv === q.lv && x2 - x1 > 40) { const yb = y1 + H / 2 + 14; svg += '<path d="M' + X(p) + " " + (y1 + H / 2) + "C" + X(p) + " " + (yb + 16) + " " + X(q) + " " + (yb + 16) + " " + X(q) + " " + (y2 + H / 2) + '" fill="none" stroke="var(--t3)" stroke-width="1.8" stroke-dasharray="4 5"/>'; }
        else svg += '<path d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + '" fill="none" stroke="var(--t3)" stroke-width="1.8" stroke-dasharray="4 5"/>'; });
      const vSub = (n) => { const x = VM.node(n, V); return x.r === "?" ? "unbekannt" : !x.r ? "nicht dabei" : x.r === "own" ? "angelegt" : x.wl.length ? esc(x.wl.join(", ")) : x.cl ? "<span>" + vCnt(x.cl, "Client", "Clients") + "</span>" : x.u.length ? "<span>" + vCnt(x.u.length, "Port", "Ports") + "</span>" : "durchgereicht"; };
      const vCls = (n) => (V ? { use: " vu", pass: " vp", own: " vp", "?": "" }[VM.node(n, V).r] || (VM.node(n, V).r === "?" ? "" : " v0") : "");
      const box = (n) => ((l2) => '<div class="ti' + l2 + '">' + tIco(n.type) + '</div><b class="' + l2 + '">' + esc(midN(TN(n), 2 * Math.floor((W - 16) / 8))) + "</b>")(String(TN(n)).length > Math.floor((W - 16) / 7.6) ? " l2" : "") + '<small><span class="dot ' + tDot(n) + '"></span>' + (V ? vSub(n) : esc(n.type === "um" ? "nicht verwaltet" : n.on === false ? "offline" : n.model || typeT[n.type] || "")) + "</small>";
      const node = (n, st) => '<div class="tn tap' + (n.type === "um" ? " um" : "") + (u.sel === n.id ? " sel" : path.has(n.id) ? " on" : "") + vCls(n) + '" data-n="' + n.i + '" onclick="topoSel(' + n.i + ')"' + (st ? ' style="' + st + '"' : "") + ">" + box(n) + "</div>";
      const mxH = Math.max(320, innerHeight - (ph ? 190 : 170)), fitZ = Math.max(0.015, Math.min(1, avail / mw, mxH / mh)); v._mz = { mw, mh, fit: fitZ };
      if (v._z == null) v._z = Math.max(ph ? 0.8 : 0.7, fitZ);
      v._z = Math.max(fitZ, Math.min(2.5, v._z)); const Z = v._z;
      let map = '<div class="tmw"><div class="tmz"><button class="chip" onclick="topoZoom(1/1.4)" aria-label="Verkleinern">−</button><button class="chip num" id="tMapZ" onclick="topoZoom(0)">' + Math.round(Z * 100) + ' %</button><button class="chip" onclick="topoZoom(1.4)" aria-label="Vergrößern">+</button><button class="chip" onclick="topoZoom(-1)">Ganz zeigen</button></div><div class="tmap" id="tMap" style="max-height:' + mxH + 'px"><div id="tMapW" style="position:relative;margin:0 auto;overflow:hidden;width:' + mw * Z + "px;height:" + mh * Z + 'px"><div id="tMapI" class="' + topoLod(Z) + '" style="width:' + mw + "px;height:" + mh + "px;transform:scale(" + Z + ')"><svg width="' + mw + '" height="' + mh + '">' + svg + "</svg>";
      if (F[0] && rn) map += '<div class="tnet' + (full ? " on" : "") + '" style="left:' + X(F[0]) + 'px">' + tIco("net") + "Internet</div>";
      all.forEach((t) => { const st = "left:" + (X(t) - W / 2) + "px;top:" + Y(t) + "px;width:" + W + "px;height:" + H + "px";
        if (t.n) map += node(t.n, st); else { const off = t.l.filter((x) => x.on === false).length, bad = t.l.some((x) => tDot(x) !== "g" && tDot(x) !== "n"); const gu = V ? t.l.filter((x) => VM.node(x, V).r === "use").length : 0; map += '<div class="tn tg tap' + (V ? (gu ? " vu" : t.t === "um" ? "" : " v0") : "") + '" data-n="' + t.l.map((x) => x.i).join(" ") + '" onclick="topoGrp(\'' + t.g + '\')" style="' + st + '"><div class="ti">' + tIco(t.t) + "</div><b>" + t.l.length + " " + (t.t === "ap" ? (W < 128 ? "APs" : "Access Points") : "weitere") + '</b><small><span class="dot ' + (off ? "c" : bad ? "w" : t.t === "um" ? "n" : "g") + '"></span>' + (V ? (t.t === "um" ? "unbekannt" : gu + " von " + t.l.length) : off ? off + " offline" : "aufklappen") + "</small></div>"; } });
      map += lab + "</div></div></div></div>";
      // Kopf: erkannter Uplink
      const how = !R ? "" : { pin: "von dir festgelegt", gw: "Gateway der Site", net: "von Central als Internetzugang gemeldet", wlan: "Access Point mit WLAN-Uplink", cell: "Access Point mit Mobilfunk-Uplink", port: R.port ? "Uplink-Port " + R.port + ", Gegenstelle meldet kein LLDP" : "Gegenstelle am Uplink-Port", router: "Router oder Firewall, am Namen erkannt", guess: "vermutet: einziges fremdes Gerät am Switch", none: "Kein Uplink erkannt. Oben steht der Switch mit den meisten Verbindungen." }[R.how];
      let h = '<div class="card"><h2>Weg ins Internet <span class="sub">' + (R ? (R.how === "none" ? "nicht erkannt" : "über " + esc(TN(rn))) : "nicht erkannt") + "</span></h2>"
        + '<div class="muted" style="font-size:13px;margin:-2px 0 10px"><span class="dot ' + (sure ? "g" : "w") + '"></span> ' + esc(how || "Kein Uplink erkannt.") + (sure || !R ? "" : (R.how === "guess" ? "." : "") + " Tippe das richtige Gerät an, um es festzulegen." + (MG.hid && !topoF ? " <span>Fehlt es in der Grafik, blende die fremden Geräte ein.</span>" : "")) + "</div>"
        + (d0.nodes.length > 12 ? '<div class="tsr"><input class="search" id="topoQ" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Suchen: Name, Modell, IP, MAC, Seriennummer …" value="' + esc(u.q || "") + '" oninput="topoFind(this.value)" onkeydown="if(event.key===\'Enter\')topoHit()"><button class="chip" id="topoX" onclick="topoFind(\'\',1)" aria-label="Suche leeren">✕</button></div><div id="topoHits"></div>' : "")
        + (MG.hid ? '<div class="chips" id="tFr" style="margin-bottom:8px">' + chip("Nur Central", !topoF, "topoFr(0)") + chip("Auch fremde (" + MG.hid + ")", topoF, "topoFr(1)") + "</div>" : "")
        + (grouped ? '<div class="chips" style="margin-bottom:8px">' + chip("Geräte bündeln", !u.all, "topoAll(0)") + chip("Einzeln zeigen", !!u.all, "topoAll(1)") + "</div>" : "") + (vPick(VM, V) || vLater(d)) + map
        + (V ? '<div class="legend"><span><i class="tl" style="background:var(--acc)"></i>führt VLAN ' + V + '</span><span><i class="tl" style="background:var(--warn)"></i>Seiten passen nicht zusammen</span><span><i class="tl" style="opacity:.35"></i>führt es nicht</span><span><i class="tl ds"></i>nicht sicher bekannt</span></div></div>' : '<div class="legend"><span><i class="tl"></i>Verbindung</span><span><i class="tl" style="background:var(--warn)"></i>auffällig</span><span><i class="tl" style="background:var(--crit)"></i>gestört</span>' + (extra.length ? '<span><i class="tl ds"></i>zusätzlich</span>' : "") + '<span class="muted">Gerät antippen = Uplink und Details</span></div></div>');
      if (V) h += vCards(d, VM, V);
      const brN = (n) => n.type === "bridge" && !d.links.some((l) => l.a === n.id || l.b === n.id);
      const s = by[u.sel];
      if (s) {
        const l = d.links[s.l], pn = s.p && by[s.p], me = (x) => (x.a === s.id ? x.ap : x.bp).join(", "), ot = (x) => (x.a === s.id ? x.bp : x.ap).join(", "), ch = []; let q = s, k = 0; while (q && k++ < 40) { ch.push(q); q = by[q.p]; }
        const ut = s.upl && { wlan: "WLAN", cell: "Mobilfunk", mesh: "Mesh", eth: "Ethernet" }[s.upl.kind], end = ch[ch.length - 1] === rn;
        h += '<div class="card" id="tDet"><h2><span class="dot ' + tDot(s) + '"></span> <span>' + esc(TN(s)) + '</span> <span class="sub">' + (s.type === "um" ? "nicht verwaltet" : esc(typeT[s.type] || s.model)) + "</span>" + (s.dev ? '<button class="chip tlb"' + G({ view: "device", id: s.id, title: TN(s) }) + ">Gerät öffnen ›</button>" : "") + '</h2><div class="facts">'
          + fact("Uplink zu", pn ? esc(TN(pn)) + (l && ot(l) ? '<div class="fsub">Port ' + esc(ot(l)) + "</div>" : "") : s === rn ? "Internet" + (R.port ? '<div class="fsub">Port ' + esc(R.port) + "</div>" : "") : "nicht erkannt")
          + (l && me(l) ? fact("Eigener Port", esc(me(l))) : "") + (l && l.speed ? fact("Geschwindigkeit", spdTx(l.speed)) : "") + (ut ? fact("Uplink-Art", ut + (s.upl.ssid ? '<div class="fsub">' + esc(s.upl.ssid) + "</div>" : "")) : "")
          + (s.model ? fact("Modell", esc(s.model)) : "") + (s.ip ? fact("IP-Adresse", esc(s.ip)) : "") + (s.mac ? fact("MAC", '<span class="num">' + esc(fmac(s.mac)) + "</span>") : "") + "</div>";
        const why = [s.hr, l && l.hr].filter(Boolean); if (why.length) h += '<div class="sec">Hinweis von Central</div><div class="ltx">' + esc(why.join(" · ")) + "</div>";
        h += '<div class="sec">Weg ins Internet</div><div class="tway">' + ch.map((n, i) => "<span" + (i ? ' class="link" onclick="topoSel(' + n.i + ')"' : "") + ">" + esc(TN(n)) + "</span>").join(" → ") + (end ? (sure ? " → Internet" : " → Internet (vermutet)") : " → ?") + "</div>";
        const ls = d.links.filter((x) => x.a === s.id || x.b === s.id);
        if (ls.length) h += '<div class="sec">Verbindungen <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + ls.length + '</span></div><div style="max-height:320px;overflow-y:auto">' + ls.map((x) => { const o = by[x.a === s.id ? x.b : x.a]; return '<div class="item tap" onclick="topoSel(' + o.i + ')"><span class="dot ' + (x.h || "g") + '"></span><div class="tx"><div class="tt">' + esc(TN(o)) + (x === l ? ' <span class="badge">Uplink</span>' : "") + '</div><div class="dd">' + esc([me(x) ? "Port " + me(x) : "", ot(x) ? "dort " + ot(x) : "", x.lag ? "LAG" : "", x.stp ? "durch STP blockiert" : ""].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + (x.speed ? spdTx(x.speed) : "") + "</div></div>"; }).join("") + "</div>";
        const pin = R && R.how === "pin" && R.id === s.id;
        if (pin || !/^um\|.*:/.test(s.id) && s !== rn && !brN(s)) h += '<div style="padding-top:10px"><button class="chip" onclick="topoPin(' + (pin ? -1 : s.i) + ')">' + (pin ? "Uplink wieder automatisch erkennen" : "Als Weg ins Internet festlegen") + "</button></div>";
        h += "</div>";
      }
      if (iso.length) h += '<div class="card"><h2>Ohne erkannte Verbindung <span class="sub">' + iso.length + '</span></h2><div class="tiso">' + iso.map((n) => node(n, "")).join("") + '</div><div class="note">Offline-Geräte und Geräte ohne LLDP nimmt Central nicht in die Topologie auf.</div></div>';
      if (!V) h += vCards(d, VM, 0);
      const nt = [d.src === "lldp" ? "Die Topologie von Central ist nicht verfügbar" + (d.err ? " (" + esc(d.err) + ")" : "") + ". Gezeigt werden die LLDP-Nachbarn der Switch-Ports." : "Quelle: Topologie von Central (LLDP, dort alle 5 Minuten aktualisiert), ergänzt um die Nachbarn der Switch-Ports.", d.unk ? d.unk === 1 ? "Central zählt an dieser Site ein weiteres Gerät, ohne es zu benennen." : "Central zählt an dieser Site " + d.unk + " weitere Geräte, ohne sie zu benennen." : "", d.more ? "Ports wurden nur für die ersten 12 Switches abgefragt." : ""].filter(Boolean);
      h += nt.map((t) => '<div class="note">' + t + "</div>").join("");
      v.after = () => { topoMark(); const m = $("tMap"); if (!m) return; const z = v._z, s0 = posOf[u.sel] || F[0];
        if (v._sx == null) { v._sx = Math.max(0, (s0 ? X(s0) : 0) * z - m.clientWidth / 2); v._sy = posOf[u.sel] ? Math.max(0, (Y(s0) + H / 2) * z - m.clientHeight / 2) : 0; }
        m.scrollLeft = v._sx; m.scrollTop = v._sy || 0; m.addEventListener("scroll", () => { v._sx = m.scrollLeft; v._sy = m.scrollTop; }, { passive: true }); topoPinch(m);
        if (u._show) { u._show = 0; const e = $("tDet"); if (e && e.getBoundingClientRect().top > innerHeight - 160) e.scrollIntoView({ block: "nearest", behavior: "smooth" }); } };
      return h;
    },
    port(d, v) {
      const r = range(), c = d.cur; v.sub = d.dev.name; $("dSub").textContent = v.sub;
      const ev = (d.events || []).filter((e) => e.t >= r.T0), tl = portTl(ev, r.T1, linkCtx(d.dev, c, d.evFrom, r)), inZ = ev.filter((e) => e.t >= r.t0 && e.t <= r.t1), downMs = tl.segs.filter((x) => x.down).reduce((s, x) => s + Math.max(0, Math.min(r.t1, x.t1) - Math.max(r.t0, x.t0)), 0);
      let h = '<div class="facts">' + fact("Status", c ? '<span class="dot ' + (c.disabled ? "n" : c.up ? "g" : "c") + '"></span> ' + (c.disabled ? "deaktiviert" : c.up ? "aktiv" + (c.speed ? " · " + spdTx(c.speed) : "") : "inaktiv") + (c.duplex === false ? " · Halbduplex" : "") : "–")
        + fact("Switch", esc(d.dev.name), { view: "device", id: d.dev.id, title: d.dev.name, ui: { tab: "ports", port: d.port } }) + (c ? portFacts(c) : "") + "</div>" + kCard(d.kn);
      if (c && c.err) h += '<div class="card"><h2><span class="dot w"></span> Hinweis des Switches</h2><div class="ltx">' + esc(c.err) + "</div>" + (c.errRaw ? '<div class="fsub" style="margin-top:6px;word-break:break-all"><span>Meldung in Central:</span> <code>' + esc(c.errRaw) + "</code></div>" : "") + "</div>";
      if (d.clients.length) h += '<div class="card"><h2>Clients an diesem Port <span class="sub">' + d.clients.length + "</span></h2>" + d.clients.map((x) => '<div class="item tap"' + G({ view: "client", id: x.mac, title: x.name }) + '><span class="dot g"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + esc([x.mfr, x.ip, x.vlan ? "VLAN " + x.vlan : ""].filter(Boolean).join(" · ")) + '</div></div><span class="chev"></span></div>').join("") + "</div>";
      h += trafCard(d.traf, r, { speed: c && c.up ? c.speed : 0 });
      h += '<div class="card"><h2>Link und Ereignisse <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>";
      if (d.events == null) return h + '<div class="empty">Events nicht verfügbar.</div></div>';
      h += '<div class="facts" style="margin-bottom:10px">' + fact("Link-Abbrüche", nf(inZ.filter(portDown).length)) + fact("Down-Zeit", downMs ? dur(Math.round(downMs / 1000)) : "0") + "</div>";
      h += '<div class="sec" style="margin-top:0">Link (Up / Down)</div>' + tsChart({ h: tl.segs.length ? 74 : 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: tl.segs, marks: tl.marks }) + legendOf(linkLeg([tl])) + (tl.how ? '<div class="note" style="margin-top:4px">' + tl.how + "</div>" : "");
      return h + '<div class="sec">Port-Ereignisse im Zeitraum <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + inZ.length + "</span></div>" + eventList(inZ, "dev", {}, "pz") + "</div>";
    },
    device(d, v) {
      const n = d.d, u = v.ui, up = d.uplink;
      v.sub = (typeT[n.type] || n.type) + (n.model ? " · " + n.model : ""); $("dSub").textContent = v.sub;
      let h = '<div class="facts">'
        + fact("Status", '<span class="dot ' + (n.on == null ? "n" : n.on ? "g" : "c") + '"></span> ' + (n.on == null ? "von Central nicht gemeldet" : n.on ? "Online" : "Offline" + (n.seen ? " · " + ago(n.seen) : "")))
        + fact("Modell", esc(n.model || "–")) + fact("IP-Adresse", esc(n.ip || "–")) + fact("MAC", '<span class="num">' + esc(fmac(n.mac)) + "</span>")
        + fact("Seriennummer", esc(n.serial || "–")) + fact("Firmware", esc(n.ver || (d.fw && d.fw.ver) || "–") + (d.fw ? '<div class="fsub' + (d.fw.kind === "sec" || d.fw.kind === "fail" ? " bad" : "") + '">' + (d.fw.kind === "ok" ? (d.fw.newer ? "<span>empfohlen:</span> " + esc(d.fw.rec) : "aktuell") : (d.fw.rec ? "<span>empfohlen:</span> " + esc(d.fw.rec) + " · " : "") + "<span>" + FK[d.fw.kind][0] + "</span>") + "</div>" : "") + (n.type === "switch" && fwCx(n.model, n.ver) ? '<div class="fsub tap" onclick="fwNav()">Feature Navigator ↗</div>' : "")) + fact("Laufzeit", n.on ? dur(n.up) : "–")
        + (n.type === "ap" ? fact("Clients", nf(n.clients), { view: "clients", title: "Clients an " + n.name, ui: { ap: n.mac } }) : "")
        + (d.cpu != null ? fact("CPU / Speicher", d.cpu + " % / " + (d.mem != null ? d.mem + " %" : "–")) : d.mem != null ? fact("Speicher", d.mem + " %") : "")
        + (d.watt != null ? fact("Leistungsaufnahme", d.watt.toLocaleString(LOC) + " W") : "") + (d.pwr && d.pwr.std ? fact("PoE-Standard", esc(d.pwr.std)) : d.pwr && d.pwr.raw ? fact("Stromversorgung", d.pwr.dc ? "Netzteil" : esc(d.pwr.raw)) : "") + (d.reboot ? fact("Letzter Neustart", esc(d.reboot)) : "") + (d.group ? fact("Gruppe", esc(d.group)) : "") + (d.role ? fact("Rolle", esc(d.role)) : "") + (d.extIp ? fact("Öffentliche IP", esc(d.extIp)) : "")
        + (d.upl && d.upl.kind && d.upl.kind !== "eth" ? fact("Uplink-Art", { wlan: "WLAN", cell: "Mobilfunk", mesh: "Mesh" }[d.upl.kind] + (d.upl.ssid ? '<div class="fsub">' + esc(d.upl.ssid) + "</div>" : "")) : "") + fact("Topologie", "Weg ins Internet", { view: "topology", title: "Topologie", ui: { sel: n.id } }) + fact("Zeitleiste", "Alle Ereignisse", { view: "timeline", title: "Ereignis-Zeitleiste", ui: { ap: n.id } })
        + (up ? fact("Uplink (LLDP)", esc(up.sw + " · " + up.port), { view: "port", id: up.swId + "|" + up.port, title: "Port " + up.port }) + fact("Uplink-Port", (up.speed ? spdTx(up.speed) : "–") + (up.duplex === false ? " · Halbduplex" : "") + (up.poe != null ? " · PoE " + up.poe.toLocaleString(LOC) + " W" : "")) : "")
        + "</div>" + kCard(d.kn);
      if (n.type === "bridge") h += '<div class="card"><h2>Weitere Angaben aus Central</h2>' + (d.info && d.info.length ? '<div class="facts">' + d.info.map(([k, x]) => fact(BRK[k] || esc(k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase())), typeof x === "object" ? new Date(x.t).toLocaleString(LOC, { dateStyle: "short", timeStyle: "short" }) : /^(yes|true)$/i.test(x) ? "ja" : /^(no|false)$/i.test(x) ? "nein" : esc(x.replace(/_/g, " ")))).join("") + "</div>" : '<div class="empty">Central nennt keine weiteren Angaben.</div>') + '<div class="note">Mobilfunkwerte wie Signal und Betreiber sind in der Schnittstelle von Central bisher nicht beschrieben.</div></div>';
      if (n.type === "ap") h += apBody(d, u); else if (d.ports) h += "<!--T:ports-->" + switchBody(d, u) + "<!--T:hist-->" + swHist(d);
      h += "<!--T:" + (/^(gateway|bridge)$/.test(n.type) ? "ov" : "ev") + '--><div class="card"><h2>Geräte-Events <span class="sub">' + spanTxt() + " · Antippen für Details</span></h2>" + rangeBar(lastHourPresets()) + (d.events == null ? '<div class="empty">Events nicht verfügbar.</div>' : eventList(d.events, "dev", u, "de")) + "</div>";
      return /^(gateway|bridge)$/.test(n.type) ? h.replace(/<!--T:\w+-->/g, "") : tabbed(h, v, n.type === "ap" ? [["ov", "Übersicht"], ["rf", "Funk"], ["cli", "SSIDs & Clients"], ["ev", "Events"]] : [["ov", "Übersicht"], ["ports", "Ports"], ["hist", "Verlauf"], ["ev", "Events"]]);
    },
    alarms(d, v) {
      const u = v.ui, f = u.f || "open", AF = (a, k) => k === "all" || (k === "open" ? !a.acked : k === "hand" ? a.hand : a.sev === k), l = d.list.filter((a) => AF(a, f));
      v.sub = l.length + (l.length === 1 ? " Alarm" : " Alarme") + " · 7 Tage"; $("dSub").textContent = v.sub;
      if (u.open && !u._did) { u._did = 1; v.after = () => { const el = document.getElementById("al_" + u.open); if (el) { el.classList.add("open"); el.previousElementSibling.scrollIntoView({ block: "center" }); } }; } else v.after = null;
      return '<div class="chips">' + [["open", "Offen"], ["critical", "Kritisch"], ["warn", "Warnung"], ["info", "Info"], ["hand", "In Central bearbeitet"], ["all", "Alle"]].filter((x) => x[0] !== "hand" || d.list.some((a) => a.hand)).map((x) => chip(x[1] + " (" + d.list.filter((a) => AF(a, x[0])).length + ")", f === x[0], "setUi('f','" + x[0] + "')")).join("") + "</div>"
        + '<div class="card">' + (l.length ? l.map((a) => '<div class="item tap' + (a.acked ? " dim" : "") + '" data-exp="al_' + esc(a.id) + '"><span class="dot ' + sevC[a.sev] + '"></span><div class="tx"><div class="tt">' + esc(a.title) + (a.def ? ' <span class="badge">zurückgestellt</span>' : a.acked ? ' <span class="badge">erledigt</span>' : "") + '</div><div class="dd">' + esc(a.reasons || a.group) + '</div></div>' + kI(a.kn) + '<div class="tm">' + dt(a.t) + "<br>" + ago(a.t) + '</div></div><div class="exp" id="al_' + esc(a.id) + '">' + alDet(a) + "</div>").join("") : '<div class="empty">Keine Alarme für diesen Filter.</div>') + "</div>"
        + '<div class="note">Offene Alarme bleiben hier stehen, auch wenn sie älter als 7 Tage sind. Bestätigen geht nur in Central, das Dashboard liest nur.</div>';
    },
    interview(d, v) { return ivView(d, v); },
    known(d, v) { return ivView(d, v); },
    subs(d, v) {
      const u = v.ui, dd = (t) => (t ? new Date(t).toLocaleDateString(LOC, { day: "2-digit", month: "2-digit", year: "numeric" }) : "–"), inD = (n) => (n == null ? "ohne Ablauf" : n <= 0 ? "abgelaufen" : n === 1 ? "in 1 Tag" : "in " + n + " Tagen");
      const lt = (n) => (n == null ? "g" : n <= 30 ? "c" : n <= 90 ? "w" : "g"), st = (x) => (x.exp || x.soon ? "n" : lt(x.days)), rest = (x) => (x.exp ? "abgelaufen" : x.soon ? "noch nicht gestartet" : inD(x.days)), sub = (t) => { v.sub = t; $("dSub").textContent = t; };
      const right = '<div class="card"><h2>Mehr Angaben freischalten</h2><div class="ltx">Auslastung und einzelne Abonnements kommen aus HPE GreenLake. Der API-Client braucht dort Leserechte für „Devices and Subscription Service“.</div>' + (d.why ? '<div class="fsub" style="margin-top:6px"><span>Meldung:</span> <span>' + esc(d.why) + "</span></div>" : "") + "</div>";
      const iss = d.issues.length ? '<div class="card"><h2>Hinweise</h2>' + d.issues.map((i) => '<div class="item"><span class="dot ' + i.tone + '"></span><div class="tx"><div class="tt" style="white-space:normal">' + esc(i.text) + "</div></div></div>").join("") + "</div>" : "";
      const nIss = fact("Hinweise", d.issues.length ? '<span class="dot ' + d.issues[0].tone + '"></span> ' + d.issues.length : '<span class="dot g"></span> keine');
      if (!d.src) { sub("nicht verfügbar"); return '<div class="card"><div class="empty">Subscriptions nicht verfügbar.</div></div>' + right; }
      const late = d.late ? '<div class="note">Neue Abfrage fehlgeschlagen, gezeigt wird der letzte Stand.</div>' : "";
      if (d.src === "cen") {
        const M = d.months, mt = (x) => (x.d == null || x.d > 2 ? "g" : x.d ? "w" : "c"), li = (l) => l.filter((y) => y[0]).map((y) => "<span>" + nf(y[0]) + " " + (y[0] === 1 ? y[1].replace(/(Point|Switch|Gateway)(e?s)$/, "$1") : y[1]) + "</span>").join(" · ");
        sub("Ablauf in den nächsten 12 Monaten");
        return '<div class="facts">' + fact("Laufen in 12 Monaten ab", nf(M.reduce((s, x) => s + x.n, 0))) + fact("Nächster Ablauf", M.length ? '<span class="dot ' + mt(M[0]) + '"></span> ' + esc(M[0].m) : "–") + nIss + "</div>" + iss
          + '<div class="card"><h2>Ablauf je Monat</h2>' + (M.length ? M.map((x) => '<div class="item"><span class="dot ' + mt(x) + '"></span><div class="tx"><div class="tt">' + esc(x.m) + '</div><div class="dd">' + [li([[x.ap, "Access Points"], [x.sw, "Switches"], [x.gw, "Gateways"], [x.ot, "Sonstige"]]), li([[x.f, "Foundation"], [x.a, "Advanced"], [x.o, "Sonstige"]])].filter(Boolean).join("<br>") + '</div></div><div class="tm num">' + nf(x.n) + "</div></div>").join("") : '<div class="empty">In den nächsten 12 Monaten läuft nichts ab.</div>') + "</div>" + late + right;
      }
      const act = d.subs.filter((x) => !x.exp && !x.soon), old = d.subs.filter((x) => x.exp), nx = act.find((x) => x.t1), T1 = d.types[u.ty - 1];
      sub(act.length + (act.length === 1 ? " aktives Abonnement" : " aktive Abonnements"));
      let h = '<div class="facts">' + fact("Lizenztypen", nf(d.types.length)) + fact("Aktive Abonnements", nf(act.length)) + fact("Nächster Ablauf", nx ? '<span class="dot ' + lt(nx.days) + '"></span> ' + dd(nx.t1) + '<div class="fsub">' + inD(nx.days) + "</div>" : "–") + nIss + "</div>" + iss;
      h += '<div class="card"><h2>Lizenzen je Typ <span class="sub">genutzt / lizenziert</span></h2>' + (d.types.length ? d.types.map((t, i) => {
        const pc = t.ent && t.used != null ? (t.used / t.ent) * 100 : 0;
        return '<div class="lrow tap" onclick="setUi(\'ty\',' + (T1 === t ? 0 : i + 1) + ')"><div class="nm"><b><span class="dot ' + t.tone + '"></span> ' + esc(t.name) + "</b><small>" + (t.next ? "<span>nächster Ablauf</span> " + dd(t.next) + " · <span>" + inD(t.days) + "</span>" : t.n ? "ohne Ablauf" : t.soon ? "noch nicht gestartet" : "kein aktives Abonnement") + "</small></div>"
          + (t.used == null || !t.ent ? (phone() ? "" : "<span></span>") : bar(pc, pc >= 100 ? "var(--warn)" : "var(--good)")) + '<div class="p num">' + (t.used == null ? "–" : nf(t.used)) + " / " + nf(t.ent) + "</div></div>";
      }).join("") : '<div class="empty">Keine Lizenzen gefunden.</div>') + "</div>";
      const list = d.subs.filter((x) => (u.exp || !x.exp) && (!T1 || x.ty === T1.ty)), mark = (x) => (x.eval ? ' <span class="muted">Testlizenz</span>' : "");
      h += '<div class="card"><h2>Abonnements <span class="sub">nach Ablaufdatum</span></h2>' + (old.length || T1 ? '<div class="chips" style="margin-bottom:6px">' + (old.length ? chip("Aktuelle", !u.exp, "setUi('exp',0)") + chip("Mit abgelaufenen (" + d.subs.length + ")", !!u.exp, "setUi('exp',1)") : "") + (T1 ? chip(esc(T1.name) + " ✕", true, "setUi('ty',0)") : "") + "</div>" : "")
        + (!list.length ? '<div class="empty">Keine Abonnements.</div>' : phone()
          ? list.map((x) => '<div class="item"><span class="dot ' + st(x) + '"></span><div class="tx"><div class="tt">' + esc(x.name) + mark(x) + '</div><div class="dd"><span class="num">' + esc(x.subkey) + "</span><br><span>" + nf(x.q) + (x.q === 1 ? " Lizenz" : " Lizenzen") + "</span>" + (x.free != null ? " · <span>" + nf(x.free) + " frei</span>" : "") + "<br><span>" + dd(x.t0) + " – " + dd(x.t1) + '</span></div></div><div class="tm">' + rest(x) + "</div></div>").join("")
          : "<div class='tw'><table><thead><tr><th>Abonnement</th><th>Typ</th><th class='r'>Anzahl</th><th class='r'>frei</th><th>Beginn</th><th>Ende</th><th class='r'>Restlaufzeit</th></tr></thead><tbody>"
            + list.map((x) => '<tr><td class="num"><span class="dot ' + st(x) + '"></span> ' + esc(x.subkey) + "</td><td>" + esc(x.name) + mark(x) + (x.sku ? '<div class="fsub">' + esc(x.sku) + "</div>" : "") + '</td><td class="r num">' + nf(x.q) + '</td><td class="r num">' + (x.free != null ? nf(x.free) : "–") + '</td><td class="num">' + dd(x.t0) + '</td><td class="num">' + dd(x.t1) + '</td><td class="r">' + rest(x) + "</td></tr>").join("") + "</tbody></table></div>") + "</div>";
      return h + late + '<div class="note">Daten aus HPE GreenLake für den ganzen Arbeitsbereich, nicht nur für diese Site. Hinweise erscheinen auf der Übersicht, wenn Lizenzen in 90 Tagen ablaufen oder in den letzten 90 Tagen abgelaufen sind. Geprüft wird höchstens alle 6 Stunden.</div>';
    },
    firmware(d, v) {
      const u = v.ui, site = d.list.filter((x) => u.all || x.here), T = site.filter((x) => !u.type || x.type === u.type), l = T.filter((x) => !u.kind || (u.kind === "old" ? /^(sec|bug|upd|feat)$/.test(x.kind) : x.kind === u.kind)), cnt = (k) => T.filter((x) => x.kind === k).length, old = T.filter((x) => /^(sec|bug|upd|feat)$/.test(x.kind)).length, far = d.list.some((x) => !x.here);
      v.sub = d.part ? "keine Empfehlungen abrufbar" : old ? vCnt(old, "Update empfohlen", "Updates empfohlen") : "keine Updates empfohlen"; $("dSub").textContent = v.sub;
      const set = (k, x) => "setUi('" + k + "','" + (u[k] === x ? "" : x) + "')";
      let h = '<div class="chips">' + (far ? chip("Diese Site (" + d.list.filter((x) => x.here).length + ")", !u.all, "setUi('all',0)") + chip("Alle Sites (" + d.list.length + ")", !!u.all, "setUi('all',1)") + '<span style="width:10px"></span>' : "")
        + Object.keys(FT).filter((t) => site.some((x) => x.type === t)).map((t) => chip(FT[t] + " (" + site.filter((x) => x.type === t).length + ")", u.type === t, set("type", t))).join("") + "</div>";
      if (d.err) h += '<div class="card"><div class="empty">' + (/\b403\b/.test(d.err) ? "Das API-Konto darf die Firmware-Angaben nicht lesen (403)." : "Firmware-Empfehlungen nicht abrufbar: " + esc(d.err)) + "</div></div>";
      if (!d.part) h += '<div class="facts">' + Object.keys(FK).filter((k) => cnt(k)).map((k) => '<div class="fact tap' + (u.kind === k ? " asel" : "") + '" onclick="' + set("kind", k) + '"><div class="l"><span class="dot ' + FK[k][1] + '"></span> <span>' + FK[k][0] + '</span></div><div class="v">' + nf(cnt(k)) + "</div></div>").join("") + "</div>";
      // Gleiches Modell, gleiche Versionen und gleicher Befund = eine Zeile
      const g = new Map(), R = Object.keys(FK); l.forEach((x) => { const k = [x.type, x.model, x.ver, x.rec, x.kind].join("|"); if (!g.has(k)) g.set(k, []); g.get(k).push(x); });
      const gs = [...g.values()].sort((a, b) => R.indexOf(a[0].kind) - R.indexOf(b[0].kind) || b.length - a.length || String(a[0].model).localeCompare(b[0].model, undefined, { numeric: true }));
      const one = (x) => (x.type === "ap" ? "Access Point" : x.type === "switch" ? "Switch" : x.type === "bridge" ? "5G Bridge" : "Gateway"), MAX = 100;
      h += '<div class="card fwl">' + (gs.length ? gs.map((a, i) => {
        const x = a[0], k = [x.type, x.model, x.ver, x.rec, x.kind].join("|"), solo = a.length === 1, op = !solo && u.open === k, K = FK[x.kind];
        return '<div class="item' + (solo && !x.here ? '"' : solo ? ' tap"' + G({ view: "device", id: x.id, title: x.name }) : ' tap" onclick="fwOpen(' + esc(JSON.stringify(k)) + ')"') + '><span class="dot ' + K[1] + '"></span><div class="tx"><div class="tt">' + (solo ? esc(x.name) : (x.model ? esc(x.model) + " · " : "") + "<span>" + vCnt(a.length, one(x), FT[x.type]) + "</span>") + '</div><div class="dd">' + (solo ? [esc(x.model), u.all && x.site ? esc(x.site) : ""].filter(Boolean).map((z) => z + " · ").join("") : "") + '<span class="num">' + esc(x.ver || "–") + "</span>" + (x.rec && x.rec !== x.ver && x.kind !== "ok" ? ' <b>→</b> <span class="num fwr">' + esc(x.rec) + "</span>" : x.newer ? " · <span>empfohlen:</span> " + esc(x.rec) : "") + (solo && x.old ? " · <span>letzter Versuch fehlgeschlagen</span>" : solo && x.kind === "fail" && x.st ? " · " + esc(x.st.replace(/_/g, " ")) : "") + '</div></div><div class="tm">' + K[0] + '</div>' + kI((a.find((y) => y.kn) || {}).kn) + '<span class="fwa">' + (solo ? (x.here ? "›" : "") : op ? "▾" : "▸") + "</span></div>"
          + (op ? '<div class="fwd">' + a.slice().sort((p, q) => p.name.localeCompare(q.name, undefined, { numeric: true })).slice(0, MAX).map((y) => '<div class="item' + (y.here ? " tap" : "") + '"' + (y.here ? G({ view: "device", id: y.id, title: y.name }) : "") + '><div class="tx"><div class="tt">' + esc(y.name) + (y.n > 1 ? ' <span class="sbd">Stack · ' + y.n + "</span>" : "") + '</div><div class="dd">' + [u.all && y.site ? esc(y.site) : "", y.at ? "<span>zuletzt aktualisiert am</span> " + new Date(y.at).toLocaleDateString(LOC) : "", y.st && /^(run|fail)$/.test(y.kind) ? esc(y.st.replace(/_/g, " ")) : y.old ? "<span>letzter Versuch fehlgeschlagen</span>" : ""].filter(Boolean).join(" · ") + "</div></div>" + kI(y.kn) + (y.here ? '<span class="fwa">›</span>' : "") + "</div>").join("") + (a.length > MAX ? '<div class="note">+ ' + (a.length - MAX) + " weitere</div>" : "") + "</div>" : "");
      }).join("") : '<div class="empty">Keine Geräte für diesen Filter.</div>') + "</div>";
      if (T.some((x) => x.type === "switch" && fwCx(x.model, x.ver))) h += '<div class="card fwn"><div class="item tap" onclick="fwNav()"><div class="tx"><div class="tt">AOS-CX Feature Navigator</div><div class="dd">Welche Funktionen ein CX-Modell mit welcher Version unterstützt. Modell und Version dort auswählen.</div></div><span class="fwa">↗</span></div></div>';
      return h + '<div class="note">' + (d.part ? "Angezeigt sind die installierten Versionen dieser Site." : "Empfehlung und Grund kommen von Central. „Aktuell“ heißt, dass Central keine neuere Version empfiehlt. Stacks zählen als ein Gerät." + (site.some((x) => x.kind === "fail" || x.old) ? " Ein fehlgeschlagenes Update zählt nur, solange die empfohlene Version noch aussteht." : "")) + "</div>";
    },
    insights(d, v) {
      const u = v.ui, all = u.all && d.all ? d.all : d.list, cats = [...new Set(all.map((x) => x.cat).filter(Boolean))].sort(), l = all.filter((x) => !u.cat || x.cat === u.cat);
      v.sub = l.length + (l.length === 1 ? " Insight" : " Insights"); $("dSub").textContent = v.sub;
      return '<div class="chips">' + chip("Diese Site (" + d.list.length + ")", !u.all, "setUi('all',0)") + (d.all ? chip("Alle Sites (" + d.all.length + ")", !!u.all, "setUi('all',1)") : "") + (cats.length > 1 ? '<span style="width:10px"></span>' + cats.map((c) => chip(esc(c), u.cat === c, "setUi('cat'," + esc(JSON.stringify(u.cat === c ? "" : c)) + ")")).join("") : "") + "</div>"
        + '<div class="card">' + (l.length ? l.map((x) => insItem(x, !!u.all)).join("") : '<div class="empty">' + (u.all || !d.list.length && !u.cat ? "Central meldet hier zurzeit keine Insights." : "Keine Insights für diesen Filter.") + "</div>") + "</div>"
        + '<div class="note">Insights sind Hinweise, die Central selbst berechnet. Titel und Text kommen in Englisch von Central.</div>';
    },
    insight(d, v) {
      v.title = d.title; $("dTitle").textContent = d.title; v.sub = [d.cat, d.t ? "Stand " + dt(d.t) : ""].filter(Boolean).join(" · "); $("dSub").textContent = v.sub;
      let h = '<div class="card">' + (d.text && d.text !== d.title ? '<div class="ltx">' + lnk(d.text) + "</div>" : "<h2>" + esc(d.title) + "</h2>") + (d.here.dev || d.here.cli ? '<div class="facts" style="margin-top:12px">' + (d.here.dev ? fact("Betroffene Geräte", nf(d.here.dev)) : "") + (d.here.cli ? fact("Betroffene Clients", nf(d.here.cli)) : "") + "</div>" : "") + "</div>";
      d.blocks.forEach((b) => { if (b.tech) return; h += '<div class="card">' + (b.h ? "<h2>" + esc(b.h) + (b.rows ? ' <span class="sub">' + (b.rows.length + b.more) + "</span>" : "") + "</h2>" : "") + (b.txt ? '<div class="ltx">' + lnk(b.txt) + "</div>" : b.kv ? '<div class="kvw">' + kv(b.kv.map((x) => [x[0], lnk(x[1])])) + "</div>" : "<div class='tw'><table><thead><tr>" + b.cols.map((c) => "<th>" + esc(c) + "</th>").join("") + "</tr></thead><tbody>" + b.rows.map((r) => "<tr>" + r.map((c) => "<td>" + lnk(c || "–") + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>" + (b.more ? '<div class="note">' + b.more + " weitere Zeilen</div>" : "")) + "</div>"; });
      const te = d.blocks.find((b) => b.tech); if (te) h += '<div class="card"><div class="item tap" data-exp="insTe"><div class="tx"><div class="tt">Technische Angaben</div></div><div class="tm num">' + te.kv.length + ' ›</div></div><div class="exp" id="insTe"><div class="kvw">' + kv(te.kv.map((x) => [x[0], esc(x[1])])) + "</div></div></div>";
      return h + (d.blocks.length ? "" : '<div class="note">Central liefert zu diesem Insight keine weiteren Einzelheiten.</div>');
    },
    config(d, v) {
      const u = v.ui, F = (r) => (!u.k || r.ckind === u.k) && (!u.ty || r.ty.indexOf(u.ty) >= 0), l = d.rows.filter(F), MAX = 200, sub = d.sites + (d.sites === 1 ? " Site" : " Sites") + " · " + nf(d.n) + (d.n === 1 ? " Profil" : " Profile"); v.sub = sub; $("dSub").textContent = sub;
      const sel = (key, label, vals) => '<select class="sel' + (u[key] ? " on" : "") + '" onchange="setUi(\'' + key + '\',this.value)"><option value="">' + esc(label) + "</option>" + vals.map(([a, b]) => '<option value="' + esc(a) + '"' + (a === u[key] ? " selected" : "") + ">" + esc(b) + "</option>").join("") + "</select>";
      // Vergleich: zwei Sites, zwei Geräte oder ein Gerät mit einer Site. Beim Gerät ist seine eigene Site vorgewählt
      const m = u.m || "", dl = d.pickD.map((x) => [x.id, [x.site, x.name].filter(Boolean).join(" · ")]), sl = d.pickS.map((x) => [x.id, x.name]); if (!m && u.sa == null) u.sa = d.cur;
      const M = { "": ["sa", "Erste Site …", sl, "sb", "Zweite Site …", sl], d: ["da", "Erstes Gerät …", dl, "db", "Zweites Gerät …", dl], x: ["xd", "Gerät …", dl, "xs", "Site …", sl] }[m];
      if (m === "x" && u.xd && u.xd !== u._xd) { u._xd = u.xd; const g = d.pickD.find((x) => x.id === u.xd); if (!u.xs && g && sl.some((x) => x[0] === g.sid)) u.xs = g.sid; }
      const inL = (l, id) => l.some((x) => x[0] === id), ok = inL(M[2], u[M[0]]) && inL(M[5], u[M[3]]) && u[M[0]] !== u[M[3]], few = m === "x" ? (dl.length ? "" : "Kein Gerät ist im neuen Central konfiguriert.") : M[2].length > 1 ? "" : m ? "Weniger als zwei Geräte sind im neuen Central konfiguriert." : "Dieses Konto hat nur eine Site.";
      let h = '<div class="card"><h2>Vergleichen</h2><div class="chips cfgp">' + chip("Sites", !m, "setUi('m','')") + chip("Geräte", m === "d", "setUi('m','d')") + chip("Gerät mit Site", m === "x", "setUi('m','x')") + "</div>" + (few ? '<div class="empty">' + few + "</div>"
        : '<div class="chips cfgp">' + sel(M[0], M[1], M[2]) + sel(M[3], M[4], M[5]) + '<button class="btn" ' + (ok ? G({ view: "cfgcmp", id: u[M[0]] + "|" + u[M[3]], title: "Vergleich" }) : "disabled") + ">Vergleichen</button></div>") + "</div>";
      const kinds = [...new Set(d.rows.map((r) => r.ckind))], nS = d.sites, wide = !phone(), C = wide ? d.cols.slice(0, 12) : [];
      h += '<div class="card"><h2>Unterschiede zwischen Sites <span class="sub">' + nf(l.length) + "</span></h2>" + (d.rows.length > 8 ? '<div class="chips cfgp">' + sel("k", "Alle Profilarten", kinds.map((k) => [k, cfgK(k)])) + sel("ty", "Alle Gerätearten", [["ap", "Access Points"], ["switch", "Switches"], ["gateway", "Gateways"]]) + "</div>" : "");
      const head = (r, i) => !i || l[i - 1].ckind !== r.ckind, go1 = (r) => G({ view: "cfgprof", id: r.ckind + "|" + cfgN(r), title: cfgN(r) || cfgK(r.ckind) }), nm = (r) => (cfgN(r) ? esc(cfgN(r)) : "<span>Einstellungen</span>") + (r.loc ? ' <span class="badge">lokal</span>' : "");
      if (!l.length) h += '<div class="empty">' + (d.rows.length ? "Keine Profile für diesen Filter." : "Alle Sites haben dieselben Profile.") + "</div>";
      else if (wide) h += cfgMx(C.map((c, i) => [esc(c[0].name) + (c.length > 1 ? " <span>+" + (c.length - 1) + "</span>" : ""), "", ' class="tap' + (u.c === i ? " on" : "") + '" onclick="setUi(\'c\',' + (u.c === i ? "null" : i) + ')"']),
        l.slice(0, MAX).map((r, i) => (head(r, i) ? cfgKr(r.ckind, C.length) : "") + '<tr class="tap"' + go1(r) + '><td class="nm">' + nm(r) + "</td>" + C.map((_, j) => '<td class="c">' + cfgDot(r.c[j]) + "</td>").join("") + "</tr>").join(""));
      else h += l.slice(0, MAX).map((r, i) => { const n = r.c.reduce((s, c, j) => s + (c ? d.cols[j].length : 0), 0); return (head(r, i) ? '<div class="sec">' + esc(cfgK(r.ckind)) + "</div>" : "") + '<div class="item tap"' + go1(r) + '><div class="tx"><div class="tt">' + nm(r) + '</div></div><div class="tm num">' + n + " / " + nS + " Sites</div></div>"; }).join("");
      if (l.length) h += (l.length > MAX ? '<div class="note">+ ' + (l.length - MAX) + " weitere, bitte filtern</div>" : "") + (wide && u.c != null && C[u.c] ? '<div class="note"><span>Gleich belegt:</span> ' + C[u.c].map((x) => esc(x.name)).join(", ") + "</div>" : "") + (wide ? (d.cols.length > C.length ? '<div class="note">+ ' + (d.cols.length - C.length) + " weitere Spalten. Einzelne Sites lassen sich oben vergleichen.</div>" : "") + cfgLeg("an einzelnen Geräten") : "");
      h += "</div>";
      const fold = (id, t, n, l, r) => (l.length ? '<div class="card"><div class="item tap" data-exp="' + id + '"><div class="tx"><div class="tt">' + t + '</div></div><div class="tm num">' + nf(n) + ' ›</div></div><div class="exp" id="' + id + '">' + l.map((x) => '<div class="item"><div class="tx"><div class="tt">' + esc(cfgK(x.ckind)) + '</div></div><div class="tm">' + r(x) + "</div></div>").join("") + "</div></div>" : ""), pn = (n) => nf(n) + (n === 1 ? " Profil" : " Profile");
      h += '<div class="cols">' + fold("cfgS", "An allen Sites gleich", d.same, d.sameK, (x) => pn(x.n)) + fold("cfgD", "Nur an einzelnen Geräten", d.dev.reduce((s, x) => s + x.n, 0), d.dev, (x) => "<span>" + pn(x.n) + "</span> · <span>" + nf(x.d) + (x.d === 1 ? " Gerät" : " Geräte") + "</span>") + "</div>";
      h += '<div class="chips"><button class="btn" onclick="send(\'cfgreport\',{id:\'\'})">PDF-Bericht für alle Sites (Beta)</button></div>';
      return h + (d.noLoc ? '<div class="note">Lokale Profile waren nicht abrufbar. Angezeigt sind nur Profile aus der Bibliothek.</div>' : "") + '<div class="note">Gezeigt wird, was in Central zugeordnet ist. Welche Einstellung am Ende gilt, zeigt der Vergleich beim Antippen einer Profilart.' + (d.skip ? " Geräte, die nicht im neuen Central konfiguriert sind, fehlen in der Auswahl." : "") + "</div>";
    },
    cfgcmp(d, v) {   // Punkte wie in der Übersicht, Einstellungen erst beim Antippen einer Zeile
      const u = v.ui, n = d.rows.length - d.same, MAX = 300, l = d.rows.filter((r) => u.all || !r.eq), dv = d.a.lv === "dev" || d.b.lv === "dev", E = v.det && v.det.rid === v.rid ? v.det : (v.det = { rid: v.rid, o: {}, k: {} }); v.sub = n ? nf(n) + (n === 1 ? " Unterschied" : " Unterschiede") : "keine Unterschiede"; $("dSub").textContent = v.sub;
      let h = '<div class="chips cfgp">' + chip("Nur Unterschiede", !u.all, "setUi('all','')") + chip("Auch gleiche Profile", !!u.all, "setUi('all',1)") + '<button class="btn" onclick="send(\'cfgreport\',{id:\'' + esc(d.a.id + "|" + d.b.id) + "'})\">PDF-Bericht erstellen (Beta)</button></div>";
      const hd = (x) => [esc(x.name), x.lv === "dev" ? esc([x.site, x.model].filter(Boolean).join(" · ")) : "", ""];
      h += '<div class="card">' + (l.length ? cfgMx([hd(d.a), hd(d.b)], l.slice(0, MAX).map((r, i) => { const q = d.rows.indexOf(r), on = E.o[q]; return (!i || l[i - 1].ckind !== r.ckind ? cfgKr(r.ckind, 2) : "") + '<tr class="tap' + (on ? " on" : "") + '" onclick="cfgOpen(' + q + ')"><td class="nm"><i class="cfgo"></i>' + (cfgN(r) ? esc(cfgN(r)) : "<span>Einstellungen</span>") + (r.loc ? ' <span class="badge">lokal</span>' : "") + (r.why ? '<div class="dd">' + (r.why === "fn" ? "andere Gerätefunktionen" : "Inhalt kann abweichen") + "</div>" : "") + "</td>" + r.c.map((c) => '<td class="c">' + cfgDot(c) + "</td>").join("") + "</tr>" + (on ? '<tr class="cfgd"><td colspan="3">' + cfgDet(d, r, E.k[r.ckind]) + "</td></tr>" : ""); }).join("")) + (l.length > MAX ? '<div class="note">+ ' + (l.length - MAX) + " weitere</div>" : "") + cfgLeg(dv ? "am Gerät" : "an einzelnen Geräten") : '<div class="empty">Beide haben dieselben Profile.</div>') + "</div>";
      return h + (l.length ? '<div class="note">Antippen eines Profils zeigt, was darin steht und was abweicht.</div>' : "") + (d.ds ? '<div class="note">An der Site zählen nur Profile, die für die Gerätefunktion dieses Geräts gelten.</div>' : "") + (d.mix ? '<div class="note">Die Geräte sind verschiedener Art. Viele Profile gelten darum nur für eines davon.</div>' : "") + (d.noLoc ? '<div class="note">Lokale Profile waren nicht abrufbar. Angezeigt sind nur Profile aus der Bibliothek.</div>' : "");
    },
    cfgkind(d, v) {
      const two = d.s.length > 1, n = d.items.length + d.more; v.sub = two ? (n ? nf(n) + (n === 1 ? " Abweichung" : " Abweichungen") : "kein Unterschied") : d.s[0].name || "Global"; $("dSub").textContent = v.sub;
      let h = ""; if (!d.items.length) h = '<div class="card"><div class="empty">' + (two ? (d.same ? "Der Inhalt ist an beiden gleich." : "Central nennt für beide keine Einträge.") : "Central nennt hier keine Einträge.") + "</div></div>";
      h += d.items.map((x) => '<div class="card"><h2>' + (cfgN(x) ? esc(cfgN(x)) : "Einstellungen") + (x.only ? '<span class="sub">nur ' + esc(d.s[x.only === "a" ? 0 : 1].name) + "</span>" : "") + "</h2>" + cfgTab(x.f, two && !x.only ? d.s.map((s) => s.name || "Global") : null) + "</div>").join("");
      return h + (d.more ? '<div class="note">+ ' + d.more + " weitere</div>" : "") + (two && d.same && d.items.length ? '<div class="note">' + nf(d.same) + (d.same === 1 ? " Eintrag ist gleich" : " Einträge sind gleich") + "</div>" : "") + '<div class="note">Wirksamer Stand laut Central, über alle Ebenen zusammengeführt. Kennwörter und Schlüssel werden nicht angezeigt und nicht verglichen.</div>';
    },
    cfgprof(d, v) {
      v.sub = cfgK(d.ckind); $("dSub").textContent = v.sub; const l = d.at, MAX = 100, all = 18, fn = (f) => (f.length >= all || f.indexOf("ALL") >= 0 ? "<span>alle Gerätefunktionen</span>" : esc(f.map((x) => x.replace(/_/g, " ")).join(", ")));
      let h = '<div class="cols"><div class="card"><h2>Zugeordnet <span class="sub">' + nf(l.length) + "</span></h2>" + l.slice(0, MAX).map((x) => { const on = x.lv === "site" || x.lv === "dev" || (x.loc && x.lv !== "other"); return '<div class="item' + (on ? ' tap"' + G({ view: "cfgkind", id: d.ckind + "|" + x.id, title: cfgK(d.ckind) }) : '"') + '><div class="tx"><div class="tt">' + (x.name ? esc(x.name) : "Global") + (x.loc ? ' <span class="badge">lokal</span>' : "") + '</div><div class="dd">' + (x.lv === "global" ? "" : "<span>" + CFGL[x.lv] + "</span> · ") + (x.site ? esc(x.site) + " · " : "") + fn(x.fn) + "</div></div>" + (on ? '<div class="tm">›</div>' : "") + "</div>"; }).join("") + (l.length > MAX ? '<div class="note">+ ' + (l.length - MAX) + " weitere</div>" : "") + "</div>";
      h += '<div class="card"><h2>Inhalt</h2>' + (d.f && d.f.length ? cfgTab(d.f) : '<div class="empty">' + (d.err ? "<span>Inhalt nicht abrufbar:</span> <span>" + esc(d.err) + "</span>" : d.lib ? "Central nennt keinen Inhalt." : "Lokal angelegt: Der Inhalt steht an jeder Ebene einzeln. Antippen zeigt ihn.") + "</div>") + "</div></div>";
      return h + '<div class="note">Kennwörter und Schlüssel werden nicht angezeigt.</div>';
    },
    ssidmap(d, v) {   // Access Points in Zeilen, SSIDs in Spalten. Die Spalte Radio nennt je Band die Sendeleistung, die SSID-Spalten nur Punkt und Herkunft. Bänder je SSID und Clients stehen auf der Seite des Access Points
      const u = v.ui, ph = phone(), bs = d.bands, q = (u.q || "").toLowerCase(), cmp = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }), gs = [...new Set(d.list.map((x) => x.sg).filter(Boolean))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })), G0 = gs.length > 0, so = u.sort || (G0 ? "g" : "name"), MAX = u.limit || 200;
      const l = d.list.filter((x) => (!q || (x.name + " " + x.sg).toLowerCase().includes(q)) && (!u.g || x.sg === u.g)).sort((a, b) => (so === "g" ? !a.sg - !b.sg || a.sg.localeCompare(b.sg, undefined, { numeric: true }) : 0) || cmp(a, b));
      // Gruppen einklappen: u.cl nennt die geschlossenen. Beim Suchen und bei einer gewählten Gruppe bleibt alles offen, sonst wären Treffer versteckt
      const gk = [...new Set(d.list.map((x) => x.sg))], fold = so === "g" && G0 && !q && !u.g, cl = u.cl || {}, shut = (g) => fold && !!cl[g], vis = l.filter((x) => !shut(x.sg));
      v.sm = gk; v.sub = vCnt(d.list.length, "Access Point", "Access Points") + (d.err ? "" : " · " + vCnt(d.cols.length, "SSID", "SSIDs")); $("dSub").textContent = v.sub;
      if (!d.list.length) return '<div class="card"><div class="empty">Keine Geräte dieses Typs an der Site.</div></div>';
      v.after = () => { const i = $("smQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      const bN = (b) => (b === "24" ? (2.4).toLocaleString(LOC) : b), rad = (x) => (!x.on ? "–" : bs.map((b) => { const r = x.pw.find((y) => y.b === b); return !r ? "" : "<small>" + (ph ? bN(b) : "<span>" + bandTxt(b) + "</span>") + " (<span>" + (r.off ? "aus" : r.p == null ? "–" : nf(r.p) + (ph ? "" : " dBm")) + "</span>)</small>"; }).join("") || "–");
      const LV = ["Global", "Collection", "Site", "Gruppe", "Gerät"], src = (c) => (LV[c[3]] ? '<small class="src">' + LV[c[3]] + "</small>" : ""), cell = (x, i) => { const c = x.c.find((y) => y[0] === i); return x.none ? "–" : !c ? cfgDot("") : cfgDot(c[1] ? "s" : "d") + src(c); };
      const top = '<div class="chips"><input class="search" id="smQ" placeholder="Suchen: Name, Gruppe …" value="' + esc(u.q || "") + '" oninput="stack[stack.length-1].ui.q=this.value;stack[stack.length-1].ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + (gs.length > 1 ? '<select class="sel' + (u.g ? " on" : "") + '" onchange="setUi(\'g\',this.value)"><option value="">Alle Gruppen</option>' + gs.map((g) => '<option value="' + esc(g) + '"' + (g === u.g ? " selected" : "") + ">" + esc(g) + "</option>").join("") + "</select>" : "")
        + (fold && gk.length > 1 ? (gk.every((g) => cl[g]) ? chip("Alle ausklappen", false, "smAll(0)") : chip("Alle einklappen", false, "smAll(1)")) : "") + (!G0 ? "" : '<span style="margin-left:auto;color:var(--t2);font-size:13px">Sortieren:</span>' + [["g", "Gruppe"], ["name", "Name"]].map((s) => chip(s[1], so === s[0], "setUi('sort','" + s[0] + "')")).join("")) + "</div>";
      const W = [ph ? 114 : 180].concat(bs.length ? [ph ? 58 : 110] : [], d.cols.map(() => (ph ? 60 : 88))), st = ' style="min-width:' + W.reduce((s, x) => s + x, 0) + 'px"', cg = "<colgroup>" + W.map((w) => '<col style="width:' + w + 'px">').join("") + "</colgroup>";
      const hd = "<tr><th>Access Point</th>" + (bs.length ? "<th><b>Radio</b>" + (ph ? "<small>GHz (dBm)</small>" : "") + "</th>" : "") + d.cols.map((c) => "<th><b>" + esc(c.ssid) + "</b><small>" + c.n + " / " + d.list.length + "</small></th>").join("") + "</tr>";
      // Gruppenzeile. Eingeklappt nennt sie je SSID, wie viele Access Points der Gruppe sie ausstrahlen, und Ausfälle
      const gRow = (g) => { const m = l.filter((x) => x.sg === g), c = shut(g), off = m.filter((x) => !x.on).length; return '<tr class="cfgh' + (fold ? " tap" + (c ? "" : " on") + '" onclick="smTog(' + gk.indexOf(g) + ")" : "") + '"><td>' + (fold ? '<i class="smo"></i>' : "") + (g ? esc(g) : "<span>Ohne Gruppe</span>") + ' <span class="smn">' + m.length + "</span>" + (c && off ? '<small class="smx">' + off + " offline</small>" : "") + "</td>"
        + (bs.length ? "<td></td>" : "") + d.cols.map((_, j) => (c ? '<td class="c num">' + m.filter((x) => x.c.some((y) => y[0] === j && y[1])).length + " / " + m.length + "</td>" : "<td></td>")).join("") + "</tr>"; };
      let nR = 0; const body = l.map((x, i) => { if (nR >= MAX) return ""; const h = so === "g" && G0 && (!i || l[i - 1].sg !== x.sg) ? gRow(x.sg) : ""; if (shut(x.sg)) return h; nR++; return h
        + '<tr class="tap' + (x.on ? "" : " muted") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><td class="nm"><span class="dot ' + (x.on ? "g" : "c") + '"></span> ' + esc(x.name) + kI(x.kn)
        + "</td>" + (bs.length ? '<td class="c num">' + rad(x) + "</td>" : "")
        + d.cols.map((c, j) => '<td class="c">' + cell(x, j) + "</td>").join("") + "</tr>"; }).join("");
      const any = d.list.some((x) => x.c.some((c) => c[3] >= 0)), no = d.list.some((x) => x.c.some((c) => c[3] < 0)), nN = d.list.filter((x) => x.none).length, lg = (c, t) => "<span>" + cfgDot(c) + "<span>" + t + "</span></span>";
      return top + '<div class="card">' + (l.length ? '<div class="cfgt smt"><div class="cfgth"><table' + st + ">" + cg + "<thead>" + hd + '</thead></table></div><div class="tw" onscroll="this.previousElementSibling.scrollLeft=this.scrollLeft"><table' + st + ">" + cg + "<tbody>" + body + "</tbody></table></div></div>" : '<div class="empty">Keine Access Points für diese Auswahl.</div>')
        + (vis.length > MAX ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + (MAX + 300) + ')">Weitere anzeigen</button></div>' : "") + (d.cols.length ? '<div class="legend cfgl">' + lg("s", "strahlt aus") + lg("d", "eingerichtet, sendet gerade nicht") + lg("", "nicht vorhanden") + "</div>" : "") + "</div>"
        + (d.err ? '<div class="note"><span>SSIDs nicht abrufbar:</span> <span>' + esc(d.err) + "</span></div>" : !d.cols.length ? '<div class="note">Central nennt für diese Site keine SSIDs.</div>' : '<div class="note">Unter „Radio“ steht je Band die Sendeleistung. Die Zahl unter der SSID nennt, wie viele Access Points sie ausstrahlen.</div>')
        + (d.err || !d.cols.length ? "" : d.ferr ? '<div class="note"><span>Herkunft nicht abrufbar:</span> <span>' + esc(d.ferr) + "</span></div>" : (any ? '<div class="note">Unter dem Punkt steht, von welcher Ebene in Central der Access Point die SSID erbt: Global, Site Collection, Site oder Gerätegruppe. „Gerät“ heißt, sie ist direkt an ihm zugeordnet.</div>' : "") + (no ? '<div class="note">Wo keine Ebene steht, ließ sich die Herkunft nicht zuordnen, etwa weil der Access Point nicht im neuen Central konfiguriert ist.</div>' : ""))
        + (nN && d.cols.length ? '<div class="note">„–“: Central nennt zu diesem Access Point keine SSIDs.</div>' : "") + (d.part ? '<div class="note">Die Liste aus Central ist unvollständig. Einzelne SSIDs können fehlen.</div>' : "");
    },
    timeline(d, v) {
      const u = v.ui, r = range(), K = u.k != null ? u.k : "adfc", ap = u.ap || "", apN = ap ? (d.devs.find((x) => x.id === ap) || {}).name || "" : "";
      const KINDS = [["a", "Alarme", "var(--crit)"], ["d", "Geräte", "var(--warn)"], ["f", "Funk", "var(--u3)"], ["c", "Clients", "var(--good)"]].filter((x) => x[0] !== "f" || !d.airNone);
      // alles in ein Format bringen
      const all = [];
      (d.alarms || []).forEach((a) => { if (ap && !a.devs.some((x) => x.id === ap)) return; all.push({ src: a, k: "a", t: a.t, label: a.title, sub: [a.devs.map((x) => x.name).join(", "), a.count > 1 ? a.count + "×" : "", a.reasons].filter(Boolean).join(" · "), col: a.sev === "critical" ? "var(--crit)" : a.sev === "warn" ? "var(--warn)" : "#9c9c9c", go: { view: "alarms", title: "Alarme", ui: { open: a.id, f: "all" } } }); });
      (d.dev || []).forEach((e) => { if (ap && e.devId !== ap) return; all.push({ src: e, k: "d", t: e.t, label: e.label, sub: [e.dev, e.port ? "Port " + e.port : "", e.text].filter(Boolean).join(" · "), col: e.tone === "bad" ? "var(--crit)" : e.tone === "good" ? "var(--good)" : "var(--warn)", go: e.devId ? { view: "device", id: e.devId, title: e.dev } : null }); });
      (d.cli || []).forEach((e) => { if (ap && e.apId !== ap) return; if (u.cbad && e.tone !== "bad") return; all.push({ src: e, k: "c", t: e.t, label: e.label, sub: [e.cname, e.ap, e.ssid, e.tone === "bad" ? e.text : ""].filter(Boolean).join(" · "), col: e.tone === "bad" ? "var(--crit)" : /ROAM/i.test(e.type) ? "var(--acc)" : e.tone === "good" ? "var(--good)" : "#9c9c9c", bad: e.tone === "bad", go: e.mac ? { view: "client", id: e.mac, title: e.cname } : null }); });
      (d.air || []).forEach((e) => { if (ap && e.apId !== ap) return; all.push({ src: e, k: "f", t: e.t, label: airLab(e), sub: [e.ap, bandTxt(e.band), airWhat(e)].filter(Boolean).join(" · "), col: AIRK[e.kind][1] }); });
      const inT = all.filter((e) => e.t >= r.T0), inZ = inT.filter((e) => e.t >= r.t0 && e.t <= r.t1), cnt = (k) => inZ.filter((e) => e.k === k).length;
      const sm = ap ? null : evSum(d, r), ca = sm && sm.ca ? "≈ " : ""; evAsk(d, r);
      v.sub = (r.z ? "Ausschnitt" : spanTxt()) + " · " + ca + nf(inZ.length + (sm ? sm.c - cnt("c") : 0)) + " Ereignisse" + (apN ? " · " + apN : ""); $("dSub").textContent = v.sub;
      let h = rangeBar(lastHourPresets());
      h += '<div class="facts">' + fact("Alarme", nf(cnt("a"))) + fact("Geräte-Events", nf(cnt("d"))) + (d.airNone ? "" : fact("Funkänderungen", d.air == null ? "–" : nf(cnt("f")))) + fact("Client-Events", sm ? ca + nf(sm.c) : nf(cnt("c"))) + fact("davon Client-Fehler", '<span style="color:' + ((sm ? sm.cb : inZ.some((e) => e.bad)) ? "#ff8a8b" : "inherit") + '">' + (sm ? ca + nf(sm.cb) : nf(inZ.filter((e) => e.bad).length)) + "</span>") + "</div>";
      // Filter
      const tog = (k) => "setUi('k','" + (K.includes(k) ? K.replace(k, "") : K + k) + "')";
      h += '<div class="chips" style="margin:2px 0 8px;align-items:center">' + KINDS.map((x) => chip('<span class="sq" style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + x[2] + '"></span> ' + x[1], K.includes(x[0]), tog(x[0]))).join("")
        + chip("Nur Client-Fehler", !!u.cbad, "setUi('cbad'," + (u.cbad ? 0 : 1) + ")") + chip("Fehler nach Art ›", false, "go({view:'events',title:'Events',ui:{tab:'fail'}})")
        + '<select class="sel" onchange="setUi(\'ap\',this.value)"><option value="">Alle Geräte</option>' + d.devs.map((x) => '<option value="' + esc(x.id) + '"' + (x.id === ap ? " selected" : "") + ">" + esc(x.name) + "</option>").join("") + "</select></div>";
      if (d.cli == null && d.dev == null && d.alarms == null) return h + '<div class="card"><div class="empty">Ereignisse nicht verfügbar.</div></div>';
      // Spuren je Art
      const en = evNote(d, r); if (en) h += en; else if (en == null) h += '<div class="muted" style="font-size:12.5px;margin:-2px 0 8px">Central liefert höchstens 1.000 Events je Abfrage. Sie reichen hier zurück bis ' + dt(d.since) + ".</div>";
      h += '<div class="card"><h2>Zeitleiste <span class="sub">jede Spur eine Art · Punkt antippen/halten zeigt Details · waagerecht ziehen = zoomen</span></h2>';
      KINDS.filter((x) => K.includes(x[0])).forEach((x) => {
        const l = inT.filter((e) => e.k === x[0]), B = x[0] === "c" && (d.more || l.length > 60) ? evBars(d, r, l, u) : null;
        h += '<div class="sec" style="margin-top:6px">' + x[1] + ' <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + (sm && x[0] === "c" ? ca + nf(u.cbad ? sm.cb : sm.c) : nf(l.filter((e) => e.t >= r.t0 && e.t <= r.t1).length)) + "</span></div>"
          + (x[0] === "a" && d.alarms == null || x[0] === "d" && d.dev == null || x[0] === "c" && d.cli == null || x[0] === "f" && d.air == null ? '<div class="empty">' + (x[0] === "f" && d.airLate ? "Wird noch geladen. Aktualisieren zeigt die Spur." : "Nicht verfügbar.") + "</div>" : B ? tsChart({ h: 84, t0: r.t0, t1: r.t1, zoom: 1, tl: true, bars: B }) : tsChart({ h: 44, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: [], marks: l.map((e) => ({ t: e.t, col: e.col, label: e.label, sub: e.sub })) }));
      });
      h += "</div>";
      // Liste
      const lim = u.limit || 150, list = inZ.filter((e) => K.includes(e.k)).sort((a, b) => b.t - a.t);
      const kc = { a: "var(--crit)", d: "var(--warn)", f: "var(--u3)", c: "var(--good)" }, kn = { a: "Alarm", d: "Gerät", f: "Funk", c: "Client" };
      h += '<div class="card"><h2>Ereignisse ' + (r.z ? "im Zeitraum" : "") + ' <span class="sub">' + nf(list.length) + " · neueste zuerst · antippen = Details mit Links zu Client, AP und Gerät</span></h2>"
        + (list.length ? list.slice(0, lim).map((e, i) => { const id = "tl" + i, sc = e.src;
            const det = (e.k === "c" ? evDet(sc, "client", d.cli || []) : e.k === "d" ? evDet(sc, "dev", []) : e.k === "f" ? airDet(sc) : alDet(sc))
              + '<div style="padding-top:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><button class="chip" onclick="setZoom(' + (e.t - 9e5) + "," + (e.t + 9e5) + ')">🔍 ±15 min um dieses Ereignis zeigen</button><span class="muted" style="font-size:12.5px">zoomt alle Spuren, um zu sehen, was gleichzeitig passiert ist</span></div>';
            return '<div class="item tli tap" data-exp="' + id + '"><span class="kb" style="background:' + kc[e.k] + '">' + kn[e.k] + '</span><span class="dot" style="background:' + e.col + '"></span><div class="tx"><div class="tt">' + esc(e.label) + '</div><div class="dd">' + esc(e.sub) + '</div></div><div class="tm">' + tsFull(e.t, spanMs()) + "<br>" + ago(e.t) + '</div></div><div class="exp" id="' + id + '">' + det + "</div>"; }).join("")
          + (list.length > lim ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + (lim + 150) + ')">Weitere anzeigen</button></div>' : "") : '<div class="empty">Keine Ereignisse im Zeitraum.</div>') + "</div>";
      return h;
    },
    events(d, v) {
      const u = v.ui, tab = u.tab && u.tab !== "fcli" ? u.tab : "fail";
      const cli = d.cli || [], fails = cli.filter((e) => e.tone === "bad");
      let h = '<div class="chips">' + chip("🕘 Zeitleiste aller Ereignisse ›", false, "go({view:'timeline',title:'Ereignis-Zeitleiste'})") + '<span style="width:8px"></span>' + chip("Verbindungsfehler (" + fails.length + ")", tab === "fail", "setUi('tab','fail')") + chip("Nicht verbundene Clients ›", false, "go({view:'clients',title:'Clients',ui:{tab:'off'}})") + chip("Alle Client-Events (" + nf(cli.length) + ")", tab === "cli", "setUi('tab','cli')") + chip("Geräte-Events (" + nf((d.dev || []).length) + ")", tab === "dev", "setUi('tab','dev')")
        + (u.type ? chip(esc((cli.find((e) => e.type === u.type) || (d.dev || []).find((e) => e.type === u.type) || { label: u.type }).label) + '<span class="x">✕</span>', true, "setUi('type','')") : "") + "</div>";
      v.sub = "letzte 24 h" + (d.more ? " · neueste 1.000 Events" : ""); $("dSub").textContent = v.sub;
      if (tab === "dev") {
        if (!d.dev) return h + '<div class="card"><div class="empty">Geräte-Events nicht verfügbar.</div></div>';
        const l = d.dev.filter((e) => !u.type || e.type === u.type);
        return h + '<div class="cols3 cols12">' + typeSummary(d.dev, u, "Häufigste Geräte-Events") + '<div class="card">' + eventList(l, "dev", u, "ev", true) + "</div></div>";
      }
      if (!d.cli) return h + '<div class="card"><div class="empty">Client-Events nicht verfügbar.</div></div>';
      const base = tab === "fail" ? fails : cli;
      const l = base.filter((e) => !u.type || e.type === u.type);
      // betroffene Clients
      const byC = {}; fails.forEach((e) => { if (!e.mac) return; byC[e.mac] = byC[e.mac] || { mac: e.mac, name: e.cname, n: 0, last: 0, types: {} }; byC[e.mac].n++; byC[e.mac].last = Math.max(byC[e.mac].last, e.t); byC[e.mac].types[e.label] = 1; });
      const top = Object.values(byC).sort((a, b) => b.n - a.n).slice(0, 12);
      return h + '<div class="cols3 cols12"><div style="display:flex;flex-direction:column;gap:12px">' + typeSummary(base, u, tab === "fail" ? "Fehlerarten" : "Event-Typen")
        + (tab === "fail" ? '<div class="card"><h2>Clients mit den meisten Fehlern</h2>' + (top.length ? top.map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><div class="tx"><div class="tt">' + esc(c.name) + '</div><div class="dd">' + esc(Object.keys(c.types).join(", ")) + '</div></div><div class="tm"><b class="num">' + c.n + "</b><br>" + ago(c.last) + '</div><span class="chev"></span></div>').join("") : '<div class="empty">Keine.</div>') + "</div>" : "")
        + '</div><div class="card">' + eventList(l, "site", u, "ev") + "</div></div>";
    },
  };
  function typeSummary(list, u, title) {
    const m = {}; list.forEach((e) => { m[e.type] = m[e.type] || { type: e.type, label: e.label, n: 0, tone: e.tone }; m[e.type].n++; });
    const l = Object.values(m).sort((a, b) => b.n - a.n).slice(0, 15), mx = Math.max(1, ...l.map((x) => x.n));
    return '<div class="card"><h2>' + title + ' <span class="sub">antippen = filtern</span></h2>' + (l.length ? l.map((x) => '<div class="row tap" onclick="setUi(\'type\',\'' + (u.type === x.type ? "" : esc(x.type)) + '\')" style="' + (u.type === x.type ? "background:var(--hov);border-radius:8px;" : "") + '"><div class="n"><span class="dot ' + toneDot(x.tone) + '"></span> ' + esc(x.label) + "</div>" + bar((x.n / mx) * 100, x.tone === "bad" ? "var(--serious)" : "var(--acc)") + '<div class="p num">' + x.n + "</div></div>").join("") : '<div class="empty">Keine Events.</div>') + "</div>";
  }
  // Mögliche Betroffene eines Client-Alarms, auf Antippen geladen. Die Ergebnisse bleiben für diese Sitzung im Speicher
  const ALC = {}, alKT = { roam: "Roaming-Events", dhcp: "DHCP-Events", dns: "DNS-Events", auth: "Anmelde-Events", assoc: "Verbindungs-Events" };
  function alcHtml(id) {
    const r = ALC[id]; if (!r) return '<button class="chip" onclick="event.stopPropagation();alcAsk(this.parentNode)">Mögliche betroffene Clients suchen</button>';
    if (r === 1) return '<div class="muted" style="font-size:13px">Clients werden gesucht …</div>';
    if (r.err) return '<div class="muted" style="font-size:13px"><span>Suche nicht möglich:</span> <span>' + esc(r.err) + '</span></div><button class="chip" style="margin-top:6px" onclick="event.stopPropagation();alcAsk(this.parentNode)">Erneut versuchen</button>';
    const same = new Date(r.a).toDateString() === new Date(r.b).toDateString(), n = r.list.length, mx = r.full ? n : 8;
    let h = '<div class="sec" style="margin-top:0">Mögliche betroffene Clients <span class="num">· ' + nf(r.total) + "</span></div>"
      + '<div class="muted" style="font-size:12.5px;margin-bottom:4px"><span>' + (r.kind ? alKT[r.kind] : "Client-Fehler") + (r.kind && !r.all ? " mit Fehler" : "") + "</span> · <span>" + dt(r.a).replace(/:\d\d$/, "") + " – " + (same ? hm(r.b) : dt(r.b).replace(/:\d\d$/, "")) + "</span>" + (r.ssid ? " · " + esc(r.ssid) : "") + "</div>";
    h += n ? r.list.slice(0, mx).map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.cname }) + '><span class="dot ' + (c.bad ? "c" : "n") + '"></span><div class="tx"><div class="tt">' + esc(c.cname) + '</div><div class="dd">' + esc(c.aps.join(", ")) + '</div></div><div class="tm num">' + (c.lat != null ? "<b>" + nf(c.lat) + " ms</b><br>" : "") + "<span>" + c.n + (c.n === 1 ? " Event" : " Events") + "</span>" + (c.bad && c.lat == null ? "<br><span>" + c.bad + " Fehler</span>" : "") + "</div></div>").join("") : '<div class="empty">Keine passenden Client-Events in diesem Zeitraum.</div>';
    if (n > mx) h += '<button class="chip" style="margin:8px 0 2px" onclick="event.stopPropagation();alcFull(this.parentNode)">Weitere anzeigen</button>';
    return h + '<div class="muted" style="font-size:12.5px;margin-top:8px">' + [r.num ? "<span>Central nennt " + r.num + (r.num === 1 ? " betroffenen Client" : " betroffene Clients") + ", aber nicht welche.</span>" : "<span>Central nennt die betroffenen Clients nicht.</span>", n ? "<span>Die Liste zeigt, wer zu dieser Zeit passende Events hatte.</span>" : "", r.said ? "<span>Die SSID ließ sich nicht prüfen, die Events nennen keine.</span>" : "", r.more ? "<span>Es gibt mehr Events, als geladen wurden.</span>" : ""].filter(Boolean).join(" ") + "</div>";
  }
  const alcBox = (a) => (a.cq ? '<div class="alc" data-al="' + esc(a.id) + '" style="padding-top:10px">' + alcHtml(a.id) + "</div>" : "");
  const alcDraw = (id) => document.querySelectorAll(".alc").forEach((e) => { if (e.dataset.al === id) e.innerHTML = alcHtml(id); });
  window.alcAsk = (e) => { const id = e.dataset.al; ALC[id] = 1; alcDraw(id); send("alcli", { id }); };
  window.alcFull = (e) => { const id = e.dataset.al; ALC[id].full = 1; alcDraw(id); };
  window.setAlc = (id, r) => { ALC[id] = r; alcDraw(id); };
  // Bekannte Themen: Fragen vor dem Security-Bericht und Verwaltung in den Einstellungen. Eingaben stehen in v.ui.e, bis der Knopf unten sie abschickt
  const ivTop = () => stack[stack.length - 1], ivE = (v, x) => (v.ui.e || (v.ui.e = {}))[x.i] || { on: x.st === "ok" || !v.data.ask, c: x.c || "", r: !x.r || (x.st === "due" && v.data.ask) ? v.data.def : x.r };
  // i = ein Thema oder "g…" = alle Switches einer Gruppe
  const ivIds = (i) => (typeof i === "string" ? ivTop().ui.gi[i] : [i]), ivPut = (i, o) => { const v = ivTop(); v.ui.e = v.ui.e || {}; ivIds(i).forEach((n) => { v.ui.e[n] = Object.assign({}, ivE(v, v.data.list[n]), { ch: 1 }, o); }); return v; };
  window.ivOn = (i, on) => { const v = ivTop(), ids = ivIds(i), dif = ids.filter((n) => ivE(v, v.data.list[n]).on !== !!on); if (!dif.length) return on ? ivOpen(i) : undefined; dif.forEach((n) => { ivPut(n, { on: !!on }); if (!on && v.data.ask && v.data.list[n].st !== "ok") v.ui.e[n].ch = 0; }); if (on) v.ui.op = i; renderTop(); };
  window.ivOpen = (i) => { const v = ivTop(); v.ui.op = v.ui.op === i ? null : i; renderTop(); };
  window.ivMore = (i, on) => { const u = ivTop().ui; u.gx = Object.assign({}, u.gx, { [i]: !!on }); renderTop(); };
  window.ivC = (i, t) => { ivPut(i, { c: t, cd: 1 }); ivTop().ui.last = ivIds(i)[0]; };
  window.ivR = (i, r, draw) => { ivPut(i, { r }); if (draw) renderTop(); };
  window.ivSame = (i) => { const v = ivTop(), l = v.ui.e[v.ui.last]; ivPut(i, { c: l.c, cd: 1, r: l.r }); renderTop(); };
  window.ivGo = () => { const v = ivTop(), e = v.ui.e || {}; if (v.ui.busy) return; v.ui.busy = 1; renderTop(); send("known", { ask: v.data.ask, l: Object.keys(e).filter((i) => e[i].ch).map((i) => ({ i: +i, on: e[i].on, c: e[i].cd ? e[i].c : null, r: e[i].r })) }); };
  window.ivDone = () => { const v = ivTop(); if (v && (v.view === "interview" || v.view === "known")) { v.ui.busy = 0; if (v.view === "interview") back(); else { v.ui.e = {}; v.ui.op = null; reloadTop(); } } };
  window.ivFail = () => { const v = ivTop(); if (v && v.ui.busy) { v.ui.busy = 0; renderTop(); } };
  const ivDay = (r) => { const p = String(r).split("-"); return p.length === 3 ? new Date(+p[0], p[1] - 1, +p[2], 12).toLocaleDateString(LOC, { day: "2-digit", month: "2-digit", year: "numeric" }) : "–"; };
  // Einzelheiten zu einem Thema: drei Zeilen, der Rest auf Wunsch. Antippen öffnet Port, Gerät oder Alarm, die Antworten bleiben stehen
  const ivDet = (v, x) => { const l = x.l || [], al = (v.ui.dx || {})[x.i]; return l.length ? '<div class="ivd">' + l.slice(0, al ? l.length : 3).map((p) => '<div class="ivp' + (p.v ? " tap\"" + G(p.v === "alarms" ? { view: "alarms", title: "Alarme", ui: { open: p.id } } : { view: p.v, id: p.id, title: p.t }) : '"') + '><div class="tx"><b>' + esc(p.t) + "</b>" + (p.err ? ' <span class="ive">' + esc(p.err) + "</span>" : "") + '<div class="fsub">' + [p.nb ? "<span>" + esc(p.nb) + "</span>" : "", p.desc ? "<span>" + esc(p.desc) + "</span>" : ""].concat((p.x || []).map((y) => "<span>" + esc(y) + "</span>")).filter(Boolean).join(" · ") + "</div></div>" + (p.v ? '<span class="chev"></span>' : "") + "</div>").join("") + (l.length > 3 ? chip(al ? "Weniger zeigen" : "Alle " + l.length + " zeigen", false, "ivAll(" + x.i + ")") : "") + "</div>" : ""; };
  window.ivAll = (i) => { const u = ivTop().ui; u.dx = Object.assign({}, u.dx, { [i]: !(u.dx || {})[i] }); renderTop(); };
  const ivRow = (v, x, sub) => {
    const d = v.data, e = ivE(v, x), i = x.i, op = e.on && v.ui.op === i;
    const was = x.st === "due" ? "<span>Review fällig seit</span> " + ivDay(x.r) : x.st === "more" ? "<span>" + esc(x.why) + "</span>" : "";
    return '<div class="ivr"><div class="ivh"><span class="dot ' + x.tone + '"></span><div class="tx"><div class="tt">' + (sub && x.sw ? esc(x.sw) + " · <span>" + vCnt(x.n, "Port", "Ports") + "</span>" : esc(x.t)) + "</div>" + (x.d && x.l.length > 3 ? '<div class="fsub num">' + esc(x.d) + "</div>" : "") + (was ? '<div class="fsub ivw">' + was + "</div>" : "")
      + (e.on && !op ? '<div class="fsub tap" onclick="ivOpen(' + i + ')"><span class="ivc">' + (e.c ? esc(e.c) : "<span>ohne Kommentar</span>") + "</span> · <span>Review</span> " + ivDay(e.r) + " · <span>ändern</span></div>" : !e.on && x.c && x.st !== "ok" ? '<div class="fsub"><span>Bisheriger Kommentar:</span> <span class="ivc">' + esc(x.c) + "</span></div>" : "")
      + '</div><div class="seg ivs"><button class="' + (e.on ? "" : "on") + '" onclick="ivOn(' + i + ',0)">' + (d.ask ? "Offen" : "Löschen") + '</button><button class="' + (e.on ? "on" : "") + '" onclick="ivOn(' + i + ',1)">' + (d.ask ? "Bekannt" : "Behalten") + "</button></div></div>"
      + ivDet(v, x) + (op ? ivForm(v, i, e) : "") + "</div>";
  };
  const ivForm = (v, i, e) => { const d = v.data, q1 = typeof i === "string" ? "'" + i + "'" : i, last = v.ui.last != null && !ivIds(i).includes(v.ui.last) && (v.ui.e || {})[v.ui.last];
    return '<div class="ivf"><textarea rows="2" maxlength="500" placeholder="Kommentar, z. B. Update ist für das nächste Wartungsfenster geplant" oninput="ivC(' + q1 + ',this.value)">' + esc(e.c) + '</textarea><div class="chips"><span class="ivl">Review</span><input type="date" min="' + d.min + '" value="' + esc(e.r) + '" onchange="ivR(' + q1 + ',this.value,1)">'
      + d.q.map((q) => chip(q[0] === 12 ? "1 Jahr" : q[0] === 1 ? "1 Monat" : q[0] + " Monate", e.r === q[1], "ivR(" + q1 + ",'" + q[1] + "',1)")).join("") + (last && last.on && last.c && (last.c !== e.c || last.r !== e.r) ? chip("Kommentar von eben", false, "ivSame(" + q1 + ")") : "") + "</div></div>"; };
  // Dasselbe Thema an mehreren Switches: eine Antwort für alle oder, aufgeklappt, je Switch
  const ivGrp = (v, l, no) => {
    const d = v.data, g = "g" + l[0].g + no, E = l.map((x) => ivE(v, x)), on = E.filter((e) => e.on).length, al = on === l.length, op = al && v.ui.op === g, mo = (v.ui.gx || {})[g] == null ? !!d.ask && !no && l.length <= 3 : v.ui.gx[g], sm = (k) => (E.every((e) => e[k] === E[0][k]) ? E[0][k] : ""), n = l[0].n == null ? null : l.reduce((s, x) => s + x.n, 0), gt = l[0].gt[0], e = { c: sm("c"), r: sm("r") };
    (v.ui.gi = v.ui.gi || {})[g] = l.map((x) => x.i);
    return '<div class="ivr"><div class="ivh"><span class="dot ' + l[0].tone + '"></span><div class="tx"><div class="tt">' + esc(n == null ? gt[0].toUpperCase() + gt.slice(1) : nf(n) + " " + gt) + '</div><div class="fsub"><span>' + l.length + " Switches</span>" + (on && !al ? " · <span>" + on + (d.ask ? " bekannt" : " behalten") + "</span>" : "") + (al && !op ? ' · <span class="tap" onclick="ivOpen(\'' + g + '\')">' + (e.c ? '<span class="ivc">' + esc(e.c) + "</span>" : E.some((x) => x.c) ? "<span>verschiedene Kommentare</span>" : "<span>ohne Kommentar</span>") + (e.r ? " · <span>Review</span> " + ivDay(e.r) : "") + " · <span>ändern</span></span>" : "") + "</div>"
      + '</div><div class="seg ivs"><button class="' + (on ? "" : "on") + '" onclick="ivOn(\'' + g + '\',0)">' + (d.ask ? "Alle offen" : "Alle löschen") + '</button><button class="' + (al ? "on" : "") + '" onclick="ivOn(\'' + g + '\',1)">' + (d.ask ? "Alle bekannt" : "Alle behalten") + "</button></div></div>" + (op ? ivForm(v, g, e) : "")
      + '<div class="ivgb">' + chip(mo ? "Switches ausblenden" : "Je Switch antworten", !!mo, "ivMore('" + g + "'," + (mo ? 0 : 1) + ")") + "</div>" + (mo ? '<div class="ivg">' + l.map((x) => ivRow(v, x, 1)).join("") + "</div>" : "") + "</div>";
  };
  const ivView = (d, v) => {
    const card = (t, l, s) => (l.length ? '<div class="card"><h2>' + t + ' <span class="sub">' + (s || "") + "</span></h2>" + ivRows(l, t) + "</div>" : ""), ivRows = (l, t) => l.map((x) => { const m = x.g ? l.filter((y) => y.g === x.g) : [x]; return m.length < 2 ? ivRow(v, x) : m[0] === x ? ivGrp(v, m, x.st === "ok" ? 1 : 0) : ""; }).join(""), nw = d.list.filter((x) => x.st !== "ok"), ok = d.list.filter((x) => x.st === "ok");
    const go = (t) => '<div class="ivb"><button class="btn pri"' + (v.ui.busy ? " disabled" : "") + ' onclick="ivGo()">' + (v.ui.busy ? "Einen Moment …" : t) + "</button></div>";
    const cl = d.cl === "off" ? '<div class="note">iCloud ist für Scriptable nicht verfügbar. Die Antworten liegen nur auf diesem Gerät.</div>' : d.cl === "part" ? '<div class="note">Antworten von einem anderen Gerät sind noch nicht aus iCloud geladen. Bitte gleich noch einmal öffnen.</div>' : d.cl === "ok" && !d.ask ? '<div class="note">Gespeichert in iCloud, im Scriptable-Ordner „Central Dashboard“. Deine anderen Geräte übernehmen die Antworten von dort.</div>' : "";
    if (!d.ask) return d.list.length ? '<div class="ltx">Diese Themen gelten bis zum Review-Datum als bekannt. Ihr Kommentar steht in jedem neuen Bericht dieser Site.</div>' + card("Review fällig", nw) + card("Bekannt", ok) + cl + go("Speichern") : '<div class="card"><div class="empty">Noch keine bekannten Themen. Beim Erstellen eines Security-Berichts fragt das Dashboard danach.</div></div>' + cl;
    return '<div class="ltx">Welche Themen sind dir schon bewusst? Bekannte Themen bekommen einen Kommentar und ein Review-Datum. Bis dahin steht der Kommentar in jedem neuen Bericht, ohne dass du erneut gefragt wirst.</div>'
      + card("Sicherheit", nw.filter((x) => x.sec)) + card("Weitere Punkte im Bericht", nw.filter((x) => !x.sec)) + card("Schon bekannt", ok, "keine Antwort nötig") + cl + go("Security-Bericht erstellen");
  };
  const alDet = (a) => kv([["Beschreibung", lnk(a.reasons)], ["Mögliche Ursache", (a.cause || []).map(lnk).join("<br>")], ["Empfehlung", (a.todo || []).map(lnk).join("<br>")], ["Typ", a.type ? "<code>" + esc(a.type) + "</code>" : ""], ["Schwere", sevT[a.sev] + (a.sevRaw ? " (Central: " + esc(a.sevRaw) + ")" : "")], ["Status", esc(a.status)], ["Zurückgestellt bis", a.until ? dt(a.until) : ""], ["Grund in Central", a.rsn ? "<span>" + esc(a.rsn) + "</span>" : ""], ["Notiz in Central", esc(a.note)], ["Bearbeitet von", a.acked ? esc(a.user) : ""], ["Kategorie", esc(a.group)], ["Erstmals", dt(a.first)], ["Zuletzt", dt(a.t)], ["Geräte", a.devs.map((x) => '<span class="link"' + G({ view: "device", id: x.id, title: x.name }) + ">" + esc(x.name) + " ›</span>").join(", ")]]) + alcBox(a);
  function apBody(d, u) {
    const bf = u.band || "", inB = (x) => !bf || x.band === bf, r = range();
    let h = '<!--T:rf--><div class="card"><h2>Funkmodule <span class="sub">Kanalauslastung nach Ursache</span></h2>' + bandChips(d.radios.map((x) => x.band), bf) + radioTable(d.radios.filter(inB)) + '<div style="padding-top:10px"><button class="chip"' + G({ view: "rf", title: "Funk" }) + ">Kanalplan der Site ›</button></div></div>" + apTrend(d, bf) + "<!--T:ov-->";
    { // AP-Zustand im Zeitverlauf: Neustarts und Abbrüche aus den Events
      const ev = (d.events || []).filter((e) => e.t >= r.T0), hl = healthTl(ev, r.T0, r.T1), inZ = ev.filter((e) => e.t >= r.t0 && e.t <= r.t1), offMs = hl.segs.reduce((s, x) => s + Math.max(0, Math.min(r.t1, x.t1) - Math.max(r.t0, x.t0)), 0);
      h += '<div class="card"><h2>AP-Zustand im Zeitverlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + rangeBar(lastHourPresets());
      if (d.events == null) h += '<div class="empty">Events nicht verfügbar.</div>';
      else h += '<div class="facts" style="margin-bottom:10px">' + fact("Neustarts", nf(inZ.filter(isRestart).length)) + fact("Verbindungsabbrüche", nf(inZ.filter(isDown).length)) + fact("Offline-Zeit", offMs ? dur(Math.round(offMs / 1000)) : "0") + "</div>"
        + tsChart({ h: hl.segs.length ? 74 : 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: hl.segs, marks: hl.marks }) + legendOf([["Neustart", "var(--serious)"], ["Getrennt / offline", "var(--crit)"], ["Verbunden", "var(--good)"], ["Konfiguration", "#9c9c9c"]]);
      if (r.z && d.events) h += '<div class="sec">Geräte-Events im Zeitraum <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + inZ.length + "</span></div>" + eventList(inZ, "dev", {}, "az");
      h += "</div>";
    }
    // Reiter „SSIDs & Clients“ zeigt immer alle Bänder
    h += '<!--T:cli--><div class="cols"><div class="card"><h2>Ausgestrahlte SSIDs</h2>' + (d.ssids == null ? '<div class="empty">Nicht verfügbar.</div>' : d.ssids.length ? "<div class='tw'><table><thead><tr><th>SSID</th><th>Bänder</th><th>Sicherheit</th><th>VLAN</th><th class='r'>Clients</th></tr></thead><tbody>" + d.ssids.map((s) => '<tr class="tap"' + G({ view: "clients", title: s.ssid + " auf diesem AP", ui: { ssid: s.ssid, ap: d.d.mac } }) + '><td class="nm">' + esc(s.ssid) + "</td><td>" + (s.bands.length ? s.bands.map((b) => bandSq(b) + bandTxt(b)).join("&nbsp; ") : "–") + "</td><td>" + esc(s.auth || "–") + "</td><td>" + esc(s.vlan || "–") + '</td><td class="r num">' + s.clients + "</td></tr>").join("") + "</tbody></table></div>" : '<div class="empty">Keine SSIDs.</div>') + "</div>";
    h += '<div class="card"><h2' + (d.clients.length ? ' class="tap"' + G({ view: "clients", title: "Clients an " + d.d.name, ui: { ap: d.d.mac } }) : "") + ">Verbundene Clients <span class='sub'>" + d.clients.length + "</span></h2>" + (d.clients.length ? '<div style="max-height:340px;overflow-y:auto">' + d.clients.slice().sort((a, b) => sigNum(a) - sigNum(b)).map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><span class="dot ' + sigCls(c) + '"></span><div class="tx"><div class="tt">' + esc(c.name) + '</div><div class="dd">' + esc([c.ssid, bandTxt(c.band), c.os || c.mfr].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + sigTx(c) + '</div><span class="chev"></span></div>').join("") + "</div>" : '<div class="empty">Keine Clients verbunden.</div>') + "</div></div>";
    return h;
  }
  // Angaben zu einem Port (Frontansicht und Port-Seite)
  const poeTx = (p) => (p.poe != null ? p.poe.toLocaleString(LOC) + " W" : p.poeOn ? "aktiv" : "–"), poeAw = (p) => p.poeAp.toLocaleString(LOC) + " W";
  const poeKl = (p) => [p.poeStd, p.poeCls ? "Klasse " + p.poeCls : "", p.poeMax ? "bis " + p.poeMax.toLocaleString(LOC) + " W" : ""].filter(Boolean);
  const portFacts = (p) => (p.vlanMode || p.nat ? fact("VLAN", esc([p.vlanMode, p.nat ? "nativ " + p.nat : ""].filter(Boolean).join(" · "))) : "") + (p.allowed ? fact("Erlaubte VLANs", esc(p.allowed)) : "")
    + (p.nbName ? fact("LLDP-Nachbar", esc(p.nbName) + (p.nbPort ? '<div class="fsub">Port ' + esc(p.nbPort) + "</div>" : ""), p.nbId ? { view: "device", id: p.nbId, title: p.nbName } : null) : "")
    + (p.poeOn || p.poeSt ? fact("PoE", p.poeOn ? poeTx(p) + (p.poe == null && p.poeAp ? '<div class="fsub">Access Point meldet ' + poeAw(p) + "</div>" : "") : "nicht aktiv" + (p.poeDc ? '<div class="fsub">Access Point läuft am Netzteil</div>' : p.poeAp ? '<div class="fsub">Access Point meldet ' + poeAw(p) + "</div>" : "")) : "") + (p.poeOn && (p.poeStd || p.poeCls) ? fact("PoE-Standard", esc(p.poeStd || poeKl(p)[0]) + (p.poeStd && poeKl(p).length > 1 ? '<div class="fsub">' + esc(poeKl(p).slice(1).join(" · ")) + "</div>" : "")) : "") + (p.desc ? fact("Beschreibung", esc(p.desc)) : "") + (p.lag ? fact("LAG", esc(p.lag)) : "") + (p.xcvr ? fact("Transceiver", esc(p.xcvr)) : p.conn ? fact("Anschluss", esc(p.conn)) : "");
  function switchBody(d, u) {
    const ports = d.ports;
    if (d.portErr) return '<div class="card"><div class="empty">Ports nicht verfügbar: ' + esc(d.portErr) + "</div></div>";
    if (!ports.length) return '<div class="card"><div class="empty">Central meldet für diesen Switch keine Ports.</div></div>';
    const up = ports.filter((p) => p.up).length, sel = ports.some((p) => p.id === u.port) ? u.port : "", s = sel && ports.find((p) => p.id === sel);
    let h = '<div class="card"><h2>Ports <span class="sub">' + up + " von " + ports.length + " aktiv" + (d.poeTotal ? " · PoE " + d.poeTotal.toLocaleString(LOC, { maximumFractionDigits: 1 }) + " W" : "") + '</span></h2><div class="chips" style="margin-bottom:8px"><button class="chip"' + G({ view: "auth", title: "Port-Authentifizierung", ui: { sw: d.d.id } }) + ">Port-Authentifizierung ›</button></div>";
    const nos = [...new Set(ports.map((p) => (String(p.id).match(/^(\d+)\/\d+\/\d+$/) || [])[1] || "1"))], stk = nos.length > 1, mf = stk && nos.includes(String(u.mem)) ? String(u.mem) : "", tl = mf ? ports.filter((p) => String(p.id).startsWith(mf + "/")) : ports;
    const legend = '<div class="legend"><span><i class="fled g"></i>Link aktiv</span><span><i class="fled w"></i>Link aktiv, Hinweis</span><span><i class="fled"></i>inaktiv</span><span><i class="fled d"></i>deaktiviert</span><span>⚡ PoE</span><span class="muted">Port antippen = Details</span></div>';
    const stTx = (p) => (p.disabled ? "deaktiviert" : p.up ? (p.speed ? (p.speed >= 1000 ? (p.speed / 1000).toLocaleString(LOC) + " G" : p.speed + " M") : "aktiv") + (p.duplex === false ? " HD" : "") : "inaktiv");
    let det = ""; if (s) det = '<div class="sec">Port ' + esc(s.id) + '</div><div class="facts">' + fact("Status", '<span class="dot ' + (s.up ? (s.err ? "w" : "g") : "n") + '"></span> ' + stTx(s)) + portFacts(s) + (s.err ? fact("Hinweis", esc(s.err)) : "") + '</div>' + kL(s.kn).map(kRow).join("") + '<div style="margin-top:10px"><button class="chip"' + G({ view: "port", id: d.d.id + "|" + s.id, title: "Port " + s.id }) + '>Port-Verlauf ›</button> <button class="chip" onclick="setUi(\'port\',\'\')">Alle Ports zeigen</button></div>';
    h += faceplate(ports, sel, d.members, det) + legend + (stk ? "" : det);
    if (!s) h += (stk ? '<div class="sec">Port-Liste</div><div class="chips" style="margin-bottom:6px">' + chip("Alle Mitglieder", !mf, "setUi('mem','')") + nos.map((n) => chip("Mitglied " + n, mf === n, "setUi('mem','" + n + "')")).join("") + "</div>" : "") + "<div class='tw'><table><thead><tr><th>Port</th><th>Status</th><th>VLAN</th><th>Beschreibung</th><th>LLDP-Nachbar / Client</th><th class='r'>PoE</th><th>Hinweis</th></tr></thead><tbody>"
      + tl.map((p) => '<tr class="tap" onclick="setUi(\'port\',\'' + esc(p.id) + '\');const c=document.getElementById(\'chDet\');if(c)c.parentNode.scrollIntoView({block:\'nearest\'});else document.getElementById(\'dBody\').scrollTop=0"><td class="num"><b>' + esc(p.id) + "</b>" + (p.uplink ? ' <span class="badge">Uplink</span>' : "") + '</td><td><span class="dot ' + (p.disabled ? "n" : p.up ? (p.err ? "w" : "g") : "n") + '"></span> ' + stTx(p) + "</td><td>" + esc(p.usage || "–") + '</td><td class="nm" style="max-width:180px">' + esc(p.desc || "–") + '</td><td class="nm" style="max-width:240px">' + (p.nbName ? esc(p.nbName) + (p.nbPort ? '<br><span class="muted" style="font-size:12px">' + esc(p.nbPort) + "</span>" : "") : p.wired ? p.wired + (p.wired > 1 ? " Clients" : " Client") : "–") + '</td><td class="r num">' + poeTx(p) + (p.poeOn && p.poeStd ? '<br><span class="muted" style="font-size:12px">' + p.poeStd + "</span>" : "") + '</td><td class="nm" style="max-width:180px">' + (p.err ? '<span style="color:var(--badT)">' + esc(p.err) + "</span>" : "–") + kI(p.kn) + "</td></tr>").join("") + "</tbody></table></div>";
    return h + "</div>";
  }
  window.renderTopPub = renderTop;
  // Favoriten: Stern oben rechts in Gerät und Client
  window.FAVK = new Set();
  const favKey = (v) => (v && v.view === "device" ? "d:" + v.id : v && v.view === "client" ? "c:" + v.id : null);
  function updFav() {
    const v = stack[stack.length - 1], k = favKey(v), b = $("dFav"); if (!b) return;
    b.style.display = k ? "" : "none"; if (!k) return;
    const on = FAVK.has(k); b.classList.toggle("on", on); $("dFavT").textContent = on ? "Favorit ✓" : "Favorit";
  }
  window.updFav = updFav;
  window.favTap = () => {
    const v = stack[stack.length - 1], k = favKey(v); if (!k) return;
    const on = !FAVK.has(k); if (on) FAVK.add(k); else FAVK.delete(k); updFav();
    send("fav", { k: k[0], id: v.id, on });
    toast(on ? "Als Favorit angepinnt – erscheint in der Übersicht" : "Favorit entfernt", "ok");
  };

  // ---------- Geführte Tour (Demo) ----------
  const TOUR = [
    [null, "Übersicht", "Willkommen im Central-Dashboard! Die Übersicht zeigt den Zustand einer Site auf einen Blick: Alarme, Topologie, Geräte, Insights, Zeitleiste und Clients. Jede Kachel und jede Karte lässt sich antippen."],
    [{ view: "sites", title: "Alle Sites" }, "Alle Sites", "Über den Knopf „Site“ siehst du alle Sites nebeneinander. Sites mit Problemen stehen vorne und nennen den Grund. Antippen öffnet das Dashboard der Site."],
    [null, "Suche und Änderungen", "Über „Suchen …“ oben findest du Clients, Geräte und Sites im ganzen Konto. Die Leiste „Geändert seit“ zeigt, was seit deinem letzten Besuch anders ist."],
    [{ view: "clients", title: "Clients" }, "Clients", "Alle verbundenen Clients mit Signal, Band, SSID und Access Point, daneben die LAN-Clients. Suchen, filtern und sortieren geht direkt in der Liste."],
    [{ view: "client", id: "02005e100005", title: "Client", ui: { tab: "hist" } }, "Ein einzelner Client", "Der Verlauf eines Clients: an welchen Access Points er wann verbunden war und was dabei schiefging. Im Diagramm waagerecht ziehen zoomt in den Zeitraum."],
    [{ view: "clients", title: "Clients", ui: { tab: "off" } }, "Nicht verbunden", "Geräte, deren Verbindung fehlgeschlagen ist und die jetzt nicht verbunden sind, mit der vermuteten Ursache."],
    [{ view: "timeline", title: "Ereignis-Zeitleiste" }, "Ereignis-Zeitleiste", "Alarme, Geräte- und Client-Events auf einer Zeitachse, erreichbar über die Kachel „Events“. So siehst du, was gleichzeitig passiert ist."],
    [{ view: "device", id: "DEMOAP0001", title: "Access Point", ui: { tab: "rf" } }, "Access Point", "Jeder Access Point zeigt seine Funkmodule mit der Kanalauslastung nach Ursache, seine SSIDs und Clients und seinen Zustand im Zeitverlauf."],
    [{ view: "rf", title: "Funk" }, "Funk", "Der Kanalplan der Site: welcher Access Point auf welchen Kanälen sendet und wie voll sie sind. Daneben die Auslastung im Verlauf und die automatischen Änderungen durch AirMatch."],
    [{ view: "device", id: "DEMOSW0001", title: "Switch", ui: { tab: "ports" } }, "Switch und Ports", "Switches zeigen jeden Port mit Status, VLAN, PoE und LLDP-Nachbar. Ein Port lässt sich für Details antippen."],
    [{ view: "switches", title: "PoE & auffällige Ports" }, "Alle Switches", "PoE-Verbrauch und auffällige Ports aller Switches der Site: Link-Abbrüche, Halbduplex und Hinweise des Switches."],
    [{ view: "apps", title: "Applikationen" }, "Applikationen", "Welche Applikationen im Netz genutzt werden, mit Datenmenge, Kategorie und Risiko laut Central. Beim einzelnen Client gibt es dafür einen eigenen Reiter."],
    [{ view: "topology", title: "Topologie", ui: { sel: "DEMOSW0002" } }, "Topologie", "So hängen die Geräte der Site zusammen. Ein Gerät antippen zeigt seinen Uplink und den Weg ins Internet."],
    [null, "Fertig!", "Das war die Tour. Im Demo-Modus kannst du jetzt alles selbst antippen. Unter Einstellungen → Demo & Tour startest du die Tour erneut oder verbindest dich mit Central."],
  ];
  const TOUR_MS = 10000; let tourI = -1, tourT = null, tourPaused = false;
  function tourShow(nav) {
    const s = TOUR[tourI], el = $("tour");
    if (nav) { if (s[0]) { stack.length = 0; go(JSON.parse(JSON.stringify(s[0]))); } else home(); }
    el.innerHTML = '<div class="tt"><b>' + esc(s[1]) + '</b><span class="muted num" style="font-size:12.5px">' + (tourI + 1) + " / " + TOUR.length + '</span></div><div class="tx">' + esc(s[2]) + "</div>"
      + '<div class="tb"><button class="chip" onclick="tourGo(-1)"' + (tourI ? "" : " disabled") + '>◀</button><button class="chip on" onclick="tourPause()">' + (tourPaused ? "▶ Weiter" : "⏸ Pause") + '</button><button class="chip" onclick="tourGo(1)">' + (tourI === TOUR.length - 1 ? "Ende" : "▶") + '</button><span style="flex:1"></span><button class="chip" onclick="tourEnd()">✕ Beenden</button></div>'
      + '<div class="tp"><i style="animation-duration:' + TOUR_MS + 'ms"></i></div>';
    el.style.display = "block"; el.classList.toggle("paused", tourPaused);
    clearTimeout(tourT); if (!tourPaused) tourT = setTimeout(() => tourGo(1), TOUR_MS);
  }
  window.startTour = () => { tourI = 0; tourPaused = false; tourShow(true); };
  window.tourGo = (d) => { const n = tourI + d; if (n >= TOUR.length) return tourEnd(); if (n < 0) return; tourI = n; tourPaused = false; tourShow(true); };
  window.tourPause = () => { tourPaused = !tourPaused; tourShow(false); };
  window.tourEnd = () => { clearTimeout(tourT); tourI = -1; $("tour").style.display = "none"; };
  // Antippen außerhalb der Tour-Karte pausiert die Tour
  document.addEventListener("click", (e) => { if (tourI >= 0 && !tourPaused && !e.target.closest("#tour") && !e.target.closest(".demoBadge")) { tourPaused = true; tourShow(false); } }, true);

  // ---------- Englische Oberfläche: Texte beim Einfügen übersetzen ----------
  if (window.LANG === "en") {
    const D = window.I18N.dict, RX = window.I18N.rx.map(([a, f, b]) => [new RegExp(a, f), b]);
    const seg = (t) => { const k = t.trim(); if (!k) return t; if (D[k] != null) return t.replace(k, D[k]); for (const [re, rep] of RX) { re.lastIndex = 0; if (re.test(k)) { re.lastIndex = 0; return t.replace(k, k.replace(re, rep).replace(/§([^§]*)§/g, (m, x) => (D[x] != null ? D[x] : x))); } } return t; };
    const text = (t) => { if (!t || !/[A-Za-zÄÖÜäöüß]/.test(t)) return t; const w = seg(t); if (w !== t) return w; return t.indexOf(" · ") >= 0 ? t.split(" · ").map(seg).join(" · ") : t; };
    const node = (n) => {
      if (n.nodeType === 3) { const v = text(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
      if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE" || n.tagName === "CODE") return;
      ["placeholder", "title", "aria-label"].forEach((a) => { if (n.hasAttribute(a)) { const v = text(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); } });
      n.childNodes.forEach(node);
    };
    new MutationObserver((ms) => ms.forEach((m) => { if (m.type === "characterData") node(m.target); else m.addedNodes.forEach(node); })).observe(document.body, { childList: true, subtree: true, characterData: true });
    node(document.body);
    window.trDebug = () => { const out = new Set(); const walk = (n) => { if (n.nodeType === 3) { const t = n.nodeValue.trim(); if (t) out.add(t); } else if (n.nodeType === 1 && n.tagName !== "SCRIPT" && n.tagName !== "STYLE") { if (n.getAttribute("placeholder")) out.add(n.getAttribute("placeholder")); n.childNodes.forEach(walk); } }; walk(document.body); return [...out]; };
  }

  // ---------- Nach rechts wischen = zurück (folgt dem Finger wie bei iOS) ----------
  (function swipeBack() {
    const el = $("detail");
    let sx = 0, sy = 0, dx = 0, t0 = 0, decided = false, active = false, blocked = false;
    const reset = () => { el.style.transition = ""; el.style.transform = ""; el.style.boxShadow = ""; };
    el.addEventListener("touchstart", (e) => {
      if (!stack.length || e.touches.length > 1) { blocked = true; return; }
      const t = e.touches[0]; sx = t.clientX; sy = t.clientY; dx = 0; t0 = Date.now(); decided = false; active = false;
      // in seitlich scrollbaren Tabellen nur vom linken Rand aus wischen
      const sc = e.target.closest(".tw,.tmap,.face,[style*='overflow-x']");
      blocked = !!(sc && sc.scrollWidth > sc.clientWidth + 2 && sx > 30) || !!e.target.closest("input") || (!!e.target.closest(".ts") && sx > 30);
    }, { passive: true });
    el.addEventListener("touchmove", (e) => {
      if (blocked || !stack.length) return;
      const t = e.touches[0], x = t.clientX - sx, y = t.clientY - sy;
      if (!decided) { if (Math.abs(x) < 10 && Math.abs(y) < 10) return; decided = true; active = x > 0 && Math.abs(x) > Math.abs(y) * 1.3; if (active) el.style.transition = "none"; }
      if (!active) return;
      e.preventDefault();
      dx = Math.max(0, x);
      el.style.transform = "translateX(" + dx + "px)";
      el.style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
    }, { passive: false });
    const end = () => {
      if (!active) return; active = false;
      const fast = dx / Math.max(1, Date.now() - t0) > 0.5 && dx > 40;
      el.style.transition = "transform .25s cubic-bezier(.2,.8,.2,1)";
      if (dx > el.clientWidth * 0.3 || fast) {
        el.style.transform = "translateX(100%)";
        setTimeout(() => {
          el.style.transition = "none";
          const more = stack.length > 1;
          back();
          if (more) { el.style.transform = "translateX(0)"; void el.offsetWidth; }
          reset();
        }, 250);
      } else { el.style.transform = "translateX(0)"; setTimeout(reset, 260); }
    };
    el.addEventListener("touchend", end);
    el.addEventListener("touchcancel", end);
  })();
  window.stack = stack;
}

function bootHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;height:100%;background:#0e0e10;color:#efefef;font:16px -apple-system,system-ui,sans-serif}@media (prefers-color-scheme: light){html,body{background:#f2f2f7;color:#1d1d1f}}
.b{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:0 30px;box-sizing:border-box}
.s{width:28px;height:28px;border:3px solid rgba(128,128,128,.3);border-top-color:#338ced;border-radius:50%;animation:r 1s linear infinite}@keyframes r{to{transform:rotate(360deg)}}
h1{font-size:20px;margin:0}#m{color:#9c9c9c;font-size:14px;max-width:520px}</style></head>
<body><div class="b"><div class="s"></div><h1>Central Dashboard</h1><div id="m">${tr("Wird gestartet …")}</div><div style="color:#6e6e73;font-size:12px">${VERSION}</div></div>
<script>window.bm=function(t){document.getElementById("m").textContent=t}</script></body></html>`;
}
function buildHtml() {
  const back = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>`;
  const rf = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>`;
  const gear = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/> <circle cx="12" cy="12" r="3"/></svg>`;   // Lucide „settings“ (ISC)
  const rep = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M12 18v-6" /> <path d="m9 15 3 3 3-3" /></svg>`;
  const pin = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`;
  return `<!DOCTYPE html><html lang="${LANG}" data-theme="${THEME}" data-cvd="${CVD ? 1 : 0}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<style>${CSS}</style></head><body class="${[ANON ? "anon" : "", DEMO ? "demo" : ""].join(" ")}">
<div class="page" id="overview">
  <header>
    <div style="min-width:0;display:flex;align-items:center;gap:10px"><h1 id="site">${CONFIG.TITLE}</h1><span class="anonBadge" onclick="openSettings()">ANONYM</span><span class="demoBadge" onclick="startTour()">DEMO · ▶ Tour</span><div class="org" id="org"></div></div><div class="sp"></div>
    <div class="stamp num" id="stamp"></div>
    <button class="btn gsb" onclick="openSearch()" aria-label="Suchen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><span class="txt">Suchen …</span></button>
    <button class="btn" onclick="go({view:'topology',title:'Topologie'})" aria-label="Topologie"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/></svg><span class="txt">Topologie</span></button>
    <button class="btn" onclick="go({view:'sites',title:'Alle Sites'})">${pin}<span class="txt">Site</span></button>
    <button class="btn" onclick="send('report')" aria-label="PDF-Bericht">${rep}<span class="txt">Bericht</span></button>
    <button class="btn rf" onclick="send('refresh')">${rf}<span class="txt">Aktualisieren</span></button>
    <button class="btn" onclick="openSettings()" aria-label="Einstellungen">${gear}</button>
  </header>
  <div class="offbar" id="offbar"></div>
  <div class="warnbar" id="warn"></div>
  <div class="licbar" id="licbar" onclick="go({view:'subs',title:'Subscriptions'})"></div>
  <div class="loading" id="oLoading">Daten werden geladen …</div>
  <div id="oMain" style="display:none;flex:1;min-height:0;flex-direction:column;gap:12px;display:none">
    <div class="chgbar" id="chg"></div>
    <section class="kpis" id="kpis"></section>
    <section class="favs" id="favs"></section>
    <div class="grid">
      <div class="card"><h2 class="tap" data-go='{"view":"alarms","title":"Alarme"}'>Alarme <span class="sub" id="oAlSub"></span></h2><div class="scroll" id="oAl"></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"topology","title":"Topologie"}'>Topologie <span class="sub" id="oToSub"></span></h2><div class="scroll" id="oTo"></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"devices","title":"Geräte"}'>Devices <span class="sub" id="oApSub"></span></h2><div class="scroll" id="oAps"></div></div>
      <div class="card" id="oInsC"><h2 class="tap" data-go='{"view":"insights","title":"Insights"}'>Insights <span class="sub" id="oInsSub"></span></h2><div class="scroll" id="oIns"></div></div>
      <div class="card" id="oTlC"><h2 class="tap" data-go='{"view":"timeline","title":"Ereignis-Zeitleiste"}'><span style="white-space:nowrap">Zeitleiste</span> <span class="sub">24 h</span><button class="chip tlb" data-go='{"view":"events","title":"Events","ui":{"tab":"fail"}}'>Alle Events ›</button></h2><div class="scroll"><div id="oTl"></div><div id="oOnb"></div></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"clients","title":"Clients"}'>WLAN-Clients <span class="sub" id="oCliSub"></span></h2><div class="scroll" id="oCli"></div></div>
      <div class="card" id="oAppC" style="display:none"><h2 class="tap" data-go='{"view":"apps","title":"Applikationen"}'>Applikationen <span class="sub" id="oAppSub"></span></h2><div class="scroll" id="oApps"></div></div>
    </div>
  </div>
</div>
<div class="gback" id="gBack" onclick="closeSearch()"></div>
<div class="gbox" id="gBox"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input class="search" id="gQ" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="Name, MAC, IP, Seriennummer …" oninput="gType(this.value)" onkeydown="if(event.key==='Enter')gEnter();else if(event.key==='Escape')closeSearch()"><button onclick="gClear()" aria-label="Suche schließen">✕</button></div>
<div class="gpan" id="gPan"><div id="gRes"></div></div>
<div class="page" id="detail">
  <header>
    <button class="btn back" id="dBack" onclick="back()">${back}Übersicht</button>
    <div style="min-width:0;flex:1;text-align:center"><h1 id="dTitle" style="font-size:20px"></h1><div class="org" id="dSub" style="font-size:13px"></div></div>
    <button class="btn" id="dHome" onclick="home()" style="display:none">Übersicht</button>
    <button class="btn fav" id="dFav" onclick="favTap()" style="display:none" aria-label="Favorit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></svg><span class="txt" id="dFavT">Favorit</span></button>
    <button class="btn rf" onclick="reloadTop(1)">${rf}</button>
  </header>
  <div class="dbody" id="dBody"></div>
</div>
<div class="knp" id="knP" onclick="this.classList.remove('on')"></div>
<div class="toast" id="toast"></div>
<div class="tour" id="tour"></div>
<div class="err" id="err"><div><h3>Laden fehlgeschlagen</h3><p id="errMsg"></p><button class="btn" onclick="hideErr();send('refresh')">Erneut versuchen</button> <button class="btn" onclick="hideErr();openSettings()">Einstellungen</button></div></div>
<script>window.onerror=function(m,s,l){var e=document.getElementById("err");if(e){document.getElementById("errMsg").textContent="Fehler in der Oberfläche: "+m+" (Zeile "+l+")";e.style.display="flex";}};</script>
<script>window.LANG=${JSON.stringify(LANG)};window.I18N=${JSON.stringify(I18N)};</script>
<script>(${UI.toString()})();</script>
</body></html>`;
}

// ------------------------- Ablauf ------------------------------------
// Einstellungen: eigene Seite im Dashboard (Ansicht „settings“); Aktionen kommen als Event „setact“
function settingsState() {
  return { version: VERSION, apiCalls, theme: THEME, lang: LANG, cvd: CVD, anon: ANON, notify: NOTIFY.slice(), demo: DEMO,
    host: CONFIG.API_BASE.replace("https://", "").replace(".api.central.arubanetworks.com", ""), site: siteInfo.name || "", tenant: DEMO || !tNamed() ? "" : tName(TID), lic: subLast() };
}
async function settingsAct(a) {
  const R = (o) => Object.assign({ changed: false }, o || {});
  if (a.startsWith("theme:")) { const t = a.slice(6); if (!["auto", "light", "dark"].includes(t) || t === THEME) return R(); THEME = t; Keychain.set(KC_THEME, THEME); return R({ changed: true, theme: true }); }
  if (a.startsWith("lang:")) { const l = a.slice(5) === "en" ? "en" : "de"; if (l === LANG) return R(); LANG = l; Keychain.set(KC_LANG, LANG); RXC = null; return R({ changed: true, lang: true }); }
  if (a === "cvd") { CVD = !CVD; Keychain.set(KC_CVD, CVD ? "1" : "0"); return R({ changed: true, cvd: true }); }
  if (a === "anon") { ANON = !ANON; Keychain.set(KC_ANON, ANON ? "1" : "0"); return R({ changed: true, anon: true }); }
  if (a === "notify:fav") { NOTIFY = NOTIFY.includes("nofav") ? NOTIFY.filter((x) => x !== "nofav") : NOTIFY.concat("nofav"); Keychain.set(KC_NOTIFY, NOTIFY.join(",")); return R(); }
  if (a === "notify:dev" || a === "notify:cli") { const k = a.slice(7); NOTIFY = NOTIFY.includes(k) ? NOTIFY.filter((x) => x !== k) : NOTIFY.concat(k); Keychain.set(KC_NOTIFY, NOTIFY.join(",")); return R(); }
  if (a === "notetest") { await sendNote(LANG === "en" ? "🔔 Central Dashboard" : "🔔 Central-Dashboard", LANG === "en" ? "Notifications are working." : "Benachrichtigungen funktionieren.", runUrl()); return R({ toast: "Testbenachrichtigung gesendet" }); }
  if (a === "clearhist") {
    if (!(await ask("Client-Verlauf löschen?", "Der lokal aufgezeichnete Verlauf und die gemerkten Client-Namen dieser Site werden gelöscht. Daten in Central bleiben unberührt.", "Löschen"))) return R();
    [histPath(), namesPath(), chgPath()].forEach((p) => { if (fm.fileExists(p)) fm.remove(p); }); names = {}; nameTried.clear();
    return R({ changed: true, toast: "Verlauf gelöscht" });
  }
  if (["site", "cred", "base"].includes(a) && DEMO) { await info("Verwaltung", "Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“."); return R(); }
  if (a === "tadd" || a.startsWith("tedit:")) {
    if (DEMO) { await info("Tenants", "Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“."); return R(); }
    if (a === "tadd") return R(await tAdd() ? { tenant: true } : { tenants: true });
    const r = await tEdit(a.slice(6)); return R(r === "sw" ? { tenant: true } : { tenants: true, changed: r === "ren" });
  }
  if (a === "site") { const old = CONFIG.SITE_ID; await pickSite(true); if (old === CONFIG.SITE_ID) return R(); resetCaches(); return R({ changed: true, site: true }); }
  if (a === "cred" || a === "base") {
    if (a === "base") { const old = CONFIG.API_BASE; await pickBase(true); if (old === CONFIG.API_BASE) return R(); } else await getCred(true);
    resetCaches(); await connectSite(true); resetCaches(); return R({ changed: true, site: true });
  }
  if ((a === "demo:tour" || a === "demo:plain") && !DEMO) { DEMO = true; Keychain.set(KC_DEMO, "1"); demoUse(); return R({ changed: true, demo: true, tour: a === "demo:tour" }); }
  if (a === "demoend" && DEMO) {
    DEMO = false; Keychain.set(KC_DEMO, "0"); demoLeave();
    try { await setup(); }
    catch (e) { DEMO = true; Keychain.set(KC_DEMO, "1"); demoUse(); await info("Demo-Modus bleibt aktiv", e.message); return R(); }
    return R({ changed: true, demo: true });
  }
  return R();
}

// ------------------------- iOS-Widget --------------------------------
// Größen: klein, mittel, groß und extra groß (iPad) sowie Sperrbildschirm. Antippen öffnet das Dashboard,
// die Kacheln springen direkt in die passende Ansicht.
const WCL = { bg: "#f2f2f7", card: "#ffffff", line: "#e3e3e8", t1: "#1c1c1e", t2: "#5e5e63", t3: "#8a8a8f", good: "#1fa34a", warn: "#d99a00", crit: "#e0352b", acc: "#2f7fd8", lan: "#e06010" };
const WC = { bg: "#0e0e10", card: "#1a1a1d", line: "#2c2c30", t1: "#efefef", t2: "#9c9c9c", t3: "#6e6e73", good: "#30d158", warn: "#fbb315", crit: "#ff453a", acc: "#338ced", lan: "#e76624" };
// Widget-Farben: bei „Automatisch“ dynamisch (hell/dunkel nach iOS), sonst fest
if (CVD) { WC.good = "#3d8ee8"; WC.crit = "#e0405e"; WCL.good = "#1f6fd1"; WCL.crit = "#b3263f"; }
function wC(hex, alpha) {
  const k = Object.keys(WC).find((x) => WC[x] === hex);
  if (!k) return new Color(hex, alpha);
  const L = new Color(WCL[k], alpha), Dk = new Color(hex, alpha);
  return THEME === "light" ? L : THEME === "dark" ? Dk : Color.dynamic(L, Dk);
}
const wNf = (v) => (v == null ? "–" : Number(v).toLocaleString(LANG === "en" ? "en-GB" : "de-DE"));
const wTime = (t) => new Date(t).toLocaleTimeString(LANG === "en" ? "en-GB" : "de-DE", { hour: "2-digit", minute: "2-digit" });
function wAgo(t) { if (!t) return ""; const s = (Date.now() - t) / 1000; return tr(s < 90 ? "gerade eben" : s < 3600 ? "vor " + Math.round(s / 60) + " min" : s < 86400 ? "vor " + Math.round(s / 3600) + " h" : "vor " + Math.round(s / 86400) + " d"); }
function wLink(view, title, ui, id) { return runUrl("view=" + encodeURIComponent(view) + (id ? "&id=" + encodeURIComponent(id) : "") + "&title=" + encodeURIComponent(title) + (ui ? "&ui=" + encodeURIComponent(JSON.stringify(ui)) : "")); }
function wTx(st, text, size, color, weight, rounded) {
  const t = st.addText(String(text == null ? "–" : text));
  const f = { bold: rounded ? Font.boldRoundedSystemFont : Font.boldSystemFont, semibold: rounded ? Font.semiboldRoundedSystemFont : Font.semiboldSystemFont, medium: rounded ? Font.mediumRoundedSystemFont : Font.mediumSystemFont }[weight];
  t.font = f ? f(size) : Font.systemFont(size);
  t.textColor = wC(color || WC.t1); t.lineLimit = 1; t.minimumScaleFactor = 0.6;
  return t;
}
const W_SYM = { good: "checkmark.circle.fill", warn: "exclamationmark.triangle.fill", crit: "xmark.circle.fill" };
function wDot(st, color, size) {
  const k = Object.keys(W_SYM).find((x) => WC[x] === color);
  if (k && typeof SFSymbol !== "undefined") { const sz = (size || 7) + 3, im = st.addImage(SFSymbol.named(W_SYM[k]).image); im.imageSize = new Size(sz, sz); im.tintColor = wC(color); return im; }
  const d = st.addStack(); d.size = new Size(size || 7, size || 7); d.cornerRadius = (size || 7) / 2; d.backgroundColor = wC(color); return d; }
function wBar(st, v, color, w, h) {   // Balken 0..1
  const tr0 = st.addStack(); tr0.size = new Size(w, h || 6); tr0.cornerRadius = (h || 6) / 2; tr0.backgroundColor = wC(WC.line);
  const fill = Math.max(2, Math.min(w, Math.round(w * (v || 0))));
  const b = tr0.addStack(); b.size = new Size(fill, h || 6); b.cornerRadius = (h || 6) / 2; b.backgroundColor = wC(color); tr0.addSpacer();
}
// Kachel: Beschriftung, Wert, Unterzeile mit Status-Punkt
function wTile(row, o, s) {
  const t = row.addStack(); t.layoutHorizontally(); t.backgroundColor = wC(WC.card); t.cornerRadius = s.r; t.setPadding(s.p, s.p + 2, s.p, s.p);
  if (o.url) t.url = o.url;
  const c = t.addStack(); c.layoutVertically();
  wTx(c, tr(o.label), s.l, WC.t2, "semibold");
  c.addSpacer(s.g);
  const v = c.addStack(); v.bottomAlignContent();
  wTx(v, o.value, s.v, WC.t1, "bold", true);
  if (o.of != null) { v.addSpacer(2); wTx(v, "/ " + o.of, s.v * 0.6, WC.t2, "semibold", true); }
  if (s.sub && o.sub != null) {
    c.addSpacer(s.g);
    const sb = c.addStack(); sb.centerAlignContent();
    if (o.dot) { wDot(sb, o.dot, 6); sb.addSpacer(4); }
    wTx(sb, tr(o.sub), s.sub, WC.t2);
  } else if (o.dot && !s.sub) { v.addSpacer(); wDot(v, o.dot, 7); }
  t.addSpacer();
  return t;
}
function wTiles(d) {
  const k = d.kpi, dev = (o) => (!o || !o.total ? { value: "–", sub: "keine Geräte", dot: WC.t3 } : { value: o.on, of: o.total, sub: o.on === o.total ? "alle online" : o.total - o.on + " offline", dot: o.on === o.total ? WC.good : o.on ? WC.warn : WC.crit });
  return {
    clients: { label: "Clients", value: wNf(k.wifi), sub: "WLAN" + (k.wired != null ? " · " + wNf(k.wired) + " LAN" : ""), url: wLink("clients", "Clients") },
    ap: { label: "Access Points", ...dev(k.ap), url: wLink("devices", "Access Points", { type: "ap" }) },
    sw: { label: "Switches", ...dev(k.sw), url: wLink("devices", "Switches", { type: "switch" }) },
    gw: { label: "Gateways", ...dev(k.gw), url: wLink("devices", "Gateways", { type: "gateway" }) },
    sites: { label: "Sites OK", value: k.sites ? k.sites.ok : "–", of: k.sites ? k.sites.total : null, sub: !k.sites ? "nicht verfügbar" : k.sites.ok < k.sites.total ? k.sites.total - k.sites.ok + " mit Problemen" : "alle in Ordnung", dot: !k.sites ? WC.t3 : k.sites.crit ? WC.crit : k.sites.ok < k.sites.total ? WC.warn : WC.good, url: wLink("sites", tr("Alle Sites")) },
    alarms: { label: "Offene Alarme", value: wNf(k.alarms), sub: k.alarms == null ? "nicht verfügbar" : k.crit ? k.crit + " kritisch" : k.alarms ? "keine kritischen" : "alles ruhig", dot: k.alarms == null ? WC.t3 : k.crit ? WC.crit : k.alarms ? WC.warn : WC.good, url: wLink("alarms", tr("Alarme")) },
    onb: { label: "Verbindungsfehler", value: d.onboarding.total == null ? "–" : wNf(k.fails), sub: d.onboarding.total == null ? "nicht verfügbar" : (k.fails ? "bei " + d.onboarding.clients + " Clients" : "keine · 24 h"), dot: d.onboarding.total == null ? WC.t3 : k.fails ? WC.warn : WC.good, url: wLink("events", "Events", { tab: "fail" }) },
    rf: { label: "Kanalauslastung", value: k.rf ? k.rf.avg + " %" : "–", sub: k.rf ? "Ø · max " + k.rf.max + " %" : "keine Daten", dot: !k.rf ? WC.t3 : k.rf.max >= 70 ? WC.crit : k.rf.max >= 50 ? WC.warn : WC.good, url: wLink("devices", "Access Points", { type: "ap", sort: "util" }) },
  };
}
function wGrid(w, tiles, cols, s) {
  for (let i = 0; i < tiles.length; i += cols) {
    if (i) w.addSpacer(s.gap);
    const row = w.addStack();
    tiles.slice(i, i + cols).forEach((t, j) => { if (j) row.addSpacer(s.gap); wTile(row, t, s); });
  }
}
function wSection(st, title, sub) {
  const h = st.addStack(); h.centerAlignContent();
  wTx(h, tr(title).toUpperCase(), 9.5, WC.t3, "semibold");
  if (sub) { h.addSpacer(); wTx(h, tr(sub), 9.5, WC.t3); }
}
// Liste der Access Points nach Kanalauslastung
function wApList(st, d, n, barW, rowGap, fs) {
  const l = d.aps.filter((a) => a.on && a.umax >= 0).sort((a, b) => b.umax - a.umax).slice(0, n);
  if (!l.length) { wTx(st, tr("Keine Funkdaten."), 11, WC.t3); return; }
  l.forEach((a, i) => {
    if (i) st.addSpacer(rowGap);
    const r = st.addStack(); r.centerAlignContent(); r.url = wLink("device", a.name, null, a.id);
    wTx(r, a.name, fs || 11.5, WC.t1); r.addSpacer(6);
    wBar(r, a.umax / 100, a.umax >= 70 ? WC.crit : a.umax >= 50 ? WC.warn : WC.acc, barW, 5); r.addSpacer(8);
    wTx(r, a.umax + " %", fs || 11.5, WC.t1, "semibold", true).rightAlignText();
  });
}
function wAlarmList(st, d, n, rowGap) {
  if (d.kpi.alarms == null) { wTx(st, tr("Alarme nicht verfügbar."), 11.5, WC.t2); return 0; }
  const al = d.alarms.filter((a) => !a.acked);
  if (!al.length) { const r = st.addStack(); r.centerAlignContent(); wDot(r, WC.good, 7); r.addSpacer(6); wTx(r, tr("Keine offenen Alarme."), 11.5, WC.t2); return 0; }
  al.slice(0, n).forEach((a, i) => {
    if (i) st.addSpacer(rowGap);
    const r = st.addStack(); r.centerAlignContent(); r.url = wLink("alarms", tr("Alarme"), { open: a.id });
    wDot(r, a.sev === "critical" ? WC.crit : a.sev === "warn" ? WC.warn : WC.t3, 7); r.addSpacer(7);
    const c = r.addStack(); c.layoutVertically();
    wTx(c, tr(a.title), 11.5, WC.t1, "semibold");
    wTx(c, [tr({ critical: "Kritisch", warn: "Warnung", info: "Info" }[a.sev]), a.devs.map((x) => x.name).slice(0, 2).join(", ")].filter(Boolean).join(" · "), 10, WC.t2);
    r.addSpacer(); wTx(r, wAgo(a.t), 10, WC.t3);
  });
  return Math.min(n, al.length);
}
function wChart(d, W, H) {   // Clients im Verlauf als Bild
  const h = d.hist || [], dc = new DrawContext(); dc.size = new Size(W * 2, H * 2); dc.opaque = false; dc.respectScreenScale = false;
  const pl = 0, pt = 6, pb = 4, w = W * 2, hh = H * 2;
  dc.setStrokeColor(THEME === "auto" ? new Color("#8e8e93", 0.35) : wC(WC.line)); dc.setLineWidth(1);
  [0, 0.5, 1].forEach((f) => { const p = new Path(); const y = pt + (hh - pt - pb) * f; p.move(new Point(pl, y)); p.addLine(new Point(w, y)); dc.addPath(p); dc.strokePath(); });
  if (h.length >= 2) {
    const t0 = h[0].t, t1 = h[h.length - 1].t, mx = Math.max(1, ...h.map((p) => Math.max(p.w || 0, p.l || 0))) * 1.1;
    const X = (t) => pl + (w - pl) * ((t - t0) / Math.max(1, t1 - t0)), Y = (v) => pt + (hh - pt - pb) * (1 - v / mx);
    [["l", WC.lan], ["w", WC.acc]].forEach(([k, col]) => {
      const pts = h.filter((p) => p[k] != null); if (pts.length < 2) return;
      const p = new Path(); pts.forEach((q, i) => (i ? p.addLine(new Point(X(q.t), Y(q[k]))) : p.move(new Point(X(q.t), Y(q[k])))));
      dc.addPath(p); dc.setStrokeColor(wC(col)); dc.setLineWidth(4); dc.strokePath();
    });
  }
  return dc.getImage();
}

// ------------------------- Widget „Sites-Ampel“ (Widget-Parameter: sites) -------------------------
const lastSitesPath = () => fm.joinPath(fm.documentsDirectory(), `${tPrefix(TID)}_last_sites.json`);
async function buildSitesWidget(fam) {
  const w = new ListWidget(), lock = /^accessory/.test(fam);
  w.url = wLink("sites", tr("Alle Sites"));
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  if (!lock) { w.backgroundColor = wC(WC.bg); w.setPadding(12, 14, 12, 14); }
  let list = null, off = 0;
  try {
    const r = await viewSites();
    list = r.sites.map((x) => Object.assign({ id: x.id, name: x.name, clients: x.clients }, { L: x.L, iss: x.iss.map((i) => i[0]) }));
    if (!DEMO) try { fm.writeString(lastSitesPath(), JSON.stringify({ base: CONFIG.API_BASE, t: Date.now(), list })); } catch (e) {}
  } catch (e) {
    try { const o = !DEMO && fm.fileExists(lastSitesPath()) ? JSON.parse(fm.readString(lastSitesPath())) : null; if (o && o.base === CONFIG.API_BASE) { list = o.list; off = o.t; } } catch (e2) {}
    if (!list) { wTx(w, tr("Sites"), 13, WC.t1, "bold"); w.addSpacer(4); const t = wTx(w, tr("Keine Verbindung zu Central"), 11, WC.t2); t.lineLimit = 2; return w; }
  }
  if (ANON) list = list.map((x) => Object.assign({}, x, { name: aText(x.name) }));
  list.sort((a, b) => b.L - a.L || a.name.localeCompare(b.name));
  const bad = list.filter((x) => x.L === 2).length, warn = list.filter((x) => x.L === 1).length, col = (L) => (L === 2 ? WC.crit : L === 1 ? WC.warn : WC.good);
  if (fam === "accessoryInline") { w.addText(`Sites: ${bad} rot · ${warn} gelb · ${list.length - bad - warn} grün`); return w; }
  if (lock) {
    const s = w.addStack(); s.layoutVertically();
    const a = s.addText(`● ${bad}  ◆ ${warn}  ✓ ${list.length - bad - warn}`); a.font = Font.boldSystemFont(13);
    const b = s.addText(bad || warn ? list.filter((x) => x.L).slice(0, 2).map((x) => x.name).join(", ") : tr("Alle Sites ok")); b.font = Font.systemFont(11); b.lineLimit = 2;
    return w;
  }
  const head = w.addStack(); head.centerAlignContent();
  wDot(head, col(bad ? 2 : warn ? 1 : 0), 8); head.addSpacer(6);
  wTx(head, tMulti() && !DEMO ? tLabel(TID) : tr("Sites"), 13, WC.t1, "bold");
  // Anzahl je Ampelfarbe direkt hinter „Sites“ (keine eigene Zeile)
  const cnt = (L, n) => { if (!n && L) return; head.addSpacer(fam === "small" ? 6 : 8); const c = head.addStack(); c.centerAlignContent(); wDot(c, col(L), 7); c.addSpacer(3); wTx(c, String(n), 12, WC.t1, "semibold", true); };
  cnt(2, bad); cnt(1, warn); cnt(0, list.length - bad - warn);
  if (DEMO && fam !== "small") { head.addSpacer(6); const b = head.addStack(); b.backgroundColor = wC("#e8702a"); b.cornerRadius = 4; b.setPadding(1, 4, 1, 4); wTx(b, "DEMO", 8, "#ffffff", "bold"); }
  head.addSpacer();
  wTx(head, off ? tr("Offline") + " · " + wTime(off) : wTime(Date.now()), 10, off ? WC.warn : WC.t3);
  w.addSpacer(fam === "small" ? 6 : 8);
  const max = fam === "small" ? 4 : fam === "medium" ? 4 : fam === "large" ? 11 : 12;
  list.slice(0, max).forEach((x, i) => {
    if (i) w.addSpacer(fam === "small" ? 4 : 5);
    const r = w.addStack(); r.centerAlignContent(); r.url = runUrl("site=" + encodeURIComponent(x.id));
    wDot(r, col(x.L), 7); r.addSpacer(6);
    wTx(r, x.name, fam === "small" ? 12 : 13, WC.t1, x.L ? "semibold" : null);
    if (fam !== "small") { r.addSpacer(); wTx(r, x.iss.length ? tr(x.iss[0]) + (x.iss.length > 1 ? " +" + (x.iss.length - 1) : "") : tr("Keine Auffälligkeiten"), 11, x.L === 2 ? WC.crit : WC.t2); }
  });
  if (list.length > max) { w.addSpacer(4); wTx(w, "+ " + (list.length - max) + " " + tr("weitere"), 10, WC.t3); }
  w.addSpacer();
  return w;
}

async function buildWidget() {
  const fam = config.widgetFamily || CONFIG.WIDGET_PREVIEW || "large";
  const wp = wParam((typeof args !== "undefined" && args.widgetParameter) || CONFIG.WIDGET_PREVIEW_PARAM);
  if (wp.miss && !DEMO) {   // lieber ein Hinweis als Daten aus dem falschen Konto
    const w = new ListWidget(), m = `Tenant „${ANON ? "…" : wp.miss}“ nicht gefunden`; w.url = runUrl("view=tenants&title=Tenants");
    if (/^accessory/.test(fam)) { w.addText(tr(m)).font = Font.systemFont(11); return w; }
    w.backgroundColor = wC(WC.bg); w.setPadding(14, 14, 14, 14); wTx(w, CONFIG.TITLE, 14, WC.t1, "bold"); w.addSpacer(4); wTx(w, tr(m), 12, WC.t1).lineLimit = 3; w.addSpacer(4);
    wTx(w, tr("Bitte den Widget-Parameter prüfen."), 11, WC.t2).lineLimit = 3; return w;
  }
  if (wp.id && !DEMO && wp.id !== TID) tSwitch(wp.id, false);
  if (wp.sites && (DEMO || (hasCred() && CONFIG.API_BASE))) return buildSitesWidget(fam);
  const w = new ListWidget();
  w.url = runUrl();
  w.refreshAfterDate = new Date(Date.now() + 10 * 60 * 1000);
  const lock = /^accessory/.test(fam);
  if (!lock) { w.backgroundColor = wC(WC.bg); }
  if (!DEMO && (!hasCred() || !CONFIG.API_BASE || !CONFIG.SITE_ID)) {
    w.setPadding(14, 14, 14, 14);
    wTx(w, CONFIG.TITLE, 14, WC.t1, "bold");
    w.addSpacer(4);
    const t = wTx(w, tr("Bitte das Script einmal in Scriptable starten und einrichten."), 11, WC.t2); t.lineLimit = 3;
    return w;
  }
  let d = null, err = null;
  let off = 0;
  try { const raw = await loadOverview(); lastSave(raw); d = toUI(raw); } catch (e) { err = ANON ? aText(e.message) : e.message; }
  if (!d) { const l = lastLoad(); if (l) { d = toUI(Object.assign({}, l.d, { org: orgName() })); off = l.t; } }

  if (fam === "accessoryInline") { w.addText(d ? `${wNf(d.kpi.wifi)} Clients · ${d.kpi.ap.on}/${d.kpi.ap.total} APs` : "Central: –"); return w; }
  if (fam === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const s = w.addStack(); s.layoutVertically(); s.centerAlignContent();
    const a = s.addText(d ? wNf(d.kpi.wifi) : "–"); a.font = Font.boldRoundedSystemFont(20); a.centerAlignText();
    const b = s.addText("Clients"); b.font = Font.systemFont(9); b.centerAlignText();
    return w;
  }
  if (fam === "accessoryRectangular") {
    const a = w.addText(d ? d.site : CONFIG.TITLE); a.font = Font.semiboldSystemFont(13); a.lineLimit = 1;
    if (d) {
      const b = w.addText(`${wNf(d.kpi.wifi)} Clients · ${d.kpi.ap.on}/${d.kpi.ap.total} APs`); b.font = Font.systemFont(12);
      const c = w.addText(`${wNf(d.kpi.alarms)} ${tr("Alarme")} · ${wNf(d.kpi.fails)} ${tr("Fehler")}`); c.font = Font.systemFont(12);
    } else { const b = w.addText(tr("Keine Verbindung zu Central")); b.font = Font.systemFont(12); }
    return w;
  }

  const pad = fam === "small" ? 12 : 14;
  w.setPadding(pad, pad, pad, pad);
  // Kopfzeile
  const head = w.addStack(); head.centerAlignContent();
  wDot(head, off ? WC.warn : err ? WC.crit : d && (d.kpi.crit || (d.kpi.ap.total && d.kpi.ap.on < d.kpi.ap.total)) ? WC.warn : WC.good, 8); head.addSpacer(6);
  wTx(head, d ? d.site : CONFIG.TITLE, fam === "small" ? 12 : 13, WC.t1, "bold");
  if (DEMO && fam !== "small") { head.addSpacer(6); const b = head.addStack(); b.backgroundColor = wC("#e8702a"); b.cornerRadius = 4; b.setPadding(1, 4, 1, 4); wTx(b, "DEMO", 8, "#ffffff", "bold"); }
  if (ANON && fam !== "small") { head.addSpacer(6); const b = head.addStack(); b.backgroundColor = wC("#5b4bdb"); b.cornerRadius = 4; b.setPadding(1, 4, 1, 4); wTx(b, tr("ANONYM"), 8, "#ffffff", "bold"); }
  head.addSpacer();
  if (fam !== "small") wTx(head, off ? tr("Offline") + " · " + tr("Stand") + " " + wTime(off) : (d && d.org ? d.org + " · " : "") + wTime(Date.now()), 10, off ? WC.warn : WC.t3);
  else if (off) { head.addSpacer(4); wTx(head, wTime(off), 9, WC.warn); }

  if (fam === "small" && tMulti() && !DEMO) wTx(w, tLabel(TID), 10, WC.t2);
  if (!d) {
    w.addSpacer();
    wTx(w, tr("Keine Verbindung zu Central"), 13, WC.t1, "semibold");
    const e = wTx(w, err || "", 10, WC.t2); e.lineLimit = 3;
    w.addSpacer();
    return w;
  }
  const T = wTiles(d);

  if (fam === "small") {
    w.addSpacer();
    const v = w.addStack(); v.bottomAlignContent(); v.url = T.clients.url;
    wTx(v, wNf(d.kpi.wifi), 38, WC.t1, "bold", true); v.addSpacer(4); wTx(v, "Clients", 12, WC.t2, "semibold");
    w.addSpacer(6);
    [[T.ap, `APs ${d.kpi.ap.on}/${d.kpi.ap.total}`], [T.onb, `${wNf(d.kpi.fails)} ${tr("Verbindungsfehler")}`], [T.alarms, `${wNf(d.kpi.alarms)} ${tr("Alarme")}`]].forEach(([t, txt], i) => {
      if (i) w.addSpacer(3);
      const r = w.addStack(); r.centerAlignContent(); wDot(r, t.dot || WC.t3, 7); r.addSpacer(6); wTx(r, txt, 12, WC.t1, "medium");
    });
    w.addSpacer();
    return w;
  }
  if (fam === "medium") {
    w.addSpacer();
    wGrid(w, [T.clients, T.ap, T.sw, T.gw, T.alarms, T.onb, T.rf, T.sites], 4, { r: 10, p: 7, l: 9.5, v: 17, g: 2, gap: 6, sub: 0 });
    w.addSpacer();
    return w;
  }
  if (fam === "large") {
    w.addSpacer(10);
    wGrid(w, [T.clients, T.ap, T.sw, T.alarms, T.onb, T.rf], 3, { r: 12, p: 8, l: 10, v: 20, g: 2, gap: 7, sub: 9.5 });
    w.addSpacer();
    wSection(w, "Kanalauslastung", "jetzt"); w.addSpacer(5);
    const sl = w.addStack(); sl.layoutVertically();
    wApList(sl, d, 4, 90, 5);
    w.addSpacer();
    wSection(w, "Offene Alarme"); w.addSpacer(5);
    wAlarmList(w, d, 2, 6);
    w.addSpacer();
    return w;
  }
  // extraLarge (iPad): Kacheln oben, darunter drei Spalten. Großes iPad (13") hat rund 45 pt mehr Höhe als 11".
  const scr = Device.screenSize(), big = Math.min(scr.width, scr.height) >= 1000;
  const X = big ? { chartH: 150, rowGap: 9, rowFs: 12.5, v: 24, p: 10, top: 12, alarms: 3, off: 3, c1: 240, cw: 230, c3: 250 } : { chartH: 100, rowGap: 4, rowFs: 11.5, v: 20, p: 8, top: 10, alarms: 3, off: 2, c1: 210, cw: 210, c3: 220 };
  w.addSpacer(X.top);
  wGrid(w, [T.clients, T.ap, T.sw, T.gw, T.alarms, T.onb, T.rf, T.sites], 8, { r: 12, p: X.p, l: 10, v: X.v, g: 2, gap: 7, sub: 9.5 });
  w.addSpacer();
  const body = w.addStack(); body.topAlignContent();
  const c1 = body.addStack(); c1.layoutVertically(); c1.size = new Size(X.c1, 0);
  wSection(c1, "Kanalauslastung", "jetzt"); c1.addSpacer(6); wApList(c1, d, 8, 70, X.rowGap, X.rowFs);
  body.addSpacer();
  const c2 = body.addStack(); c2.layoutVertically(); c2.size = new Size(X.cw, 0); c2.url = wLink("clients", "Clients");
  const hh = d.hist || [];
  wSection(c2, "Clients im Verlauf", hh.length > 1 ? Math.round(((hh[hh.length - 1].t - hh[0].t) / 36e5) * 10) / 10 + " h" : ""); c2.addSpacer(6);
  const img = c2.addImage(wChart(d, X.cw, X.chartH)); img.imageSize = new Size(X.cw, X.chartH);
  c2.addSpacer(6);
  const lg = c2.addStack(); lg.centerAlignContent();
  wDot(lg, WC.acc, 7); lg.addSpacer(4); wTx(lg, `${tr("WLAN")} ${wNf(d.kpi.wifi)}`, 10.5, WC.t2); lg.addSpacer(10);
  if (d.kpi.wired != null) { wDot(lg, WC.lan, 7); lg.addSpacer(4); wTx(lg, `LAN ${wNf(d.kpi.wired)}`, 10.5, WC.t2); }
  lg.addSpacer();
  c2.addSpacer(6);
  const tot = Math.max(1, d.bands["24"] + d.bands["5"] + d.bands["6"]);
  const bb = c2.addStack(); bb.size = new Size(X.cw, 6); bb.cornerRadius = 3;
  [["24", "#338ced"], ["5", "#e76624"], ["6", "#00a888"]].forEach(([b, col]) => { if (!d.bands[b]) return; const s = bb.addStack(); s.size = new Size(Math.max(2, Math.round((X.cw * d.bands[b]) / tot)), 6); s.backgroundColor = wC(col); });
  c2.addSpacer(4);
  const bl = c2.addStack(); wTx(bl, `2,4 GHz ${d.bands["24"]} · 5 GHz ${d.bands["5"]} · 6 GHz ${d.bands["6"]}`, 10, WC.t3);
  body.addSpacer();
  const c3 = body.addStack(); c3.layoutVertically(); c3.size = new Size(X.c3, 0);
  wSection(c3, "Offene Alarme"); c3.addSpacer(6);
  const nA = wAlarmList(c3, d, X.alarms, 6);
  c3.addSpacer(10);
  // Rest der Spalte: Offline-Geräte, danach häufigste Onboarding-Fehler – so viele, wie Platz ist
  let room = X.off + (3 - Math.max(1, nA));
  if (d.offline.length) {
    wSection(c3, "Offline-Geräte"); c3.addSpacer(6);
    d.offline.slice(0, Math.min(room, 2)).forEach((x, i) => { if (i) c3.addSpacer(4); const r = c3.addStack(); r.centerAlignContent(); r.url = wLink("device", x.name, null, x.id); wDot(r, WC.crit, 7); r.addSpacer(6); wTx(r, x.name, 11.5, WC.t1, "semibold"); r.addSpacer(); wTx(r, wAgo(x.seen), 10, WC.t3); });
    room -= Math.min(room, 2, d.offline.length); c3.addSpacer(10);
  }
  if (room > 0) {
    wSection(c3, "Häufigste Fehler", "24 h"); c3.addSpacer(6);
    const st = c3.addStack(); st.layoutVertically(); st.size = new Size(X.c3, 0); st.url = wLink("events", "Events", { tab: "fail" });
    if (d.onboarding.top.length) d.onboarding.top.slice(0, room).forEach((x, i) => { if (i) st.addSpacer(4); const r = st.addStack(); r.centerAlignContent(); wTx(r, tr(x.label), 11.5, WC.t1); r.addSpacer(); wTx(r, wNf(x.n), 11.5, WC.t2, "semibold", true); });
    else wTx(st, tr(d.onboarding.total == null ? "Events nicht verfügbar." : "Keine Verbindungsfehler."), 11.5, WC.t2);
  }
  w.addSpacer();
  return w;
}

// Fehlende Angaben abfragen: Cluster, Zugangsdaten, Site
async function setup() {
  await pickBase(false);
  step(hasCred() ? "Zugangsdaten aus der Keychain" : "Abfrage der Zugangsdaten erscheint");
  await getCred(false);
  step(CONFIG.SITE_ID ? "Site gespeichert" : "Site-Auswahl erscheint");
  await connectSite(false);
}
async function main() {
  // Als Widget gestartet: nur zeichnen, keine Dialoge
  if (config.runsInWidget) { Script.setWidget(await buildWidget()); return; }
  // Widget-Vorschau in der App (CONFIG.WIDGET_PREVIEW)
  if (CONFIG.WIDGET_PREVIEW) {
    const w = await buildWidget(), f = CONFIG.WIDGET_PREVIEW;
    if (f === "small") await w.presentSmall(); else if (f === "medium") await w.presentMedium(); else if (f === "extraLarge") await w.presentExtraLarge(); else await w.presentLarge();
    return;
  }
  // Aus dem Widget angetippt: Ansicht direkt öffnen
  const qp = (typeof args !== "undefined" && args.queryParameters) || {};
  let deep = null;
  tCleanup();
  if (qp.tenant && !DEMO && qp.tenant !== TID) {   // Link eines Widgets oder einer Benachrichtigung aus einem anderen Tenant
    if (TENANTS.some((t) => t.id === qp.tenant)) tSwitch(qp.tenant, true); else { qp.site = null; qp.view = null; }
  }
  if (qp.site && qp.site !== CONFIG.SITE_ID) { CONFIG.SITE_ID = qp.site; if (!DEMO) Keychain.set(KC.site, qp.site); siteInfo.id = null; }
  if (qp.view) { try { deep = { view: qp.view, id: qp.id || null, title: qp.title || "", ui: qp.ui ? JSON.parse(qp.ui) : {} }; } catch (e) { deep = { view: qp.view, title: qp.title || "", ui: {} }; } }
  step(`Gerät: ${Device.isPad() ? "iPad" : "iPhone"} · ${Device.model()} · iOS ${Device.systemVersion()} · Bildschirm ${Device.screenSize().width}×${Device.screenSize().height}`);
  step(CONFIG.API_BASE ? `Cluster: ${CONFIG.API_BASE}` : "Cluster noch nicht gewählt – Auswahl erscheint");
  let tourPending = false, pendingGo = null;
  const SETV = { view: "settings", title: "Einstellungen" };
  if (!DEMO && !hasCred()) {   // erster Start: mit Central verbinden oder Demo ansehen
    const opt = [["own", "Mit Central verbinden"], ["demo", "Demo mit Tour ansehen (ohne Central-Zugang)"]];
    const k = await pickSheet("Willkommen", "Verbinde das Dashboard mit HPE Aruba Networking Central oder schau dir zuerst die Demo mit geführter Tour an.", opt.map((x) => ({ label: x[1] })), -1), c = k >= 0 ? opt[k][0] : "";
    if (!c) return;
    if (c === "demo") { DEMO = true; Keychain.set(KC_DEMO, "1"); demoUse(); tourPending = true; }
  }
  if (DEMO) step("Demo-Modus – Testdaten, keine Central-Abfragen"); else await setup();
  step("Oberfläche wird geöffnet");

  const wv = new WebView();
  // Erst einen kleinen Startbildschirm zeigen, dann die eigentliche Oberfläche laden – so bleibt die Seite nie schwarz,
  // und hängt etwas, steht dort, an welchem Schritt.
  await wv.loadHTML(bootHtml());
  let open = true;
  wv.present(true).then(() => (open = false));
  const bootMsg = (t) => wv.evaluateJavaScript(`window.bm&&bm(${JSON.stringify(tr(t))})`, false).catch(() => {});
  await bootMsg("Oberfläche wird geladen …");
  const html = buildHtml();
  step(`Oberfläche: ${Math.round(html.length / 1024)} KB`);
  const loaded = await Promise.race([wv.loadHTML(html).then(() => "ok", (e) => "Fehler: " + e.message), sleep(25000).then(() => "Zeitüberschreitung")]);
  step("Oberfläche geladen: " + loaded);
  if (loaded !== "ok") await bootMsg("Die Oberfläche lädt nicht (" + loaded + "). Bitte Script in Scriptable mit ▶︎ starten und das Protokoll schicken.");
  step("Oberfläche offen – lade Übersicht");
  const js = (code) => wv.evaluateJavaScript(code, false).catch((e) => console.log("[UI] " + e.message));
  // Letzten Stand sofort zeigen – abgesichert: Fehler oder Hänger dürfen den Start nie blockieren
  try {
    const last = lastLoad();
    if (last) {
      const r = await Promise.race([wv.evaluateJavaScript(`try{render(${JSON.stringify(toUI(Object.assign({}, last.d, { org: orgName(), stale: { t: last.t } })))});"ok"}catch(e){"Fehler: "+e.message}`, false), sleep(3000).then(() => "Zeitüberschreitung")]);
      step("Letzter Stand: " + r);
    }
  } catch (e) { step("Letzter Stand nicht angezeigt: " + e.message); }

  // Nach einem Tenant-Wechsel: letzter Stand dieses Tenants, sonst Ladeanzeige
  const showTenant = async () => {
    const last = lastLoad(); step("Tenant gewechselt");
    await js(`home();hideErr();document.getElementById("oMain").style.display="none";document.getElementById("oLoading").style.display="flex"`);
    if (last) await js(`render(${JSON.stringify(toUI(Object.assign({}, last.d, { org: orgName(), stale: { t: last.t } })))})`);
    await js(`toast(${JSON.stringify("Tenant: " + tLabel(TID))}, "ok")`);
  };
  let due = 0; const viewOpen = async () => { try { return !DEMO && !!(await wv.evaluateJavaScript("!!(window.viewOpen&&viewOpen())", false)); } catch (e) { return false; } };
  while (open) {
    let ev = null;
    try { const raw = await wv.evaluateJavaScript("window.popEvent && window.popEvent()", false); ev = raw ? JSON.parse(raw) : null; } catch (e) {}
    if (ev) {
      try {
        if (ev.type === "open") {
          const n0 = limN; if (ev.fresh) freshAt = Date.now() - 5000;
          front = true;
          try { ev.id = fromUI(ev.id); const data = await openView(ev); await js(`showView(${ev.rid}, ${JSON.stringify(toUI(data))})`); }
          catch (e) { await js(`viewErr(${ev.rid}, ${JSON.stringify(ANON ? aText(e.message) : e.message)})`); }
          front = false; if (limN > n0) await js(`limited(${ev.rid}, ${Math.max(2, Math.ceil((backoff - Date.now()) / 1000) + 1)})`);
        } else if (ev.type === "toproot") { setRoot(fromUI(String(ev.id || ""))); topoC.t = 0;
        } else if (ev.type === "url") { const u = String(fromUI1(String(ev.u || ""))); if (/^https?:/i.test(u)) Safari.open(u);
        } else if (ev.type === "tenant") {
          const id = String(ev.id || "");
          if (DEMO || id === TID || !TENANTS.some((t) => t.id === id)) await js("home()");
          else if (await tOpen(id)) { await showTenant(); due = 0; }
        } else if (ev.type === "find") {
          gQ = String(ev.q || ""); front = true; if (gQ.trim() || DEMO || !LEAN()) gLoad(); if (gQ.trim()) gMac(gQ); front = false;
          await js(`showHits(${JSON.stringify(gHits())})`);
        } else if (ev.type === "alcli") { const q = String(ev.id || ""); alClients(fromUI(q)).then((r) => js(`window.setAlc&&setAlc(${JSON.stringify(q)},${JSON.stringify(toUI(r))})`)).catch((e) => console.log("Alarm-Clients: " + e.message));
        } else if (ev.type === "evwin") { await js(`window.addEvw&&addEvw(${JSON.stringify(toUI(await evWin(Number(ev.a), Number(ev.b))))})`);
        } else if (ev.type === "authmore") { authMore(); authC.push = true;
        } else if (ev.type === "chgseen") { chgSeen();
        } else if (ev.type === "hit") {   // Treffer an einer anderen Site: erst wechseln, dann öffnen
          const id = fromUI(ev.sid); CONFIG.SITE_ID = id; if (!DEMO) Keychain.set(KC.site, id); resetCaches(); pendingGo = ev.v; due = 0;
          await js(`home();document.getElementById("oMain").style.display="none";document.getElementById("oLoading").style.display="flex"`);
        } else if (ev.type === "setsite") {
          const id = fromUI(ev.id);
          if (id && id !== CONFIG.SITE_ID) { CONFIG.SITE_ID = id; if (!DEMO) Keychain.set(KC.site, id); resetCaches(); await js(`home();document.getElementById("oMain").style.display="none";document.getElementById("oLoading").style.display="flex"`); }
          else await js("home()");
          due = 0;
        } else if (ev.type === "site") {
          const old = CONFIG.SITE_ID; await pickSite(true); if (old !== CONFIG.SITE_ID) resetCaches(); due = 0;
        } else if (ev.type === "settings") {
          await js(`openSettings()`);
        } else if (ev.type === "setact") {
          const r = await settingsAct(String(ev.a || "")); if (r.changed) due = 0;
          let reopen = true;
          if (r.tenant) { await showTenant(); due = 0; reopen = false; }
          if (r.tenants) { await js("reloadTop()"); reopen = false; }
          if (r.demo) { await wv.loadHTML(buildHtml()); tourPending = !!r.tour; pendingGo = r.tour ? null : SETV; reopen = false; step("Demo-Modus: " + (DEMO ? "an" : "aus")); }
          else if (r.lang) { await wv.loadHTML(buildHtml()); pendingGo = SETV; reopen = false; step("Sprache: " + LANG); }
          else if (r.cvd) { await js(`document.documentElement.dataset.cvd=${CVD ? 1 : 0}`); step("Rot-Grün-Schwäche: " + (CVD ? "an" : "aus")); }
          else if (r.theme) { await js(`document.documentElement.dataset.theme=${JSON.stringify(THEME)}`); step("Darstellung: " + THEME); }
          else if (r.anon) { await js(`document.body.classList.toggle("anon", ${ANON})`); step("Anonymer Modus: " + (ANON ? "an" : "aus")); }
          if (r.site) await js(`document.getElementById("oMain").style.display="none";document.getElementById("oLoading").style.display="flex"`);
          if (reopen) await js(`setRefresh(${JSON.stringify(toUI(settingsState()))})`);
          if (r.toast) await js(`toast(${JSON.stringify(tr(r.toast))}, "ok")`);
        } else if (ev.type === "fav") {
          const id = fromUI(ev.id), raw = ev.k === "d" ? devById(id) : null;
          favSet(ev.k === "d" ? "d" : "c", ev.k === "d" ? id : rawMac(id), ev.k === "d" ? (raw ? raw.name : "") : cliNameOf(id), !!ev.on);
          due = 0;
        } else if (ev.type === "report") {
          const wA = await reportAsk(); if (wA === null) continue;
          await js(`toast(${JSON.stringify(tr(wA === "s" ? "Themen für den Bericht werden gesammelt …" : "PDF-Bericht wird erstellt …"))}, "")`);
          try { const G = await gatherReport(wA); if (wA === "s" && knownAsk(G)) { await js(`document.getElementById("toast").className="toast";go({ view: "interview", title: "Themen vor dem Bericht" })`); continue; } const p = makeReport(G); step("Bericht: " + p.split("/").pop()); await QuickLook.present(p, true); }
          catch (e) { await js(`toast(${JSON.stringify(tr("Bericht nicht erstellt:") + " " + (ANON ? aText(e.message) : e.message))}, "bad")`); }
        } else if (ev.type === "cfgin") {   // Inhalt einer Profilart, im Vergleich aufgeklappt
          const k = String(ev.k || ""); let r; front = true; try { r = toUI(await viewCfgKind(k + "|" + fromUI(String(ev.id || "")))); } catch (e) { r = { err: ANON ? aText(e.message) : e.message }; } front = false;
          await js(`window.setCfgIn&&setCfgIn(${Number(ev.rid)},${JSON.stringify(k)},${JSON.stringify(r)})`);
        } else if (ev.type === "cfgreport") {
          const full = ev.id ? await cfgReportAsk() : false; if (full === null) continue;
          await js(`toast(${JSON.stringify(tr("PDF-Bericht wird erstellt …"))}, "")`); front = true;
          try { const p = await cfgReport(fromUI(String(ev.id || "")), full); step("Bericht: " + p.split("/").pop()); await js(`document.getElementById("toast").className="toast"`); await QuickLook.present(p, true); }
          catch (e) { await js(`toast(${JSON.stringify(tr("Bericht nicht erstellt:") + " " + (ANON ? aText(e.message) : e.message))}, "bad")`); }
          front = false;
        } else if (ev.type === "known") {
          try {
            await knownSave(ev.l);
            if (!ev.ask) { await js(`ivDone();toast(${JSON.stringify(tr("Gespeichert"))}, "ok")`); continue; }
            if (!knC.R) throw new Error(tr("Bitte den Bericht neu starten."));
            const p = makeReport(knC.R); step("Bericht: " + p.split("/").pop()); await js("ivDone()"); knC.R = null; await QuickLook.present(p, true);
          } catch (e) { await js(`ivFail();toast(${JSON.stringify(tr("Bericht nicht erstellt:") + " " + (ANON ? aText(e.message) : e.message))}, "bad")`); }
        } else if (ev.type === "refresh") { due = 0; freshAt = Date.now() - 5000; }
      } catch (e) { await js(`showErr(${JSON.stringify(e.message)})`); }
      continue;   // weitere Eingaben zuerst abarbeiten
    }
    if (authC.push) { authC.push = false; await js(`window.showAuth&&showAuth(${JSON.stringify(toUI(authState()))})`); }
    if (gIdx.push) { gIdx.push = false; if (gQ.trim()) gMac(gQ); await js(`window.showHits&&showHits(${JSON.stringify(gHits())})`); }
    // Solange eine Ansicht offen ist, ruhen die Übersicht (höchstens 10 Minuten) und die Abfragen im Hintergrund
    const calm = Date.now() >= backoff && !(await viewOpen());
    if (appsC.push) { appsC.push = false; await js(`window.setApps&&setApps(${JSON.stringify(toUI(appsLast()))})`); }
    else if (calm && cache.t && topoC.key === topoKey() && !topoC.push && appsDue()) appsLoad();
    else if (calm && cache.t && !appsC.busy && appsC.key === topoKey() && airDue()) airBg();
    if (cache.t) knownBg();
    if (subC.push) { subC.push = false; await js(`window.setLic&&setLic(${JSON.stringify(toUI(subLast()))})`); } else if (calm && cache.t && fwC.key === fwKey() && !fwC.busy && !fwC.push && subDue()) subLoad().catch(() => null); if (fwC.push) { fwC.push = false; await js(`window.setFw&&setFw(${JSON.stringify(fwLast())})`); }
    else if (calm && cache.t && topoC.key === topoKey() && !topoC.push && fwDue()) fwLoad();
    if (airOv.push) { airOv.push = false; const t0 = Date.now() - 864e5; await js(`window.setAir&&setAir(${JSON.stringify(airTl(t0, 48))})`); }   // nach der Topologie, ebenfalls im Hintergrund
    if (evnC.push.length) { const h = evnC.push.shift(), v = evnLast(h), t1 = Date.now(); if (v) await js(`window.setEvn&&setEvn(${h},${JSON.stringify(evnUi(h))},${JSON.stringify(toUI(v.dev))},${h === 24 ? JSON.stringify(evnTl(24, t1 - 864e5, t1, 48)) : null})`); } else if (calm && cache.t && evnC.want && topoC.key === topoKey()) { const h = evnC.want; evnC.want = 0; evnLoad(h); }
    if (topoC.again) { topoC.again = false; due = 0; } if (topoC.push) { topoC.push = false; const t = topoLast(); if (t) await js(`window.setChg&&setChg(${JSON.stringify(chgRun())})`); if (t) await js(`window.setTopo&&setTopo(${JSON.stringify(toUI(t))},${JSON.stringify(toUI(portLast()))})`); }
    else if (calm && cache.t && topoDue()) topoLoad().catch((e) => console.log("Topologie: " + e.message));   // läuft im Hintergrund, die Übersicht wartet nicht darauf
    if (open && Date.now() >= due && (!due || !cache.t || Date.now() - cache.t > 600e3 || !(await viewOpen()))) {
      const n0 = limN;
      try {
        const first = !cache.t;
        const data = await loadOverview(); lastSave(data); data.chg = chgRun();
        if (first) step(`Übersicht geladen (${cache.devs.length} Geräte, ${cache.clients.length} Clients)`);
        const r = await wv.evaluateJavaScript(`hideErr();render(${JSON.stringify(toUI(data))});"ok"`, false).catch((e) => "Fehler: " + e.message);
        if (first) step(`Anzeige: ${r}`);
        if (first && deep && r === "ok") { await js(`go(${JSON.stringify(deep)})`); deep = null; }
        if (first && r === "ok") {   // nach einem Update einmal „Was ist neu“ zeigen (nicht beim allerersten Start)
          const seen = Keychain.contains(KC_VER) ? Keychain.get(KC_VER) : null;
          if (seen !== VERSION) { Keychain.set(KC_VER, VERSION); if (seen && !deep) await js(`go({view:"news",title:"Was ist neu"})`); }
        }
        if (r !== "ok") await js(`showErr(${JSON.stringify("Darstellung fehlgeschlagen: " + r)})`);
        else if (tourPending) { tourPending = false; await js("startTour()"); }
        else if (pendingGo) { await js(`go(${JSON.stringify(pendingGo)})`); pendingGo = null; }
      }
      catch (e) {
        console.log("Laden: " + e.message);
        const last = lastLoad(), msg = ANON ? aText(e.message) : e.message;
        if (last) { await js(`hideErr();render(${JSON.stringify(toUI(Object.assign({}, last.d, { org: orgName(), cacheOff: { t: last.t, err: msg } })))})`); step("Offline – zeige Stand " + new Date(last.t).toLocaleTimeString()); }
        else await js(`showErr(${JSON.stringify(msg)})`);
      }
      due = limN > n0 ? Math.max(backoff, Date.now()) + 5000 : Date.now() + refSec() * 1000;
    }
    await sleep(300);
  }
}

// ------------------------- Übersetzungen (Deutsch → Englisch) --------
const I18N = {
  dict: {
    "SSIDs je Access Point": "SSIDs per access point",
    "SSIDs je Access Point ›": "SSIDs per access point ›",
    "Suchen: Name, Gruppe …": "Search: name, group …",
    "Alle Gruppen": "All groups",
    "Ohne Gruppe": "No group",
    "Herkunft nicht abrufbar:": "Origin unavailable:",
    "Unter dem Punkt steht, von welcher Ebene in Central der Access Point die SSID erbt: Global, Site Collection, Site oder Gerätegruppe. „Gerät“ heißt, sie ist direkt an ihm zugeordnet.": "Below the dot is the level in Central from which the access point inherits the SSID: Global, site collection, site or device group. “Device” means it is assigned directly to it.",
    "Wo keine Ebene steht, ließ sich die Herkunft nicht zuordnen, etwa weil der Access Point nicht im neuen Central konfiguriert ist.": "Where no level is shown, the origin could not be determined, for example because the access point is not configured in new Central.",
    "Alle einklappen": "Collapse all",
    "Alle ausklappen": "Expand all",
    "strahlt aus": "broadcasting",
    "eingerichtet, sendet gerade nicht": "configured, not broadcasting right now",
    "nicht vorhanden": "not present",
    "SSIDs nicht abrufbar:": "SSIDs unavailable:",
    "Central nennt für diese Site keine SSIDs.": "Central lists no SSIDs for this site.",
    "Keine Access Points für diese Auswahl.": "No access points match this selection.",
    "Unter „Radio“ steht je Band die Sendeleistung. Die Zahl unter der SSID nennt, wie viele Access Points sie ausstrahlen.": "“Radio” shows the transmit power per band. The number below the SSID shows how many access points broadcast it.",
    "„–“: Central nennt zu diesem Access Point keine SSIDs.": "“–”: Central lists no SSIDs for this access point.",
    "Die Liste aus Central ist unvollständig. Einzelne SSIDs können fehlen.": "The list from Central is incomplete. Some SSIDs may be missing.",
    "Nur Unterschiede": "Differences only",
    "Auch gleiche Profile": "Identical profiles too",
    "am Gerät": "on the device",
    "Unterschiede": "Differences",
    "Ganze Profilart vergleichen": "Compare the whole profile type",
    "Antippen eines Profils zeigt, was darin steht und was abweicht.": "Tap a profile to see its settings and what differs.",
    "Kein Unterschied für die Site als Ganzes. Das Profil gilt dort nur für einen Teil der Geräte.": "No difference for the site as a whole. The profile only applies to some of its devices.",
    "Central nennt dazu keinen Inhalt.": "Central returns no content for this.",
    "Die Übersicht zeigt mit Punkten, welches Profil wo hängt. Mit Einstellungen folgen darunter die abweichenden Werte.": "The overview uses dots to show which profile is assigned where. With settings, the differing values follow below.",
    "Nur Übersicht": "Overview only",
    "Übersicht mit Einstellungen": "Overview with settings",
    "Profile, die beide haben, stimmen im Inhalt überein.": "Profiles that both have are identical in content.",
    "Einstellungen: wirksamer Stand laut Central, über alle Ebenen zusammengeführt. Kennwörter und Schlüssel werden nicht angezeigt und nicht verglichen.": "Settings: effective state according to Central, merged across all levels. Passwords and keys are neither shown nor compared.",
    "Gerät mit Site": "Device with site",
    "Gerät …": "Device …",
    "Site …": "Site …",
    "Kein Gerät ist im neuen Central konfiguriert.": "No device is configured in new Central.",
    "An der Site zählen nur Profile, die für die Gerätefunktion dieses Geräts gelten.": "At the site, only profiles that apply to this device's function are counted.",
    "PDF-Bericht für alle Sites (Beta)": "PDF report for all sites (beta)",
    "PDF-Bericht erstellen (Beta)": "Create PDF report (beta)",
    "Konfigurationsvergleich (Beta)": "Configuration comparison (beta)",
    "alle Sites": "all sites",
    "Überblick": "Overview",
    "Gleiche Profile": "Identical profiles",
    "Inhalt kann abweichen": "content may differ",
    "Abweichende Einstellungen": "Differing settings",
    "Einstellung": "Setting",
    "Einstellungen sind nur für die ersten 25 Profilarten verglichen.": "Settings are compared for the first 25 profile types only.",
    "Gezeigt wird, was in Central zugeordnet ist.": "Shows what is assigned in Central.",
    "Konfigurationsvergleich": "Configuration comparison",
    "Profile je Site und Gerät": "Profiles per site and device",
    "Vergleichen": "Compare",
    "Vergleich": "Comparison",
    "Weniger als zwei Geräte sind im neuen Central konfiguriert.": "Fewer than two devices are configured in new Central.",
    "Dieses Konto hat nur eine Site.": "This account has only one site.",
    "Erstes Gerät …": "First device …",
    "Zweites Gerät …": "Second device …",
    "Erste Site …": "First site …",
    "Zweite Site …": "Second site …",
    "an der Site": "at the site",
    "über Gerätegruppe": "via device group",
    "an einzelnen Geräten": "on individual devices",
    "von Global geerbt": "inherited from Global",
    "fehlt": "missing",
    "Unterschiede zwischen Sites": "Differences between sites",
    "Alle Profilarten": "All profile types",
    "Alle Gerätearten": "All device types",
    "lokal": "local",
    "Keine Profile für diesen Filter.": "No profiles for this filter.",
    "Alle Sites haben dieselben Profile.": "All sites have the same profiles.",
    "Gleich belegt:": "Same profiles:",
    "An allen Sites gleich": "Same at all sites",
    "Nur an einzelnen Geräten": "On individual devices only",
    "Lokale Profile waren nicht abrufbar. Angezeigt sind nur Profile aus der Bibliothek.": "Local profiles could not be retrieved. Only library profiles are shown.",
    "Gezeigt wird, was in Central zugeordnet ist. Welche Einstellung am Ende gilt, zeigt der Vergleich beim Antippen einer Profilart.": "Shows what is assigned in Central. To see which setting finally applies, open a comparison and tap a profile type.",
    "Gezeigt wird, was in Central zugeordnet ist. Welche Einstellung am Ende gilt, zeigt der Vergleich beim Antippen einer Profilart. Geräte, die nicht im neuen Central konfiguriert sind, fehlen in der Auswahl.": "Shows what is assigned in Central. To see which setting finally applies, open a comparison and tap a profile type. Devices not configured in new Central are not listed.",
    "keine Unterschiede": "no differences",
    "kein Unterschied": "no difference",
    "Gerätegruppe": "Device group",
    "andere Ebene": "other level",
    "Die Geräte sind verschiedener Art. Viele Profile gelten darum nur für eines davon.": "The devices are of different types, so many profiles apply to only one of them.",
    "andere Gerätefunktionen": "different device functions",
    "alle Gerätefunktionen": "all device functions",
    "Beide haben dieselben Profile.": "Both have the same profiles.",
    "Der Inhalt ist an beiden gleich.": "The content is the same on both.",
    "Central nennt für beide keine Einträge.": "Central returns no entries for either.",
    "Central nennt hier keine Einträge.": "Central returns no entries here.",
    "Wirksamer Stand laut Central, über alle Ebenen zusammengeführt. Kennwörter und Schlüssel werden nicht angezeigt und nicht verglichen.": "Effective state according to Central, merged across all levels. Passwords and keys are neither shown nor compared.",
    "Zugeordnet": "Assigned",
    "Inhalt": "Content",
    "Inhalt nicht abrufbar:": "Content not available:",
    "Central nennt keinen Inhalt.": "Central returns no content.",
    "Lokal angelegt: Der Inhalt steht an jeder Ebene einzeln. Antippen zeigt ihn.": "Created locally: each level has its own content. Tap one to see it.",
    "Kennwörter und Schlüssel werden nicht angezeigt.": "Passwords and keys are not shown.",
    "nicht gesetzt": "not set",
    "nicht angezeigt": "not shown",
    "leer": "empty",
    "Diese Site oder dieses Gerät ist nicht mehr vorhanden.": "This site or device no longer exists.",
    "Dieses Profil ist nicht mehr vorhanden.": "This profile no longer exists.",
    "Signal (RSSI)": "Signal (RSSI)",
    "Kein Datenverkehr im Zeitraum.": "No traffic in this period.",
    "Tests ausgeblendet": "Tests hidden",
    "Tests ausblenden": "Hide tests",
    "antippen = Details mit Links zu Client, AP und Gerät": "tap for details with links to client, AP and device",
    "Hersteller": "Vendor",
    "unbekannt": "unknown",
    "Link aktiv": "Link up",
    "Link aktiv, Fehler": "Link up, errors",
    "Wird gestartet …": "Starting …",
    "Oberfläche wird geladen …": "Loading interface …",
    "Abbrüche 24 h": "Drops 24 h",
    "Ablauf oder Überbelegung": "expiry or overuse",
    "Access Points mit der höchsten Auslastung": "Access points with the highest utilization",
    "Alle Geräte sind online.": "All devices are online.",
    "Auffällige Switch-Ports": "Conspicuous switch ports",
    "Betroffen": "Affected",
    "Demo-Daten": "demo data",
    "Erstellt am": "Created on",
    "Fehler-Ports": "Error ports",
    "Fehlerart": "Error type",
    "Gerät am Port": "Device on port",
    "Geräte offline": "Devices offline",
    "Größte PoE-Verbraucher": "Top PoE consumers",
    "Hohe Kanalauslastung: max.": "High channel utilization: max.",
    "Keine Auffälligkeiten.": "No issues.",
    "Kritischer Alarm:": "Critical alarm:",
    "Nachbar / Profil": "Neighbor / profile",
    "Netzwerkbericht": "Network report",
    "PoE-Budget": "PoE budget",
    "PoE-Budget und Ports": "PoE budget and ports",
    "Ports aktiv": "Ports up",
    "Punkte": "items",
    "Seite": "Page",
    "Service Level": "Service level",
    "Service Levels (WLAN)": "Service levels (Wi-Fi)",
    "Switch-Ports im Halbduplex": "switch ports in half duplex",
    "Switch-Ports mit Link-Abbrüchen in 24 h": "switch ports with link drops in 24 h",
    "Tagen": "days",
    "Top:": "Top:",
    "Ursache:": "Cause:",
    "Verbindungsfehler (24 h)": "Connection errors (24 h)",
    "Verbindungsfehler nach Art": "Connection errors by type",
    "WLAN-Clients verbunden": "Wi-Fi clients connected",
    "Was Aufmerksamkeit braucht": "What needs attention",
    "Zeitraum: aktueller Stand, Ereignisse der letzten 24 h": "Period: current state, events of the last 24 h",
    "Zuletzt gesehen": "Last seen",
    "alle Tests ok": "all tests ok",
    "anonymisiert": "anonymized",
    "bei": "for",
    "belegt": "used",
    "gut": "good",
    "ist offline": "is offline",
    "keine Auffälligkeiten": "no issues",
    "keine Tests": "no tests",
    "kritisch": "critical",
    "max. Kanalauslastung je AP": "max. channel utilization per AP",
    "schwach": "weak",
    "von": "of",
    "vor": "",
    "zuletzt gesehen": "last seen",
    "Ø aller Service Levels": "avg. of all service levels",
    "Bericht": "Report",
    "Favorit": "Favorite",
    "Favorit ✓": "Favorite ✓",
    "PoE & Port-Fehler ›": "PoE & port errors ›",
    "PoE gesamt": "PoE total",
    "Ports mit Fehlern": "Ports with errors",
    "Link-Abbrüche · 24 h": "Link drops · 24 h",
    "PoE-Budget je Switch": "PoE budget per switch",
    "antippen = Ports": "tap for ports",
    "Auffällige Ports": "Conspicuous ports",
    "antippen = Verlauf": "tap for history",
    "Alle Switches": "All switches",
    "PoE-Verbraucher": "PoE consumers",
    "zuletzt geflappt": "last flapped",
    "Keine PoE-Ports aktiv.": "No active PoE ports.",
    "Kein Switch meldet PoE.": "No switch reports PoE.",
    "Budget unbekannt": "Budget unknown",
    "Ports nicht verfügbar.": "Ports not available.",
    "An dieser Site gibt es keine Switches.": "There are no switches at this site.",
    "Als Favorit angepinnt – erscheint in der Übersicht": "Pinned as favorite – shown in the overview",
    "Favorit entfernt": "Favorite removed",
    "PDF-Bericht wird erstellt …": "Creating PDF report …",
    "Bericht nicht erstellt:": "Report not created:",
    "PDF-Bericht erstellen": "Create PDF report",
    "zum Weitergeben": "to pass on",
    "Probleme bei Favoriten": "Problems with favorites",
    "offline, schwaches Signal, fehlgeschlagen": "offline, weak signal, failed",
    "nicht gefunden": "not found",
    "Verbunden": "Connected",
    "Nicht verbunden": "Not connected",
    "Nicht verbundene Clients ›": "Clients not connected ›",
    "Alle Geräte mit Fehlern sind inzwischen verbunden.": "All devices with errors are connected by now.",
    "Fehlgeschlagen und jetzt nicht verbunden": "Failed and not connected now",
    "jetzt verbunden": "connected now",
    "Jetzt": "Now",
    "Falsches Passwort (PSK)": "Wrong password (PSK)",
    "RADIUS / 802.1X": "RADIUS / 802.1X",
    "Anmeldung abgelehnt": "Authentication rejected",
    "Gateway / ARP": "Gateway / ARP",
    "Band Steering": "Band steering",
    "Sonstige": "Other",
    "danach verbunden": "connected afterwards",
    "nicht verbunden": "not connected",
    "Letzte Meldung": "Last message",
    "Versuche": "Attempts",
    "Letzter Versuch": "Last attempt",
    "Danach": "Afterwards",
    "Keine fehlgeschlagenen Verbindungen für diese Auswahl.": "No failed connections for this selection.",
    "Clients, deren Verbindung fehlgeschlagen ist": "Clients that failed to connect",
    "Ursache": "Cause",
    "betroffene Clients ›": "affected clients ›",
    "Alle SSIDs": "All SSIDs",
    "Alle Betriebssysteme": "All operating systems",
    "Jedes Signal": "Any signal",
    "Signal gut": "Signal good",
    "Signal mittel": "Signal fair",
    "Signal schwach": "Signal weak",
    "Filter zurücksetzen": "Reset filters",
    "Suchen: Name, Modell, IP, Seriennummer …": "Search: name, model, IP, serial …",
    "max. Auslastung": "max. utilization",
    "Alle Sites ok": "All sites ok",
    "weitere": "more",
    "Online": "Online",
    "Offline": "Offline",
    "Stand": "As of",
    "Genutzt / lizenziert": "Used / licensed",
    "Frei": "Free",
    "Bei voller Nutzung": "Fully loaded",
    "Auslastung": "Utilization",
    "antippen = Details": "tap for details",
    "je Access Point": "per access point",
    "je Switch": "per switch",
    "je Gateway": "per gateway",
    "je Gerät": "per device",
    "Tenant-Info": "Tenant info",
    "Organisation": "Organization",
    "Org-Name": "Org name",
    "Org-ID": "Org ID",
    "Instanz / Cluster": "Instance / cluster",
    "Alle Angaben kopieren": "Copy all details",
    "Kopieren": "Copy",
    "Kopiert": "Copied",
    "Org-Angaben kopiert": "Org details copied",
    "Subscriptions": "Subscriptions",
    "Lizenztypen": "License types",
    "Aktive Abonnements": "Active subscriptions",
    "Nächster Ablauf": "Next expiry",
    "Hinweise": "Notices",
    "Hinweis": "Notice",
    "Lizenzen je Typ": "Licenses per type",
    "genutzt / lizenziert": "used / licensed",
    "Abonnements": "Subscriptions",
    "nach Ablaufdatum": "by expiry date",
    "Abonnement": "Subscription",
    "Typ": "Type",
    "Anzahl": "Quantity",
    "frei": "free",
    "Beginn": "Start",
    "Ende": "End",
    "Restlaufzeit": "Time left",
    "abgelaufen": "expired",
    "in 1 Tag": "in 1 day",
    "Keine Lizenzen gefunden.": "No licenses found.",
    "Keine Abonnements.": "No subscriptions.",
    "Getrennt?": "Disconnected?",
    "Letzte Trennung": "Last disconnect",
    "Anonymer Modus": "Anonymous mode",
    "Namen, SSIDs, MAC- und IP-Adressen als Platzhalter": "Names, SSIDs, MAC and IP addresses as placeholders",
    "Blau und Karmin statt Grün und Rot": "Blue and crimson instead of green and red",
    "Client-Verlauf dieser Site löschen": "Delete client history of this site",
    "Organisation / Site": "Organization / site",
    "API-Token ändern": "Change API token",
    "Info": "Info",
    "API-Aufrufe in dieser Sitzung": "API calls this session",
    "Sprache": "Language",
    "Testbenachrichtigung gesendet": "Test notification sent",
    "Verlauf gelöscht": "History deleted",
    "Deutsch": "Deutsch",
    "English": "English",
    "Fehlgeschlagen": "Failed",
    "Ein einzelner Client": "A single client",
    "Funkumgebung: Spektrum": "RF environment: spectrum",
    "Switch und Ports": "Switch and ports",
    "Fertig!": "Done!",
    "⏸ Pause": "⏸ Pause",
    "▶ Weiter": "▶ Resume",
    "✕ Beenden": "✕ End tour",
    "Demo & Tour": "Demo & tour",
    "Demo aktiv": "Demo active",
    "Demo-Modus mit Tour starten": "Start demo mode with tour",
    "Demo-Modus ohne Tour starten": "Start demo mode without tour",
    "Der Demo-Modus ist aktiv. Es werden keine echten Daten abgefragt.": "Demo mode is active. No real data is queried.",
    "Tour starten": "Start tour",
    "Demo-Modus bleibt aktiv": "Demo mode stays active",
    "Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“.": "Not available in demo mode. End demo mode under “Demo & tour” first.",
    "Willkommen": "Welcome",
    "Verbindungen": "Connections",
    "1 Gerät offline": "1 device offline",
    "1 kritischer Alarm": "1 critical alarm",
    "1 offener Alarm": "1 open alarm",
    "Alle Sites": "All sites",
    "Sites": "Sites",
    "Access Points online": "Access points online",
    "Sites mit Problemen": "Sites with problems",
    "Probleme zuerst": "Problems first",
    "Site antippen = Dashboard dieser Site": "Tap a site to open its dashboard",
    "APs online": "APs online",
    "Funk Ø / max": "RF avg / max",
    "Keine Auffälligkeiten": "No issues",
    "Benachrichtigungen": "Notifications",
    "Geräte": "Devices",
    "Neue Clients": "New clients",
    "Gerät offline / wieder online": "Device offline / back online",
    "Testbenachrichtigung senden": "Send test notification",
    "Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert (meist alle 15–30 Minuten). Ohne Widget auf dem Home-Bildschirm kommen Meldungen nur, solange das Dashboard offen ist.": "Checked on every refresh: every minute while the dashboard is open, otherwise when iOS refreshes the widget (usually every 15–30 minutes). Without a widget on the home screen, notifications only arrive while the dashboard is open.",
    "Port-Verlauf": "Port history",
    "Link (Up / Down)": "Link (up / down)",
    "Link-Abbrüche": "Link drops",
    "Down-Zeit": "Down time",
    "Ø Durchsatz ↓ / ↑": "Avg. throughput ↓ / ↑",
    "Spitze ↓ / ↑": "Peak ↓ / ↑",
    "↓ Empfang (RX)": "↓ Receive (RX)",
    "↑ Senden (TX)": "↑ Transmit (TX)",
    "↓ Empfang": "↓ Receive",
    "↑ Senden": "↑ Transmit",
    "RX-Fehler": "RX errors",
    "TX-Fehler": "TX errors",
    "Ports im Zeitverlauf": "Ports over time",
    "Keine Port-Ereignisse im Zeitraum.": "No port events in this period.",
    "📈 Port-Verlauf ›": "📈 Port history ›",
    "Down": "Down",
    "Up": "Up",
    "Sonstiges": "Other",
    "Port-Ereignisse im Zeitraum": "Port events in range",
    "Datenschutz": "Privacy",
    "Verwaltung": "Administration",
    "Anonym": "Anonymous",
    "Rot-Grün": "Red-green",
    "Hell / Dunkel": "Light / dark",
    "Client-Verlauf löschen?": "Delete client history?",
    "Löschen": "Delete",
    "Rot-Grün-Schwäche": "Red-green deficiency",
    "an": "on",
    "Darstellung": "Appearance",
    "Automatisch": "Automatic",
    "Hell": "Light",
    "Dunkel": "Dark",
    "Automatisch folgt der hellen bzw. dunklen Darstellung von iOS.": "Automatic follows the light or dark appearance of iOS.",
    "Ø Auslastung je Band": "Avg. utilization per band",
    "Vollste Funkmodule": "Busiest radios",
    "jetzt": "now",
    "Unbekannter Grund": "Unspecified reason",
    "Vorherige Authentifizierung nicht mehr gültig": "Previous authentication no longer valid",
    "Client hat das Netz verlassen (abgemeldet)": "Client left the network (signed off)",
    "Inaktivität – Client war zu lange still": "Inactivity – client was idle too long",
    "AP ist ausgelastet (zu viele Clients)": "AP is overloaded (too many clients)",
    "Falscher Frame vor der Authentifizierung": "Wrong frame before authentication",
    "Falscher Frame vor der Anmeldung": "Wrong frame before association",
    "Client verlässt den AP (z. B. Roaming)": "Client is leaving the AP (e.g. roaming)",
    "Client nicht authentifiziert": "Client not authenticated",
    "Sendeleistung nicht akzeptabel": "Power capability not acceptable",
    "Unterstützte Kanäle nicht akzeptabel": "Supported channels not acceptable",
    "Ungültiges Informationselement": "Invalid information element",
    "MIC-Fehler (Schlüssel passt nicht)": "MIC failure (key mismatch)",
    "4-Way-Handshake-Timeout – meist falsches Passwort": "4-way handshake timeout – usually wrong password",
    "Group-Key-Handshake-Timeout": "Group key handshake timeout",
    "Informationselement im Handshake abweichend": "Information element differs in handshake",
    "Ungültige Gruppen-Verschlüsselung": "Invalid group cipher",
    "Ungültige paarweise Verschlüsselung": "Invalid pairwise cipher",
    "Ungültiges AKM": "Invalid AKM",
    "RSN-Version nicht unterstützt": "Unsupported RSN version",
    "Ungültige RSN-Fähigkeiten": "Invalid RSN capabilities",
    "802.1X-Authentifizierung fehlgeschlagen": "802.1X authentication failed",
    "Verschlüsselung durch Richtlinie abgelehnt": "Cipher rejected by policy",
    "Unbekannter QoS-Grund": "Unspecified QoS reason",
    "Zu wenig Bandbreite am AP": "Insufficient bandwidth at the AP",
    "Schlechte Funkbedingungen (zu viele unbestätigte Frames)": "Poor channel conditions (too many unacknowledged frames)",
    "Übertragung außerhalb der erlaubten TXOPs": "Transmission outside allowed TXOPs",
    "Gegenstelle verlässt den BSS": "Peer is leaving the BSS",
    "Timeout": "Timeout",
    "Peer-Schlüssel nicht erreichbar": "Peer key unreachable",
    "🔍 ±15 min um dieses Ereignis zeigen": "🔍 Show ±15 min around this event",
    "zoomt alle Spuren, um zu sehen, was gleichzeitig passiert ist": "zooms all lanes to see what happened at the same time",
    "Kanalbreite": "Channel width",
    "Ereignis": "Event",
    "Events & Onboarding": "Events & onboarding",
    "🕘 Zeitleiste ›": "🕘 Timeline ›",
    "Was bedeutet das?": "What does this mean?",
    "Danach:": "Afterwards:",
    "Danach keine weiteren Ereignisse dieses Clients im Zeitraum.": "No further events of this client in the time range.",
    "Client-Limit erreicht: Der AP bzw. die SSID nimmt keine weiteren Clients an.": "Client limit reached: the AP or SSID accepts no more clients.",
    "Signal zu schwach: Der AP lehnt Clients unter einem Mindestpegel ab (Min-RSSI). Der Client ist zu weit weg oder hört einen anderen AP besser.": "Signal too weak: the AP rejects clients below a minimum level (min RSSI). The client is too far away or hears another AP better.",
    "Schlüssel-Handshake gescheitert: Meist ist das WLAN-Passwort (PSK) auf dem Gerät falsch oder veraltet.": "Key handshake failed: usually the Wi-Fi password (PSK) on the device is wrong or outdated.",
    "802.1X/RADIUS: Die Anmeldung am RADIUS-Server ist gescheitert oder er hat nicht geantwortet (Zugangsdaten, Zertifikat oder Erreichbarkeit des Servers prüfen).": "802.1X/RADIUS: authentication at the RADIUS server failed or it did not respond (check credentials, certificate or server reachability).",
    "Der Client ist gesperrt (Block-Liste oder Zugriffsregel).": "The client is blocked (block list or access rule).",
    "DHCP: Der Client hat keine (gültige) IP-Adresse bekommen. DHCP-Server, VLAN und Adresspool prüfen.": "DHCP: the client did not get a (valid) IP address. Check DHCP server, VLAN and address pool.",
    "DNS: Namensauflösung hat nicht geklappt. DNS-Server und Erreichbarkeit prüfen.": "DNS: name resolution failed. Check DNS servers and reachability.",
    "ARP: Das Gateway hat auf ARP nicht geantwortet – Problem im VLAN oder am Gateway.": "ARP: the gateway did not answer ARP – problem in the VLAN or at the gateway.",
    "Ereignis-Zeitleiste": "Event timeline",
    "davon Client-Fehler": "of which client errors",
    "Nur Client-Fehler": "Client errors only",
    "Alle Access Points": "All access points",
    "Zeitleiste": "Timeline",
    "jede Spur eine Art · Punkt antippen/halten zeigt Details · waagerecht ziehen = zoomen": "one lane per type · tap/hold a dot for details · drag horizontally to zoom",
    "Ereignisse": "Events",
    "im Zeitraum": "in range",
    "Umfeld": "Context",
    "Alarm": "Alarm",
    "Ereignisse nicht verfügbar.": "Events not available.",
    "🕘 Zeitleiste aller Ereignisse ›": "🕘 Timeline of all events ›",
    "Anzahl je Abschnitt": "count per interval",
    "Spektrum": "Spectrum",
    "Zeitverlauf": "History",
    "Eigenes Funkmodul": "Own radio",
    "Fremdes Netz": "Other network",
    "Belegte Kanäle": "Occupied channels",
    "Am stärksten gehört von": "Heard strongest by",
    "Gehört von": "Heard by",
    "keine": "none",
    "Zeile antippen = Band": "tap a row for the band",
    "Netze (BSSIDs)": "Networks (BSSIDs)",
    "≈ Geräte": "≈ devices",
    "Vollste Kanäle": "Busiest channels",
    "Kanalansicht": "Channel view",
    "eigene APs (Primärkanal)": "own APs (primary channel)",
    "belegt per Kanalbreite": "occupied by channel width",
    "fremde, stark ≥ −67 dBm": "other, strong ≥ −67 dBm",
    "schwach < −80": "weak < −80",
    "Eigene Funkmodule": "Own radios",
    "Primärkanal": "Primary channel",
    "AP-Zustand im Zeitverlauf": "AP health over time",
    "Funk im Zeitverlauf": "Radio over time",
    "Neustarts": "Restarts",
    "Verbindungsabbrüche": "Disconnects",
    "Offline-Zeit": "Offline time",
    "Kanalwechsel": "Channel change",
    "Neustarts und Verbindung": "Restarts and connectivity",
    "Neustart": "Restart",
    "Getrennt / offline": "Disconnected / offline",
    "Konfiguration": "Configuration",
    "Verbunden ": "Connected",
    "CPU-Last": "CPU load",
    "· Anteil der Zeit": "· share of time",
    "Auslastung durch Clients": "Client usage",
    "WLAN-Interferenz": "Wi-Fi interference",
    "Viele Clients": "Many clients",
    "Co-Channel-Interferenz": "Co-channel interference",
    "Nicht-WLAN-Störung": "Non-Wi-Fi interference",
    "Nachbar-AP ausgefallen": "Neighbor AP down",
    "Nachbar-AP wieder da": "Neighbor AP recovered",
    "Radar erkannt (DFS)": "Radar detected (DFS)",
    "Radar (DFS)": "Radar (DFS)",
    "Nachbar-AP": "Neighbor AP",
    "Störungen": "Interference",
    "APs betroffen": "APs affected",
    "Geräte-Events im Zeitraum": "Device events in range",
    "Keine Ereignisse im Zeitraum.": "No events in this period.",
    "Letzte 24 h": "Last 24 h",
    "Im Diagramm waagerecht ziehen = Zeitraum wählen · gilt für alle Ansichten": "Drag horizontally in a chart to select a time range · applies to all views",
    "Funk": "RF",
    "SSIDs & Clients": "SSIDs & clients",
    "Events & Tests": "Events & tests",
    "Ausschnitt": "Zoomed",
    "Letzte Stunde": "Last hour",
    "Letzte 6 h": "Last 6 h",
    "Ereignisse im Zeitraum": "Events in range",
    "Fehlerarten im Zeitraum": "Error types in range",
    "Fehler im Zeitraum": "Errors in range",
    "Onboarding-Fehler": "Onboarding errors",
    "Was ist neu": "What's new",
    "aktuell": "up to date",
    "WLAN-Clients jetzt": "Wi-Fi clients now",
    "Spitze": "Peak",
    "Durchschnitt": "Average",
    "LAN-Clients jetzt": "LAN clients now",
    "Datenrate Spitze": "Peak data rate",
    "Datenrate Ø": "Avg. data rate",
    "Datenvolumen": "Data volume",
    "Datenrate": "Data rate",
    "stündlich": "hourly",
    "alle 10 Minuten": "every 10 minutes",
    "Keine Daten im Zeitraum": "No data in this period",
    "Verlauf": "History",
    "Verbindungen und Access Points": "Connections and access points",
    "Erfolg": "Success",
    "Clients an diesem AP": "Clients at this AP",
    "Bitte das Script einmal in Scriptable starten und einrichten.": "Please run the script once in Scriptable and set it up.",
    "Keine offenen Alarme.": "No open alarms.",
    "1 fremdes WLAN": "1 other WLAN",
    "Alle Bänder": "All bands",
    "Ø Auslastung": "Avg utilization",
    "Höchste Auslastung": "Highest utilization",
    "Funkmodule ≥ 50 %": "Radios ≥ 50 %",
    "Ø Rauschpegel": "Avg noise floor",
    "Ø Sendeleistung": "Avg. Tx power",
    "Kanäle genutzt": "Channels used",
    "Fremde WLANs": "Other WLANs",
    "Auslastung nach Ursache": "Utilization by cause",
    "Kanalplan": "Channel plan",
    "Funkmodule": "Radios",
    "antippen = Access Point": "tap for access point",
    "Nicht erkannt": "Not recognized",
    "Ohne Kategorie": "No category",
    "Applikationen": "Applications",
    "keine erkannt": "none detected",
    "Kategorien": "Categories",
    "Top-Applikation": "Top application",
    "Top-Kategorie": "Top category",
    "Top-Applikationen": "Top applications",
    "Nach SSID": "By SSID",
    "Nach Access Point": "By access point",
    "Keine Daten.": "No data.",
    "Applikation": "Application",
    "antippen = Client": "tap for client",
    "Genutzte Applikationen": "Applications used",
    "Aktualisieren": "Refresh",
    "2,4 GHz": "2.4 GHz",
    "2,4": "2.4",
    "Site": "Site",
    "Übersicht": "Overview",
    "Einstellungen": "Settings",
    "Erneut versuchen": "Try again",
    "Laden fehlgeschlagen": "Loading failed",
    "Daten werden geladen …": "Loading data …",
    "Wird geladen …": "Loading …",
    "Teilweise nicht geladen:": "Partially not loaded:",
    "Darstellungsfehler": "Display error",
    "ANONYM": "ANONYMOUS",
    "Details": "Details",
    "Weitere anzeigen": "Show more",
    "Alle": "All",
    "Nur Fehler": "Errors only",
    "Sortieren:": "Sort:",
    "Name": "Name",
    "Dauer": "Duration",
    "antippen = filtern": "tap to filter",
    "Antippen für Details": "Tap for details",
    "Port antippen = Details": "Tap a port for details",
    "gerade eben": "just now",
    "letzte 24 h": "last 24 h",
    "7 Tage": "7 days",
    "keine Daten": "no data",
    "nicht verfügbar": "not available",
    "Abbrechen": "Cancel",
    "Speichern": "Save",
    "Weiter": "Continue",
    "Starten": "Start",
    "Access Points": "Access Points",
    "Switches": "Switches",
    "Gateways": "Gateways",
    "Clients": "Clients",
    "Onboarding": "Onboarding",
    "Offene Alarme": "Open alarms",
    "alle online": "all online",
    "keine Geräte": "no devices",
    "alles ruhig": "all quiet",
    "keine kritischen": "none critical",
    "Mittel · 24 h": "Average · 24 h",
    "WLAN": "Wi-Fi",
    "LAN": "LAN",
    "Fehler": "Errors",
    "keine Tests · 24 h": "no tests · 24 h",
    "alle Tests ok · 24 h": "all tests ok · 24 h",
    "Service Levels": "Service Levels",
    "Wi-Fi · 24 h": "Wi-Fi · 24 h",
    "WLAN-Clients": "Wi-Fi clients",
    "Frequenzband": "Frequency band",
    "Signalstärke": "Signal strength",
    "SSIDs": "SSIDs",
    "Betriebssysteme": "Operating systems",
    "Client-Events · 24 h": "Client events · 24 h",
    "Häufigste Fehler": "Most common errors",
    "Zuletzt": "Last seen",
    "Alarme": "Alarms",
    "24 h": "24 h",
    "Clients im Verlauf": "Clients over time",
    "Offline-Geräte": "Offline devices",
    "wird aufgezeichnet": "recording",
    "max. Kanalauslastung": "max. channel utilization",
    "Kanalauslastung": "Channel utilization",
    "offline": "offline",
    "Events": "Events",
    "betroffene Clients": "affected clients",
    "Keine WLAN-Clients verbunden.": "No Wi-Fi clients connected.",
    "Client-Events nicht verfügbar.": "Client events not available.",
    "Keine Onboarding-Fehler.": "No onboarding errors.",
    "Alle Geräte online.": "All devices online.",
    "Client": "Client",
    "gut ≥ −67 dBm": "good ≥ −67 dBm",
    "mittel": "fair",
    "schwach < −75": "weak < −75",
    "(unbekannt)": "(unknown)",
    "Unbekannt": "Unknown",
    "(versteckt)": "(hidden)",
    "Time to Connect": "Time to Connect",
    "Abdeckung": "Coverage",
    "Roaming": "Roaming",
    "Durchsatz": "Throughput",
    "Kapazität": "Capacity",
    "AP-Zustand": "AP Health",
    "AP-Verfügbarkeit": "AP Availability",
    "Ursachen": "Causes",
    "Betroffene Clients": "Affected clients",
    "Onboarding & Erfahrung": "Onboarding & experience",
    "Erfahrung an diesem AP": "Experience at this AP",
    "Suchen: Name, MAC, IP, Hersteller …": "Search: name, MAC, IP, vendor …",
    "Signal": "Signal",
    "AP": "AP",
    "AP-Filter": "AP filter",
    "Hersteller / OS": "Vendor / OS",
    "IP": "IP",
    "SSID": "SSID",
    "Band": "Band",
    "Access Point": "Access Point",
    "RSSI": "RSSI",
    "Gast": "Guest",
    "Keine Clients für diese Auswahl.": "No clients match this selection.",
    "Status": "Status",
    "Gerät": "Device",
    "Betriebssystem": "Operating system",
    "MAC": "MAC",
    "IP-Adresse": "IP address",
    "Benutzer": "User",
    "SSID / VLAN": "SSID / VLAN",
    "Band / Kanal": "Band / channel",
    "Signal (RSSI / SNR)": "Signal (RSSI / SNR)",
    "Datenrate TX / RX": "Data rate TX / RX",
    "Verbunden seit": "Connected for",
    "Daten ↑ / ↓": "Data ↑ / ↓",
    "Sicherheit": "Security",
    "Verbindungsverlauf": "Connection history",
    "Roamings": "Roams",
    "Letzter Erfolg": "Last success",
    "Letzter Fehler": "Last error",
    "keiner": "none",
    "APs genutzt": "APs used",
    "Verbindungsprotokoll": "Connection log",
    "derzeit nicht verbunden": "currently not connected",
    "verbunden": "connected",
    "Modell": "Model",
    "Firmware": "Firmware",
    "Laufzeit / zuletzt": "Uptime / last seen",
    "Keine Geräte dieses Typs an der Site.": "No devices of this type at the site.",
    "Seriennummer": "Serial number",
    "Laufzeit": "Uptime",
    "CPU / Speicher": "CPU / memory",
    "Speicher": "Memory",
    "Stromversorgung": "Power source",
    "Uplink (LLDP)": "Uplink (LLDP)",
    "Uplink-Port": "Uplink port",
    "PoE-Verbrauch": "PoE draw",
    "Switch": "Switch",
    "Gateway": "Gateway",
    "Geräte-Events": "Device events",
    "Events nicht verfügbar.": "Events not available.",
    "Keine Events im Zeitraum.": "No events in this period.",
    "Funkumgebung": "RF environment",
    "Kanalauslastung nach Ursache": "Channel utilization by cause",
    "Kanal": "Channel",
    "Breite": "Width",
    "Sendeleistung": "Tx power",
    "Rauschpegel": "Noise floor",
    "WLANs": "WLANs",
    "Funkmodul deaktiviert": "Radio disabled",
    "Senden": "Transmit",
    "Empfang eigene Clients": "Receive own clients",
    "Nicht-WLAN-Störer": "Non-Wi-Fi interference",
    "Keine Funkdaten.": "No radio data.",
    "Ausgestrahlte SSIDs": "Broadcast SSIDs",
    "Bänder": "Bands",
    "VLAN": "VLAN",
    "versteckt": "hidden",
    "per WxTag": "via WxTag",
    "Keine SSIDs.": "No SSIDs.",
    "Verbundene Clients": "Connected clients",
    "Keine Clients verbunden.": "No clients connected.",
    "Eigene Nachbar-APs": "Own neighbor APs",
    "Nicht verfügbar.": "Not available.",
    "Ports": "Ports",
    "aktiv": "active",
    "inaktiv": "down",
    "deaktiviert": "disabled",
    "⚡ PoE": "⚡ PoE",
    "Port": "Port",
    "Profil / Konfiguration": "Profile / configuration",
    "Beschreibung": "Description",
    "LLDP-Nachbar": "LLDP neighbor",
    "PoE": "PoE",
    "STP": "STP",
    "Durchsatz ↓ / ↑": "Throughput ↓ / ↑",
    "Uplink": "Uplink",
    "Geräte-Override": "Device override",
    "Profil (Usage)": "Profile (usage)",
    "Konfiguriert über": "Configured via",
    "Profil": "Profile",
    "PoE-Modus": "PoE mode",
    "802.1X-Status": "802.1X state",
    "Gelernte MACs": "Learned MACs",
    "LAN-Clients (1 h)": "LAN clients (1 h)",
    "Nachbar-MAC": "Neighbor MAC",
    "Transceiver": "Transceiver",
    "Zuletzt geflappt": "Last flapped",
    "RX- / TX-Fehler": "RX / TX errors",
    "HD": "HD",
    "Switch-Port mit Link-Abbrüchen in 24 h": "switch port with link drops in 24 h",
    "Switch-Port mit Hinweis des Switches": "switch port with a switch notice",
    "Switch-Port im Halbduplex": "switch port in half duplex",
    "aktiver Port: Authentifizierung vorbereitet, aber nicht eingeschaltet": "active port: authentication prepared but not switched on",
    "inaktiver Port: Authentifizierung vorbereitet, aber nicht eingeschaltet": "inactive port: authentication prepared but not switched on",
    "aktiver Port ohne Authentifizierung (ohne Uplinks)": "active port without authentication (excluding uplinks)",
    "Kritischer Alarm": "Critical alarm",
    "Gerät offline": "Device offline",
    "Hohe Kanalauslastung": "High channel utilization",
    "Ports ohne Authentifizierung": "Ports without authentication",
    "Authentifizierung vorbereitet": "Authentication prepared",
    "Sicherheits-Update": "Security update",
    "Firmware-Update fehlgeschlagen": "Firmware update failed",
    "Notiz in Central:": "Note in Central:",
    "In Central bearbeitete Alarme": "Alarms handled in Central",
    "zurückgestellt oder in 24 h von Hand erledigt": "deferred, or cleared manually in 24 h",
    "Grund und Notiz in Central": "Reason and note in Central",
    "Bearbeitet von": "Handled by",
    "bearbeitet von": "handled by",
    "bis": "until",
    "in Central zurückgestellt": "deferred in Central",
    "in Central erledigt": "cleared in Central",
    "Grund:": "Reason:",
    "Notiz aus Central": "Note from Central",
    "Bekannt, ohne Kommentar": "Known, no comment",
    "Erklärung": "Explanation",
    "Erklärung anzeigen": "Show explanation",
    "Schließen": "Close",
    "In Central bearbeitet": "Handled in Central",
    "Zurückgestellt bis": "Deferred until",
    "Grund in Central": "Reason in Central",
    "Notiz in Central": "Note in Central",
    "verschiedene Kommentare": "different comments",
    "Alle offen": "All open",
    "Alle bekannt": "All known",
    "Alle löschen": "Delete all",
    "Alle behalten": "Keep all",
    "Je Switch antworten": "Answer per switch",
    "Switches ausblenden": "Hide switches",
    "Abbruch in 24 h": "drop in 24 h",
    "Abbrüche in 24 h": "drops in 24 h",
    "zuletzt": "last",
    "Server": "server",
    "seit": "for",
    "Ports mit PoE": "ports with PoE",
    "Funkmodulen ab 50 %": "radios at 50 % or more",
    "Weniger zeigen": "Show less",
    "Halbduplex": "half duplex",
    "Offen": "Open",
    "Kritisch": "Critical",
    "Warnung": "Warning",
    "bestätigt": "acknowledged",
    "Schwere": "Severity",
    "Gruppe": "Group",
    "Erstmals": "First seen",
    "Gründe": "Reasons",
    "Bestätigt von": "Acknowledged by",
    "Notiz": "Note",
    "Keine Alarme für diesen Filter.": "No alarms for this filter.",
    "AP offline": "AP offline",
    "AP getrennt": "AP disconnected",
    "Gerät neu gestartet": "Device restarted",
    "AP neu gestartet": "AP restarted",
    "Switch offline": "Switch offline",
    "Gateway offline": "Gateway offline",
    "Rogue-AP erkannt": "Rogue AP detected",
    "Honeypot-SSID erkannt": "Honeypot SSID detected",
    "Rogue-Client erkannt": "Rogue client detected",
    "Ad-hoc-Netz erkannt": "Ad-hoc network detected",
    "Defektes Kabel am AP": "Bad cable at AP",
    "Fehlendes VLAN": "Missing VLAN",
    "Defektes Kabel": "Bad cable",
    "DHCP-Fehler": "DHCP failure",
    "DNS-Fehler": "DNS failure",
    "ARP-Fehler": "ARP failure",
    "Authentifizierungsfehler": "Authentication failure",
    "Nicht konforme Firmware": "Non-compliant firmware",
    "Switch neu gestartet": "Switch restarted",
    "Gateway neu gestartet": "Gateway restarted",
    "Fehlerarten": "Error types",
    "Event-Typen": "Event types",
    "Häufigste Geräte-Events": "Most common device events",
    "Clients mit den meisten Fehlern": "Clients with most errors",
    "Keine.": "None.",
    "Keine Events.": "No events.",
    "Geräte-Events nicht verfügbar.": "Device events not available.",
    "Zeit": "Time",
    "Text": "Text",
    "Protokoll": "Protocol",
    "Schlüssel": "Key management",
    "Reason-Code": "Reason code",
    "Sendeleistung ": "Tx power",
    "Ergebnis": "Result",
    "erfolgreich": "successful",
    "fehlgeschlagen": "failed",
    "Grund": "Reason",
    "Latenz": "Latency",
    "Speedtest": "Speedtest",
    "Ausgelöst von": "Triggered by",
    "Test": "Test",
    "Letztes Ergebnis je VLAN": "Latest result per VLAN",
    "ohne VLAN": "no VLAN",
    "Testläufe": "Test runs",
    "Konfiguration der Site": "Site configuration",
    "aktiv ": "active",
    "Intensität": "Intensity",
    "WAN-Speedtest": "WAN speedtest",
    "Getestete Netze": "Tested networks",
    "Standard-Tests": "Default tests",
    "aus": "off",
    "▶ Test jetzt ausführen": "▶ Run test now",
    "keine Tests in 7 Tagen": "no tests in 7 days",
    "DHCP": "DHCP",
    "DNS": "DNS",
    "DHCPv6": "DHCPv6",
    "ARP (Gateway)": "ARP (gateway)",
    "Anwendungen (HTTP)": "Applications (HTTP)",
    "RADIUS": "RADIUS",
    "LAN-Konnektivität": "LAN connectivity",
    "Organisation wählen": "Choose organization",
    "Site wählen": "Choose site",
    "Keine Cloud gewählt": "No cloud selected",
    "Kein Token eingegeben": "No token entered",
    "Leerer Token": "Empty token",
    "Keine Site gewählt": "No site selected",
    "Organisation wechseln": "Switch organization",
    "DNS-Test": "DNS test",
    "ARP-Test": "ARP test",
    "HTTP-Test": "HTTP test",
    "Test starten?": "Start test?",
    "Gerät nicht gefunden": "Device not found",
    "Anwendung (HTTP-Abruf)": "Application (HTTP fetch)",
    "WLAN-Clients ": "Wi-Fi clients",
    "LAN-Clients": "LAN clients",
    "Client-Events": "Client events",
    "antippen = wechseln": "tap to switch",
    "Geräte ok": "Devices ok",
    "Clients ok": "Clients ok",
    "ohne Budget-Angabe": "no budget info",
    "Rolle": "Role",
    "Link aktiv, Hinweis": "Link up, notice",
    "„ok“ ist der Anteil, den Central als „Good“ bewertet.": "“ok” is the share Central rates as “Good”.",
    "„ok“ ist der Anteil, den Central als „Good“ bewertet. Geräte je Typ waren nicht abrufbar.": "“ok” is the share Central rates as “Good”. Devices per type could not be retrieved.",
    "nicht aktiv": "not active",
    "Zugangsdaten ändern": "Change credentials",
    "Central-Cluster": "Central cluster",
    "Ursache aus Ereignistyp und Text geschätzt. „Jetzt verbunden“ kommt aus der aktuellen Client-Liste der Site. Zeitraum der Fehler: letzte 24 h, ausgewertet werden die neuesten Ereignisse.": "Cause estimated from event type and text. “Connected now” comes from the site's current client list. Error period: last 24 h, newest events evaluated.",
    "Ports mit Hinweis": "Ports with notice",
    "Alle Ports zeigen": "Show all ports",
    "Port-Verlauf ›": "Port history ›",
    "Port-Verlauf je Port": "History per port",
    "PoE je Switch": "PoE per switch",
    "PoE & auffällige Ports ›": "PoE & conspicuous ports ›",
    "Offene Alarme bleiben hier stehen, auch wenn sie älter als 7 Tage sind. Bestätigen geht nur in Central, das Dashboard liest nur.": "Open alarms stay listed even if they are older than 7 days. Acknowledge them in Central; the dashboard is read-only.",
    "Link-Abbrüche stammen aus den Switch-Events der letzten 24 h. Port antippen zeigt den Verlauf.": "Link drops come from the switch events of the last 24 h. Tap a port for its history.",
    "Link-Abbrüche 24 h · Hinweise des Switches": "Link drops 24 h · switch notices",
    "Hinweis des Switches": "Switch notice",
    "Empfang (eigene und fremde WLANs)": "Receive (own and other WLANs)",
    "Die Zugangsdaten liegen in der iOS-Keychain. Gespeicherter Client-Verlauf: nur die Anzahl fürs Widget.": "Credentials are stored in the iOS keychain. Stored client history: only the count for the widget.",
    "Demo-Modus beenden und mit Central verbinden": "End demo mode and connect to Central",
    "Alle Geräte": "All devices",
    "Das Dashboard liest nur. Es verändert in Central nichts.": "The dashboard is read-only. It changes nothing in Central.",
    "Der Demo-Modus zeigt erfundene Testdaten, ganz ohne Central-Zugang. Deine Zugangsdaten bleiben gespeichert und unverändert.": "Demo mode shows made-up test data, without any Central access. Your credentials stay stored and unchanged.",
    "Verbindungsfehler": "Connection errors",
    "keine · 24 h": "none · 24 h",
    "alle in Ordnung": "all ok",
    "erledigt": "cleared",
    "Alarme nicht verfügbar.": "Alarms not available.",
    "Clients nicht verfügbar.": "Clients not available.",
    "Keine LAN-Clients verbunden.": "No wired clients connected.",
    "Keine Switches an dieser Site.": "No switches at this site.",
    "Sites nicht verfügbar.": "Sites not available.",
    "Keine Verbindungsfehler.": "No connection errors.",
    "Erlaubte VLANs": "Allowed VLANs",
    "Anschluss": "Connector",
    "Clients an diesem Port": "Clients on this port",
    "LLDP-Nachbar / Client": "LLDP neighbor / client",
    "Leistungsaufnahme": "Power draw",
    "Letzter Neustart": "Last reboot",
    "Öffentliche IP": "Public IP",
    "Keine Hinweise und keine Link-Abbrüche.": "No notices and no link drops.",
    "Central meldet für diesen Switch keine Ports.": "Central reports no ports for this switch.",
    "Abfrage der Zugangsdaten erscheint": "Credential prompt appears",
    "Weitere Felder von Central": "Further fields from Central",
    "Der AP hat die 802.11-Anmeldung des Clients abgelehnt. Der Text von Central nennt den Grund.": "The AP rejected the client's 802.11 authentication. Central's text names the reason.",
    "Kategorie": "Category",
    "Willkommen im Central-Dashboard! Die Übersicht zeigt den Zustand einer Site auf einen Blick: Geräte, Clients, Alarme, Events und Kanalauslastung. Jede Kachel und jede Karte lässt sich antippen.": "Welcome to the Central dashboard! The overview shows the state of a site at a glance: devices, clients, alarms, events and channel utilization. Every tile and card can be tapped.",
    "Über den Knopf „Site“ siehst du alle Sites nebeneinander. Sites mit Problemen stehen vorne und nennen den Grund. Antippen öffnet das Dashboard der Site.": "The “Site” button shows all sites side by side. Sites with problems come first and name the reason. Tap to open that site's dashboard.",
    "Alle verbundenen Clients mit Signal, Band, SSID und Access Point, daneben die LAN-Clients. Suchen, filtern und sortieren geht direkt in der Liste.": "All connected clients with signal, band, SSID and access point, plus the wired clients. Search, filter and sort right in the list.",
    "Der Verlauf eines Clients: an welchen Access Points er wann verbunden war und was dabei schiefging. Im Diagramm waagerecht ziehen zoomt in den Zeitraum.": "A client's history: which access points it was connected to when, and what went wrong. Drag horizontally in the chart to zoom into the time range.",
    "Geräte, deren Verbindung fehlgeschlagen ist und die jetzt nicht verbunden sind, mit der vermuteten Ursache.": "Devices whose connection failed and that are not connected now, with the likely cause.",
    "Alarme, Geräte- und Client-Events auf einer Zeitachse. So siehst du, was gleichzeitig passiert ist.": "Alarms, device and client events on one timeline, so you can see what happened at the same time.",
    "Jeder Access Point zeigt seine Funkmodule mit der Kanalauslastung nach Ursache, seine SSIDs und Clients und seinen Zustand im Zeitverlauf.": "Every access point shows its radios with channel utilization by cause, its SSIDs and clients, and its health over time.",
    "Switches zeigen jeden Port mit Status, VLAN, PoE und LLDP-Nachbar. Ein Port lässt sich für Details antippen.": "Switches show every port with status, VLAN, PoE and LLDP neighbor. Tap a port for details.",
    "PoE-Verbrauch und auffällige Ports aller Switches der Site: Link-Abbrüche, Halbduplex und Hinweise des Switches.": "PoE draw and conspicuous ports of all switches at the site: link drops, half duplex and switch notices.",
    "Das war die Tour. Im Demo-Modus kannst du jetzt alles selbst antippen. Unter Einstellungen → Demo & Tour startest du die Tour erneut oder verbindest dich mit Central.": "That was the tour. In demo mode you can now tap around yourself. Under Settings → Demo & tour you can restart the tour or connect to Central.",
    "Verbinde das Dashboard mit HPE Aruba Networking Central oder schau dir zuerst die Demo mit geführter Tour an.": "Connect the dashboard to HPE Aruba Networking Central or take a look at the demo with a guided tour first.",
    "Mit Central verbinden": "Connect to Central",
    "Demo mit Tour ansehen (ohne Central-Zugang)": "View demo with tour (no Central access)",
    "Der lokal aufgezeichnete Verlauf und die gemerkten Client-Namen dieser Site werden gelöscht. Daten in Central bleiben unberührt.": "The locally recorded history and remembered client names of this site will be deleted. Data in Central is not affected.",
    "Keine Verbindung zu Central": "No connection to Central",
    "Sites in Ordnung": "Sites ok",
    "mit Problemen": "with problems",
    "alle Switches": "all switches",
    "Switch-Ports mit Hinweis des Switches": "switch ports with a switch notice",
    "PoE und Ports": "PoE and ports",
    "Nachbar": "Neighbor",
    "Hinweis: Daten aus HPE Aruba Networking Central zum Zeitpunkt der Erstellung. Verbindungsfehler und Link-Abbrüche beziehen sich auf die letzten 24 Stunden.": "Note: data from HPE Aruba Networking Central at the time of creation. Connection errors and link drops refer to the last 24 hours.",
    "schlecht": "poor",
    "Verbindung fehlgeschlagen": "Connection failed",
    "Cluster ändern": "Change cluster",
    "Central-Cluster wählen": "Choose Central cluster",
    "Central API-Client": "Central API client",
    "Client-ID": "Client ID",
    "Client-Secret": "Client secret",
    "Client-ID und Client-Secret eines API-Clients aus HPE GreenLake (Personal API clients). Eine Leserolle genügt. Beides wird in der iOS-Keychain gespeichert.": "Client ID and client secret of an API client from HPE GreenLake (Personal API clients). A read-only role is enough. Both are stored in the iOS keychain.",
    "Topologie": "Topology",
    "Topologie ›": "Topology ›",
    "Weg ins Internet": "Path to the internet",
    "nicht erkannt": "not detected",
    "Mobilfunk": "Cellular",
    "Mesh": "Mesh",
    "Uplink-Art": "Uplink type",
    "Central zählt an dieser Site ein weiteres Gerät, ohne es zu benennen.": "Central counts one further device at this site without naming it.",
    "Uplink zu": "Uplink to",
    "Eigener Port": "Own port",
    "nicht verwaltet": "unmanaged",
    "Fremdgerät": "Third-party device",
    "aufklappen": "expand",
    "von dir festgelegt": "set by you",
    "Gateway der Site": "Gateway of the site",
    "von Central als Internetzugang gemeldet": "Reported by Central as internet access",
    "Access Point mit WLAN-Uplink": "Access point with Wi-Fi uplink",
    "Access Point mit Mobilfunk-Uplink": "Access point with cellular uplink",
    "Gegenstelle am Uplink-Port": "Neighbor on the uplink port",
    "Router oder Firewall, am Namen erkannt": "Router or firewall, recognized by name",
    "vermutet: einziges fremdes Gerät am Switch": "assumed: the only third-party device on the switch",
    "vermutet: einziges fremdes Gerät am Switch. Tippe das richtige Gerät an, um es festzulegen.": "assumed: the only third-party device on the switch. Tap the correct device to set it.",
    "Kein Uplink erkannt. Oben steht der Switch mit den meisten Verbindungen. Tippe das richtige Gerät an, um es festzulegen.": "No uplink detected. The switch with the most connections is shown at the top. Tap the correct device to set it.",
    "Kein Uplink erkannt.": "No uplink detected.",
    "Geräte bündeln": "Group devices",
    "Verbindung": "Link",
    "auffällig": "conspicuous",
    "gestört": "faulty",
    "zusätzlich": "additional",
    "Gerät antippen = Uplink und Details": "Tap a device = uplink and details",
    "Gerät öffnen ›": "Open device ›",
    "Geschwindigkeit": "Speed",
    "Hinweis von Central": "Notice from Central",
    "durch STP blockiert": "blocked by STP",
    "Uplink wieder automatisch erkennen": "Detect uplink automatically again",
    "Als Weg ins Internet festlegen": "Set as path to the internet",
    "Ohne erkannte Verbindung": "Without detected connection",
    "Offline-Geräte und Geräte ohne LLDP nimmt Central nicht in die Topologie auf.": "Central does not include offline devices and devices without LLDP in the topology.",
    "Quelle: Topologie von Central (LLDP, dort alle 5 Minuten aktualisiert), ergänzt um die Nachbarn der Switch-Ports.": "Source: Central topology (LLDP, updated there every 5 minutes), supplemented with the neighbors of the switch ports.",
    "Ports wurden nur für die ersten 12 Switches abgefragt.": "Ports were queried for the first 12 switches only.",
    "Central kennt an dieser Site keine Geräte.": "Central knows no devices at this site.",
    "Weitere Geräte dieser Site": "Further devices of this site",
    "Central zählt sie zur Site, führt sie aber nicht als Access Point, Switch oder Gateway.": "Central counts them for the site but does not list them as access point, switch or gateway.",
    "zurückgestellt": "deferred",
    "So hängen die Geräte der Site zusammen. Ein Gerät antippen zeigt seinen Uplink und den Weg ins Internet.": "This is how the devices of the site are connected. Tap a device to see its uplink and the path to the internet.",
    "Topologie wird geladen …": "Loading topology …",
    "Topologie nicht verfügbar.": "Topology not available.",
    "Uplink nicht erkannt": "Uplink not detected",
    "Insights": "Insights",
    "alle ›": "all ›",
    "Mögliche Ursache": "Possible cause",
    "Empfehlung": "Recommendation",
    "Betroffene Geräte": "Affected devices",
    "Central meldet hier zurzeit keine Insights.": "Central currently reports no insights here.",
    "Keine Insights für diesen Filter.": "No insights for this filter.",
    "Insights sind Hinweise, die Central selbst berechnet. Titel und Text kommen in Englisch von Central.": "Insights are findings calculated by Central itself.",
    "Central liefert zu diesem Insight keine weiteren Einzelheiten.": "Central provides no further details for this insight.",
    "Central führt diesen Insight nicht mehr": "Central no longer lists this insight",
    "ja": "yes",
    "nein": "no",
    "Technische Angaben": "Technical details",
    "Weitere Angaben": "Further details",
    "Port dort": "Port there",
    "Zusätzliche Verbindungen": "Additional links",
    "Auffällige Verbindungen": "Conspicuous links",
    "Central meldet an keinem Port, dass er Strom liefert.": "Central does not report any port as delivering power.",
    "laut AP": "per AP",
    "Access Points ohne PoE-Meldung": "Access points without PoE report",
    "Der Access Point meldet einen Verbrauch, der Switch an diesem Port aber keine PoE-Leistung. Das passt auch zu einem Netzteil oder PoE-Injector.": "The access point reports power draw, but the switch reports no PoE power on this port. A power supply or PoE injector would also explain this.",
    "Was Central zu PoE meldet": "What Central reports about PoE",
    "Status der Ports": "Port status",
    "Leistung je Port": "Power per port",
    "Verbrauch Switch": "Switch draw",
    "keine Angabe": "no information",
    "keine Einträge": "no entries",
    "PoE-Standard": "PoE standard",
    "Netzteil": "Power supply",
    "Access Point läuft am Netzteil": "Access point runs on a power supply",
    "PoE-Klasse aktiver Ports": "PoE class of active ports",
    "Alle Events ›": "All events ›",
    "Ports werden geladen …": "Loading ports …",
    "Ports nicht verfügbar": "Ports not available",
    "Keine Geräte an dieser Site.": "No devices at this site.",
    "Willkommen im Central-Dashboard! Die Übersicht zeigt den Zustand einer Site auf einen Blick: Alarme, Topologie, Geräte, Insights, Zeitleiste und Clients. Jede Kachel und jede Karte lässt sich antippen.": "Welcome to the Central Dashboard! The overview shows the state of a site at a glance: alarms, topology, devices, insights, timeline and clients. Every tile and card can be tapped.",
    "VLAN wählen …": "Choose VLAN …",
    "alle": "all",
    "VLAN unbekannt": "VLAN unknown",
    "nicht dabei": "not included",
    "angelegt": "configured",
    "durchgereicht": "passed through",
    "einseitig": "one side only",
    "ungleich": "mismatch",
    "Seiten passen nicht zusammen": "sides do not match",
    "führt es nicht": "does not carry it",
    "nicht sicher bekannt": "not known for certain",
    "VLAN fehlt auf einer Seite": "VLAN is missing on one side",
    "Einmal tagged, einmal untagged": "Tagged on one side, untagged on the other",
    "Switch-Port führt das VLAN nicht": "Switch port does not carry the VLAN",
    "auf dem Gateway angelegt": "configured on the gateway",
    "angelegt, aber an keinem Port": "configured, but not on any port",
    "An keinem Gerät gefunden.": "Not found on any device.",
    "Zu diesen Geräten nennt Central keine VLANs:": "Central provides no VLANs for these devices:",
    "Wird das WLAN zu einem Gateway getunnelt, muss der Switch-Port das VLAN nicht führen.": "If the WLAN is tunneled to a gateway, the switch port does not need to carry the VLAN.",
    "VLANs dieser Site": "VLANs of this site",
    "Ports untagged": "Untagged ports",
    "Verbindungspfad": "Connection path",
    "Letzter bekannter Pfad": "Last known path",
    "Derzeit nicht verbunden, zuletzt gesehen": "Currently not connected, last seen",
    "Derzeit nicht verbunden.": "Currently not connected.",
    "SSID unbekannt": "SSID unknown",
    "Band unbekannt": "Band unknown",
    "vermutet": "assumed",
    "Verbindung gestört": "Connection impaired",
    "Verbindung auffällig": "Connection needs attention",
    "Datenmenge": "Data volume",
    "Risiko": "Risk",
    "laut Central": "according to Central",
    "Zielländer": "Destination countries",
    "Anzahl Applikationen": "number of applications",
    "Keine Treffer.": "No matches.",
    "Eine Applikation kann in mehreren Kategorien zählen.": "An application can count in several categories.",
    "Suchen: Name, Kategorie …": "Search: name, category …",
    "auffälliges Risiko": "suspicious",
    "mittleres Risiko": "moderate risk",
    "geringes Risiko": "low risk",
    "nicht bewertet": "not evaluated",
    "Empfangen (RX)": "Received (RX)",
    "Gesendet (TX)": "Sent (TX)",
    "Qualität": "Experience",
    "Zuletzt genutzt": "Last used",
    "Hosting": "Hosting",
    "TLS-Version": "TLS version",
    "Zertifikat gültig bis": "Certificate valid until",
    "Central meldet für diesen Client keine Applikationen im Zeitraum.": "Central reports no applications for this client in this period.",
    "Central meldet in diesem Zeitraum keine Applikationen. Dafür muss auf den Access Points die Applikationserkennung (Application Visibility) aktiv sein.": "Central reports no applications in this period. This requires Application Visibility to be enabled on the access points.",
    "Welche Applikationen im Netz genutzt werden, mit Datenmenge, Kategorie und Risiko laut Central. Beim einzelnen Client gibt es dafür einen eigenen Reiter.": "Which applications are used on the network, with data volume, category and risk according to Central. Each client has its own tab for this.",
    "AirMatch-Optimierung": "AirMatch optimization",
    "Störung oder Rauschen": "Interference or noise",
    "Radar erkannt": "Radar detected",
    "Störung erkannt": "Interference detected",
    "Kanalbreite geändert": "Channel width changed",
    "Sendeleistung geändert": "Transmit power changed",
    "Kanalplan übernommen": "Channel plan applied",
    "Änderung": "Change",
    "Änderungen": "Changes",
    "Anlass": "Trigger",
    "Grund laut Central": "Reason per Central",
    "Ältester Eintrag, den Central liefert. Der Stand davor ist nicht bekannt.": "Oldest entry provided by Central. The state before it is unknown.",
    "Teilt Kanäle mit": "Shares channels with",
    "keinem eigenen Access Point": "none of your access points",
    "Balken antippen für Details": "Tap a bar for details",
    "Alle Funkmodule": "All radios",
    "nach Auslastung": "by utilization",
    "Funkmodule ab 50 %": "Radios at 50 % or more",
    "Teilen sich Kanäle": "Sharing channels",
    "Mittel je Band": "Average per band",
    "Je Funkmodul": "Per radio",
    "höchster Wert je Abschnitt · Zeile antippen = Access Point": "highest value per interval · tap a row = access point",
    "unter 50 %": "below 50 %",
    "ab 50 %": "50 % or more",
    "ab 70 %": "70 % or more",
    "Central liefert für diesen Zeitraum keinen Verlauf.": "Central provides no history for this period.",
    "Central meldet an dieser Site keine Funkmodule.": "Central reports no radios at this site.",
    "Access Points betroffen": "Access points affected",
    "Keine Änderungen an Kanal oder Sendeleistung in diesem Zeitraum.": "No changes to channel or transmit power in this period.",
    "Kanalauslastung im Verlauf": "Channel utilization over time",
    "Kanalplan der Site ›": "Channel plan of the site ›",
    "Alle Ereignisse": "All events",
    "Funkänderungen": "RF changes",
    "Wird noch geladen. Aktualisieren zeigt die Spur.": "Still loading. Refresh to show the lane.",
    "Der Kanalplan der Site: welcher Access Point auf welchen Kanälen sendet und wie voll sie sind. Daneben die Auslastung im Verlauf und die automatischen Änderungen durch AirMatch.": "The site's channel plan: which access point transmits on which channels and how busy they are. Next to it, utilization over time and the automatic changes made by AirMatch.",
    "Central liefert für die Access Points dieser Site keine AirMatch-Daten.": "Central provides no AirMatch data for this site's access points.",
    "Stand je Funkmodul": "State per radio",
    "rechts die letzte bekannte Änderung": "last known change on the right",
    "keine seit": "none since",
    "keine bekannt": "none known",
    "Letzte Änderung": "Last change",
    "In den Einträgen von AirMatch keine gefunden": "None found in the AirMatch entries",
    "AirMatch-Einträge": "AirMatch entries",
    "Ältester Eintrag": "Oldest entry",
    "Neuester Eintrag": "Newest entry",
    "Kanal laut AirMatch vom": "Channel per AirMatch, dated",
    "Leistung laut AirMatch vom": "Power per AirMatch, dated",
    "Von AirMatch berechnet": "Calculated by AirMatch",
    "Zu starkes Rauschen": "Too much noise",
    "Durch Konfiguration vorgegeben": "Set by configuration",
    "Übernommen": "Applied",
    "Central nennt nur den neuen Stand. Welcher Kanal davor lief, ist nicht bekannt, weil es keinen älteren Eintrag gibt.": "Central only gives the new state. The previous channel is unknown because there is no older entry.",
    "unverändert seit": "unchanged since",
    "Kanalplan übernommen. Welcher Kanal davor lief, ist nicht bekannt.": "Channel plan applied. The previous channel is unknown.",
    "Datenverkehr": "Traffic",
    "Central liefert für diesen Port keine Messwerte.": "Central provides no readings for this port.",
    "Was Central zum Port-Verlauf meldet": "What Central reports about the port history",
    "Fehler und verworfene Pakete": "Errors and dropped packets",
    "keine im Zeitraum": "none in this period",
    "Link und Ereignisse": "Link and events",
    "Verworfen": "Dropped",
    "CRC-Fehler": "CRC errors",
    "Zu kurze Frames": "Runts",
    "Zu lange Frames": "Giants",
    "Kollisionen": "Collisions",
    "Antwort ohne Messwerte": "Response without readings",
    "Antwort ohne Zeitreihe": "Response without time series",
    "Central liefert für diesen Port keine Messwerte. Gezeigt wird der Verkehr der WLAN-Clients am angeschlossenen Access Point": "Central provides no readings for this port. Shown is the traffic of the Wi-Fi clients on the connected access point",
    "Central liefert für diesen Port keine Messwerte. Gezeigt wird der Verkehr der LAN-Clients an diesem Port.": "Central provides no readings for this port. Shown is the traffic of the wired clients on this port.",
    "Central liefert für diesen Port keine Messwerte. Gemessen wird deshalb am anderen Ende der Leitung:": "Central provides no readings for this port. The other end of the cable is measured instead:",
    "Central hat für diesen Switch keine Messwerte je Port.": "Central has no per-port readings for this switch.",
    "Central hat für diesen Switch keine Messwerte je Port. Gemessen wird deshalb am anderen Ende der Leitung:": "Central has no per-port readings for this switch. The other end of the cable is measured instead:",
    "Central hat für diesen Switch keine Messwerte je Port. Gezeigt wird der Verkehr der WLAN-Clients am angeschlossenen Access Point": "Central has no per-port readings for this switch. Shown is the traffic of the Wi-Fi clients on the connected access point",
    "Central hat für diesen Switch keine Messwerte je Port. Gezeigt wird der Verkehr der LAN-Clients an diesem Port.": "Central has no per-port readings for this switch. Shown is the traffic of the wired clients on this port.",
    ". Gesendet und empfangen sind aus Sicht des Switches angegeben.": ". Sent and received are given from the switch's point of view.",
    "Kein Link": "No link",
    "nur Nullwerte": "only zero values",
    "Messwerte vorhanden": "readings available",
    "Central meldet keinen Link-Wechsel und der Port ist aktiv, daher durchgehend „Up“.": "Central reports no link change and the port is up, hence “Up” throughout.",
    "Central meldet seit dem Neustart des Switches keinen Link-Wechsel und der Port ist aktiv, daher durchgehend „Up“.": "Central reports no link change since the switch restarted and the port is up, hence “Up” throughout.",
    "Central meldet keinen Link-Wechsel und der Port ist inaktiv.": "Central reports no link change and the port is down.",
    "Central meldet seit dem Neustart des Switches keinen Link-Wechsel und der Port ist inaktiv.": "Central reports no link change since the switch restarted and the port is down.",
    "switches/…/interface-trends (ganzer Switch)": "switches/…/interface-trends (whole switch)",
    "switches/…/interface-trends (Site, Port, Zeitraum)": "switches/…/interface-trends (site, port, period)",
    "switches/…/interface-trends (Port, Zeitraum)": "switches/…/interface-trends (port, period)",
    "switches/…/interface-trends (Site, Port)": "switches/…/interface-trends (site, port)",
    "switches/…/interface-trends (andere Schreibweise, 24 h)": "switches/…/interface-trends (other notation, 24 h)",
    "Tenants": "Tenants",
    "Tenant:": "Tenant:",
    "Verwalten ›": "Manage ›",
    "+ Tenant hinzufügen": "+ Add tenant",
    "Tenant hinzufügen": "Add tenant",
    "Bearbeiten": "Edit",
    "Umbenennen": "Rename",
    "Entfernen": "Remove",
    "Cluster": "Cluster",
    "Tenant antippen = Dashboard dieses Tenants": "Tap a tenant = dashboard of this tenant",
    "Central-Konten speichern und wechseln": "Save and switch Central accounts",
    "Zugangsdaten, Site, Favoriten, Verlauf und Benachrichtigungen sind je Tenant getrennt und liegen nur auf diesem Gerät.": "Credentials, site, favorites, history and notifications are kept separately per tenant and stay on this device.",
    "Widgets: Trage als Widget-Parameter den Namen eines Tenants ein, damit das Widget immer dieses Konto zeigt. Zusammen mit dem Sites-Widget geht „sites, Name“. Ohne Parameter zeigt ein Widget den gewählten Tenant.": "Widgets: enter a tenant name as the widget parameter so the widget always shows this account. For the sites widget use “sites, name”. Without a parameter a widget shows the selected tenant.",
    "Gib dem neuen Tenant einen Namen. Danach fragt das Dashboard Cluster, Zugangsdaten und Site ab.": "Give the new tenant a name. The dashboard then asks for cluster, credentials and site.",
    "Name des neuen Tenants": "Name of the new tenant",
    "Name des bisherigen Tenants": "Name of the current tenant",
    "Bitte einen Namen eingeben.": "Please enter a name.",
    "Dieser Name ist für das Sites-Widget reserviert.": "This name is reserved for the sites widget.",
    "Diesen Namen gibt es schon.": "This name already exists.",
    "Tenant nicht hinzugefügt": "Tenant not added",
    "Tenant nicht gewechselt": "Tenant not switched",
    "Tenant entfernen?": "Remove tenant?",
    "Zugangsdaten, Verlauf und Favoriten dieses Tenants werden von diesem Gerät gelöscht. In Central ändert sich nichts.": "Credentials, history and favorites of this tenant are deleted from this device. Nothing changes in Central.",
    "Widgets, die diesen Tenant über seinen Namen zeigen, brauchen danach den neuen Namen als Parameter.": "Widgets that show this tenant by name then need the new name as their parameter.",
    "Bitte den Widget-Parameter prüfen.": "Please check the widget parameter.",
    "Keine Zugangsdaten eingegeben": "No credentials entered",
    "Kein Cluster gewählt": "No cluster selected",
    "Alle Mitglieder": "All members",
    "Port-Liste": "Port list",
    "Ganz zeigen": "Show all",
    "noch nicht geladen": "not loaded yet",
    "VLANs laden": "Load VLANs",
    "Suchen: Name, Modell, IP, MAC, Seriennummer …": "Search: name, model, IP, MAC, serial number …",
    "Liste zeigen": "Show list",
    "Kein Gerät gefunden.": "No device found.",
    "1 Treffer": "1 match",
    "Suche leeren": "Clear search",
    "Suchen …": "Search …",
    "Suchen": "Search",
    "Suche": "Search",
    "Wird gesucht …": "Searching …",
    "Findet Clients, Access Points, Switches, Gateways und Sites dieses Kontos: nach Name, MAC, IP, Seriennummer, Modell oder SSID.": "Finds clients, access points, switches, gateways and sites of this account: by name, MAC, IP, serial number, model or SSID.",
    "Bisher nur an dieser Site gesucht, die übrigen Sites werden geladen …": "Only this site searched so far, loading the other sites …",
    "Nicht vollständig geladen:": "Not fully loaded:",
    "Nichts gefunden.": "Nothing found.",
    "Weitere zeigen": "Show more",
    "Blau = andere Site. Antippen wechselt das Dashboard dorthin und öffnet den Treffer.": "Blue = another site. Tapping switches the dashboard there and opens the match.",
    "Name, MAC, IP, Seriennummer …": "Name, MAC, IP, serial number …",
    "Geändert seit": "Changed since",
    "Was hat sich geändert": "What has changed",
    "Als gesehen markieren": "Mark as seen",
    "Vergleich mit deinem letzten Besuch dieser Site": "Compared with your last visit to this site",
    "Keine Änderungen seit dem letzten Besuch.": "No changes since the last visit.",
    "Jetzt offline": "Now offline",
    "Nicht mehr an dieser Site": "No longer at this site",
    "Wieder online": "Back online",
    "Neue Geräte": "New devices",
    "Anderer Uplink": "Different uplink",
    "Andere Firmware": "Different firmware",
    "Neu gestartet": "Restarted",
    "Andere Seriennummer": "Different serial number",
    "Umbenannt": "Renamed",
    "bisher": "previously",
    "Andere Seriennummer bei gleichem Namen: Gerät getauscht oder bei einem Stack ein neuer Conductor.": "Different serial number with the same name: device replaced, or a new conductor in a stack.",
    "Der Vergleich beginnt neu, wenn das Dashboard mehr als 30 Minuten nicht offen war. Der Stand liegt nur auf diesem Gerät.": "The comparison restarts when the dashboard has not been open for more than 30 minutes. The data stays on this device only.",
    "Suche und Änderungen": "Search and changes",
    "Über „Suchen …“ oben findest du Clients, Geräte und Sites im ganzen Konto. Die Leiste „Geändert seit“ zeigt, was seit deinem letzten Besuch anders ist.": "“Search …” at the top finds clients, devices and sites across the whole account. The “Changed since” bar shows what is different since your last visit.",
    "Port-Authentifizierung ›": "Port authentication ›",
    "Port-Authentifizierung": "Port authentication",
    "802.1X und MAC-Auth": "802.1X and MAC-Auth",
    "Nur 802.1X": "802.1X only",
    "Nur MAC-Auth": "MAC-Auth only",
    "Nur Web-Auth": "Web-Auth only",
    "ohne": "none",
    "Ohne Authentifizierung": "No authentication",
    "Nicht sicher bekannt": "Not known for certain",
    "Uplinks und Switch-Verbindungen": "Uplinks and switch links",
    "Port verweist auf ein Profil, das nicht lesbar ist.": "The port refers to a profile that can't be read.",
    "In Central ist nichts hinterlegt.": "Nothing is stored in Central.",
    "Methode": "Method",
    "Server 802.1X": "802.1X server",
    "Server MAC-Auth": "MAC-Auth server",
    "Client-Limit": "Client limit",
    "Port-Profil": "Port profile",
    "AAA-Profil": "AAA profile",
    "Art": "Type",
    "Uplink oder Switch-Verbindung": "Uplink or switch link",
    "Port öffnen ›": "Open port ›",
    "Die Angaben stammen aus der Konfiguration in Central. Garantiert sind sie nur bei Switches, die im neuen Central konfiguriert sind.": "This data comes from the configuration in Central. It is only guaranteed for switches configured in the new Central.",
    "Laden abgebrochen:": "Loading stopped:",
    "Nur aktive Ports": "Active ports only",
    "Alle Switches zeigen": "Show all switches",
    "Keine Ports dieser Art.": "No ports of this kind.",
    "im neuen Central konfiguriert": "configured in the new Central",
    "nicht im neuen Central konfiguriert": "not configured in the new Central",
    "Konfigurationsweg unbekannt": "configuration method unknown",
    "Konfiguration nicht abrufbar:": "Configuration not available:",
    "Central hat für diesen Switch keine Port-Konfiguration hinterlegt.": "Central has no port configuration stored for this switch.",
    "Keine Ports bekannt.": "No ports known.",
    "ohne, inaktiv": "none, inactive",
    "ohne, aktiv": "none, active",
    "Uplink ohne": "uplink without",
    "Das API-Konto darf die Konfiguration nicht lesen (403).": "The API account may not read the configuration (403).",
    "PoE & auffällige Ports": "PoE & conspicuous ports",
    "Dieser Port fehlt in der Port-Konfiguration von Central.": "This port is missing from the port configuration in Central.",
    "Die Beschreibung nennt eine Authentifizierung, die Port-Konfiguration in Central nicht.": "The description mentions authentication, the port configuration in Central doesn't.",
    "Central ordnet dem Port kein Port-Profil zu, andere Angaben passen aber zu einem.": "Central assigns no port profile to this port, but other details match one.",
    "Vermutetes Port-Profil": "Presumed port profile",
    "Interface-Profil": "Interface profile",
    "Beschreibung am Switch": "Description on the switch",
    "In Central hinterlegt": "Stored in Central",
    "Port nicht eingetragen": "Port not listed",
    "Authentifizierung am Port ausdrücklich aus": "Authentication explicitly off on the port",
    "Port eingetragen, ohne Angabe zur Authentifizierung": "Port listed, without any authentication setting",
    "Felder:": "Fields:",
    "Switch antippen = große Ansicht": "Tap a switch = large view",
    "Rohangaben aus Central": "Raw data from Central",
    "Vergleichsport": "Comparison port",
    "nur dort": "only there",
    "nur hier": "only here",
    "Der Port hat eigene Einstellungen, darin ist weder 802.1X noch MAC-Auth eingeschaltet.": "The port has its own settings, with neither 802.1X nor MAC-Auth turned on.",
    "Port verweist auf ein Profil oder einen Schalter, der nicht lesbar ist.": "The port refers to a profile or setting that can't be read.",
    "Weicht ab vom Port-Profil": "Deviates from port profile",
    "weicht ab von": "deviates from",
    "Vorbereitet, nicht eingeschaltet": "Prepared, not turned on",
    "vorbereitet, nicht eingeschaltet": "prepared, not turned on",
    "nicht eingeschaltet": "not turned on",
    "Server sind eingetragen, aber weder 802.1X noch MAC-Auth ist eingeschaltet.": "Servers are set, but neither 802.1X nor MAC-Auth is turned on.",
    "laut Konfiguration in Central": "per configuration in Central",
    "Port-Konfiguration nicht abrufbar.": "Port configuration not available.",
    "Keine Port-Konfiguration vorhanden.": "No port configuration found.",
    "802.1X + MAC": "802.1X + MAC",
    "nur 802.1X": "802.1X only",
    "nur MAC": "MAC only",
    "vorbereitet": "prepared",
    "unklar": "unclear",
    "aktiv offen": "active open",
    "Gesamt": "Total",
    "Vorbereitet, aber nicht eingeschaltet": "Prepared, but not turned on",
    "Aktive Ports ohne Authentifizierung": "Active ports without authentication",
    "Angeschlossen": "Connected device",
    "Servergruppe": "Server group",
    "An diesen Ports ist die Authentifizierung fast fertig eingerichtet. Es fehlt das Einschalten von 802.1X oder MAC-Auth, ein angeschlossenes Gerät muss sich deshalb nicht anmelden.": "Authentication is almost fully set up on these ports. Only turning on 802.1X or MAC-Auth is missing, so a connected device does not have to authenticate.",
    "weitere, siehe Ansicht „Port-Authentifizierung“": "more, see the “Port authentication” view",
    "Nicht im neuen Central konfiguriert, Angaben nicht garantiert:": "Not configured in the new Central, data not guaranteed:",
    "Nicht enthalten, weil die Konfiguration nicht vorlag:": "Not included because the configuration was not available:",
    "weitere Switches, in der Ansicht „Port-Authentifizierung“ nachladbar": "more switches, can be loaded in the “Port authentication” view",
    "aktive Ports: Authentifizierung vorbereitet, aber nicht eingeschaltet": "active ports: authentication prepared, but not turned on",
    "aktive Ports ohne Authentifizierung": "active ports without authentication",
    "von Central verwaltet": "managed by Central",
    "nicht verwaltet (fremd)": "not managed (third-party)",
    "fremd": "third-party",
    "Von Central verwaltet": "Managed by Central",
    "Nicht von Central verwaltet (fremd)": "Not managed by Central (third-party)",
    "offen / aktiv": "open / active",
    "Offene Ports": "Open ports",
    "Ports und PoE sind nur für die ersten 20 Switches abgefragt, bei den übrigen steht „–“.": "Ports and PoE are queried for the first 20 switches only, the others show “–”.",
    "Portnummern": "Port numbers",
    "aktiven Ports": "active ports",
    "Stack-Verbindung": "Stack link",
    "Verbindungen im Stack (VSF)": "Links within the stack (VSF)",
    "Verbindung zwischen Stack-Mitgliedern (VSF)": "Link between stack members (VSF)",
    "Meldung in Central:": "Message in Central:",
    "Die Spalten bis „aktiv offen“ zählen normale Ports. „Uplinks“ sind Ports in Richtung Core oder Internet, „Switch-Links“ alle übrigen Verbindungen zu Switches, beim Core also vor allem die zu den Access-Switches. „Vorbereitet“ heißt: Server sind eingetragen, aber weder 802.1X noch MAC-Auth ist eingeschaltet. „Aktiv offen“ zählt aktive Ports, die vorbereitet oder ohne sind.": "The columns up to “active open” count normal ports. “Uplinks” are ports towards the core or the internet, “Switch links” are all other links to switches, at the core mainly those to the access switches. “Prepared” means servers are set, but neither 802.1X nor MAC-Auth is turned on. “Active open” counts active ports that are prepared or have none.",
    "Uplinks und Switch-Links mit eingeschalteter Authentifizierung:": "Uplinks and switch links with authentication turned on:",
    "Uplinks und Switch-Links": "Uplinks and switch links",
    "Switch-Links": "Switch links",
    "Switch-Link": "Switch link",
    "Wohin die gezählten Ports führen. Eine Verbindung steht hier, wenn Central den Port als Uplink führt oder die Gegenstelle bekannt ist. Ungenutzte Uplink-Ports fehlen deshalb.": "Where the counted ports lead. A link is listed if Central marks the port as uplink or the neighbor is known. Unused uplink ports are therefore missing.",
    "Gegenstelle": "Neighbor",
    "Das Kapitel „Port-Authentifizierung“ lohnt sich nur, wenn der Kunde 802.1X oder MAC-Auth (NAC) nutzt.": "The “Port authentication” chapter is only useful if the customer uses 802.1X or MAC-Auth (NAC).",
    "Verbindung zu einem anderen Switch": "Link to another switch",
    "Uplink oder Switch-Link": "uplink or switch link",
    "NAC aktiv": "NAC active",
    "NAC nicht aktiv": "NAC not active",
    "Ports zu anderen Switches": "Ports to other switches",
    "Verbunden mit": "Connected to",
    "„Nur eine Methode“ heißt: Am Port ist nur 802.1X, nur MAC-Auth oder nur Web-Auth eingeschaltet.": "“One method only” means that only 802.1X, only MAC-Auth or only web auth is turned on at the port.",
    "nur eine Methode": "one method only",
    "Aktive Ports zu anderen Switches": "Active ports to other switches",
    "„NAC aktiv“ heißt: Am Port sind 802.1X und MAC-Auth eingeschaltet. Gezählt sind alle Ports des Switches, auch die zu anderen Switches.": "“NAC active” means that 802.1X and MAC-Auth are both turned on at the port. All ports of the switch are counted, including those to other switches.",
    "Bitte beachten: Ports zu anderen Switches erscheinen in der letzten Spalte nur, wenn Central die Gegenstelle erkennt. Nicht erkannte oder gerade inaktive Uplink-Ports, meist die letzten Ports eines Switches, fehlen dort. Prüfe sie bitte zusätzlich von Hand.": "Please note: ports to other switches only appear in the last column if Central recognises the neighbor. Unrecognised or currently inactive uplink ports, usually the last ports of a switch, are missing there. Please check them manually as well.",
    "Ebenfalls mitgezählt sind weitere Uplink-Ports, zum Beispiel zu Gateway oder Firewall:": "Also counted are other uplink ports, for example to a gateway or firewall:",
    "In „NAC nicht aktiv“ enthalten sind Ports, die Stack-Mitglieder untereinander verbinden (VSF):": "“NAC not active” includes ports that connect stack members to each other (VSF):",
    "Je Switch zusammengefasst, die meisten offenen Ports zuerst. Uplinks und aktive Ports zu anderen Switches sind hier nicht aufgeführt. Einzelheiten zu jedem Port zeigt die Ansicht „Port-Authentifizierung“.": "Summarised per switch, most open ports first. Uplinks and active ports to other switches are not listed here. The “Port authentication” view shows the details of each port.",
    "davon aktive Ports zu anderen Switches": "of which active ports to other switches",
    "aktive Ports ohne Authentifizierung (ohne Uplinks)": "active ports without authentication (excluding uplinks)",
    "Port oben": "Upper port",
    "Eingerückte Geräte hängen am Gerät darüber. „Port oben“ ist der Port an diesem oberen Gerät.": "Indented devices are connected to the device above. “Upper port” is the port on that device.",
    "nicht verwaltetes Gerät": "unmanaged device",
    "nicht verwaltete Geräte": "unmanaged devices",
    "Update fehlgeschlagen": "Update failed",
    "Fehlerbehebung": "Bug fix",
    "Update empfohlen": "Update recommended",
    "Verbesserung": "Enhancement",
    "Update läuft": "Update in progress",
    "Firmware aktuell": "Firmware up to date",
    "keine Empfehlungen abrufbar": "no recommendations available",
    "keine Updates empfohlen": "no updates recommended",
    "Das API-Konto darf die Firmware-Angaben nicht lesen (403).": "The API account is not allowed to read the firmware details (403).",
    "empfohlen:": "recommended:",
    "Welche Funktionen ein CX-Modell mit welcher Version unterstützt. Modell und Version dort auswählen.": "Which features a CX model supports with which version. Select model and version there.",
    "zuletzt aktualisiert am": "last updated on",
    "Keine Geräte für diesen Filter.": "No devices for this filter.",
    "Angezeigt sind die installierten Versionen dieser Site.": "Showing the installed versions of this site.",
    "Empfehlung und Grund kommen von Central. „Aktuell“ heißt, dass Central keine neuere Version empfiehlt. Stacks zählen als ein Gerät.": "Recommendation and reason come from Central. “Up to date” means that Central doesn't recommend a newer version. Stacks count as one device.",
    "Firmware-Updates": "Firmware updates",
    "Zustandsbericht": "Status report",
    "Security-Bericht": "Security report",
    "An keinem Switch-Port ist 802.1X oder MAC-Auth eingerichtet. Angeschlossene Geräte müssen sich nicht anmelden.": "No switch port has 802.1X or MAC auth set up. Connected devices don't have to authenticate.",
    "Installiert": "Installed",
    "Empfohlen": "Recommended",
    "Updates empfohlen": "updates recommended",
    "Sicherheits-Updates": "Security updates",
    "Empfehlungen waren bei Central nicht abrufbar, angezeigt sind nur die installierten Versionen.": "Recommendations could not be fetched from Central, only the installed versions are shown.",
    "Central empfiehlt für kein Gerät ein Update aus Sicherheitsgründen.": "Central doesn't recommend an update for security reasons for any device.",
    "Für diese Geräte empfiehlt Central ein Update aus Sicherheitsgründen. Einzelne Schwachstellen (CVE) nennt die Schnittstelle nicht, sie stehen in den Release Notes und Sicherheitshinweisen von HPE.": "Central recommends an update for these devices for security reasons. The API doesn't name individual vulnerabilities (CVE), they are listed in HPE's release notes and security advisories.",
    "Gerät mit empfohlenem Sicherheits-Update": "device with a recommended security update",
    "Geräte mit empfohlenem Sicherheits-Update": "devices with a recommended security update",
    "Gerät mit fehlgeschlagenem Firmware-Update": "device with a failed firmware update",
    "Geräte mit fehlgeschlagenem Firmware-Update": "devices with a failed firmware update",
    "Suche schließen": "Close search",
    "Nur Central": "Central only",
    "Einzeln zeigen": "Show individually",
    "Fehlt es in der Grafik, blende die fremden Geräte ein.": "If it is missing from the map, show the third-party devices.",
    "letzter Versuch fehlgeschlagen": "last attempt failed",
    "Empfehlung und Grund kommen von Central. „Aktuell“ heißt, dass Central keine neuere Version empfiehlt. Stacks zählen als ein Gerät. Ein fehlgeschlagenes Update zählt nur, solange die empfohlene Version noch aussteht.": "Recommendation and reason come from Central. “Up to date” means that Central doesn't recommend a newer version. Stacks count as one device. A failed update only counts while the recommended version is still outstanding.",
    "Weitere Angaben aus Central": "Further details from Central",
    "Central nennt keine weiteren Angaben.": "Central returns no further details.",
    "Mobilfunkwerte wie Signal und Betreiber sind in der Schnittstelle von Central bisher nicht beschrieben.": "Cellular values such as signal and carrier are not documented in the Central API so far.",
    "In Central eingerichtet": "Provisioned in Central",
    "Gerätefunktion": "Device function",
    "Teilenummer": "Part number",
    "Betriebsart": "Deployment",
    "IPv6-Adresse": "IPv6 address",
    "5G Bridge": "5G bridge",
    "5G Bridges": "5G bridges",
    "Bridges": "Bridges",
    "Status unbekannt": "Status unknown",
    "von Central nicht gemeldet": "not reported by Central",
    "Weitere Geräte": "Other devices",
    "Art unbekannt": "Type unknown",
    "Mehr Angaben freischalten": "Unlock more details",
    "Auslastung und einzelne Abonnements kommen aus HPE GreenLake. Der API-Client braucht dort Leserechte für „Devices and Subscription Service“.": "Usage and individual subscriptions come from HPE GreenLake. The API client needs read permission for “Devices and Subscription Service” there.",
    "Meldung:": "Message:",
    "Subscriptions nicht verfügbar.": "Subscriptions not available.",
    "Ablauf in den nächsten 12 Monaten": "Expiry over the next 12 months",
    "Laufen in 12 Monaten ab": "Expiring within 12 months",
    "Ablauf je Monat": "Expiry per month",
    "In den nächsten 12 Monaten läuft nichts ab.": "Nothing expires in the next 12 months.",
    "ohne Ablauf": "no expiry",
    "noch nicht gestartet": "not started yet",
    "nächster Ablauf": "next expiry",
    "kein aktives Abonnement": "no active subscription",
    "Testlizenz": "Trial",
    "Aktuelle": "Current",
    "Neue Abfrage fehlgeschlagen, gezeigt wird der letzte Stand.": "The latest query failed; showing the last known state.",
    "Daten aus HPE GreenLake für den ganzen Arbeitsbereich, nicht nur für diese Site. Hinweise erscheinen auf der Übersicht, wenn Lizenzen in 90 Tagen ablaufen oder in den letzten 90 Tagen abgelaufen sind. Geprüft wird höchstens alle 6 Stunden.": "Data from HPE GreenLake for the entire workspace, not just this site. Notices appear on the overview when licenses expire within 90 days or expired in the last 90 days. Checked at most every 6 hours.",
    "Fehler nach Art ›": "Errors by type ›",
    "keine Fehler · 24 h": "no errors · 24 h",
    "Alarme, Geräte- und Client-Events auf einer Zeitachse, erreichbar über die Kachel „Events“. So siehst du, was gleichzeitig passiert ist.": "Alarms, device and client events on one timeline, available from the “Events” tile, so you can see what happened at the same time.",
    "Events dieses Ausschnitts werden geladen …": "Loading the events of this period …",
    "Events dieses Ausschnitts nicht verfügbar.": "Events of this period not available.",
    "In diesem Ausschnitt gibt es mehr als 1.000 Events. Die Liste zeigt die neuesten. Wähle einen kürzeren Zeitraum, um alle zu sehen.": "This period has more than 1,000 events. The list shows the newest. Select a shorter period to see all of them.",
    "Die Balken zählen alle Client-Events. Die Liste zeigt die neuesten 1.000. Ziehe im Diagramm über einen Zeitraum, um dessen Events zu laden.": "The bars count all client events. The list shows the newest 1,000. Drag across a period in the chart to load its events.",
    "Client-Events des ganzen Zeitraums werden gezählt …": "Counting client events for the whole period …",
    "Mögliche betroffene Clients suchen": "Find possibly affected clients",
    "Clients werden gesucht …": "Searching for clients …",
    "Suche nicht möglich:": "Search not possible:",
    "Alarm nicht mehr in der Liste": "Alarm is no longer in the list",
    "Mögliche betroffene Clients": "Possibly affected clients",
    "Roaming-Events": "Roaming events",
    "DHCP-Events": "DHCP events",
    "DNS-Events": "DNS events",
    "Anmelde-Events": "Authentication events",
    "Verbindungs-Events": "Connection events",
    "Roaming-Events mit Fehler": "Failed roaming events",
    "DHCP-Events mit Fehler": "Failed DHCP events",
    "DNS-Events mit Fehler": "Failed DNS events",
    "Anmelde-Events mit Fehler": "Failed authentication events",
    "Verbindungs-Events mit Fehler": "Failed connection events",
    "Client-Fehler": "Client errors",
    "Keine passenden Client-Events in diesem Zeitraum.": "No matching client events in this period.",
    "Central nennt die betroffenen Clients nicht.": "Central does not name the affected clients.",
    "Die Liste zeigt, wer zu dieser Zeit passende Events hatte.": "The list shows who had matching events at that time.",
    "Die SSID ließ sich nicht prüfen, die Events nennen keine.": "The SSID could not be checked because the events do not name one.",
    "Es gibt mehr Events, als geladen wurden.": "There are more events than were loaded.",
    "Der Security-Bericht enthält zusätzlich Sicherheits-Updates und Port-Authentifizierung. Vorher fragt das Dashboard nach bekannten Themen.": "The security report also covers security updates and port authentication. Before that, the dashboard asks about known topics.",
    "iCloud ist für Scriptable nicht verfügbar. Die Antworten liegen nur auf diesem Gerät.": "iCloud is not available to Scriptable. The answers are stored on this device only.",
    "Antworten von einem anderen Gerät sind noch nicht aus iCloud geladen. Bitte gleich noch einmal öffnen.": "Answers from another device have not been downloaded from iCloud yet. Please open this again in a moment.",
    "Gespeichert in iCloud, im Scriptable-Ordner „Central Dashboard“. Deine anderen Geräte übernehmen die Antworten von dort.": "Stored in iCloud, in the Scriptable folder “Central Dashboard”. Your other devices pick up the answers from there.",
    "Sicherheits-Update empfohlen:": "Security update recommended:",
    "Version": "version",
    "inaktive Ports: Authentifizierung vorbereitet, aber nicht eingeschaltet": "inactive ports: authentication prepared but not enabled",
    "Port-Authentifizierung ist an keinem Switch eingerichtet": "Port authentication is not set up on any switch",
    "Seitdem erneut offline": "Offline again since then",
    "Seitdem weiter gestiegen": "Increased further since then",
    "Neue empfohlene Version": "New recommended version",
    "seitdem dazugekommen": "added since then",
    "Bitte den Bericht neu starten.": "Please start the report again.",
    "Die Site wurde inzwischen gewechselt.": "The site has been changed in the meantime.",
    "Bekannt": "Known",
    "Review am": "review on",
    "Review fällig seit": "Review due since",
    "Bisheriger Kommentar:": "Previous comment:",
    "Punkt": "item",
    "davon bekannt:": "already known:",
    "Bereits bekannt": "Already known",
    "Themen vor dem Bericht": "Topics before the report",
    "Themen für den Bericht werden gesammelt …": "Collecting topics for the report …",
    "Gespeichert": "Saved",
    "Bekannte Themen": "Known topics",
    "Kommentare und Review-Daten für die Berichte": "Comments and review dates for the reports",
    "ohne Kommentar": "no comment",
    "ändern": "change",
    "Behalten": "Keep",
    "Kommentar, z. B. Update ist für das nächste Wartungsfenster geplant": "Comment, e.g. update is planned for the next maintenance window",
    "1 Jahr": "1 year",
    "1 Monat": "1 month",
    "3 Monate": "3 months",
    "6 Monate": "6 months",
    "Kommentar von eben": "Previous entry",
    "Einen Moment …": "One moment …",
    "Diese Themen gelten bis zum Review-Datum als bekannt. Ihr Kommentar steht in jedem neuen Bericht dieser Site.": "These topics count as known until their review date. Their comment appears in every new report for this site.",
    "Review fällig": "Review due",
    "Noch keine bekannten Themen. Beim Erstellen eines Security-Berichts fragt das Dashboard danach.": "No known topics yet. The dashboard asks about them when you create a security report.",
    "Welche Themen sind dir schon bewusst? Bekannte Themen bekommen einen Kommentar und ein Review-Datum. Bis dahin steht der Kommentar in jedem neuen Bericht, ohne dass du erneut gefragt wirst.": "Which topics are you already aware of? Known topics get a comment and a review date. Until then the comment appears in every new report without asking you again.",
    "Weitere Punkte im Bericht": "Other points in the report",
    "Schon bekannt": "Already known",
    "keine Antwort nötig": "no answer needed",
    "Security-Bericht erstellen": "Create security report"
  },
  rx: [
    ["^Alle (\\d+) zeigen$","","Show all $1"],
    ["^(\\d+) bekannt$","","$1 known"],
    ["^(\\d+) behalten$","","$1 kept"],
    ["^Central nennt 1 betroffenen Client, aber nicht welche\\.$","","Central reports 1 affected client but not which one."],
    ["^Central nennt (\\d+) betroffene Clients, aber nicht welche\\.$","","Central reports $1 affected clients but not which ones."],
    ["^mind\\. ([\\d.,]+) Fehler · 24 h$","","at least $1 errors · 24 h"],
    ["^1 Fehler · 24 h$","","1 error · 24 h"],
    ["^([\\d.,]+) Fehler · 24 h$","","$1 errors · 24 h"],
    ["^(.+): 1 Lizenz läuft in (\\d+) Tagen ab$","","$1: 1 license expires in $2 days"],
    ["^(.+): 1 Lizenz läuft in 1 Tag ab$","","$1: 1 license expires in 1 day"],
    ["^(.+): 1 Lizenz ist abgelaufen, zuletzt vor (\\d+) Tag(?:en)?$","","$1: 1 license expired $2 days ago"],
    ["^1 Subscription läuft im Monat (\\S+) ab$","","1 subscription expires in $1"],
    ["^(.+): (\\d+) Lizenz(?:en)? (?:laufen|läuft) in (\\d+) Tagen ab$","","$1: $2 licenses expire in $3 days"],
    ["^(.+): (\\d+) Lizenz(?:en)? (?:laufen|läuft) in 1 Tag ab$","","$1: $2 licenses expire in 1 day"],
    ["^(.+): (\\d+) Lizenz(?:en)? (?:sind|ist) abgelaufen, zuletzt vor (\\d+) Tag(?:en)?$","","$1: $2 licenses expired, most recently $3 days ago"],
    ["^(\\d+) Subscriptions? (?:laufen|läuft) im Monat (\\S+) ab$","","$1 subscriptions expire in $2"],
    ["^· \\+(\\d+) weitere$","","· +$1 more"],
    ["^(\\d+) aktives Abonnement$","","$1 active subscription"],
    ["^([\\d.,]+) Lizenz$","","$1 license"],
    ["^([\\d.,]+) Lizenzen$","","$1 licenses"],
    ["^([\\d.,]+) frei$","","$1 free"],
    ["^([\\d.,]+) Sonstige$","","$1 other"],
    ["^GreenLake-API (.*)\\(keine Leserechte\\?\\)$","","GreenLake API $1(no read permission?)"],
    ["^(\\d+) ohne Status$","","$1 without status"],
    ["^5G Bridges \\((\\d+)\\)$","","5G bridges ($1)"],
    ["^Auch fremde \\((\\d+)\\)$","","Third-party too ($1)"],
    ["^1 Firmware-Update$","","1 firmware update"],
    ["^(\\d+) Firmware-Updates$","","$1 firmware updates"],
    ["^(\\d+) fehlgeschlagen$","","$1 failed"],
    ["^1 Update läuft$","","1 update in progress"],
    ["^(\\d+) Updates laufen$","","$1 updates in progress"],
    ["^1 Update empfohlen$","","1 update recommended"],
    ["^(\\d+) Updates empfohlen$","","$1 updates recommended"],
    ["^Firmware-Empfehlungen nicht abrufbar: (.*)$","","Firmware recommendations not available: $1"],
    ["^(\\d+) von (\\d+) Switches geladen$","","$1 of $2 switches loaded"],
    ["^Konfiguration vom (.*)$","","Configuration as of $1"],
    ["^Weitere Switches laden \\((\\d+)\\)$","","Load more switches ($1)"],
    ["^([\\d.,]+) aktiv$","","$1 active"],
    ["^\\+ (\\d+) weitere Chassis$","","+ $1 more chassis"],
    ["^über alle (\\d+) Sites$","","across all $1 sites"],
    ["^Nur die ersten (\\d+) Treffer\\. Ein genauerer Suchtext hilft\\.$","","Only the first $1 matches. A more precise search helps."],
    ["^(\\d+) nicht mehr da$","","$1 gone"],
    ["^(\\d+) wieder online$","","$1 back online"],
    ["^(\\d+) neu$","","$1 new"],
    ["^(\\d+)× Neustart$","","$1× restart"],
    ["^(\\d+)× Seriennummer$","","$1× serial number"],
    ["^seit (\\d\\d.+)$","","since $1"],
    ["^Ports nicht verfügbar: Central liefert zu diesem Switch keine Ports \\(404\\)\\. Geprüfte Kennungen: (\\d+)$","","Ports not available: Central returns no ports for this switch (404). Identifiers checked: $1"],
    ["^Alle (\\d+) Treffer zeigen$","","Show all $1 matches"],
    ["^(\\d+) Treffer( · )?$","","$1 matches$2"],
    ["^Central nimmt gerade keine weiteren Aufrufe an \\(429\\), neuer Versuch in (\\d+) s$","","Central is not accepting more calls right now (429), next try in $1 s"],
    ["^Central bremst gerade\\. Fehlendes wird in (\\d+) s nachgeladen\\.$","","Central is throttling. Missing data will be loaded in $1 s."],
    ["^(\\d+) von (\\d+) aktiv$","","$1 of $2 active"],
    ["^Tenant „(.+)“ nicht gefunden$","","Tenant “$1” not found"],
    ["^zuletzt abgerufen (.+)$","","last fetched §$1§"],
    ["^K (\\d+)$","","Ch $1"],
    ["^führt VLAN (\\d+)$","","carries VLAN $1"],
    ["^(.+) sendet (.+) · (.+)$","","$1 broadcasts $2 · $3"],
    ["^(.+ ↔ .+) · fehlt auf (.+)$","","$1 · missing on $2"],
    ["^Alle (\\d+) (Insights|Switches) ›$","","All $1 $2 ›"],
    ["^([\\d.,]+) offen$","","$1 open"],
    ["^alle (\\d+) ›$","","all $1 ›"],
    ["^Diese Site \\((\\d+)\\)$","","This site ($1)"],
    ["^Alle Sites \\((\\d+)\\)$","","All sites ($1)"],
    ["^(\\d+) weitere Zeilen$","","$1 more rows"],
    ["^Internet über (.+)$","","Internet via $1"],
    ["^(\\d+) fremde$","","$1 third-party"],
    ["^(\\d+) Geräte? ohne erkannte Verbindung$","","$1 devices without detected connection"],
    ["^1 Alarm · 7 Tage$","","1 alarm · 7 days"],
    ["^über (.+)$","","via $1"],
    ["^dort (.+)$","","there $1"],
    ["^(\\d+) weitere$","","$1 more"],
    ["^(\\d+) Geräte? · (\\d+) Verbindung(?:en)?$","","$1 devices · $2 links"],
    ["^Uplink-Port (.+), Gegenstelle meldet kein LLDP$","","Uplink port $1, neighbor reports no LLDP"],
    ["^(.*) → Internet \\(vermutet\\)$","","$1 → Internet (assumed)"],
    ["^Central zählt an dieser Site (\\d+) weitere Geräte, ohne sie zu benennen\\.$","","Central counts $1 further devices at this site without naming them."],
    ["^Die Topologie von Central ist nicht verfügbar(.*)\\. Gezeigt werden die LLDP-Nachbarn der Switch-Ports\\.$","","The Central topology is not available$1. Shown are the LLDP neighbors of the switch ports."],
    ["^Central zählt sie zur Site, führt sie aber nicht als Access Point, Switch oder Gateway\\. Die Gateway-Liste war nicht abrufbar: (.*)$","","Central counts them for the site but does not list them as access point, switch or gateway. The gateway list could not be loaded: $1"],
    ["^Central zählt an dieser Site mehr Geräte, als es unter Access Points, Switches und Gateways nennt\\. Das Inventar liefert dazu keinen Namen\\.(.*)$","","Central counts more devices at this site than it lists under access points, switches and gateways. The inventory returns no name for them.$1"],
    ["^(.*?)(\\d+) weiteres Gerät$","","$1$2 other device"],
    ["^((?:\\d+ (?:APs?|Switch(?:es)?|Gateways?), )+)(\\d+) weitere Geräte$","","$1$2 other devices"],
    ["^1 Gerät$","","1 device"],
    ["^([\\d.,]+) Geräte$","","$1 devices"],
    ["^([\\d.,]+) mit Problemen$","","$1 with problems"],
    ["^([\\d.,]+) mit Hinweis$","","$1 with notice"],
    ["^Auffällig \\((\\d+)\\)$","","Conspicuous ($1)"],
    ["^Alle Client-Events \\(([\\d.,]+)\\)$","","All client events ($1)"],
    ["^Verbindungsfehler \\((\\d+)\\)$","","Connection errors ($1)"],
    ["^Alle (\\d+) Sites ›$","","All $1 sites ›"],
    ["^Zustand (schlecht|mittel): (.+)$","","Health §$1§: $2"],
    ["^(\\d+) kritische Alarme$","","$1 critical alarms"],
    ["^WLAN \\((\\d+)\\)$","","Wi-Fi ($1)"],
    ["^nativ (.+)$","","native $1"],
    ["^Klasse (.+)$","","Class $1"],
    ["^Mitglied (.+)$","","Member $1"],
    ["^Laufzeit (.+)$","","Uptime $1"],
    ["^Ports nicht verfügbar: (.*)$","","Ports not available: $1"],
    ["^letzte 24 h · neueste 1\\.000 Events$","","last 24 h · newest 1,000 events"],
    ["^Central liefert höchstens 1\\.000 Events je Abfrage\\. Sie reichen hier zurück bis (.+)\\.$","","Central returns at most 1,000 events per query. Here they go back to $1."],
    ["^Teilweise nicht geladen: (.*)$","","Partly not loaded: $1"],
    ["^Link-Abbrüche stammen aus den Switch-Events der letzten 24 h\\. Port antippen zeigt den Verlauf\\. Es wurden nur die Ports der ersten (\\d+) Switches geladen\\.$","","Link drops come from the switch events of the last 24 h. Tap a port for its history. Only the ports of the first $1 switches were loaded."],
    ["^PoE ist an (\\d+) Ports? aktiv\\. Central liefert dafür keine Wattwerte\\.$","","PoE is active on $1 ports. Central returns no wattage for them."],
    ["^Central-Anmeldung fehlgeschlagen \\((\\d+)\\)\\. Bitte Client-ID und Client-Secret prüfen\\.$","","Central sign-in failed ($1). Please check client ID and client secret."],
    ["^Central-Anmeldung: keine Verbindung$","","Central sign-in: no connection"],
    ["^Central-API 429 \\(zu viele Aufrufe, Pause noch (\\d+) s\\)$","","Central API 429 (too many calls, pausing for $1 s)"],
    ["^Access Point meldet (.+)$","","Access point reports $1"],
    ["^PoE-Status: (.+)$","","PoE status: $1"],
    ["^(\\d+) von (\\d+) Einträgen zugeordnet$","","$1 of $2 entries matched"],
    ["^PoE ist an (\\d+) Ports? aktiv\\. Central liefert dafür keine Wattwerte\\. Die Access Points melden selbst (.+)\\.$","","PoE is active on $1 port(s). Central returns no wattage for them. The access points themselves report $2."],
    ["^1 Port$","","1 port"],
    ["^(≈ [\\d.,]+ W) laut AP$","","$1 per AP"],
    ["^bis ([\\d.,]+) W$","","up to $1 W"],
    ["^(\\d+) % belegt$","","$1% busy"],
    ["^Alle ([\\d.,]+) Applikationen ›$","","All $1 applications ›"],
    ["^([\\d.,]+) Applikationen erkannt · (.+)$","","$1 applications detected · $2"],
    ["^Applikationen nicht verfügbar: (.*)$","","Applications not available: $1"],
    ["^([\\d.,]+) aktive Funkmodule$","","$1 active radios"],
    ["^von (\\d+) Funkmodulen$","","of $1 radios"],
    ["^(\\d+) weitere Kanäle im 6-GHz-Band ohne eigenes Funkmodul\\.$","","$1 more 6 GHz channels without a radio of yours."],
    ["^Spitze (\\d+) % · (.+)$","","Peak $1 % · $2"],
    ["^Gezeigt werden die (\\d+) derzeit vollsten von (\\d+) Funkmodulen\\.$","","Showing the $1 currently busiest of $2 radios."],
    ["^Ausgewertet sind (\\d+) von (\\d+) Funkmodulen, die mit den jüngsten Änderungen zuerst\\.$","","Evaluated: $1 of $2 radios, those with the most recent changes first."],
    ["^Verlauf nicht verfügbar: (.*)$","","History not available: $1"],
    ["^AirMatch-Verlauf nicht verfügbar: (.*)$","","AirMatch history not available: $1"],
    ["^(.+) · unter 1 % der Leitung$","","$1 · below 1 % of link speed"],
    ["^(.+) · (\\d+) % der Leitung$","","$1 · $2 % of link speed"],
    ["^Mittlere Datenrate je Abschnitt von (\\d+) (h|min)\\. Kurze Spitzen können höher liegen\\.$","","Average data rate per $1 $2 interval. Short peaks can be higher."],
    ["^(Verworfen|Fehler) \\((TX|RX)\\)$","","$1 ($2)"],
    ["^Aktuell (-?\\d+) dBm\\. (.+)$","","Currently $1 dBm. §$2§"],
    ["^neueste (\\d+) von (\\d+) · antippen für Details$","","latest $1 of $2 · tap for details"],
    ["^Alle (\\d+) Ereignisse mit Filter im Verlauf ›$","","All $1 events with filter in History ›"],
    ["^Alle \\((\\d+)\\)$","","All ($1)"],
    ["^Nur Fehler \\((\\d+)\\)$","","Errors only ($1)"],
    ["^Die Oberfläche lädt nicht \\((.+)\\)\\. Bitte Script in Scriptable mit ▶︎ starten und das Protokoll schicken\\.$","","The interface does not load ($1). Please run the script in Scriptable with ▶︎ and send the log."],
    ["^(\\d+) von (\\d+) online · PoE (\\d+) % belegt$","","$1 of $2 online · PoE $3 % used"],
    ["^Port-Fehler \\((\\d+)\\)$","","Port errors ($1)"],
    ["^PoE \\((\\d+)\\)$","","PoE ($1)"],
    ["^von (.+) W · (\\d+) %$","","of $1 W · $2 %"],
    ["^von (.+) W$","","of $1 W"],
    ["^(\\d+) PoE-Ports$","","$1 PoE ports"],
    ["^(\\d+) % belegt$","","$1 % used"],
    ["^([\\d.,]+) Fehler$","","$1 errors"],
    ["^(\\d+)× Link-Abbruch \\(24 h\\)$","","$1× link drop (24 h)"],
    ["^(\\d+) / (\\d+) Ports aktiv$","","$1 / $2 ports up"],
    ["^(\\d+) mit Fehlern$","","$1 with errors"],
    ["^(\\d+)× Halbduplex$","","$1× half duplex"],
    ["^Alle (\\d+) auffälligen Ports ›$","","All $1 conspicuous ports ›"],
    ["^(\\d+) Ports$","","$1 ports"],
    ["^offline · zuletzt (.+)$","","offline · last seen $1"],
    ["^offline · zuletzt$","","offline · last seen"],
    ["^zuletzt (\\d+:\\d+)$","","last $1"],
    ["^fehlgeschlagen: (.+)$","","failed: §$1§"],
    ["^online · PoE (\\d+) %$","","online · PoE $1 %"],
    ["^PoE (\\d+) % belegt$","","PoE $1 % used"],
    ["^Verbunden \\((\\d+)\\)$","","Connected ($1)"],
    ["^Nicht verbunden \\((\\d+)\\)$","","Not connected ($1)"],
    ["^(\\d+) nicht verbunden · 24 h$","","$1 not connected · 24 h"],
    ["^Auch inzwischen verbundene \\((\\d+)\\)$","","Include connected now ($1)"],
    ["^Verbindung fehlgeschlagen \\((\\d+) Clients\\)$","","Failed to connect ($1 clients)"],
    ["^Alle Ursachen \\((\\d+)\\)$","","All causes ($1)"],
    ["^Nur nicht verbunden \\((\\d+)\\)$","","Not connected only ($1)"],
    ["^(\\d+) Geräte · antippen = Client$","","$1 devices · tap for client"],
    ["^Auslastung ≥ (\\d+) % \\((\\d+)\\)$","","Utilization ≥ $1 % ($2)"],
    ["^≥ (\\d+) Clients \\((\\d+)\\)$","","≥ $1 clients ($2)"],
    ["^(\\d+) von (\\d+) (Access Points|Switches|Gateways)$","","$1 of $2 $3"],
    ["^Auslastung (\\d+) %$","","Utilization $1 %"],
    ["^(\\d+) Geräte offline \\+(\\d+)$","","$1 devices offline +$2"],
    ["^(.+) \\+(\\d+)$","","§$1§ +$2"],
    ["^Stand (\\d+:\\d+) Uhr \\((.+)\\) · wird aktualisiert …$","","As of $1 (§$2§) · updating …"],
    ["^Offline · Stand (\\d+:\\d+)$","","Offline · as of $1"],
    ["^vor (\\d+) h$","","$1 h ago"],
    ["^(\\d+) aktiv$","","$1 active"],
    ["^· Bestellung (.+)$","","· Order $1"],
    ["^(.+) · nächster Ablauf (\\S+) \\(in (\\d+) Tagen\\)(.*)$","","$1 · next expiry $2 (in $3 days)$4"],
    ["^in (\\d+) Tagen$","","in $1 days"],
    ["^(\\d+) aktive Abonnements$","","$1 active subscriptions"],
    ["^(\\d+) aktiv$","","$1 active"],
    ["^(\\d+) Hinweise$","","$1 notices"],
    ["^(\\d+) Hinweis$","","$1 notice"],
    ["^(\\S+): (\\d+) genutzt, aber nur (\\d+) lizenziert$","","$1: $2 used, but only $3 licensed"],
    ["^ · \\+(\\d+) weitere$","","· +$1 more"],
    ["^Aktive \\((\\d+)\\)$","","Active ($1)"],
    ["^Mit abgelaufenen \\((\\d+)\\)$","","Incl. expired ($1)"],
    ["^(.+) · nächster Ablauf (\\S+) \\((.+)\\)(.*)$","","$1 · next expiry $2 (§$3§)$4"],
    ["^(.+) · kein aktives Abonnement(.*)$","","$1 · no active subscription$2"],
    ["^(.*) · bei voller Nutzung (\\d+)$","","$1 · fully loaded $2"],
    ["^(in .+|abgelaufen) · (\\S+)$","","§$1§ · $2"],
    ["^neu verbunden um (\\d+:\\d+) nach Trennung um (\\d+:\\d+)$","","reconnected at $1 after disconnect at $2"],
    ["^getrennt um (\\d+:\\d+)$","","disconnected at $1"],
    ["^zuletzt gesehen (.+)$","","last seen §$1§"],
    ["^(\\d+:\\d+) · < 1 min$","","$1 · < 1 min"],
    ["^(\\d+:\\d+) · (.+) \\((\\d+)\\)$","","$1 · §$2§ ($3)"],
    ["^(Time to Connect|Erfolgreiche Verbindungen|Abdeckung|Roaming|Durchsatz|Kapazität|AP-Zustand|AP-Verfügbarkeit) (\\d+) %$","","§$1§ $2 %"],
    ["^(\\d+) Sites$","","$1 sites"],
    ["^(\\d+) Geräte offline$","","$1 devices offline"],
    ["^(\\d+) kritische Alarme$","","$1 critical alarms"],
    ["^(\\d+) offene Alarme$","","$1 open alarms"],
    ["^Funk max (\\d+) %$","","RF max $1 %"],
    ["^(.+) für die Organisation nicht verfügbar \\(Rechte des Tokens\\?\\)\\.$","","$1 not available for the organization (token permissions?)."],
    ["^(.+) · (\\d+) Ereignisse ›$","","$1 · $2 events ›"],
    ["^(\\d+) Funkmodule · max (\\d+) %$","","$1 radios · max $2 %"],
    ["^2,4 GHz · Kanal (.+)$","","2.4 GHz · channel $1"],
    ["^(5|6) GHz · Kanal (.+)$","","$1 GHz · channel $2"],
    ["^≈ (\\d+) Geräte$","","≈ $1 devices"],
    ["^(\\S+) erkannt$","","$1 detected"],
    ["^([\\d.]+) · neueste zuerst · antippen = AP/Client · Details = Erklärung und Umfeld$","","$1 · newest first · tap for AP/client · Details = explanation and context"],
    ["^Band Steering: Der AP hat die Anmeldung auf diesem Band absichtlich abgelehnt \\(Kanal (\\d+), also 2,4 GHz\\), damit.*$","","Band steering: the AP deliberately rejected the connection on this band (channel $1, i.e. 2.4 GHz), so the client uses a faster band (5 or 6 GHz). This is usually harmless if the client connects there shortly afterwards. If the messages pile up without success, the 5/6 GHz signal at the client's location is too weak or the client does not cope with band steering – then check band steering for this SSID."],
    ["^Band Steering: Der AP hat die Anmeldung auf diesem Band absichtlich abgelehnt, damit.*$","","Band steering: the AP deliberately rejected the connection on this band, so the client uses a faster band (5 or 6 GHz). This is usually harmless if the client connects there shortly afterwards. If the messages pile up without success, the 5/6 GHz signal at the client's location is too weak or the client does not cope with band steering – then check band steering for this SSID."],
    ["^Nach (\\d+) (s|min): (.+)\\.$","","After $1 $2: $3."],
    ["^Danach (\\d+) weitere Ereignisse, keine erfolgreiche Verbindung im Zeitraum\\.$","","Afterwards $1 more events, no successful connection in the time range."],
    ["^802\\.11-Reason-Code (\\d+): (.+)\\.$","","802.11 reason code $1: §$2§."],
    ["^(24 h|7 Tage|Ausschnitt) · ([\\d.]+) Ereignisse$","","§$1§ · $2 events"],
    ["^(24 h|7 Tage|Ausschnitt) · ([\\d.]+) Ereignisse · (.+)$","","§$1§ · $2 events · $3"],
    ["^([\\d.]+) · neueste zuerst · antippen = AP/Client · „Umfeld“ = ±15 min$","","$1 · newest first · tap for AP/client · “Context” = ±15 min"],
    ["^Ereignisse im Zeitraum$","","Events in range"],
    ["^jeder Sender über seine Kanalbreite · (\\d+) Kanäle mehrfach belegt$","","every transmitter across its channel width · $1 channels shared"],
    ["^(\\d+) · stärkstes (-?\\d+) dBm$","","$1 · strongest $2 dBm"],
    ["^(\\d+) APs?$","","$1 APs"],
    ["^(.+) · Kanal (\\d+) · (\\d+) MHz$","","§$1§ · Channel $2 · $3 MHz"],
    ["^(\\d+) stark · (\\d+) mittel · (\\d+) schwach$","","$1 strong · $2 medium · $3 weak"],
    ["^ · (\\d+) Kanäle mehrfach belegt$","","· $1 channels shared"],
    ["^Eigene Funkmodule \\((\\d+)\\)$","","Own radios ($1)"],
    ["^Fremde WLANs \\((\\d+)\\)$","","Other WLANs ($1)"],
    ["^per Kanalbreite, Primärkanal (\\d+) · (\\d+) MHz · (\\d+) Clients$","","via channel width, primary channel $1 · $2 MHz · $3 clients"],
    ["^Primärkanal · (\\d+) MHz · (\\d+) Clients$","","Primary channel · $1 MHz · $2 clients"],
    ["^(.+) · Kanal (\\d+)$","","§$1§ · Channel $2"],
    ["^Kanal (\\d+): (\\d+) eigene(.*)$","","Channel $1: $2 own$3"],
    ["^(24 h|7 Tage|Ausschnitt) · (.+)$","","§$1§ · §$2§"],
    ["^Kanalverlauf (.+)$","","Channel history §$1§"],
    ["^Kanal (\\d+)$","","Channel $1"],
    ["^Kanal (\\d+) → (\\d+)$","","Channel $1 → $2"],
    ["^… und (\\d+) weitere$","","… and $1 more"],
    ["^(\\d+) · 7 Tage · stärkste zuerst$","","$1 · 7 days · strongest first"],
    ["^(.*)\\bKanal (\\d+)(.*)$","","$1Channel $2$3"],
    ["^Protokoll \\((\\d+)\\)$","","Log ($1)"],
    ["^· (\\d+) · davon (\\d+) Fehler$","","· $1 · $2 errors"],
    ["^(\\d+) · antippen = Client$","","$1 · tap for client"],
    ["^Version (\\S+)$","","Version $1"],
    ["^Einstellungen · v(.+)$","","Settings · v$1"],
    ["^bei (\\d+) Clients$","","$1 clients"],
    ["^(\\d+) aktive Funkmodule$","","$1 active radios"],
    ["^Mittel über (\\d+) Funkmodule$","","average over $1 radios"],
    ["^(\\d+) mehrfach$","","$1 shared"],
    ["^(\\d+) APs$","","$1 APs"],
    ["^gehört von (.+)$","","heard by $1"],
    ["^(\\d+) · 24 h · stärkste zuerst$","","$1 · 24 h · strongest first"],
    ["^max (\\d+) %$","","max $1 %"],
    ["^(\\d+) % · (.+)$","","$1 % · $2"],
    ["^(.+) \\((\\d+)\\)$","","§$1§ ($2)"],
    ["^(\\d+(?:,\\d)?) GHz$","","$1 GHz"],
    ["^Top: (.+)$","","Top: $1"],
    ["^vor (\\d+) min$","","$1 min ago"],
    ["^vor (\\d+) h$","","$1 h ago"],
    ["^vor (\\d+) d$","","$1 d ago"],
    ["^zuletzt vor (\\d+) (min|h|d)$","","last seen $1 $2 ago"],
    ["^zuletzt gerade eben$","","last seen just now"],
    ["^zuletzt vor (.*)$","","last $1 ago"],
    ["^(\\d+) offline$","","$1 offline"],
    ["^(\\d+) kritisch$","","$1 critical"],
    ["^(\\d+) von (\\d+) online$","","$1 of $2 online"],
    ["^(\\d+) von (\\d+) Clients$","","$1 of $2 clients"],
    ["^(\\d+) von (\\d+) aktiv$","","$1 of $2 active"],
    ["^(\\d+) fehlgeschlagen$","","$1 failed"],
    ["^(\\d+) verbunden$","","$1 connected"],
    ["^(\\d+) Alarme$","","$1 alarms"],
    ["^(\\d+) Tage$","","$1 days"],
    ["^(\\d+) Clients$","","$1 clients"],
    ["^([\\d.,]+) h$","","$1 h"],
    ["^lokal aufgezeichnet$","","recorded locally"],
    ["^antippen für Details$","","tap for details"],
    ["^Stand (\\d+:\\d+) Uhr$","","As of $1"],
    ["^nächste in (\\d+) s$","","next in $1 s"],
    ["^(\\d+) API-Aufrufe$","","$1 API calls"],
    ["^Kanal (.+)$","","Channel $1"],
    ["^Fehler$","","errors"],
    ["^Ursache: (.+)$","","Cause: $1"],
    ["^Hauptursache: (.+)$","","Main cause: $1"],
    ["^\\(ausgewertet: neueste (\\d+)\\)$","","(evaluated: latest $1)"],
    ["^verbunden mit (.+)$","","connected to $1"],
    ["^Signal: gut$","","Signal: good"],
    ["^Signal: mittel$","","Signal: fair"],
    ["^Signal: schwach$","","Signal: weak"],
    ["^Signal (gut ≥ −67 dBm|mittel|schwach < −75)$","","Signal"],
    ["^Clients 2,4 GHz$","","Clients 2.4 GHz"],
    ["^Clients (5|6) GHz$","","Clients $1 GHz"],
    ["^Clients an (.+)$","","Clients on $1"],
    ["^(.+) auf diesem AP$","","$1 on this AP"],
    ["^Onboarding-Fehler \\((\\d+)\\)$","","Onboarding errors ($1)"],
    ["^Alle Client-Events \\(([\\d.,]+)\\)$","","All client events ($1)"],
    ["^Geräte-Events \\((\\d+)\\)$","","Device events ($1)"],
    ["^(Offen|Kritisch|Warnung|Info|Alle|Fehlgeschlagen) \\((\\d+)\\)$","","§$1§ ($2)"],
    ["^(Access Points|Switches|Gateways) \\((\\d+)\\)$","","$1 ($2)"],
    ["^von (\\d+) APs gehört$","","heard by $1 APs"],
    ["^Ø ([\\d.,]+) ms$","","avg $1 ms"],
    ["^(\\d+) / (\\d+) ok$","","$1 / $2 ok"],
    ["^täglich (.+)$","","daily $1"],
    ["^beliebige Uhrzeit$","","any time"],
    ["^(\\d+) MACs?$","","$1 MAC(s)"],
    ["^(\\d+) Clients?$","","$1 client(s)"],
    ["^PoE ([\\d.,]+) W$","","PoE $1 W"],
    ["^\\.\\.\\. und (\\d+) weitere$","","… and $1 more"],
    ["^… und (\\d+) weitere$","","… and $1 more"],
    ["^Kanal (\\d+)$","","Channel $1"],
    ["^(.+) läuft auf (.+) …$","","$1 running on $2 …"],
    ["^(.+): fehlgeschlagen(.*)$","","$1: failed$2"],
    ["^(.+): erfolgreich(.*)$","","$1: successful$2"],
    ["^Darstellung fehlgeschlagen: (.+)$","","Display failed: $1"],
    ["^Fehler in der Oberfläche: (.+)$","","UI error: $1"],
    ["^In welchem VLAN soll der AP testen\\?(.*)$","","Which VLAN should the AP test in?$1"],
    ["^ Bisher getestet: (.+)$","","Tested so far: $1"],
    ["^(.+) auf „(.+)“( in VLAN (.+))?\\.$","","$1 on “$2”$3."],
    ["^Events nicht verfügbar: (.*)$","","Events not available: $1"],
    ["^Unbekannte Ansicht (.+)$","","Unknown view $1"],
    ["^(\\d+) Sites? · ([\\d.,]+) Profile?$", "", "$1 site(s) · $2 profile(s)"],
    ["^([\\d.,]+) Profil$", "", "$1 profile"],
    ["^([\\d.,]+) Profile$", "", "$1 profiles"],
    ["^([\\d.,]+) Unterschied$", "", "$1 difference"],
    ["^([\\d.,]+) Unterschiede$", "", "$1 differences"],
    ["^([\\d.,]+) Abweichung$", "", "$1 difference"],
    ["^([\\d.,]+) Abweichungen$", "", "$1 differences"],
    ["^\\+ (\\d+) weitere$","","+ $1 more"],
    ["^\\+ (\\d+) weitere Spalten$","","+ $1 more columns"],
    ["^\\+ (\\d+) weitere, bitte filtern$", "", "+ $1 more, please filter"],
    ["^\\+ (\\d+) weitere Spalten\\. Einzelne Sites lassen sich oben vergleichen\\.$", "", "+ $1 more columns. Compare individual sites above."],
    ["^nur (.+)$", "", "only $1"],
    ["^([\\d.,]+) weiteres Profil ist gleich$", "", "$1 more profile is identical"],
    ["^([\\d.,]+) weitere Profile sind gleich$", "", "$1 more profiles are identical"],
    ["^([\\d.,]+) Eintrag ist gleich$", "", "$1 entry is identical"],
    ["^([\\d.,]+) Einträge sind gleich$", "", "$1 entries are identical"],
    ["^(\\d+) Events$","","$1 events"],
    ["^(\\d+) Fehler$","","$1 errors"],
    ["^Fehler · (\\d+) Clients$","","Errors · $1 clients"]
  ],
};

try { await main(); }
catch (e) { if (config.runsInWidget) { const w = new ListWidget(); w.addText(CONFIG.TITLE + ": " + e.message); Script.setWidget(w); } else await info(CONFIG.TITLE, e.message); }
Script.complete();
