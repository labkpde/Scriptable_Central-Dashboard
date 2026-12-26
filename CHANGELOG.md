# Changelog

**English** · [Deutsch](CHANGELOG.de.md)

All notable changes to the Central Dashboard. The newest version comes first. The script shows the same notes once after an update and later under Settings.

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
