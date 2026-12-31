# Changelog

**English** · [Deutsch](CHANGELOG.de.md)

All notable changes to the Central Dashboard. The newest version comes first. The script shows the same notes once after an update and later under Settings.

## 1.33.0 – 2026-12-31

- New: network documentation as a PDF (beta), under “Create PDF report”. Page 1 shows the switch network plan with IP addresses, serial numbers and connected ports, for stacks the serial number of every member
- The ports of each switch follow as a front view with status, speed and VLAN. A lock marks 802.1X or MAC auth where the configuration in Central verifies it
- Optionally, a table under each switch lists the LLDP devices that are not switches managed by Central
- The same document covers Wi-Fi: all WLANs with band, security, VLAN and RADIUS servers, then every access point on one line with IP address, serial number, switch port and WLANs
- A VLAN overview shows IP network, gateway, DHCP and DNS servers as far as Central reports them, for example via VLAN interfaces or DHCP events of clients
- Cloud Auth policies from new Central are listed with conditions and result: authentication profiles, rules, role and VLAN. For static tags the PDF lists names and registered devices
- “Create PDF report” is now one dialog for everything: the presets status report, security report and documentation set the switches, then you can choose each part individually. The last choice is remembered per site
- New part “Optimization potential” with the insights from Central including recommendations. The documentation now also lists the firmware of every device
- The dialog shows in advance roughly how many requests it will take
- With several sites: “All sites” puts all of them into one PDF with a list at the beginning (beta)
- Touch and hold to copy: MAC address, IP address, name, serial number and other details on a client or device page. In lists and in the topology you choose what to copy

## 1.32.0 – 2026-12-29

- New: “SSIDs per access point” under Devices → Access Points. One table shows which access point broadcasts which SSID, plus the transmit power per band
- Below each dot you see whether the SSID is inherited from Global, site or group, or assigned directly to the device
- Access points are arranged by device group, or by name if you prefer. Groups can be collapsed with the triangle and then show the count per SSID. Tap an access point to open it
- The “All sites” tile is now called “Sites OK”, also in the widget. It counts the sites without problems

## 1.31.0 – 2026-12-29

- Configuration comparison: two sites or devices are now shown side by side with the same dots as in the overview of all sites. Tap a profile to expand its settings and see what differs
- “Identical profiles too” also shows everything that matches
- Table headings stay in place while you scroll
- PDF report (beta): now uses the dots as well. Differing settings are only added if you ask for them

## 1.30.0 – 2026-12-29

- New: configuration comparison under Settings → Administration. It shows which configuration profiles are assigned to which site, differences first
- Compare two sites, two devices or a device with a site directly. Tap a profile type to see which settings differ
- A PDF report (beta) is available for each comparison and for all sites together. Its layout is still being revised
- Only devices configured in new Central are compared. Passwords and keys are never shown

## 1.29.0 – 2026-12-29

- New info icon on alarms, offline devices, in device and switch lists, on ports, port authentication and firmware: tap it to see why a problem still exists. The text comes from your known topics
- Alarms show who deferred or cleared them in Central and for what reason. The filter “Handled in Central” collects them, and the report has its own section
- Questions before the security report: switch port topics can be answered for all switches together or per switch. Each topic shows its details, e.g. notice text and neighbor per port; tap to open the port, device or alarm. Existing answers are taken over
- iPhone: selection dialogs, e.g. for the PDF report, appear centered instead of as a narrow bubble

## 1.28.0 – 2026-12-28

- Known topics: comments and review dates are now also stored in iCloud (Scriptable folder “Central Dashboard”), so iPad and iPhone share the same answers
- Existing answers are taken over. The latest answer per topic applies; without iCloud everything stays on the device

## 1.27.0 – 2026-12-28

- Security report: before creating it, the dashboard asks which topics are already known. Known topics get a comment and a review date
- Until the review, the comment appears with the topic in every new report without asking again. You are asked again from the review date on or when a topic grows, e.g. more affected devices
- Reports list open points first and known ones below. Recommended security updates are split by model
- Settings > Known topics: change or delete comments and review dates

## 1.26.0 – 2026-12-27

- Client alarms: “Find possibly affected clients” in the details lists who had matching events shortly before and during the alarm, e.g. roaming on the named SSID
- Central itself only gives the number of affected clients, so the list narrows it down but is not definitive
- Timeline: short periods ending now always show their own events

## 1.25.1 – 2026-12-27

- Timeline in large networks: client events appear as bars across the whole period, per hour or per 6 hours for 7 days, errors in red. Previously, 1,000 events often covered only a few minutes and collapsed into a single dot
- Drag across a period in the chart and the dashboard loads its events
- Device events are queried separately and no longer get lost among client events

## 1.25.0 – 2026-12-27

- New “Events” tile at the top of the overview: tap it to open the event timeline directly. It shows the events of the last 24 hours and the number of connection errors
- The connection error analysis is available in the timeline under “Errors by type”

## 1.24.0 – 2026-12-27

- Subscriptions: Settings → Administration shows licenses per type with usage and all subscriptions with their expiry date
- If a license expires within the next 90 days or has just expired, a notice appears on the overview
- The data comes from HPE GreenLake. If the API client lacks read permission there, the dashboard shows the expiry summary from Central

## 1.23.1 – 2026-12-27

- 5G bridges are detected more reliably: even if Central does not include them in the site's device count, reports no status or lists them only in the topology
- If Central reports nothing, the status reads “Status unknown” instead of “offline”
- Devices that cannot be assigned to a type appear on the “Devices” card under “Other devices” with the name of the type from Central

## 1.23.0 – 2026-12-27

- 5G bridges are now included as a device type of their own: on the “Devices” card, in the device list with their own detail page, in search, in the topology, in notifications and in the report. Without a gateway, the gateway tile at the top shows the 5G bridges
- Topology: if Central reports no neighbor for a 5G bridge, it is listed under “No detected connection”

## 1.22.0 – 2026-12-27

- Topology: now shows only the devices managed by Central and the path to the internet. Tap “Third-party too” to show other devices such as phones or printers
- Third-party devices stay visible if the path to the internet or the connection between managed devices runs through them
- “Devices” card: the header no longer runs over the edge, and access points stay visible when space is tight
- Firmware: a failed update now only counts while the recommended version is still outstanding. Central keeps reporting old failures for 14 days

## 1.21.2 – 2026-12-27

- Search: tapping the magnifying glass slides out the search field right on the overview, without a new page. The results appear below it, tapping outside closes the search

## 1.21.1 – 2026-12-27

- The tenant name is now always shown at the top below the site name, on iPhone and iPad in every orientation
- The search is now behind a magnifying glass at the top

## 1.21.0 – 2026-12-27

- PDF report: when creating it you choose between a status report and a security report. The security report contains everything from the status report plus the devices with security updates and the port authentication
- PDF report: new chapter “Firmware” with installed and recommended version and the reason, in both reports
- “Topology” button at the top next to “Search”

## 1.20.0 – 2026-12-27

- Firmware overview: installed version and the version recommended by Central for access points, switches and gateways, with the reason (security, bug fix, enhancement), for this site or all sites
- The “Devices” card shows the number of recommended firmware updates, tap it to open the overview. The device view shows the recommended version next to the installed one
- For CX switches a link leads to HPE's AOS-CX Feature Navigator

## 1.19.7 – 2026-12-27

- Overview, “Devices” card: ports are squares of the same size for all switches, regardless of the port count

## 1.19.6 – 2026-12-27

- PDF report, topology: indented tree with one line per switch, full name, model, ports and speed. Only access points and third-party devices are still grouped
- PDF report: long names in tables wrap and are no longer cut off

## 1.19.5 – 2026-12-26

- PDF report, port authentication: the table now counts all ports of a switch. Ports to other switches, other uplinks and stack links are included in “NAC active” or “NAC not active”
- PDF report: the last column is now “of which active ports to other switches”. The separate list of these ports is gone

## 1.19.4 – 2026-12-26

- PDF report, port authentication: “NAC active” counts ports with both 802.1X and MAC-Auth turned on. Ports with only one method get their own column, if there are any
- PDF report: the last column is now “Active ports to other switches” and only counts active ports

## 1.19.3 – 2026-12-26

- PDF report: when creating it, you choose whether to include the “Port authentication” chapter. If a site uses neither 802.1X nor MAC-Auth, it is left out automatically
- PDF report, port authentication: per switch, the table only shows “NAC active”, “NAC not active” and the ports to other switches. A list shows which port leads to which switch
- “Port authentication” view: the list of uplinks shows the neighbor of each port

## 1.19.2 – 2026-12-26

- Switch stacks count as one device everywhere, even if Central lists every member separately. Until now they appeared several times in lists, report and totals
- Uplinks: ports that connect stack members to each other (VSF) no longer count as uplinks
- Notes on switch ports in plain text instead of codes, not cut off in the PDF report

## 1.19.1 – 2026-12-26

- PDF report, topology: devices managed by Central and third-party devices are in separate tables, and third-party devices have a dashed border in the diagram
- PDF report, active ports without authentication: one row per switch with count and port ranges instead of one row per port, so nothing is left out even with many ports
- PDF report, switches: “–” instead of “0 / 0” where no port data was queried

## 1.19.0 – 2026-12-26

- PDF report with a “Port authentication” chapter: figures per switch, normal ports and uplinks separated, plus a separate section for ports that are prepared but not turned on, and a list of active ports without authentication
- New type “Prepared, not turned on”: servers are set on the port, but neither 802.1X nor MAC-Auth is on. It appears in the view and in the report

## 1.18.4 – 2026-12-26

- Port authentication: ports with their own settings where neither 802.1X nor MAC-Auth is on now count as “none”. The details name the port profile they deviate from
- Front view in portrait: all ports of a switch now fit the width of the iPad

## 1.18.3 – 2026-12-26

- Port authentication: an AAA profile set directly on the port is now evaluated, and the “interface-profile” field is used as a hint to the port profile
- For ports that remain unclear, the raw data from Central can be expanded in the details
- Port details show connected clients and their role where loaded

## 1.18.2 – 2026-12-26

- Port authentication: the switch is now drawn as a front view with jacks and port numbers, as in the Ports tab, with one chassis per stack member. The light shows the link, the coloured field the authentication
- At sites with many switches the list stays compact, tapping a name opens the large view
- Details of unclear ports show what Central has stored for the port

## 1.18.1 – 2026-12-26

- The Switches tile and the Switches entry in the Devices card now open the same list. PoE, conspicuous ports and port authentication are available from the buttons at the top
- Port authentication: ports that Central doesn't list, or lists inconsistently, are now shown as “not known for certain” instead of “none”. The reason is in the port details
- Port authentication: port profiles assigned through an interface profile are now evaluated

## 1.18.0 – 2026-12-26

- Port authentication: a new view shows all switches of the site with their ports, split by 802.1X, MAC-Auth, both and none. Uplinks are marked separately, and tapping a port shows its server group and profile
- The data comes from the configuration in Central and is only guaranteed for switches configured in the new Central. For others it says "not known for certain" instead of "none"

## 1.17.0 – 2026-12-26

- Search everything: the search field on the overview finds clients, access points, switches, gateways and sites across the whole account by name, MAC, IP, serial number, model or SSID. A match at another site switches the dashboard there
- What has changed: a bar on the overview shows what is different since your last visit to the site, such as new or missing devices, offline devices, different firmware, restarts or a different uplink. It stays hidden when nothing changed
- Stacks: the Devices card shows each member as its own chassis, and stacks are marked in the switch lists and can be filtered
- The small topology groups devices so that it fits its card, and the site name is readable again on an iPad in portrait orientation

## 1.16.1 – 2026-12-26

- Switch stacks: if Central answers 404 for the ports, the dashboard retries with the other identifiers of the stack (stack ID, conductor, members) and remembers the one that works

## 1.16.0 – 2026-12-26

- Topology: search by name, model, IP address, MAC address or serial number. Matches light up in the map, tapping one unfolds its group and jumps to the device

## 1.15.0 – 2026-12-26

- Far fewer calls to Central, especially in large networks: details on ports, access points, VLANs and AirMatch are only requested when you open them
- Calls are spread evenly, 4 per second at most on average. Central allows 10 for the whole account
- If Central still throttles (429), the dashboard waits briefly, keeps showing the last data and loads what is missing by itself
- The overview refreshes every 2 minutes, every 3 in large networks, and pauses while another view is open. “Refresh” fetches new values at any time
- Topology in large networks: VLANs are now loaded with the “Load VLANs” button

## 1.14.0 – 2026-12-26

- Stacks: the port view shows every member as its own chassis with role, model, serial number, active ports and PoE. Details of a port appear right below its chassis
- The port list of a stack can be filtered by member
- The topology can be zoomed: with two fingers or with the buttons on the map. “Show all” fits the whole network, tapping a device zooms back in
- Long device names in the topology are shown in full on two lines

## 1.13.0 – 2026-12-26

- Multiple tenants: save each once with a name, then switch with a tap, under Settings → Tenants or via the “Site” button
- Your existing access is kept and automatically becomes the first tenant
- Credentials, site, favorites, history and notifications are kept separately per tenant
- Widgets: a tenant name as the widget parameter sets which account the widget shows; without a parameter it follows the selected tenant

## 1.12.1 – 2026-12-26

- Switch port without its own readings: if an access point is connected, the dashboard now measures at its LAN port, the other end of the same cable
- The link bar of a port now also shows “Up” as far as port status, events and switch uptime allow
- Central's message about the port history is readable and tells whether only the port or the whole switch has no readings

## 1.12.0 – 2026-12-26

- Client: traffic over time with data rate, volume and peak, in the “History” tab
- Switch port: traffic over time, peak relative to link speed, plus errors and dropped packets
- If Central has no readings for a port, the dashboard shows the traffic of the connected access point or wired clients instead and quotes Central's message

## 1.11.1 – 2026-12-26

- AirMatch now shows the current state and the last known change with its date for every radio, even if nothing happened in the selected period
- The reason for a change is shown in plain text; applied channel plans are counted and also appear in the timeline
- 7-day time axis: no day is skipped any more
- Long AirMatch histories are read completely, not just the first 100 entries

## 1.11.0 – 2026-12-26

- New “RF” view, opened from the “Channel utilization” tile: channel plan per band with all your access points, their channel width and utilization
- Channel utilization over time for every radio of the site, also on the access point itself
- AirMatch: automatic changes to channel, channel width and transmit power with time and reason, plus a lane of its own in the timeline
- Access points and switches now link directly to their timeline

## 1.10.0 – 2026-12-26

- Applications: a card on the overview shows the site's most used applications. It stays hidden if Central detects none
- “Applications” view with data volume, categories, risk and destination countries. Tap for details
- New “Applications” tab for clients
- Report: in the topology each port now sits right next to its device, with the speed in between

## 1.9.0 – 2026-12-26

- Connection path for clients: from the device via SSID, band and channel to the access point, on through the switches with both ports to the internet. Wired clients start at the switch port
- If a client is disconnected, the last known path is shown

## 1.8.0 – 2026-12-26

- Topology with VLAN view: choose a VLAN above the map to see which connections carry it (tagged or untagged) and which devices, SSIDs and clients use it
- “Devices” card: access points show their radios with band, channel and utilization plus the number of SSIDs
- If only one side of a connection carries the VLAN, or it is missing on the switch port of an access point, the view points this out
- New table “VLANs of this site” with names, SSIDs, ports, clients and devices

## 1.7.0 – 2026-12-26

- Tidier “Devices” card: sections with the same layout for switches, access points and gateways, offline and conspicuous devices come first
- The small switch view uses the full width. An arrow marks the uplink, a bolt marks ports with PoE
- Topology: every connection shows both ports, each next to its device, with the speed in between. The same goes for the PDF report

## 1.6.0 – 2026-12-26

- New overview: alarms and insights have their own cards. If there are no insights, the card disappears and the timeline uses the space
- “Devices” card instead of “Access Points”: switches with a small front view of their ports, followed by access points and gateways
- The timeline is now on the overview: alarms, device and client events of the last 24 hours. Tap it to open the large timeline at that point
- The “Sites” card is gone, all sites are available via the “Site” button at the top

## 1.5.0 – 2026-12-26

- The PoE standard (802.3af, at or bt) is now shown for access points, switch ports, in the PoE list and in the PDF report, along with the PoE class and its maximum power
- If an access point runs on a power supply, this is shown

## 1.4.2 – 2026-12-26

- PoE: the status “Drawing Watts” is recognized as an active consumer. If Central provides no wattage from the switch, the view and the PDF report use the draw reported by the access points, marked “per AP”

## 1.4.1 – 2026-12-26

- PoE fixed: switches that report a powered port as “Up” instead of “Delivering” wrongly showed no PoE consumers. Draw and budget now also come from the switch totals
- If the switch reports no PoE for an access point that does report power draw, the view points this out

## 1.4.0 – 2026-12-26

- Links in insights and alarms can be tapped and open in Safari, for example the release notes of a recommended firmware
- Insights show recommendation and cause first. Internal identifiers are collapsed under “Technical details”
- The PDF report includes the topology: a drawn network map plus uplink, ports and speed per device

## 1.3.0 – 2026-12-26

- Insights from Central: findings for the site appear in the “Alarms” card, but only if there are any. Tap for the explanation, affected devices and details, plus a list for all sites
- Alarms show the possible cause and a recommendation if Central provides them

## 1.2.0 – 2026-12-26

- The topology now has its own card with a small network map at the top of the overview. Tap a device to open the large view. The switch list is behind the “Switches” tile
- Alarms without content are no longer shown or counted, including for other sites and in the widgets
- If Central reports a reason such as “Device Offline” for a site, it is shown right at the site

## 1.1.0 – 2026-12-26

- New view “Topology”: all devices of the site with their connections and the detected path to the internet, available from the “Switches” card, the device lists and every device
- Open alarms are now queried specifically. If Central counts more alarms for the site than its alarm list contains, the tile and “Alarms” now say so
- If Central counts further devices at the site besides access points, switches and gateways, they are now listed
- Tiles: label and arrow are no longer cut off

## 1.0.0 – 2026-12-26

- First version: overview of a site with access points, switches, gateways, clients, events, alarms and channel utilization
- Wi-Fi and wired clients with search and filters, plus devices that failed to connect
- Access points with radios, SSIDs and clients; switches with front view, VLANs, PoE and LLDP neighbors
- Events with explanations and a timeline, all sites at a glance, widgets, favorites, notifications and PDF report
- Demo mode with tour, German and English, light and dark, anonymous mode
