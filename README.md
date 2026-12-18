<img src="og.png" alt="Zeello — know the device before you pay" width="100%">

<p align="center"><b>Zeello scans a used phone or laptop in about a minute and tells you if it's real, if it works, and what to check before you pay.</b></p>

<p align="center"><a href="https://zeello.vercel.app"><b>Open Zeello →</b></a></p>

---

## Every used device hides a story

The iPhone that was really a clone. The "Core i7, 16GB, gaming laptop" that turned out to be a tired old i3. The phone that got blocked a week later because it was stolen. The one that locked itself to a stranger's account the moment it was reset.

In Nigeria, most phones and laptops are bought used, and almost everyone has a story like this. Every one of those buyers held the device in their hands before paying. They just couldn't see inside it.

**Zeello is the glass you hold up to it.**

<img src="brand/guide-02.png" alt="The Zeello orb: four lights, four questions" width="100%">

The Zeello orb is a clear glass sphere with four lights behind it. Each light is a question every buyer needs answered:

| | Question | What Zeello checks |
|---|---|---|
| 🔵 | **Is it real?** | The chip and model inside, against what the seller claims |
| 🩷 | **Does it work?** | Speaker, mic, cameras, sensors, screen, keyboard, battery |
| 🟠 | **Is it free to sell?** | Apple ID and Google locks, IMEI, NCC `*315#`, signs of theft |
| 🟣 | **What should I do?** | One straight answer: *Looks genuine*, *Be careful*, or *Don't pay* |

## How it works

**1. Open Zeello on the device you're about to buy.** No app, no account, no phone expert needed.

**2. Let it scan.** Zeello reads the hardware inside and tests it on its own. If you like, tell it what the seller is calling the device and it will check the claim.

**3. Get your answer.** A score, a verdict, and a short "before you pay" list made for that exact device.

## What it catches

**On phones**
- **Clones.** A fake iPhone can copy the logo, the box and the screens. It can't copy Apple's chip.
- **The wrong model.** An "iPhone 15 Pro" that's really an older iPhone. A "Galaxy S24" running a budget chip.
- **Hidden faults.** Dead speaker or mic, black cameras, a silent motion sensor, touchscreen dead spots, damaged pixels.
- **Phones left behind.** Models the maker has stopped updating.

**On laptops**
- **Fake specs.** An "i7" with the processor of an i3, "16GB" that's really 8, a "gaming laptop" with no graphics card.
- **Hidden faults.** A keyboard test where every key lights up as you press it, plus trackpad, display, webcam, speaker and mic.
- **Hidden costs.** A worn battery, an old processor generation, Windows 10 with no free security updates, a locked BIOS.

## Proof you can share

Every scan becomes a result card for WhatsApp or X, and a link that opens the full report on any phone or laptop. Buyers get a second opinion. Honest sellers get proof that says more than "e dey work well, no wahala."

## Private by design

Zeello runs entirely on the device being checked. Nothing is uploaded, nothing is stored, and there's no account. Even a shared link carries the result inside itself.

## Honest about its limits

No website can read a phone's IMEI, its iCloud or Google lock, or its battery health. Zeello doesn't pretend to. Where it can't see, it tells you exactly where to look and what a bad answer means.

## The brand

Zeello is designed to feel calm in a tense moment: dark, quiet, with colour only where it means something.

<img src="brand/guide-overview.png" alt="Zeello brand guide: logo, colour, type and voice, shape" width="100%">

The full guide is in [`brand/Zeello-Brand-Guide.pdf`](brand/Zeello-Brand-Guide.pdf), and every logo file (SVG, PNG and JPG) is in [`brand/`](brand).

## The small print

Zeello gives guidance, not a guarantee. It reads what a browser is allowed to read, and some things can be hidden or faked beyond that. Always do the checks it lists before you pay.

Zeello is an independent project. It isn't affiliated with, endorsed by or sponsored by Apple, Google, Samsung, Tecno, Infinix, itel, Xiaomi, Oppo, Vivo, Realme, Intel, AMD, NVIDIA, Microsoft or the Nigerian Communications Commission. Their names are used only to identify devices and services.

## Where it's going

- Stolen and blacklist checks straight from IMEI databases
- Verified results that can't be edited, for shops that want to prove their stock
- Tablets, smartwatches and more laptop brands
- Pidgin, Yoruba, Igbo and Hausa

---

<details>
<summary><b>For developers</b></summary>

<br>

Zeello is a plain static site with no build step and no dependencies.

| File | What it does |
|---|---|
| `index.html` | Page shell, icons and link previews |
| `styles.css` | The design system |
| `app.js` | Device reading, identity checks, tests, scoring, share card |
| `models.js` | iPhone screen sizes and iOS support, Android model codes, flagship chips |
| `brand/` | Logo files and brand guide |

```
npx serve .          # run locally
npx vercel --prod    # deploy
```

**Built with:** WebGL `WEBGL_debug_renderer_info`, User-Agent Client Hints, Web Audio API, MediaDevices `getUserMedia`, DeviceOrientation, Battery Status, Canvas, Web Share and Clipboard APIs · Inter Tight (self-hosted, SIL Open Font License, see `fonts/OFL.txt`) · Vercel · Claude (Anthropic) as AI pair-programmer.

</details>

<p align="center"><sub>Built for Zura Hack: Beta Edition · Brand and design by Estee</sub></p>
