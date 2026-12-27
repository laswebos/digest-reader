import { writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const S = ["Echo Show 5","Echo Show 8","Echo Shows","Keenetic","Xpenology","GeekMagic SmallTV Pro","Yandex Station","Fitbit Air"];
const days = [];
const add = (d, w, notes = []) => days.push({ d, w, notes });
const it = (sec, cat, title, text, srcName, srcDate, url) => ({ sec, cat, title, text, srcName, srcDate, url });
const E5 = 0, E8 = 1, ES = 2, K = 3, X = 4, G = 5, Y = 6, F = 7;

add("2026-05-01", [], [{ h: "Notes", t: "No dated item for your devices on 1 May. Keenetic posted firmware on 5 May." }]);
add("2026-05-02", [], [{ h: "Notes", t: "No dated item for your devices on 2 May." }]);
add("2026-05-03", [], [{ h: "Notes", t: "A quiet Sunday. No release or fix for these devices." }]);
add("2026-05-04", [], [{ h: "Notes", t: "No dated item for your devices on 4 May." }]);

add("2026-05-05", [
  it(K, "Firmware", "KeeneticOS 5.0.11 lands for Giga KN-1011 with a mesh segment fix",
    "The 5 May build adds an option to stop the router polling the eSIM in a mobile modem, for SIM cards that misbehave. It also fixes missing wireless-only segments in the Wi-Fi System extender list, a second WireGuard connection after a restart and the SSH timeout. Many smaller Web Interface fixes are in the same build.",
    "Keenetic support", "5 May", "https://support.keenetic.com/hero/kn-1011/en/100116-os-5-0.html"),
], []);

add("2026-05-06", [
  it(K, "Breaking change", "5.1 beta breaks extenders when a network has more than two segments",
    "A test report on a Giga KN-1012 with four segments shows a KN-3710 extender on 5.1 Beta 1 reporting clients in one segment while showing no wireless networks in the others. It also shows a default Wi-Fi name that the main router does not have. Port assignments on the extender turn into access ports and cannot be set back to trunk from the web page.",
    "Keenetic community", "6 May", "https://forum.keenetic.ru/topic/28545-510-%D0%BD%D0%B5%D0%BA%D0%BE%D1%80%D1%80%D0%B5%D0%BA%D1%82%D0%BD%D0%B0%D1%8F-%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%B0-%D1%8D%D0%BA%D1%81%D1%82%D0%B5%D0%BD%D0%B4%D0%B5%D1%80%D0%BE%D0%B2-%D0%B5%D1%81%D0%BB%D0%B8-%D0%B1%D0%BE%D0%BB%D1%8C%D1%88%D0%B5-2-%D1%81%D0%B5%D0%B3%D0%BC%D0%B5%D0%BD%D1%82%D0%BE%D0%B2"),
], []);

add("2026-05-07", [], [{ h: "Notes", t: "No dated item for your devices on 7 May." }]);
add("2026-05-08", [], [{ h: "Notes", t: "No dated item for your devices on 8 May. Keenetic fixed the segment display on 11 May, in a later beta." }]);
add("2026-05-09", [], [{ h: "Notes", t: "A quiet Saturday." }]);
add("2026-05-10", [], [{ h: "Notes", t: "A quiet Sunday." }]);
add("2026-05-11", [], [{ h: "Notes", t: "No dated item for your devices on 11 May." }]);
add("2026-05-12", [], [{ h: "Notes", t: "No dated item for your devices on 12 May. The next Keenetic beta came on 14 May." }]);

add("2026-05-13", [
  it(E5, "Firmware", "techo5 adds cronos device support to its Linux port work",
    "The project's hardware notes record that cronos support arrived on 13 May: device trees, an ST7701S panel driver, gpio-privacy, codecs and a cronos.config. That is the groundwork for running a mainline Linux image on the Echo Show 5 2nd gen, not a finished build. The LineageOS 18.1 image stays the working system for now.",
    "GitHub", "13 May", "https://github.com/HuskerMinion/techo5/blob/main/docs/hardware.md"),
], []);

add("2026-05-14", [
  it(K, "Firmware", "KeeneticOS 5.1 Beta 2 adds modem scanning on extenders",
    "Extenders with a built-in 5G or 4G modem can now scan mobile networks. The build also shows connection details for clients wired to an extender and reworks the Traffic Monitor card on the dashboard. It is a beta, so it can carry the segment bugs reported earlier in the month.",
    "Keenetic support", "14 May", "https://support.keenetic.com/titan/kn-1811/en/100598-os-5-1.html"),
], []);

add("2026-05-15", [
  it(G, "Firmware", "A Rust firmware puts Claude Code limits on the SmallTV Pro screen",
    "Clawdmeter is a Rust build for the ESP32-WROOM-32 version of the SmallTV Pro with the 240x240 ST7789 panel. The device signs in to Anthropic once from a browser over Wi-Fi, then reads usage itself with no daemon on a computer. It has its own flash script and update tool.",
    "GitHub", "15 May", "https://github.com/MyrikLD/GeekMagic-Clawdmeter"),
  it(Y, "Fix", "YandexStation 3.21.0 reaches the Home Assistant integration",
    "The 15 May release of AlexxIT's integration brings the month's changes to the add-on that talks to your Stations. It runs beside the stock firmware, so it does not unlock the speaker. Treat it as the easy path before any root work.",
    "GitHub", "15 May", "https://github.com/AlexxIT/YandexStation/releases"),
], []);

add("2026-05-16", [
  it(G, "Fix", "The GeekMagic HACS integration draws the whole picture on the server",
    "The integration renders a dashboard in Home Assistant and pushes the image to the device over HTTP, so the stock firmware only has to show it. There is no ESPHome flash and no case opening. It covers the SmallTV Pro, the Ultra and the Smart Weather Clock.",
    "Bright Coding", "16 May", "https://converter.brightcoding.dev/blog/geekmagic-hacs-your-next-favorite-smart-display-tool"),
], []);

add("2026-05-17", [], [{ h: "Notes", t: "A quiet Sunday." }]);
add("2026-05-18", [], [{ h: "Notes", t: "No dated item for your devices on 18 May. Keenetic shipped Beta 3 on 20 May." }]);
add("2026-05-19", [], [{ h: "Notes", t: "No dated item for your devices on 19 May." }]);

add("2026-05-20", [
  it(K, "Firmware", "KeeneticOS 5.1 Beta 3 fixes VLAN 0 handling in the switch",
    "The build repairs 802.1Q frames with VLAN ID 0 in the Ethernet switch and adds support for six-digit mobile network operator codes. It also fixes the Firewall Rule editor and Wireless ISP connections to networks whose names contain special characters. Both fixes matter on a mesh with tagged segments.",
    "Keenetic support", "20 May", "https://support.keenetic.com/titan/kn-1811/en/100598-os-5-1.html"),
], []);

add("2026-05-21", [
  it(Y, "Fix", "YandexStation 3.21.1 adds wav streaming to the speakers",
    "The 21 May patch lets the integration stream wav audio to a Station. That helps when you send your own sounds or voice prompts instead of a Yandex answer. It is a small fix on top of 3.21.0.",
    "GitHub", "21 May", "https://github.com/AlexxIT/YandexStation/releases/tag/v3.21.1"),
], []);

add("2026-05-22", [], [{ h: "Notes", t: "No dated item for your devices on 22 May." }]);
add("2026-05-23", [], [{ h: "Notes", t: "No dated item for your devices on 23 May." }]);
add("2026-05-24", [], [{ h: "Notes", t: "No dated item for your devices on 24 May. Early Fitbit Air buyers hit a pairing block, but that is launch news, not a project item, so it is left out." }]);
add("2026-05-25", [], [{ h: "Notes", t: "No dated item for your devices on 25 May." }]);
add("2026-05-26", [], [{ h: "Notes", t: "No dated item for your devices on 26 May." }]);
add("2026-05-27", [], [{ h: "Notes", t: "No dated item for your devices on 27 May. Keenetic shipped Beta 4 the next day." }]);

add("2026-05-28", [
  it(K, "Fix", "KeeneticOS 5.1 Beta 4 repairs extender acquisition errors",
    "The build fixes the \"controller DPN document is not accepted\" error that could appear when a Wi-Fi System extender is added to the controller. It also fixes the invalid I1 value error when importing some WireGuard configurations and sorts client names in custom Traffic Monitor views. Both are worth having on a Giga and Sprinter pair.",
    "Keenetic support", "28 May", "https://support.keenetic.com/hero-5g/kn-4110/en/107778-os-5-1.html"),
], []);

add("2026-05-29", [], [{ h: "Notes", t: "No dated item for your devices on 29 May." }]);
add("2026-05-30", [], [{ h: "Notes", t: "A quiet Saturday." }]);
add("2026-05-31", [], [{ h: "Notes", t: "A quiet Sunday. The month ends with nothing new for Xpenology, the Echo Show 8 or the Fitbit Air projects." }]);

let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d, y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${M[m - 1]} ${y}`;
  const title = `My hardware digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Only your own devices and mods. Every item names its source.</p>\n`;
  S.forEach((name, idx) => {
    body += `<h2>${name}</h2>\n`;
    const list = d.w.filter((x) => x.sec === idx);
    if (list.length) list.forEach((x, i) => {
      body += `<h3>${i + 1}. <span class="cat">${x.cat}</span> ${x.title}</h3>\n`;
      body += `<p>${x.text} Source: <a href="${x.url}">${x.srcName}, ${x.srcDate}</a>.</p>\n`;
      items++;
    });
    else body += `<p class="note">No new ${name} item for this date.</p>\n`;
  });
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/hardware/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
