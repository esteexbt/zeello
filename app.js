(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const an = (w) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
  const app = $('#app');
  const BRAND = 'Zeello';
  // Hashtag for the X challenge. Change it here and every drafted post uses the new one.
  const SHARE_TAG = '#Zeello';
  const UA = navigator.userAgent;
  let LAP = !(/Android|iPhone|iPod|iPad/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1));
  const b64e = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64d = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
  let SHARED = null;
  try { const h = location.hash.match(/^#r=(.+)$/); if (h) SHARED = JSON.parse(b64d(h[1])); } catch (e) { SHARED = null; }
  if (SHARED) LAP = SHARED.k === 'l';
  const NOUN = LAP ? 'laptop' : 'phone';
  const TESTS = LAP ? [['sound', 'Speaker & mic', 'speaker'], ['front', 'Webcam', 'webcam']] : [['sound', 'Speaker & mic', 'speaker'], ['rear', 'Back camera', 'camera'], ['front', 'Front camera', 'selfie'], ['motion', 'Motion sensor', 'motion']];
  document.documentElement.classList.add(LAP ? 'is-lap' : 'is-phone');

  // ---------- Icons ----------
  const P = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cross: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    dash: '<path d="M7 12h10"/>',
    speaker: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>',
    camera: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2.5h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.5" r="3.5"/>',
    selfie: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><circle cx="12" cy="6" r="1"/>',
    motion: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/>',
    battery: '<rect x="3" y="8" width="16" height="9" rx="2.5"/><path d="M21 11v3"/><path d="M6 11.5h6"/>',
    touch: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.5" opacity=".5"/>',
    display: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
    buttons: '<rect x="7" y="2.5" width="10" height="19" rx="3"/><path d="M17 7h1.5M17 10.5h1.5"/>',
    iphone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 5h3"/>',
    android: '<rect x="6.5" y="2.5" width="11" height="19" rx="2"/><circle cx="12" cy="5.2" r=".6"/>',
    chev: '<path d="M9.5 6.5l5.5 5.5-5.5 5.5"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M9.5 10h.01M12.5 10h.01M15.5 10h.01M18 10h.01M7.5 14h9"/>',
    trackpad: '<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4 15h16M12 15v4"/>',
    plug: '<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5"/>',
    webcam: '<circle cx="12" cy="10" r="6.5"/><circle cx="12" cy="10" r="2.5"/><path d="M8 20.5h8M12 16.5v4"/>'
  };
  const ic = (n, cls = '') => '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + P[n] + '</svg>';

  const tag = (n, attrs, inner) => '<' + n + ' ' + attrs + '>' + inner + '</' + n + '>';
  const X_LOGO = tag('svg', 'class="x-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"', tag('path', 'd="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"', ''));
  // ---------- State ----------
  const fresh = () => ({ screen: 'home', claim: { platform: '', brand: '', model: '', cpu: '', ram: '', gpu: '' }, device: null, identity: null, auto: {}, manual: {}, imei: '', at: null });
  let state = fresh();
  try { const s = sessionStorage.getItem('zeello'); if (s) state = Object.assign(fresh(), JSON.parse(s)); } catch (e) {}
  if (state.screen === 'scan') state.screen = state.identity ? 'report' : 'home';
  if (SHARED) {
    state = fresh(); state.screen = 'report'; state.at = SHARED.at;
    state.identity = { name: SHARED.n || '', status: SHARED.s || 'warn', title: SHARED.t || '', text: SHARED.x || '', facts: SHARED.f || [], updates: SHARED.u || null };
    state.auto = SHARED.a || {}; state.manual = SHARED.m || {};
  }
  const save = () => { if (SHARED) return; try { sessionStorage.setItem('zeello', JSON.stringify(state)); } catch (e) {} };
  const go = (s) => { state.screen = s; save(); render(); window.scrollTo(0, 0); };

  // ---------- Reading the phone ----------
  async function readDevice() {
    const d = { renderer: '', vendor: '', model: '', platform: '', platformVersion: '', ua: navigator.userAgent };
    try {
      const gl = document.createElement('canvas').getContext('webgl', LAP ? { powerPreference: 'high-performance' } : undefined);
      if (gl) { const x = gl.getExtension('WEBGL_debug_renderer_info'); d.vendor = x ? gl.getParameter(x.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR); d.renderer = x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); }
    } catch (e) {}
    try { if (navigator.userAgentData) { const h = await navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']); d.model = h.model || ''; d.platform = navigator.userAgentData.platform || ''; d.platformVersion = h.platformVersion || ''; } } catch (e) {}
    d.iosUA = /iPhone|iPad|iPod/.test(d.ua);
    const m = d.ua.match(/OS (\d+)_/); d.ios = d.iosUA && m ? +m[1] : null;
    // Safari 26 and newer keep saying iOS 18 in the user agent. Its Version/ number is the real iOS version.
    const sv = d.ua.match(/Version\/(\d+)/);
    if (d.ios && sv && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(d.ua)) { d.ios = Math.max(d.ios, +sv[1]); d.iosExact = true; }
    if (!d.platform) d.platform = d.iosUA ? 'iOS' : /Android/.test(d.ua) ? 'Android' : '';
    d.androidMajor = d.platform === 'Android' && d.platformVersion ? +d.platformVersion.split('.')[0] : null;
    d.w = Math.min(screen.width, screen.height); d.h = Math.max(screen.width, screen.height); d.dpr = devicePixelRatio || 1;
    d.apple = /Apple/i.test(d.renderer + d.vendor);
    d.androidChip = /Mali|Adreno|PowerVR|Xclipse|IMG|Immortalis|Maleoon/i.test(d.renderer);
    d.chip = ((d.renderer.match(/(Mali-[A-Z0-9]+( MC\d+)?|Adreno[^,)]*|Xclipse[^,)]*|PowerVR[^,)]*|Immortalis-[A-Z0-9]+( MC\d+)?|Maleoon[^,)]*|Apple GPU)/i) || [''])[0] || '').trim();
    d.touch = navigator.maxTouchPoints > 0;
    d.brave = !!navigator.brave;
    d.cores = navigator.hardwareConcurrency || null;
    d.mem = navigator.deviceMemory || null;
    d.pv = d.platformVersion ? parseInt(d.platformVersion, 10) : null;
    d.win = /Windows/.test(d.ua); d.mac = /Macintosh/.test(d.ua) && !d.iosUA; d.cros = /CrOS/.test(d.ua);
    let g = d.renderer || '';
    if (/^ANGLE \(/.test(g)) { const parts = g.slice(7, -1).split(', '); g = parts[1] || g; }
    g = g.replace(/ANGLE Metal Renderer: /, '').replace(/\(R\)|\(TM\)/g, '').replace(/\s*\(0x[0-9a-f]+\)/i, '').replace(/\s*(Direct3D|vs_|OpenGL|Metal|, Unspecified).*$/, '').replace(/\s+/g, ' ').trim();
    d.gpuName = g;
    d.mchip = (g.match(/Apple M\d+( Pro| Max| Ultra)?/) || [''])[0];
    d.gpuKind = /NVIDIA|GeForce|RTX|GTX|Quadro/i.test(g) ? 'nvidia' : /Radeon.*(RX|Pro )/i.test(g) ? 'amd' : /Radeon|AMD/i.test(g) ? 'amd-int' : /Intel|Iris|UHD|HD Graphics/i.test(g) ? 'intel' : /Apple/i.test(g) ? 'apple' : '';
    return d;
  }

  const brandOf = (id) => window.ANDROID_BRANDS.find((b) => b.id === id);
  // Picker value for an iPhone that isn't in Zeello's list yet.
  const UNLISTED = 'unlisted';
  // Only say what the browser actually showed. A website can prove an Apple or Android chip,
  // but not the exact model, so the result says what fits and what to check by hand.
  function identify(claim, d) {
    const r = { status: 'good', name: '', title: '', text: '', updates: null, facts: [] };
    const said = claim.platform === 'ios' && claim.model && claim.model !== UNLISTED ? window.IPHONES.find((p) => p.name === claim.model) : null;
    const known = !!(said && said.w);
    let iphones = [], fits = false, sized = () => false;
    if (d.apple && d.iosUA) {
      const ios = d.ios ? (d.iosExact ? d.ios : Math.min(d.ios, 18)) : 0;
      // Every iPhone that could show this screen, with Display Zoom off or on.
      sized = (p) => { const z = (window.IPHONE_ZOOM || {})[p.w + 'x' + p.h]; return !!p.w && p.dpr === d.dpr && ((p.w === d.w && p.h === d.h) || (!!z && z[0] === d.w && z[1] === d.h)); };
      iphones = window.IPHONES.filter((p) => sized(p) && (!ios || p.maxIOS >= ios));
      fits = known && iphones.includes(said);
      r.name = fits ? claim.model : iphones.length === 1 ? iphones[0].name : 'iPhone';
      const maxes = (fits ? [said] : iphones).map((p) => p.maxIOS);
      if (iphones.length && Math.max(...maxes) < 99) r.updates = { status: 'warn', text: 'No longer updated by Apple (last: iOS ' + Math.max(...maxes) + ')' };
      else if (iphones.length) r.updates = { status: 'good', text: 'Still gets Apple updates' };
    } else if (d.androidChip || d.model || /Android/.test(d.ua)) {
      const b = window.ANDROID_BRANDS.find((x) => x.id !== 'other' && d.model && x.match.test(d.model));
      r.name = d.model ? (b && !/^(TECNO|Infinix|itel)/i.test(d.model) ? b.name.split(' ')[0] + ' ' : '') + d.model : 'Android phone';
      if (d.androidMajor) r.updates = d.androidMajor < 13 ? { status: 'warn', text: 'Android ' + d.androidMajor + ' · likely no security updates' } : { status: 'good', text: 'Android ' + d.androidMajor };
    } else {
      r.name = 'Unknown device';
    }
    r.facts.push(['Chip', d.chip || 'Hidden']);
    if (d.model) r.facts.push(['Model code', d.model]);
    r.facts.push(['System', d.ios ? 'iOS ' + d.ios + (!d.iosExact && d.ios >= 18 ? '+' : '') : d.platform ? d.platform + (d.androidMajor ? ' ' + d.androidMajor : '') : 'Unknown']);
    r.facts.push(['Screen', d.w + ' × ' + d.h + ' @' + d.dpr + 'x']);

    const set = (status, title, text) => { r.status = status; r.title = title; r.text = text; return r; };
    // Says iPhone, but the browser shows an Android chip.
    if (d.iosUA && d.androidChip) return set('bad', 'Not a real iPhone', 'It says iPhone, but the chip inside is ' + d.chip + '. Real iPhones only have Apple chips, so this is an Android clone.');
    if (claim.platform === 'ios' && !d.apple) {
      if (d.androidChip) return set('bad', 'Not an iPhone', 'Real iPhones only have Apple chips. This one has ' + d.chip + ', so it is a clone.');
      if (/Android/.test(d.ua)) return set('bad', 'Not an iPhone', 'Real iPhones run iOS, and this one runs Android, so it is a clone.');
    }
    if (claim.platform === 'ios' && d.apple && claim.model) {
      if (known && iphones.length && !fits) {
        const why = d.iosExact && said.maxIOS < d.ios && sized(said)
          ? 'it runs iOS ' + d.ios + ', which ' + an(claim.model) + ' can\'t run.'
          : 'its screen size doesn\'t fit ' + an(claim.model) + ', even with Display Zoom on.' + (iphones.length <= 3 ? ' It fits ' + iphones.map((p) => p.name).join(' or ') + '.' : '');
        return set('warn', 'Doesn\'t match ' + an(claim.model), 'It\'s a real iPhone, but ' + why + ' Check the model in Settings › General › About.');
      }
      const others = iphones.filter((p) => p !== said);
      const note = fits
        ? 'Its screen fits ' + an(claim.model) + '. ' + (others.length === 1 ? 'The ' + others[0].name + ' has the same screen, so a website can\'t tell them apart.' : others.length > 1 ? 'Other iPhones, like the ' + others[others.length - 1].name + ', have the same screen, so a website can\'t tell them apart.' : '')
        : claim.model === UNLISTED ? 'Your model isn\'t in Zeello\'s list yet, so it can\'t check the exact model.'
        : !known ? 'Zeello doesn\'t know the ' + claim.model + '\'s screen size yet, so it can\'t check the exact model.'
        : 'Zeello doesn\'t recognise this screen size, so it can\'t check the exact model.';
      r.facts.push(['Exact model', 'Check in Settings']);
      return set('good', 'Real iPhone', 'The Apple chip and iOS show it\'s a real iPhone. ' + note + ' Settings › General › About shows the exact model.');
    }
    if (claim.platform === 'android') {
      if (d.apple) return set('bad', 'This is an iPhone', 'The seller said Android, but this device has Apple hardware.');
      const b = brandOf(claim.brand);
      if (b && b.id !== 'other' && d.model && !b.match.test(d.model)) {
        const other = window.ANDROID_BRANDS.find((x) => x.id !== 'other' && x.id !== b.id && x.match.test(d.model));
        if (other) return set('bad', 'Not ' + an(b.name), 'The phone reports model code ' + d.model + ', which is ' + an(other.name) + ' code, not ' + an(b.name) + ' one.');
        return set('warn', 'Model code not recognised', 'The phone reports model code ' + d.model + '. Zeello doesn\'t know it as ' + an(b.name) + ' code, so check that Settings › About phone shows the model the seller named.');
      }
      const f = window.ANDROID_FLAGSHIPS.find((x) => b && x.brand === b.id && claim.model && x.test.test(claim.model));
      if (f && d.androidChip && !f.gpu.test(d.renderer)) return set('bad', 'Wrong chip inside', 'A real ' + claim.model + ' uses ' + f.chipText + '. This one has ' + d.chip + '. That points to a clone.');
      if (f && d.androidChip) return set('good', 'Chip matches', 'It has ' + d.chip + ', the kind of chip a real ' + claim.model + ' uses. Clones can copy a model name, so also check Settings › About phone and match the IMEI on the box.');
    }
    // Flagship model code with a budget chip, even without a claim
    if (/^SM-(S9|F9|F7|N9)/i.test(d.model) && d.androidChip && !/Adreno|Xclipse|Mali-G7[78]/i.test(d.renderer)) return set('bad', 'Wrong chip inside', 'It calls itself a Samsung flagship (' + d.model + ') but runs a ' + d.chip + ' chip. Real ones don\'t.');
    // Some browsers hide the chip from websites. That says nothing about the phone, so the verdict waits.
    if (!d.apple && !d.androidChip) return d.brave
      ? set('na', 'Chip hidden by Brave', 'Brave hides the chip from websites, so Zeello can\'t tell if this phone is original. Tap the Brave icon in the address bar, turn Shields off for this site, then scan again. Or open Zeello in Chrome.')
      : set('na', 'Chip hidden by browser', 'This browser hides the chip from websites, so Zeello can\'t tell if this phone is original. Open Zeello in Chrome on Android or Safari on iPhone and scan again.');
    if (d.apple) return set('good', 'Real iPhone', 'The Apple chip and iOS show it\'s a real iPhone. A website can\'t tell the exact model, so check Settings › General › About.');
    return set('good', 'No clone signs found', 'The chip' + (d.model ? ' and model code ' + d.model : '') + ' didn\'t show any sign of a clone. Budget phones and clones can share chips, so also check Settings › About phone and match the IMEI on the box.');
  }

  const LAPTOP_CPUS = [
    { id: 'i3', name: 'Intel Core i3', brand: 'intel', bad: 4 },
    { id: 'i5', name: 'Intel Core i5', brand: 'intel', bad: 4, warn: 4 },
    { id: 'i7', name: 'Intel Core i7', brand: 'intel', bad: 4, warn: 4 },
    { id: 'i9', name: 'Intel Core i9', brand: 'intel', bad: 12 },
    { id: 'ultra', name: 'Intel Core Ultra', brand: 'intel', bad: 12 },
    { id: 'celeron', name: 'Intel Celeron / Pentium', brand: 'intel', bad: 0 },
    { id: 'r3', name: 'AMD Ryzen 3', brand: 'amd', bad: 4 },
    { id: 'r5', name: 'AMD Ryzen 5', brand: 'amd', bad: 8 },
    { id: 'r7', name: 'AMD Ryzen 7', brand: 'amd', bad: 8 },
    { id: 'r9', name: 'AMD Ryzen 9', brand: 'amd', bad: 16 },
    { id: 'm', name: 'Apple M chip', brand: 'apple', bad: 8 },
    { id: 'other', name: 'Other / not sure', brand: '', bad: 0 }
  ];
  const LAPTOP_RAM = [['4', '4 GB'], ['8', '8 GB'], ['16', '16 GB'], ['32', '32 GB or more']];
  const LAPTOP_GPU = [['builtin', 'Built-in only'], ['nvidia', 'NVIDIA GeForce / RTX'], ['amd', 'AMD Radeon (dedicated)']];

  function identifyLaptop(claim, d) {
    const os = d.win ? (d.pv == null ? 'Windows' : d.pv >= 13 ? 'Windows 11' : 'Windows 10') : d.mac ? 'macOS' + (d.pv ? ' ' + d.pv : '') : d.cros ? 'ChromeOS' : /Linux/.test(d.ua) ? 'Linux' : 'Unknown';
    const r = { status: 'good', name: d.mac ? (d.mchip ? 'MacBook · ' + d.mchip : 'Mac') : d.cros ? 'Chromebook' : d.win ? 'Windows laptop' : 'Laptop', title: '', text: '', updates: null, facts: [] };
    // Brave swaps the graphics name for a generic one, and some browsers hide it. Then the hardware numbers can't be trusted either.
    const masked = d.brave || !d.renderer;
    r.facts = [
      ['Processor', d.cores && !d.brave ? d.cores + ' threads' : 'Hidden'],
      ['Graphics', masked ? 'Hidden' : d.gpuName || 'Hidden'],
      d.mem && !d.brave ? ['Memory', 'About ' + d.mem + ' GB'] : null,
      ['System', os],
      ['Screen', Math.round(screen.width * d.dpr / 2) * 2 + ' × ' + Math.round(screen.height * d.dpr / 2) * 2],
      d.touch ? ['Touchscreen', 'Yes'] : null
    ].filter(Boolean);
    if (d.win && d.pv != null && d.pv < 13) r.updates = { status: 'warn', text: 'Windows 10 · no free security updates' };

    const issues = [];
    const add = (s, title, text, f) => issues.push({ s, title, text, f });
    const cpu = LAPTOP_CPUS.find((c) => c.id === claim.cpu);
    if (cpu && cpu.brand === 'apple' && !d.mac) add('bad', 'Not a Mac', 'The seller said Apple M chip, but this is a ' + os + ' laptop.', 'System');
    if (masked && !issues.length) {
      r.status = 'na'; r.title = d.brave ? 'Hidden by Brave' : 'Graphics hidden by browser';
      r.text = d.brave ? 'Brave hides the graphics chip and hardware numbers from websites, so Zeello can\'t check them. Click the Brave icon in the address bar, turn Shields off for this site, then scan again. Or open Zeello in Chrome or Edge.' : 'This browser hides the graphics chip from websites, so Zeello can\'t check the processor or graphics. Open Zeello in Chrome or Edge and scan again.';
      return r;
    }
    if (cpu && cpu.id !== 'other' && !masked) {
      if (cpu.brand === 'intel' && d.gpuKind === 'amd-int') add('bad', 'Not an Intel processor', 'Its built-in graphics are AMD Radeon, which means an AMD Ryzen processor is inside.', 'Graphics');
      else if (cpu.brand === 'amd' && d.gpuKind === 'intel') add('bad', 'Not an AMD processor', 'Its built-in graphics are Intel, which means an Intel processor is inside.', 'Graphics');
      if (d.cores && d.cores < cpu.bad) add('bad', 'Weaker processor', 'A real ' + cpu.name + ' has at least ' + cpu.bad + ' threads. This one has ' + d.cores + '.', 'Processor');
      else if (d.cores && cpu.warn && d.cores === cpu.warn) add('warn', 'Old ' + cpu.name, 'Only ' + cpu.name + ' chips from 2017 or earlier have ' + d.cores + ' threads. Check the generation below.', 'Processor');
    }
    // Chrome before version 147 never reports more than 8 GB, so 8 can mean "8 or more".
    const chromeV = +((d.ua.match(/Chrome\/(\d+)/) || [])[1] || 0);
    const memCapped = d.mem === 8 && chromeV > 0 && chromeV < 147;
    if (claim.ram && d.mem && !masked && !memCapped) {
      const c = +claim.ram;
      if (c >= d.mem * 4 && d.mem < 8) add('bad', 'Less memory', 'The seller said ' + c + ' GB. This laptop reports about ' + d.mem + ' GB.', 'Memory');
      else if (c >= d.mem * 2) add('warn', 'Memory may be lower', 'The seller said ' + c + ' GB, but it reports about ' + d.mem + ' GB. Check Settings › System › About.', 'Memory');
    }
    if (claim.gpu === 'nvidia' && d.gpuKind !== 'nvidia' && !masked) {
      if (d.mac) add('bad', 'No NVIDIA graphics', 'Macs don\'t have NVIDIA graphics.', 'Graphics');
      else add('warn', 'NVIDIA graphics not seen', 'The browser only saw ' + (d.gpuName || 'built-in graphics') + '. Some laptops hide NVIDIA from the browser, so open Device Manager › Display adapters. No NVIDIA there means it isn\'t a gaming laptop.', 'Graphics');
    }
    if (claim.gpu === 'amd' && d.gpuKind !== 'amd' && !masked) add('warn', 'Radeon graphics not seen', 'The browser only saw ' + (d.gpuName || 'built-in graphics') + '. Open Device Manager › Display adapters to confirm.', 'Graphics');

    const worst = issues.find((i) => i.s === 'bad') || issues.find((i) => i.s === 'warn');
    if (worst) {
      r.status = worst.s; r.title = issues.length > 1 ? issues.length + ' things don\'t match' : worst.title;
      r.text = issues.map((i) => i.text).join(' ');
      for (const i of issues) { const f = r.facts.find((x) => x[0] === i.f); if (f && f[2] !== 'bad') f[2] = i.s; }
    }
    else if (claim.cpu || claim.ram || claim.gpu) { r.title = 'No mismatches found'; r.text = 'Nothing Zeello could check goes against what the seller said. A website can\'t see the exact processor or the storage, so check those below.'; }
    else { r.title = 'Here\'s what\'s inside'; r.text = 'Compare these with what the seller told you.'; }
    return r;
  }

  // ---------- Automatic tests ----------
  let media = null, actx = null, motionAsk = null;
  // A blocked permission means the person said no, not that the part is broken.
  // Those tests are marked 'na', left out of the score, and the verdict waits until they're allowed.
  const PERM_ERR = /NotAllowed|Security|PermissionDenied/;
  const canMedia = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const howToAllow = () => {
    const d = state.device || {};
    if (d.iosUA && !/CriOS|FxiOS|EdgiOS/.test(d.ua || '')) return 'If Safari doesn\'t ask again, tap aA in the address bar › Website Settings, allow it, then test again.';
    return 'If you aren\'t asked again, tap the icon left of the web address, allow it, then test again.';
  };
  const blocked = (need) => ({ status: 'na', need, text: 'Needs ' + (need === 'mic' ? 'microphone' : need) + ' access', hint: (canMedia() || need === 'motion' ? 'Tap Allow when asked. ' + howToAllow() : 'This browser can\'t open the camera or microphone. Open Zeello in Safari or Chrome.') });
  async function getMedia() {
    if (media) return media;
    media = {};
    try { media.audio = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch (e) { media.audioErr = (e && e.name) || 'Error'; }
    return media;
  }

  async function testSound() {
    if (!canMedia() || (media.audioErr && PERM_ERR.test(media.audioErr))) return blocked('mic');
    if (media.audioErr || !media.audio) return { status: 'warn', text: media.audioErr === 'NotFoundError' ? 'No microphone found' : 'Microphone didn\'t start', hint: 'Close other apps using the microphone, then test again.' };
    if (!actx) return { status: 'warn', text: 'Sound test couldn\'t run' };
    try {
      if (actx.state === 'suspended') await actx.resume();
      const an = actx.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = 0.2;
      actx.createMediaStreamSource(media.audio).connect(an);
      const buf = new Float32Array(an.frequencyBinCount);
      const level = (f) => { an.getFloatFrequencyData(buf); const i = Math.round(f / (actx.sampleRate / an.fftSize)); return Math.max(buf[i - 1], buf[i], buf[i + 1]); };
      const measure = async (f, ms) => { let m = -200; const end = performance.now() + ms; while (performance.now() < end) { m = Math.max(m, level(f)); await wait(30); } return m; };
      let passes = 0;
      for (const f of [1200, 2600]) {
        const base = await measure(f, 300);
        const o = actx.createOscillator(), g = actx.createGain();
        o.frequency.value = f; g.gain.value = 0.0001; o.connect(g).connect(actx.destination);
        o.start(); g.gain.exponentialRampToValueAtTime(0.7, actx.currentTime + 0.05);
        const peak = await measure(f, 650);
        g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.05); o.stop(actx.currentTime + 0.08);
        if (peak - base > 14) passes++;
        await wait(150);
      }
      return passes >= 1 ? { status: 'good', text: 'Both work' } : { status: 'warn', text: 'Couldn\'t hear the test sound', hint: 'Turn the volume up' + (state.device && state.device.iosUA ? ' and silent mode off' : '') + ', then test again.' };
    } catch (e) { return { status: 'warn', text: 'Sound test couldn\'t run' }; }
  }

  async function testCamera(facing) {
    let s;
    try {
      if (!canMedia()) return blocked('camera');
      try { s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { exact: facing }, width: { ideal: 1280 } } }); }
      catch (e) { if (PERM_ERR.test((e && e.name) || '')) throw e; s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing } }); }
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.srcObject = s; await v.play();
      const c = document.createElement('canvas'); c.width = 64; c.height = 48; const x = c.getContext('2d');
      let mean = 0, sd = 0;
      for (let k = 0; k < 10; k++) {
        await wait(250);
        x.drawImage(v, 0, 0, 64, 48);
        const px = x.getImageData(0, 0, 64, 48).data; let sum = 0, sq = 0, n = 0;
        for (let i = 0; i < px.length; i += 4) { const l = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; sum += l; sq += l * l; n++; }
        const m = sum / n, d2 = Math.sqrt(Math.max(0, sq / n - m * m));
        if (m > mean) mean = m; if (d2 > sd) sd = d2;
        if (k >= 2 && (mean >= 6 || sd >= 4)) break;
      }
      s.getTracks().forEach((t) => t.stop());
      if (mean < 6 && sd < 4) return { status: 'warn', text: 'Picture was black', hint: 'Make sure the lens isn\'t covered or facing the table, then tap to test again.' };
      return { status: 'good', text: 'Working' };
    } catch (e) {
      if (s) s.getTracks().forEach((t) => t.stop());
      const n = (e && e.name) || '';
      if (!s && PERM_ERR.test(n)) return blocked('camera');
      if (!s && (n === 'NotFoundError' || n === 'OverconstrainedError')) return { status: 'warn', text: 'No camera found', hint: 'This camera didn\'t show up at all. On a phone that can mean a faulty or missing camera.' };
      return { status: 'warn', text: 'Didn\'t start', hint: 'Close other apps using the camera and test again. If it still won\'t start, it may be faulty.' };
    }
  }

  async function testMotion() {
    let got = 0;
    const on = (e) => { if (e.gamma != null) got++; };
    addEventListener('deviceorientation', on);
    await wait(2600);
    removeEventListener('deviceorientation', on);
    if (!got) return { status: 'warn', text: 'No sensor data', hint: 'Motion access may be blocked. On a faulty phone the sensor stays silent.' };
    return { status: 'good', text: 'Responding' };
  }

  async function testBattery() {
    if (!navigator.getBattery) return null;
    try { const b = await navigator.getBattery(); return { status: 'good', text: Math.round(b.level * 100) + '%' + (b.charging ? ' · charging' : '') }; } catch (e) { return null; }
  }

  const AUTO = LAP ? [
    { id: 'identity', name: 'Reading processor and graphics', island: 'Reading hardware' },
    { id: 'sound', name: 'Speaker and microphone', island: 'Playing a test sound' },
    { id: 'front', name: 'Webcam', island: 'Opening webcam' },
    { id: 'battery', name: 'Battery', island: 'Checking battery' }
  ] : [
    { id: 'identity', name: 'Reading the chip and model', island: 'Reading hardware' },
    { id: 'sound', name: 'Speaker and microphone', island: 'Playing a test sound' },
    { id: 'rear', name: 'Back camera', island: 'Opening back camera' },
    { id: 'front', name: 'Front camera', island: 'Opening front camera' },
    { id: 'motion', name: 'Motion sensor', island: 'Tilt the phone a little' },
    { id: 'battery', name: 'Battery', island: 'Checking battery' }
  ];

  async function runScan() {
    state.auto = {}; state.at = Date.now(); save();
    const mark = (id, cls, r) => { const el = $('#c-' + id); if (!el) return; el.className = 'chk ' + cls + (r ? ' ' + r.status : ''); if (r) $('.ind', el).innerHTML = ic(r.status === 'good' ? 'check' : r.status === 'bad' ? 'cross' : 'dash'); };
    const island = (t) => { const el = $('#island-t'); if (el) el.textContent = t; };
    for (const step of AUTO) {
      mark(step.id, 'now'); island(step.island);
      let r = null;
      if (step.id === 'identity') { const d = await readDevice(); state.device = d; state.identity = LAP ? identifyLaptop(state.claim, d) : identify(state.claim, d); r = { status: state.identity.status }; await wait(700); }
      else if (step.id === 'sound') { await getMedia(); r = await testSound(); }
      else if (step.id === 'rear') r = await testCamera('environment');
      else if (step.id === 'front') r = await testCamera('user');
      else if (step.id === 'motion') r = (await motionAsk) === 'denied' ? blocked('motion') : await testMotion();
      else if (step.id === 'battery') { r = await testBattery(); await wait(300); }
      if (r) state.auto[step.id] = r;
      save();
      mark(step.id, 'done', r || { status: 'warn' });
    }
    if (media && media.audio) media.audio.getTracks().forEach((t) => t.stop());
    media = null;
    island('Done');
    await wait(500);
    go('report');
  }

  // ---------- Screens ----------
  const S = {};
  S.home = () => '<section class="screen center"><div class="grow center" style="justify-content:center">' +
    '<div class="orb calm"><i></i><i></i><b></b></div>' +
    '<div style="height:44px"></div><h1>Know the ' + NOUN + '<br>before you pay.</h1>' +
    '<p class="muted" style="margin-top:14px;max-width:320px">' + (LAP ? 'Fake specs, worn battery, dead keys or locked. One scan tells you what to watch out for.' : 'Clone, stolen, locked or faulty. One scan tells you what to watch out for.') + '</p>' +
    '</div><div class="foot"><button class="btn btn-white" data-go="claim">Scan this ' + NOUN + '</button><p class="small">Buying a ' + (LAP ? 'phone' : 'laptop') + '? Open <span class="link">' + esc(location.host) + '</span> on it.</p></div></section>';

  S.claim = () => {
    const c = state.claim;
    let field = '';
    const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10l5 5 5-5"/></svg>';
    const pick = (k, label, ph) => '<button class="input pick' + (ph ? ' ph' : '') + '" data-pick="' + k + '"><span>' + esc(label) + '</span>' + chev + '</button>';
    if (LAP) {
      const cpu = LAPTOP_CPUS.find((x) => x.id === c.cpu), ram = LAPTOP_RAM.find((x) => x[0] === c.ram), gpu = LAPTOP_GPU.find((x) => x[0] === c.gpu);
      field = pick('cpu', cpu ? cpu.name : 'Processor', !cpu) + '<div style="height:10px"></div>' + pick('ram', ram ? ram[1] : 'Memory (RAM)', !ram) + '<div style="height:10px"></div>' + pick('gpu', gpu ? gpu[1] : 'Graphics', !gpu);
    }
    if (c.platform === 'ios') field = pick('model', c.model === UNLISTED ? 'My model isn\'t listed' : c.model || 'Which iPhone?', !c.model);
    if (c.platform === 'android') { const b = brandOf(c.brand); field = pick('brand', b ? b.name : 'Brand', !b) + '<div style="height:10px"></div><input id="model" class="input" placeholder="Model, e.g. Galaxy S24 Ultra" value="' + esc(c.model) + '" autocomplete="off">'; }
    return '<section class="screen"><div class="grow claim-top" style="padding-top:72px">' +
      '<p class="label">Optional</p><div style="height:10px"></div><h1>What is the seller calling it?</h1>' +
      '<p class="muted" style="margin-top:12px">So we can catch a mismatch.</p><div style="height:32px"></div>' +
      (LAP ? '' : '<div class="choices"><button data-platform="ios" class="choice' + (c.platform === 'ios' ? ' on' : '') + '">' + ic('iphone') + '<span>iPhone</span></button><button data-platform="android" class="choice' + (c.platform === 'android' ? ' on' : '') + '">' + ic('android') + '<span>Android</span></button></div><div style="height:10px"></div>') + field +
      '</div><div class="foot"><button class="btn btn-white" data-act="start">Start scan</button><button class="btn btn-ghost" data-act="skip-claim">Skip, just scan</button></div></section>';
  };

  S.scan = () => '<div class="island" id="island"><span class="pulse"></span><span id="island-t">Starting</span></div>' +
    '<section class="screen"><div class="grow" style="justify-content:center">' +
    '<div class="orb small"><i></i><i></i><b></b></div><div style="height:36px"></div>' +
    '<h2 class="shimmer" style="text-align:center">Scanning this ' + NOUN + '</h2><p class="small" style="text-align:center;margin-top:8px">' + (LAP ? 'Keep the volume up. Allow the camera and mic.' : 'Keep the volume up. Tap Allow for the camera and mic.') + '</p><div style="height:28px"></div>' +
    '<div class="checks">' + AUTO.map((s) => '<div class="chk" id="c-' + s.id + '"><span class="ind"></span><span>' + s.name + '</span></div>').join('') + '</div>' +
    '</div></section>';

  // Manual tests that need a human eye
  const MANUAL = [
    { id: 'touch', name: 'Touchscreen', icon: 'touch' },
    { id: 'display', name: 'Display', icon: 'display' },
    { id: 'buttons', name: 'Buttons', icon: 'buttons' }
  ];
  const manualTests = () => LAP ? [
    { id: 'keyboard', name: 'Keyboard', icon: 'keyboard' },
    { id: 'touch', name: 'Trackpad', icon: 'trackpad' },
    { id: 'display', name: 'Display', icon: 'display' },
    { id: 'ports', name: 'Charger & ports', icon: 'plug' }
  ] : MANUAL;

  function score() {
    const id = state.identity || { status: 'warn' };
    let s = id.status === 'bad' ? 18 : id.status === 'warn' ? 70 : 96;
    for (const k of ['sound', 'rear', 'front', 'motion']) { const r = state.auto[k]; if (r && r.status === 'warn') s -= 6; if (r && r.status === 'bad') s -= 15; }
    for (const m of manualTests()) { if (state.manual[m.id] === 'fail') s -= 15; }
    if (id.updates && id.updates.status === 'warn') s -= 6;
    s = Math.max(5, Math.min(99, Math.round(s)));
    const status = id.status === 'bad' ? 'bad' : s >= 80 ? 'good' : s >= 55 ? 'warn' : 'bad';
    // Tests the person didn't allow. A clone still gets "Don't pay"; otherwise the verdict waits.
    const need = TESTS.map((t) => state.auto[t[0]]).filter((r) => r && r.status === 'na').map((r) => r.need);
    return { s, status, held: (need.length > 0 || id.status === 'na') && status !== 'bad', need: ['camera', 'mic', 'motion'].filter((n) => need.includes(n)) };
  }
  const needText = (need) => { const w = need.map((n) => n === 'mic' ? 'microphone' : n === 'motion' ? 'motion sensor' : n); return w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w[w.length - 1] : w[0]; };
  const VERDICT = { good: ['Looks genuine', 'Do the checks below before paying.'], warn: ['Be careful', 'Some things need answers before you pay.'], bad: ['Don\'t pay', 'This ' + NOUN + ' isn\'t what it claims to be, or has a serious fault.'] };
  // "Looks genuine" only when Zeello saw a real iPhone or Mac. Otherwise it can only say nothing looked wrong.
  const verdict = (st) => st === 'good' && !/^(iPhone|Mac)/.test((state.identity && state.identity.name) || '') ? ['No red flags found', 'Zeello found nothing wrong. Do the checks below before you pay.'] : VERDICT[st];
  const COLOR = { good: '#4ade80', warn: '#fbbf24', bad: '#f87171' };

  function mustDo() {
    const d = state.device || {}, ios = d.apple || state.claim.platform === 'ios';
    if (LAP && d.mac) return [
      ['Seller signs out of Apple ID', 'System Settings: no name at the top, and Find My Mac off. Otherwise it can be locked after you pay.'],
      ['Look at battery health', 'System Settings › Battery › Battery Health. Over 1000 charge cycles means a new battery soon.'],
      ['Check the storage', 'Apple menu › About This Mac › More Info › Storage. It should match what the seller promised.'],
      ['Match the serial number', 'About This Mac shows it. It must match the sticker under the laptop and the box.'],
      ['Ask for a receipt', 'Laptops have no NCC check. Proof of purchase is your stolen check.']
    ];
    if (LAP) return [
      ['Check the exact processor', 'Settings › System › About. In "i7-1165G7", the 11 is the generation. 8 or higher means 2018 or newer.'],
      ['Look at battery health', 'Open Command Prompt and type <span class="code">powercfg /batteryreport</span>. Under 80% of the design capacity means a worn battery.'],
      ['Check the storage', 'Task Manager › Performance › Disk. It should say SSD, with the size the seller promised.'],
      ['No BIOS password', 'Restart and tap F2 or Del. If it asks for a password, don\'t buy it.'],
      ['Seller removes their account', 'Settings › Accounts should show none of theirs. Best: reset it in front of you.'],
      ['Ask for a receipt', 'Laptops have no NCC check. Proof of purchase is your stolen check.']
    ];
    const list = [
      ['Match the IMEI', 'Dial <span class="code">*#06#</span>. The same number must be on the box and in Settings.', 'imei'],
      ['Check it with the NCC', 'Dial <span class="code">*315#</span> from any Nigerian line. Unverified phones can be cut off.'],
    ];
    if (ios) {
      list.push(['Seller signs out of Apple ID', 'No name at the top of Settings, and Find My off. Otherwise it can be locked after you pay.']);
      list.push(['Look at battery health', 'Settings › Battery › Battery Health. Below 80% means a new battery soon.']);
      list.push(['Look at repair history', 'Settings › General › About. "Unknown part" means it isn\'t genuine.']);
    } else {
      list.push(['Google account removed', 'Settings › Accounts must be empty. Otherwise it locks after a reset.']);
      list.push(['Reset it in front of you', 'It should set up without asking for the old account.']);
      if (d.model) list.push(['Same model in Settings', 'Settings › About phone should show ' + esc(d.model) + '.']);
    }
    return list;
  }

  S.report = () => {
    const id = state.identity || { title: 'Not scanned', text: '', facts: [], name: 'This ' + NOUN, status: 'warn' };
    const sc = score();
    const C = 2 * Math.PI * 44;
    const dot = (status, text) => '<span class="st ' + (status || '') + '">' + esc(text) + '</span>';
    const sec = (h, rows, foot, top = '') => '<div class="sec">' + top + (h ? '<p class="sec-h">' + h + '</p>' : '') + '<div class="rows">' + rows + '</div>' + (foot ? '<p class="sec-f">' + foot + '</p>' : '') + '</div>';
    const row = (k, v, extra = '') => '<div class="row"' + extra + '><span class="k">' + k + '</span><span class="v">' + v + '</span></div>';

    const autoRows = TESTS;
    const hints = autoRows.map((t) => state.auto[t[0]] && state.auto[t[0]].hint).filter(Boolean);

    const shareRow = '<div class="share-row"><button class="btn btn-white btn-x" data-act="x">' + X_LOGO + 'Share on X</button><button class="btn btn-glass" data-act="share">More ways to share</button></div>';
    const foot = (c) => SHARED ? '<div class="foot ' + c + '"><button class="btn btn-white" data-act="own">Scan a device yourself</button></div>' : '<div class="foot ' + c + '"><button class="btn btn-glass" data-act="restart">Scan another ' + NOUN + '</button></div>';
    return '<section class="screen report" style="padding-top:36px"><aside class="side">' +
      // Hero
      '<div class="hero">' +
      (sc.held
        ? '<div class="gauge"><svg viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="44"/></svg><div class="num">–</div></div>' +
          '<p class="eyebrow">' + dot('na', 'Not finished') + '</p>' +
          '<h1>' + esc(id.name) + '</h1>' +
          (id.status === 'na'
            ? '<p class="muted">' + esc(id.text) + (sc.need.length ? ' Allow ' + needText(sc.need) + ' when asked.' : '') + '</p>' +
              (SHARED || !(state.device && state.device.brave) ? '' : '<button class="btn btn-white hero-allow" data-act="rescan">Scan again</button>')
            : '<p class="muted">Zeello needs ' + needText(sc.need) + ' access to finish. Without it, the score wouldn\'t be accurate.</p>' +
              (SHARED ? '' : '<button class="btn btn-white hero-allow" data-act="allow">Allow access and finish</button>'))
        : '<div class="gauge"><svg viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="44"/><circle class="val" cx="50" cy="50" r="44" stroke="' + COLOR[sc.status] + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-off="' + (C * (1 - sc.s / 100)) + '"/></svg><div class="num" data-to="' + sc.s + '">0</div></div>' +
          '<p class="eyebrow">' + dot(sc.status, verdict(sc.status)[0]) + '</p>' +
          '<h1>' + esc(id.name) + '</h1>' +
          '<p class="muted">' + verdict(sc.status)[1] + '</p>') + (SHARED ? '<p class="small shared-note">Shared result · scanned ' + esc(fmtDate(state.at)) + '</p>' : '') + '</div>' + foot('side-foot') + '</aside><div class="main grow">' +
      // This phone
      sec(LAP ? 'What\'s inside' : '',
        row('Hardware', dot(id.status, id.title === 'Here\'s what\'s inside' ? 'No problems seen' : id.title)) +
        id.facts.map((f) => row(esc(f[0]), f[2] ? dot(f[2], f[1]) : esc(f[1]))).join('') +
        (id.updates ? row('Updates', dot(id.updates.status, id.updates.text)) : '') +
        (state.auto.battery ? row('Battery', esc(state.auto.battery.text)) : ''),
        esc(id.text)) +
      // Auto
      sec('Tested automatically',
        autoRows.map((t) => { const r = state.auto[t[0]]; return (SHARED ? '<div class="row">' : '<button class="row" data-retest="' + t[0] + '">') + ic(t[2], 'ico') + '<span class="k">' + t[1] + '</span><span class="v">' + (r ? dot(r.status, r.text) : dot('', 'Not tested')) + '</span>' + (SHARED ? '</div>' : '</button>'); }).join(''),
        hints.length ? esc(hints[0]) : SHARED ? '' : (LAP ? 'Click' : 'Tap') + ' any row to test it again.') +
      // Manual
      sec('Check with your eyes',
        manualTests().map((m) => { const r = state.manual[m.id]; if (SHARED) return '<div class="row">' + ic(m.icon, 'ico') + '<span class="k">' + m.name + '</span><span class="v">' + (r ? dot(r === 'pass' ? 'good' : 'bad', r === 'pass' ? 'Works' : 'Problem') : dot('', 'Not tested')) + '</span></div>'; return '<button class="row" data-manual="' + m.id + '">' + ic(m.icon, 'ico') + '<span class="k">' + m.name + '</span><span class="v">' + (r ? dot(r === 'pass' ? 'good' : 'bad', r === 'pass' ? 'Works' : 'Problem') : '<span class="link">Test</span>') + ic('chev', 'chev') + '</span></button>'; }).join('')) +
      // Before you pay
      (SHARED ? '' : sec('Before you pay',
        mustDo().map((m, i) => '<div class="row todo"><span class="n">' + (i + 1) + '</span><div style="flex:1"><div class="t">' + m[0] + '</div><div class="h">' + m[1] + '</div>' +
          (m[2] === 'imei' ? '<input id="imei" class="input" inputmode="numeric" maxlength="15" placeholder="Type it here to check it" value="' + esc(state.imei) + '" style="margin-top:12px;height:44px;font-size:15px"><div id="imei-res" class="small" style="margin-top:8px">' + imeiRes() + '</div>' : '') +
          '</div></div>').join(''), '', sc.held ? '' : shareRow)) +
      '<p class="fine">Zeello gives guidance, not a guarantee. It can\'t see everything, so always do the checks above before you pay. Everything ran on this device and nothing was uploaded. Zeello isn\'t affiliated with any brand named here.</p>' +
      '</div>' + foot('end-foot') + '</section>';
  };

  const luhn = (s) => { if (!/^\d{15}$/.test(s)) return false; let t = 0; for (let i = 0; i < 15; i++) { let n = +s[14 - i]; if (i % 2) { n *= 2; if (n > 9) n -= 9; } t += n; } return t % 10 === 0; };
  const imeiRes = () => state.imei.length < 15 ? '' : luhn(state.imei) ? '<span class="st good">Real IMEI format. Now match it on the box.</span>' : '<span class="st bad">Not a valid IMEI. Check you typed it right. If you did, someone may have changed it.</span>';

  function animateReport() {
    const v = $('.gauge .val'), n = $('.gauge .num');
    if (!v || !n) return;
    requestAnimationFrame(() => { v.style.strokeDashoffset = v.dataset.off; });
    const to = +n.dataset.to, t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); n.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  // ---------- Share ----------
  const fmtDate = (t) => new Date(t || Date.now()).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  function payload() {
    const id = state.identity || {}, a = {};
    for (const [k, v] of Object.entries(state.auto)) a[k] = { status: v.status, text: v.text };
    return { k: LAP ? 'l' : 'p', n: id.name, s: id.status, t: id.title, x: id.text, f: id.facts, u: id.updates, a, m: state.manual, at: state.at || Date.now() };
  }
  const shareUrl = () => location.origin + location.pathname + '#r=' + b64e(JSON.stringify(payload()));
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };

  let markImg = null;
  async function drawCard() {
    try { await document.fonts.load('300 80px "Inter Tight"'); await document.fonts.load('400 40px "Inter Tight"'); } catch (e) {}
    const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    const F = (w, s) => w + ' ' + s + 'px "Inter Tight", -apple-system, "Segoe UI", Roboto, sans-serif';
    const sc = score(), col = COLOR[sc.status], id = state.identity || {};
    const fit = (t, max) => { t = String(t || ''); if (x.measureText(t).width <= max) return t; while (t.length > 1 && x.measureText(t + '…').width > max) t = t.slice(0, -1); return t + '…'; };

    x.fillStyle = '#08080a'; x.fillRect(0, 0, W, H);
    const g = x.createRadialGradient(W / 2, 120, 0, W / 2, 120, 820); g.addColorStop(0, rgba(col, 0.16)); g.addColorStop(1, 'rgba(8,8,10,0)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(255,255,255,0.03)'; x.lineWidth = 1;
    for (let i = 0; i <= W; i += 60) { x.beginPath(); x.moveTo(i + 0.5, 0); x.lineTo(i + 0.5, H); x.stroke(); }
    for (let j = 0; j <= H; j += 60) { x.beginPath(); x.moveTo(0, j + 0.5); x.lineTo(W, j + 0.5); x.stroke(); }

    x.textBaseline = 'alphabetic';
    const mark = markImg || (markImg = await new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'icons/mark.png'; }));
    if (mark) x.drawImage(mark, 52, 60, 78, 78);
    x.fillStyle = '#f5f5f7'; x.font = F(400, 38); x.textAlign = 'left'; x.fillText(BRAND, mark ? 132 : 72, 112);
    x.fillStyle = 'rgba(245,245,247,0.5)'; x.font = F(300, 28); x.textAlign = 'right'; x.fillText(fmtDate(state.at), W - 72, 110);

    const cx = W / 2, cy = 340, R = 140;
    x.lineCap = 'round'; x.lineWidth = 20;
    x.strokeStyle = 'rgba(255,255,255,0.08)'; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
    x.strokeStyle = col; x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sc.s / 100); x.stroke();
    x.fillStyle = '#f5f5f7'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = F(300, 116); x.fillText(String(sc.s), cx, cy + 4);
    x.textBaseline = 'alphabetic';
    x.fillStyle = col; x.font = F(400, 36); x.fillText(verdict(sc.status)[0], cx, 572);
    let size = 82; x.font = F(300, size);
    while (x.measureText(id.name || '').width > W - 144 && size > 40) { size -= 4; x.font = F(300, size); }
    x.fillStyle = '#f5f5f7'; x.fillText(id.name || '', cx, 670);

    const tests = TESTS
      .filter((t) => state.auto[t[0]]).map((t) => [t[1], state.auto[t[0]].text, state.auto[t[0]].status === 'good' ? '' : state.auto[t[0]].status]);
    const rows = [['Hardware', id.title === 'Here\'s what\'s inside' ? 'No problems seen' : id.title, id.status === 'good' ? '' : id.status], ...(id.facts || []).slice(0, Math.max(2, 6 - tests.length)).map((f) => [f[0], f[1], f[2] || '']), ...tests].slice(0, 7);
    const L = 72, RR = W - 72, rh = 64; let y = 750;
    x.lineWidth = 1.5; x.strokeStyle = 'rgba(255,255,255,0.08)';
    rows.forEach((r, i) => {
      const top = y + i * rh;
      x.beginPath(); x.moveTo(L, top); x.lineTo(RR, top); x.stroke();
      x.textAlign = 'left'; x.font = F(300, 29); x.fillStyle = 'rgba(245,245,247,0.55)'; x.fillText(r[0], L, top + 42);
      x.textAlign = 'right'; x.font = F(400, 29); x.fillStyle = r[2] === 'warn' ? COLOR.warn : r[2] === 'bad' ? COLOR.bad : '#f5f5f7'; x.fillText(fit(r[1], 560), RR, top + 42);
    });
    const end = y + rows.length * rh; x.beginPath(); x.moveTo(L, end); x.lineTo(RR, end); x.stroke();

    x.textAlign = 'center'; x.font = F(300, 26); x.fillStyle = 'rgba(245,245,247,0.42)';
    x.fillText('Scanned with ' + BRAND + ' · ' + location.host, cx, H - 64);
    return c;
  }

  // The card is drawn ahead of time so a tap can share it straight away.
  // Phones only allow sharing right after a tap, and a slow draw can use that up.
  let cardCache = null;
  const cardKey = () => JSON.stringify(payload());
  const cachedCard = () => (cardCache && cardCache.key === cardKey() ? cardCache : null);
  async function getCard() {
    const ready = cachedCard(); if (ready) return ready;
    const key = cardKey();
    const canvas = await drawCard();
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
    const file = new File([blob], BRAND.toLowerCase() + '-scan.png', { type: 'image/png' });
    return (cardCache = { key, blob, file });
  }
  const canShareFiles = () => { try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File([''], 'card.png', { type: 'image/png' })] })); } catch (e) { return false; } };

  // The post people see on X. Short link only, so the image does the talking.
  function postText() {
    const sc = score(), id = state.identity || {};
    const name = id.name && id.name !== 'Unknown device' ? id.name : NOUN;
    const line = { good: verdict('good')[0] === 'Looks genuine' ? 'It looks genuine.' : 'It found no red flags.', warn: 'It flagged a few things I need to check.', bad: 'It didn\'t pass. Good thing I checked.' }[sc.status];
    return 'I just checked my ' + name + ' on ' + BRAND + ' and it scored ' + sc.s + '. ' + line +
      '\n\nCheck if your ' + NOUN + ' is original or fake at ' + location.host + '.\n\n' + SHARE_TAG;
  }

  // mode 'x': save the card, then post on X. Otherwise: share the image or copy the link.
  async function openShare(mode) {
    const url = shareUrl();
    const { blob, file } = await getCard();
    const canFiles = canShareFiles();
    const src = URL.createObjectURL(blob);
    const bg = document.createElement('div'); bg.className = 'sheet-bg share-bg';
    bg.innerHTML = '<div class="sheet share-sheet" role="dialog" aria-label="Share result"><div class="grab"></div>' +
      '<img class="card-preview" src="' + src + '" alt="Scan result card">' +
      (mode === 'x'
        ? '<div class="share-actions"><button class="btn btn-white" data-s="save">Save image</button><button class="btn btn-glass" data-s="post">' + X_LOGO + 'Post on X</button></div></div>'
        : '<div class="share-actions"><button class="btn btn-white" data-s="img">' + (canFiles ? 'Share image' : 'Save image') + '</button><button class="btn btn-glass" data-s="link">Copy link</button></div></div>');
    let saved = false;
    const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); saved = true; };
    const close = () => { bg.classList.add('out'); setTimeout(() => { bg.remove(); URL.revokeObjectURL(src); }, 200); };
    bg.addEventListener('click', (e) => {
      e.stopPropagation();
      const b = e.target.closest('[data-s]');
      if (!b) { if (!e.target.closest('.sheet')) close(); return; }
      if (b.dataset.s === 'save') {
        if (!saved) save(); b.textContent = 'Saved';
        // Saved, so Post on X becomes the main button
        b.classList.replace('btn-white', 'btn-glass'); const post = $('[data-s="post"]', bg); if (post) post.classList.replace('btn-glass', 'btn-white');
      } else if (b.dataset.s === 'post') {
        if (!saved) save();
        window.open('https://x.com/intent/post?text=' + encodeURIComponent(postText()), '_blank', 'noopener');
      } else if (b.dataset.s === 'img') {
        if (canFiles) navigator.share({ files: [file], text: postText() }).catch(() => {});
        else { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); b.textContent = 'Saved'; }
      } else {
        const done = () => { b.textContent = 'Link copied'; setTimeout(() => { b.textContent = 'Copy link'; }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done).catch(() => window.prompt('Copy this link', url));
        else window.prompt('Copy this link', url);
      }
    });
    document.body.appendChild(bg);
  }

  // ---------- Manual tests ----------
  let cleanup = null;
  function overlay(html, mount) { closeOverlay(); const el = document.createElement('div'); el.className = 'overlay'; el.innerHTML = html; document.body.appendChild(el); cleanup = mount ? mount(el) : null; return el; }
  function closeOverlay() { if (typeof cleanup === 'function') { try { cleanup(); } catch (e) {} } cleanup = null; $$('.overlay, .color-test, .touch-grid, .touch-hint, .touch-stop').forEach((e) => e.remove()); }
  function setManual(id, v) { state.manual[id] = v; save(); closeOverlay(); render(); }
  const ask = (id, title, text) => '<div class="ov-body"><h1>' + title + '</h1><p class="muted">' + text + '</p></div><div class="ov-foot"><div class="pair"><button class="btn btn-bad" data-m="' + id + ':fail">Problem</button><button class="btn btn-good" data-m="' + id + ':pass">Works</button></div><button class="btn btn-ghost" data-m="' + id + ':close">Not now</button></div>';

  const RUN = {};
  RUN.touch = () => {
    const cols = 6, rows = Math.max(10, Math.round(cols * innerHeight / innerWidth));
    const g = document.createElement('div'); g.className = 'touch-grid'; g.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)'; g.style.gridTemplateRows = 'repeat(' + rows + ',1fr)';
    for (let i = 0; i < cols * rows; i++) g.appendChild(document.createElement('div'));
    const h = document.createElement('div'); h.className = 'touch-hint'; h.textContent = LAP ? 'Move the pointer over every box' : 'Swipe until every box turns green';
    const b = document.createElement('button'); b.className = 'btn btn-glass touch-stop'; b.textContent = 'Some won\'t turn green';
    document.body.append(g, h, b);
    let left = cols * rows;
    const hit = (x, y) => { const el = document.elementFromPoint(x, y); if (el && el.parentNode === g && !el.classList.contains('hit')) { el.classList.add('hit'); if (--left === 0) setManual('touch', 'pass'); } };
    g.addEventListener('pointerdown', (e) => hit(e.clientX, e.clientY));
    g.addEventListener('pointermove', (e) => hit(e.clientX, e.clientY));
    g.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.touches) hit(t.clientX, t.clientY); }, { passive: false });
    b.onclick = () => overlay(ask('touch', 'Dead spots', 'Boxes that stay dark after you swipe over them mean parts of the ' + (LAP ? 'trackpad or screen' : 'touchscreen') + ' don\'t respond.'));
  };
  RUN.display = () => overlay('<div class="ov-body"><h1>Display</h1><p class="muted">Six colours fill the screen. Look for dots, lines or patches on each, then tap.</p></div><div class="ov-foot"><button class="btn btn-white" id="go">Start</button></div>', (ov) => {
    $('#go', ov).onclick = () => {
      const cs = ['#000', '#fff', '#f00', '#0f0', '#00f', '#808080']; let i = 0;
      const el = document.createElement('div'); el.className = 'color-test'; el.style.background = cs[0]; ov.remove();
      el.onclick = () => { if (++i >= cs.length) { el.remove(); overlay(ask('display', 'See any marks?', 'Stuck dots, lines or uneven patches mean a damaged or replaced screen.')); } else el.style.background = cs[i]; };
      document.body.appendChild(el);
    };
  });
  function checklist(id, title, intro, items) {
    overlay('<div class="ov-body"><h1>' + title + '</h1><p class="muted">' + intro + '</p><div class="card" style="padding:4px 18px;margin-top:8px">' +
      items.map((t, i) => '<label class="todo" style="align-items:center;cursor:pointer"><span class="n">' + (i + 1) + '</span><span style="flex:1">' + t + '</span><input type="checkbox" style="width:20px;height:20px;accent-color:#4ade80"></label>').join('') + '</div></div>' +
      '<div class="ov-foot"><div class="pair"><button class="btn btn-bad" data-m="' + id + ':fail">Something failed</button><button class="btn btn-good" data-m="' + id + ':pass" id="clok" disabled>All work</button></div><button class="btn btn-ghost" data-m="' + id + ':close">Not now</button></div>',
      (el) => { el.addEventListener('change', () => { $('#clok', el).disabled = $$('input', el).some((c) => !c.checked); }); });
  }
  RUN.buttons = () => checklist('buttons', 'Buttons', 'Press each one and tick it.', ['Volume up', 'Volume down', 'Power button', (state.device && state.device.apple) ? 'Face ID or Touch ID' : 'Fingerprint or face unlock', 'A call: you hear the other person']);
  RUN.ports = () => checklist('ports', 'Charger & ports', 'Try each one and tick it.', ['Charger charges it (battery % goes up)', 'Every USB port reads a flash drive or phone', 'Headphone jack plays sound', 'Hinge holds the screen firmly', 'Wi-Fi connects']);

  RUN.keyboard = () => {
    const mac = /Mac/.test(UA);
    const L = (s) => s.split('').map((ch) => [/[a-z]/i.test(ch) ? 'Key' + ch.toUpperCase() : 'Digit' + ch, ch.toUpperCase()]);
    const rows = [
      [['Backquote', '`'], ...L('1234567890'), ['Minus', '-'], ['Equal', '='], ['Backspace', '⌫', 1.8]],
      [['Tab', 'tab', 1.5], ...L('qwertyuiop'), ['BracketLeft', '['], ['BracketRight', ']'], ['Backslash', '\\', 1.3]],
      [['CapsLock', 'caps', 1.8], ...L('asdfghjkl'), ['Semicolon', ';'], ['Quote', "'"], ['Enter', 'enter', 2]],
      [['ShiftLeft', 'shift', 2.3], ...L('zxcvbnm'), ['Comma', ','], ['Period', '.'], ['Slash', '/'], ['ShiftRight', 'shift', 2.5]],
      mac ? [['ControlLeft', 'ctrl', 1.2], ['AltLeft', '⌥', 1.2], ['MetaLeft', '⌘', 1.4], ['Space', '', 5.5], ['MetaRight', '⌘', 1.4], ['AltRight', '⌥', 1.2], ['ArrowLeft', '←'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowRight', '→']]
          : [['ControlLeft', 'ctrl', 1.4], ['MetaLeft', 'win', 1.2, 1], ['AltLeft', 'alt', 1.2], ['Space', '', 6], ['AltRight', 'alt', 1.2, 1], ['ArrowLeft', '←'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowRight', '→']]
    ];
    const need = rows.flat().filter((k) => !k[3]).length;
    overlay('<div class="ov-body"><h1>Keyboard</h1><p class="muted">Press every key once. Each one lights up when it works.</p>' +
      '<div class="kb">' + rows.map((r) => '<div class="kb-row">' + r.map((k) => '<span class="kb-key" data-code="' + k[0] + '" style="flex-grow:' + (k[2] || 1) + '">' + esc(k[1]) + '</span>').join('') + '</div>').join('') + '</div>' +
      '<p class="kb-count"><span id="kbn">0</span> of ' + need + ' keys · Check volume and brightness keys yourself</p></div>' +
      '<div class="ov-foot"><div class="pair"><button class="btn btn-bad" data-m="keyboard:fail">Some don\'t work</button><button class="btn btn-good" data-m="keyboard:pass" id="kbok" disabled>All work</button></div><button class="btn btn-ghost" data-m="keyboard:close">Not now</button></div>',
      (el) => {
        el.classList.add('wide');
        const done = new Set();
        const opt = new Set(rows.flat().filter((k) => k[3]).map((k) => k[0]));
        const on = (e) => {
          const k = $('[data-code="' + e.code + '"]', el);
          if (!k) return;
          e.preventDefault();
          k.classList.add('hit');
          if (!opt.has(e.code)) done.add(e.code);
          $('#kbn', el).textContent = done.size;
          if (done.size >= need) $('#kbok', el).disabled = false;
        };
        addEventListener('keydown', on, true);
        return () => removeEventListener('keydown', on, true);
      });
  };
  async function retest(id, ask, quiet) {
    const tile = $('[data-retest="' + id + '"] .st'); if (tile) { tile.className = 'st shimmer'; tile.textContent = 'Testing…'; }
    let r = null;
    if (id === 'sound') { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) {} await getMedia(); r = await testSound(); if (media && media.audio) media.audio.getTracks().forEach((t) => t.stop()); media = null; }
    else if (id === 'rear') r = await testCamera('environment');
    else if (id === 'front') r = await testCamera('user');
    else if (id === 'motion') r = (await (ask || askMotion())) === 'denied' ? blocked('motion') : await testMotion();
    else if (id === 'battery') r = await testBattery();
    if (r) state.auto[id] = r;
    save(); if (!quiet) render();
  }
  // Ask again for every test that was blocked, then show the finished result.
  // If the browser still says no, it has blocked the site and won't ask again, so show how to unblock it.
  async function allowAndFinish(btn) {
    const ids = TESTS.map((t) => t[0]).filter((k) => state.auto[k] && state.auto[k].status === 'na');
    const ask = ids.includes('motion') ? askMotion() : null;
    const again = !!(btn && btn.closest && btn.closest('.overlay'));
    if (btn) { btn.disabled = true; btn.textContent = 'Asking…'; }
    for (const id of ids) await retest(id, ask, true);
    const still = ids.filter((k) => state.auto[k] && state.auto[k].status === 'na').map((k) => state.auto[k].need);
    closeOverlay(); render();
    if (still.length) unblockSheet(['camera', 'mic', 'motion'].filter((n) => still.includes(n)), again);
  }
  function unblockSheet(need, again) {
    const d = state.device || {}, ua = d.ua || UA;
    const names = need.map((n) => n === 'mic' ? 'Microphone' : n === 'motion' ? 'Motion sensors' : 'Camera');
    const list = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0];
    const safari = /iPhone|iPad|iPod/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    const mac = /Macintosh/.test(ua) && !/Chrome|Firefox/.test(ua);
    let browser = 'Your browser', steps;
    if (!canMedia() && need.some((n) => n !== 'motion')) steps = ['Copy this page’s address: ' + location.host + '.', 'Open it in Chrome or Safari, not inside another app.', 'Scan again and tap Allow when asked.'];
    else if (safari) { browser = 'Safari'; steps = ['Tap aA in the address bar, then Website Settings.', 'Set Camera and Microphone to Allow.'].concat(need.includes('motion') ? ['If the motion sensor still won’t start, open Zeello in a new tab.'] : []); }
    else if (mac) { browser = 'Safari'; steps = ['Open Safari › Settings › Websites.', 'Set Camera and Microphone to Allow for ' + location.host + '.']; }
    else if (d.brave && /Android/.test(ua)) { browser = 'Brave'; steps = ['Tap ⋮ in Brave, then Settings › Site settings.', 'Open ' + list + ' one by one and allow ' + location.host + '.']; }
    else if (/Chrome\//.test(ua) && !/SamsungBrowser|Firefox/.test(ua)) { browser = d.brave ? 'Brave' : 'Your browser'; steps = [(LAP ? 'Click' : 'Tap') + ' the icon to the left of the web address.', 'Under Permissions, allow ' + list + '.']; }
    else steps = ['Open your browser’s site settings for ' + location.host + '.', 'Allow ' + list + '.'];
    steps.push((LAP ? 'Click' : 'Tap') + ' Try again. If nothing changes, reload the page. Your result stays.');
    overlay('<div class="ov-body"><h1>' + (again ? 'Still blocked' : 'Turn access back on') + '</h1><p class="muted">' + browser + ' has blocked ' + list.toLowerCase() + ' for this site, so it won’t ask again.</p>' +
      '<div class="rows">' + steps.map((s, i) => '<div class="row todo"><span class="n">' + (i + 1) + '</span><div style="flex:1"><div class="t">' + esc(s) + '</div></div></div>').join('') + '</div></div>' +
      '<div class="ov-foot"><button class="btn btn-white" data-act="allow">Try again</button><button class="btn btn-ghost" data-m="unblock:close">Not now</button></div>');
  }
  async function askMotion() {
    try { if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') return await DeviceOrientationEvent.requestPermission(); } catch (e) {}
    return null;
  }


  // ---------- Picker sheet ----------
  const SHEETS = {
    brand: ['Brand', () => window.ANDROID_BRANDS.map((b) => [b.id, b.name])],
    model: ['Which iPhone?', () => [[UNLISTED, 'My model isn\'t listed']].concat(window.IPHONES.slice().reverse().map((p) => [p.name, p.name]))],
    cpu: ['Processor', () => LAPTOP_CPUS.map((c) => [c.id, c.name])],
    ram: ['Memory (RAM)', () => LAPTOP_RAM],
    gpu: ['Graphics', () => LAPTOP_GPU]
  };
  function openSheet(k) {
    const opts = SHEETS[k][1]();
    const cur = state.claim[k];
    const tick = ic('check');
    const bg = document.createElement('div'); bg.className = 'sheet-bg';
    bg.innerHTML = '<div class="sheet" role="dialog"><div class="grab"></div><h3>' + SHEETS[k][0] + '</h3><div class="list">' +
      opts.map((o) => '<button class="opt' + (o[0] === cur ? ' on' : '') + '" data-v="' + esc(o[0]) + '"><span>' + esc(o[1]) + '</span>' + (o[0] === cur ? tick : '') + '</button>').join('') + '</div></div>';
    const close = () => { bg.classList.add('out'); setTimeout(() => bg.remove(), 200); };
    bg.addEventListener('click', (e) => {
      e.stopPropagation();
      const o = e.target.closest('.opt');
      if (o) { state.claim[k] = o.dataset.v; save(); close(); render(); }
      else if (!e.target.closest('.sheet')) close();
    });
    document.body.appendChild(bg);
    const on = $('.opt.on', bg); if (on) on.scrollIntoView({ block: 'center' });
  }

  // ---------- Render and events ----------
  let shown = null;
  function render() {
    const same = shown === state.screen;
    shown = state.screen;
    app.innerHTML = (S[state.screen] || S.home)();
    if (same) { const sc = $('.screen', app); if (sc) sc.classList.add('still'); }
    if (state.screen === 'report') {
      if (same) { const v = $('.gauge .val'), n = $('.gauge .num'); if (v) { v.style.transition = 'none'; v.style.strokeDashoffset = v.dataset.off; n.textContent = n.dataset.to; } }
      else animateReport();
      if (!SHARED) setTimeout(() => { if (state.screen === 'report') getCard().catch(() => {}); }, 900);
    }
  }

  function startScan() {
    // Audio and motion permission must start inside the tap
    try { actx = new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) {}
    motionAsk = askMotion();
    go('scan');
    runScan();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-go],[data-act],[data-platform],[data-manual],[data-m],[data-retest],[data-pick]');
    if (!t) return;
    const d = t.dataset;
    if (d.pick) openSheet(d.pick);
    else if (d.go) go(d.go);
    else if (d.platform) { if (state.claim.platform !== d.platform) state.claim = Object.assign(fresh().claim, { platform: d.platform }); save(); render(); }
    else if (d.act === 'start') startScan();
    else if (d.act === 'skip-claim') { state.claim = fresh().claim; startScan(); }
    else if (d.act === 'restart') { closeOverlay(); state = fresh(); save(); render(); }
    else if (d.act === 'share') openShare();
    else if (d.act === 'x') openShare('x');
    else if (d.act === 'own') location.replace(location.pathname);
    else if (d.act === 'allow') allowAndFinish(t);
    else if (d.act === 'rescan') startScan();
    else if (d.manual) RUN[d.manual]();
    else if (d.retest) retest(d.retest);
    else if (d.m) { const [id, v] = d.m.split(':'); if (v === 'close') { closeOverlay(); render(); } else setManual(id, v); }
  });
  document.addEventListener('input', (e) => {
    const id = e.target.id;
    if (id === 'model') { state.claim.model = e.target.value; save(); }
    else if (id === 'brand') { state.claim.brand = e.target.value; save(); }
    else if (id === 'imei') { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 15); state.imei = e.target.value; save(); const r = $('#imei-res'); if (r) r.innerHTML = imeiRes(); }
  });

  render();
})();
