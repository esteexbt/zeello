<p align="center"><img src="og.png" alt="Zeello — know the device before you pay" width="760"></p>

Every day, someone in Nigeria hands over their savings for a used phone or laptop and walks away with a problem. Sometimes it's a clone dressed up as an iPhone. Sometimes it's a "Core i7, 16GB, RTX" laptop that turns out to be a tired i3. Sometimes it's a phone that gets blocked a week later because it was stolen, or locked to someone else's account.

The seller knows. The buyer doesn't. Zeello closes that gap in about a minute.

**[Open Zeello →](https://zeello.vercel.app)**

---

## How it works

1. **Open Zeello on the device you're about to buy.** No app to install, no account, nothing to type.
2. **Tell it what the seller is calling it**, if you like. Skip it and Zeello still works.
3. **Let it scan.** Zeello reads the hardware inside and tests the speaker, mic, cameras, sensors and battery on its own.
4. **Read the verdict.** A score, a clear answer (*Looks genuine*, *Be careful*, or *Don't pay*), and the exact checks to do before money changes hands.

## What it catches

**Phones**
- **Clones.** A fake iPhone can copy the logo, the box and the screens, but not Apple's chip. Zeello reads the chip itself.
- **Wrong model.** "iPhone 15 Pro" that's really an 11. A "Galaxy S24" running a budget chip.
- **Faults.** Dead speaker or mic, black cameras, a silent motion sensor, dead spots on the touchscreen, stuck pixels.
- **No more updates.** Phones the maker has stopped supporting.
- **Locks and theft.** Step-by-step checks for Apple ID, Google account lock, IMEI matching and NCC registration (`*315#`).

**Laptops**
- **Fake specs.** "i7" with the threads of an i3, "16GB" that reports 8, "gaming laptop" with no graphics card.
- **Faults.** A full keyboard test where every key lights up, trackpad, display, webcam, speaker and mic.
- **Hidden costs.** Worn battery, old processor generation, Windows 10 with no free security updates, BIOS passwords.

## Share the result

Every scan makes a clean result card to send on WhatsApp or X, plus a link that opens the full report on any phone or laptop. Show the seller, show a friend, keep it as proof.

## Private by design

Everything runs on the device being checked. Nothing is uploaded and there are no accounts. A shared link carries the result inside itself, so no server ever sees it.

## Honest about limits

A website can't read a phone's IMEI, the iCloud or Google lock status, or battery health. So Zeello doesn't pretend to. For those, it tells you exactly where to look and what a bad answer means.

---

## For developers

Zeello is a plain static site: `index.html`, `styles.css`, `app.js` and `models.js`. There's no build step and no dependencies.

```
npx serve .          # run locally
npx vercel --prod    # deploy
```

- `models.js`: every iPhone's screen size and last supported iOS, Android brand model codes, and which chips real flagship phones use.
- `app.js`: device reading, identity checks, the automatic tests, the eye tests, scoring and the share card.
- `probe/`: a raw hardware readout page used while building the detection.

### Built with
- **WebGL** `WEBGL_debug_renderer_info`: reads the real graphics chip
- **User-Agent Client Hints**: real Android model code and system version
- **Web Audio API** + **MediaDevices (getUserMedia)**: speaker and mic loopback test, camera tests
- **DeviceOrientation**, **Battery Status** and **Canvas** APIs
- **Inter Tight** (Google Fonts, SIL Open Font License)
- **Vercel**: hosting
- **Claude** (Anthropic): AI pair-programmer for research and code

Design by Estee.
