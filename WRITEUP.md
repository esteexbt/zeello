# Zeello: know the device before you pay

**Track:** Social impact
**Live:** https://zeello.vercel.app

## The problem
Used phones and laptops are how most Nigerians get their devices, and the second-hand market runs on trust. Buyers get sold clone iPhones, phones with swapped or faulty parts, phones that are later blocked because they were stolen or never registered with the NCC, and laptops whose specs were inflated to justify the price. Most buyers can't tell, and the seller won't tell them. There's no simple, free tool that checks the device itself in the moment of buying.

## The solution
Zeello is a website the buyer opens **on the device they're about to buy**. With no install, no account and almost no questions, it:

1. **Reads the hardware.** It identifies the real chip and model and compares it with what the seller claims. Clone iPhones can't fake Apple's chip; inflated laptop specs show up as the wrong thread count, memory or graphics.
2. **Tests it automatically.** The speaker and mic test each other with a tone, both cameras are checked for a real picture, and the motion sensor and battery are read.
3. **Guides the human checks.** Touchscreen or trackpad grid, a colour test for dead pixels, buttons, and a full keyboard test on laptops.
4. **Gives a verdict.** A score and one of three plain answers, plus a short "before you pay" list for that exact device: IMEI matching, NCC `*315#`, Apple ID or Google lock, battery health, repair history, BIOS password.
5. **Shares it.** A result card image for WhatsApp or X, and a link that opens the full report anywhere.

It works on iPhone, Android, Windows laptops and Macs from one link, and changes its layout and checks to fit the device.

## Impact
It protects buyers at the exact moment they're about to lose money, and needs nobody else's cooperation: no sellers, shops or registries have to sign up. It also helps honest sellers, who can share a clean Zeello result to prove their device is what they say.

## How it's built
A plain static web app (HTML, CSS and vanilla JavaScript) with no frameworks and no server. All checks run in the browser on the device being checked; nothing is uploaded. Shared links carry the result inside the link itself.

## Credits: libraries, APIs and tools used
- **Browser APIs:** WebGL with `WEBGL_debug_renderer_info` (graphics chip), User-Agent Client Hints (Android model and system version), Web Audio API and MediaDevices `getUserMedia` (speaker, mic and camera tests), DeviceOrientation API (motion sensor), Battery Status API, Canvas API (share card), Web Share API and Clipboard API.
- **Font:** Inter Tight by The Inter Project Authors, self-hosted (SIL Open Font License 1.1). Wordmark outlines made with fontTools.
- **Hosting:** Vercel.
- **Design references (studied, no code copied):** spell.sh, Craftwork, Aceternity UI, 8bitcn, Cult UI, SmoothUI, Planes, Magic UI, Park UI.
- **AI tools:** Claude (Anthropic), used as an AI pair-programmer for research, code and testing.
- **Public information:** Apple's iPhone screen sizes and iOS support lists, and NCC's `*315#` device verification service.

No third-party code libraries were used.

## Disclaimer
Zeello gives guidance, not a guarantee, and is not affiliated with Apple, Google, Samsung, Intel, AMD, NVIDIA, Microsoft, the NCC or any other brand named. Names are used only to identify devices.
