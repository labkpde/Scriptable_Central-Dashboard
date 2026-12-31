# Scriptable Central Dashboard

**English** · [Deutsch](README.de.md)

A monitoring dashboard for a site in HPE Aruba Networking Central that runs entirely on your iPhone or iPad in the [Scriptable](https://scriptable.app) app. It is optimized for the iPad Pro in landscape and also works on the iPhone and as a Home Screen widget.

**Current version:** 1.33.0 · [Changelog](CHANGELOG.md) · [Releases](https://github.com/labkpde/Scriptable_Central-Dashboard/releases)

![Overview in demo mode](images/overview-en.png)

*All screenshots show the built-in demo mode with made-up data.*

## Features

- **Overview:** access points, switches, gateways, clients, events, open alarms and channel utilization. Every tile can be tapped to open the details.
- **Search everything:** finds clients, access points, switches, gateways and sites across the whole account by name, MAC, IP, serial number, model or SSID.
- **What has changed:** a bar shows what is different since your last visit to the site, such as new, missing or offline devices, firmware, restarts and uplinks.
- **Topology:** network map of the site with both ports and the speed of every connection, uplink detection, zoom, search (from 13 devices) and a VLAN view. Third-party devices such as phones or printers are hidden and can be shown with a tap.
- **Clients:** Wi-Fi, wired and failed clients with search and filters. The detail view shows the connection path from the device to the internet, history and applications.
- **Devices:** access points (radios, SSIDs, clients, events), switches (front view of the ports, stacks with every member as its own chassis, PoE, LLDP neighbors, VLANs, events), gateways and 5G bridges.
- **Port authentication:** shows for every switch port whether 802.1X, MAC-Auth, both or none is turned on, as a front view and with uplinks marked.
- **Firmware:** installed version and the version recommended by Central with the reason, for one or all sites. For CX switches there is a link to HPE's AOS-CX Feature Navigator.
- **Subscriptions:** licenses per type with usage and all subscriptions with their expiry date. A notice appears on the overview if licenses expire within 90 days.
- **RF:** channel plan per band, channel utilization over time and AirMatch changes.
- **Alarms, insights and events:** with details and an event timeline, one tap away via the "Events" tile. In large networks client events appear as bars, and dragging across a period loads its events. For client alarms the dashboard can search for possibly affected clients. Alarms show who deferred or cleared them in Central and for what reason.
- **Applications:** the most used applications of the site or of a client.
- **PDF report:** three presets (status report, security report and documentation) set the switches, then you choose each part individually: key figures and alerts, firmware, security updates, port authentication, optimization potential, switches and PoE, radio and clients. The dialog shows roughly how many requests to Central it will take. With several sites, “All sites” (beta) puts all of them into one PDF.
- **Network documentation (beta):** a PDF for emergencies without access to Central: network plan of the switches with IP addresses and serial numbers, VLANs and IP networks, ports as a front view, WLANs and RADIUS servers, Cloud Auth policies and access points.
- **Touch and hold to copy:** MAC address, IP address, name, serial number and other details on a client or device page, in lists and in the topology.
- **Known topics:** before the security report the dashboard asks which topics are already known. They get a comment and a review date and appear with the comment in every report until then. iPad and iPhone share the answers via iCloud. Switch port topics can be answered per switch, and an info icon shows the explanation right in the dashboard.
- **SSIDs per access point:** a table shows which access point broadcasts which SSID, from which level it inherits it and at what power it transmits on each band. Access points are arranged by device group, and groups can be collapsed.
- **Configuration comparison:** shows under Settings → Administration which configuration profiles are assigned to which site. Compare two sites, two devices or a device with a site directly: dots show side by side which one has which profile, and tapping a profile shows the settings that differ. The PDF report for it is still in beta.
- **Multiple tenants:** save several Central accounts with a name and switch with a tap.
- **Widget:** shows the site overview. With the widget parameter `sites` (or `ampel`) it shows a traffic-light status of all sites instead.
- **Demo mode with a guided tour:** runs on made-up test data, with no Central access needed.
- **More:** favorites, notifications, light and dark mode, German and English, a mode for red-green color deficiency, and an anonymous mode for screenshots.

| Topology | Client with connection path |
|---|---|
| ![Topology](images/topology-en.png) | ![Client](images/client-en.png) |

![Switch stack with three members](images/stack-en.png)

![Event timeline](images/timeline-en.png)

![Port authentication per switch port](images/port-auth-en.png)

![Firmware overview](images/firmware-en.png)

![SSIDs per access point](images/ssids-en.png)

![Topics before the security report](images/known-topics-en.png)

![Subscriptions](images/subscriptions-en.png)

<img src="images/overview-iphone-en.png" alt="Overview on the iPhone" width="280">

## Requirements

- An iPhone or iPad with the free **Scriptable** app.
- The **new HPE Aruba Networking Central** (API address `….api.central.arubanetworks.com`). Classic Central is not supported.
- An **API client** (client ID and client secret) from HPE GreenLake, under "Personal API clients". A read-only role is enough.

## Installation

1. Install Scriptable from the App Store.
2. Copy the contents of [`Central_Dashboard.js`](Central_Dashboard.js). The easiest way is the "Raw" view on GitHub.
3. In Scriptable, tap **+** to create a new script, paste the contents and name the script, for example, "Central Dashboard".
   Alternatively, put the file directly into the *iCloud Drive → Scriptable* folder.
4. Run the script.

## First launch

On first launch the script asks whether to connect to Central or show the demo. To connect:

1. choose your Central cluster (e.g. `de1` = `https://de1.api.central.arubanetworks.com`),
2. enter the client ID and client secret,
3. choose the site.

The credentials are stored only in the **iOS Keychain**, never in the script. You can change the cluster, credentials and site later in the settings.

## Multiple tenants

Under Settings → Tenants you can add more Central accounts, each with its own name. Switch between them there or via the "Site" button at the top. Credentials, site, favorites, history and notifications are kept separately per tenant.

Notifications only cover the tenant that is open in the dashboard or shown in a widget.

## Setting up the widget

1. Add a Scriptable widget to your Home Screen.
2. Edit the widget and choose "Central Dashboard" as the script.
3. Optionally enter a parameter:

| Parameter | The widget shows |
|---|---|
| empty | the overview of the selected tenant |
| `sites` | the traffic-light status of all sites |
| name of a tenant, e.g. `Customer A` | the overview of this tenant |
| both, e.g. `sites, Customer A` | the traffic-light status of all sites of this tenant |

## Configuration

The `CONFIG` block is at the top of the script. Usually nothing needs to be changed there. The most important settings:

| Setting | Meaning |
|---|---|
| `API_BASE`, `SITE_ID` | leave empty: they are asked for on first launch. |
| `REFRESH_SEC` | automatic refresh interval of the overview in seconds (default 120, at least 60). In large networks (more than 4 switches or 8 access points online) the script waits 1.5 times as long. |
| `HISTORY_HOURS` | how long the client history for the widget is kept locally (default 24). |
| `RESET` | `true` asks for cluster, credentials and site of the selected tenant again on the next launch. Set it back to `false` afterwards. |
| `ANON_WORDS` | additional terms that the anonymous mode replaces with "Demo". |

## Updating

Replace the contents of the script in Scriptable with the new version of `Central_Dashboard.js`. Your credentials and settings stay in the Keychain. What changed in each version is listed in the [changelog](CHANGELOG.md).

## Privacy

- The dashboard only reads from the Central API and, for the subscriptions, the HPE GreenLake API (GET). The only POST request is the OAuth sign-in at HPE.
- The script sends data only to HPE. There is no server of its own.
- Comments and review dates for known topics are stored in the Scriptable folder in your iCloud Drive (subfolder "Central Dashboard"), with device names and serial numbers in plain text, even in anonymous mode. Without iCloud they stay on the device.
- What you pass on yourself, such as a PDF report, is up to you.

## API calls

Central allows 10 API calls per second for the whole account. The dashboard spreads its calls evenly, 4 per second at most on average, and only requests details when you open them. If Central throttles anyway, it waits briefly and loads what is missing by itself.

## Known limitations

- So far the script has been tested against a few Central environments and with demo data. Some views may look different or stay empty in other environments.
- The dashboard can only show what Central delivers. Some switches, for example, have no port history there.
- Port authentication is read from the configuration in Central. It is only guaranteed for switches that are configured in the new Central. For others the dashboard shows "not known for certain".
- Firmware recommendations come from Central. It names the reason, but no individual vulnerabilities (CVE).
- The subscriptions come from HPE GreenLake. The API client needs read permission for "Devices and Subscription Service" there. Without it, the dashboard only shows the expiry summary from Central.
- For 5G bridges the dashboard shows status, IP address, events and firmware. HPE does not document an interface for signal strength or mobile carrier.
- For a client alarm, Central only gives the number of affected clients. The search for possibly affected clients is therefore an approximation.
- Central returns at most 1,000 events per query. If a selected period contains more, the timeline does not list all of them. The bars still count the whole period.
- In the “SSIDs per access point” table, an SSID counts as broadcast if it is configured on the radio and the radio is running. Central does not report broadcasting directly. The origin is only shown for access points configured in new Central.
- The configuration comparison only covers devices configured in new Central. Its PDF report is in beta: the layout may still change, and it compares settings for at most 25 profile types.
- Links to other switches only count if Central recognizes the neighbor. Please check the uplink ports in the PDF report by hand as well.
- The network documentation only shows what Central reports. IP network, gateway, DHCP and DNS servers may therefore be missing for some VLANs. Cloud Auth policies created in Classic Central may not be available.

## License

[MIT](LICENSE). The icons come from [Lucide](https://lucide.dev), see [THIRD-PARTY-LICENSES.txt](THIRD-PARTY-LICENSES.txt).

This is a private project and is not affiliated with Hewlett Packard Enterprise. "HPE", "Aruba" and "Aruba Central" are trademarks of their respective owners.
