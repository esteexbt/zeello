// Phone data used by the "Is it real?" check.
// iPhone screens are measured in points (CSS pixels) at the default Display Zoom.
// maxIOS = the newest major iOS the model can run.

window.IPHONES = [
  { name: 'iPhone SE (1st gen)', w: 320, h: 568, dpr: 2, maxIOS: 15 },
  { name: 'iPhone 6', w: 375, h: 667, dpr: 2, maxIOS: 12 },
  { name: 'iPhone 6 Plus', w: 414, h: 736, dpr: 3, maxIOS: 12 },
  { name: 'iPhone 6s', w: 375, h: 667, dpr: 2, maxIOS: 15 },
  { name: 'iPhone 6s Plus', w: 414, h: 736, dpr: 3, maxIOS: 15 },
  { name: 'iPhone 7', w: 375, h: 667, dpr: 2, maxIOS: 15 },
  { name: 'iPhone 7 Plus', w: 414, h: 736, dpr: 3, maxIOS: 15 },
  { name: 'iPhone 8', w: 375, h: 667, dpr: 2, maxIOS: 16 },
  { name: 'iPhone 8 Plus', w: 414, h: 736, dpr: 3, maxIOS: 16 },
  { name: 'iPhone X', w: 375, h: 812, dpr: 3, maxIOS: 16 },
  { name: 'iPhone XR', w: 414, h: 896, dpr: 2, maxIOS: 18 },
  { name: 'iPhone XS', w: 375, h: 812, dpr: 3, maxIOS: 18 },
  { name: 'iPhone XS Max', w: 414, h: 896, dpr: 3, maxIOS: 18 },
  { name: 'iPhone 11', w: 414, h: 896, dpr: 2, maxIOS: 99 },
  { name: 'iPhone 11 Pro', w: 375, h: 812, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 11 Pro Max', w: 414, h: 896, dpr: 3, maxIOS: 99 },
  { name: 'iPhone SE (2nd gen)', w: 375, h: 667, dpr: 2, maxIOS: 99 },
  { name: 'iPhone 12 mini', w: 375, h: 812, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 12', w: 390, h: 844, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 12 Pro', w: 390, h: 844, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 12 Pro Max', w: 428, h: 926, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 13 mini', w: 375, h: 812, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 13', w: 390, h: 844, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 13 Pro', w: 390, h: 844, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 13 Pro Max', w: 428, h: 926, dpr: 3, maxIOS: 99 },
  { name: 'iPhone SE (3rd gen)', w: 375, h: 667, dpr: 2, maxIOS: 99 },
  { name: 'iPhone 14', w: 390, h: 844, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 14 Plus', w: 428, h: 926, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 14 Pro', w: 393, h: 852, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 14 Pro Max', w: 430, h: 932, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 15', w: 393, h: 852, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 15 Plus', w: 430, h: 932, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 15 Pro', w: 393, h: 852, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 15 Pro Max', w: 430, h: 932, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 16', w: 393, h: 852, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 16 Plus', w: 430, h: 932, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 16 Pro', w: 402, h: 874, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 16 Pro Max', w: 440, h: 956, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 16e', w: 390, h: 844, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 17', w: 402, h: 874, dpr: 3, maxIOS: 99 },
  { name: 'iPhone Air', w: 420, h: 912, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 17 Pro', w: 402, h: 874, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 17 Pro Max', w: 440, h: 956, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 17e', w: 390, h: 844, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 18 Pro', w: 402, h: 874, dpr: 3, maxIOS: 99 },
  { name: 'iPhone 18 Pro Max', w: 440, h: 956, dpr: 3, maxIOS: 99 },
  // Apple lists the Duo's pixels but not the screen size a website sees, so Zeello can't check its screen yet.
  { name: 'iPhone Duo', w: 0, h: 0, dpr: 3, maxIOS: 99 }
];

// With Display Zoom set to Larger Text, an iPhone reports a smaller screen.
// Normal size (points) -> the size it reports when zoomed. Same @2x or @3x.
window.IPHONE_ZOOM = {
  '375x667': [320, 568], '414x736': [375, 667], '375x812': [320, 693], '414x896': [375, 812],
  '390x844': [320, 693], '428x926': [375, 812], '393x852': [320, 693], '430x932': [375, 812],
  '402x874': [320, 693], '420x912': [375, 812], '440x956': [375, 812]
};

// Android brands: how the real model code usually starts when Chrome reports it.
window.ANDROID_BRANDS = [
  { id: 'samsung', name: 'Samsung', match: /^(SAMSUNG-)?(SM-|GT-|SGH-|SCH-|SPH-|SHV-|SHW-|SC-\d{2}[A-Z]\b|SC[GVL]\d{2}\b)/i },
  { id: 'tecno', name: 'Tecno', match: /^TECNO/i },
  { id: 'infinix', name: 'Infinix', match: /^Infinix/i },
  { id: 'itel', name: 'itel', match: /^itel/i },
  { id: 'xiaomi', name: 'Xiaomi / Redmi / POCO', match: /^(Redmi|POCO|Mi |MIX|Xiaomi|M\d{4}|2\d{3}[A-Z0-9]{3,}|XIG\d{2}\b|A\d{3}XM\b)/i },
  { id: 'pixel', name: 'Google Pixel', match: /^Pixel/i },
  { id: 'oppo', name: 'Oppo / OnePlus', match: /^(CPH|OnePlus|OPPO|ONE [AE]\d{4}|A\d{4}$|(GM|HD|IN|KB|LE|MT|NE|AC|BE|DE|DN|EB|GN|IV)\d{4}$|P[A-Z]{2,3}\d{2,3}$|OPG\d{2}\b|A\d{3}OP\b)/i },
  { id: 'vivo', name: 'Vivo', match: /^(V\d{4}|vivo)/i },
  { id: 'realme', name: 'Realme', match: /^RMX/i },
  { id: 'other', name: 'Other Android', match: /.*/ }
];

// Flagship series that clones copy most. Chips the real phones use.
// A claim matching `test` must show a graphics chip matching `gpu`.
window.ANDROID_FLAGSHIPS = [
  { label: 'Galaxy S20 / S21 / Note 20', brand: 'samsung', test: /\b(s ?2[01]|note ?20)\b/i, gpu: /Adreno|Mali-G7[78]/i, chipText: 'Snapdragon (Adreno) or Exynos (Mali-G77/G78)' },
  { label: 'Galaxy S22 and newer, Z Fold, Z Flip', brand: 'samsung', test: /\b(s ?2[2-9]|fold|flip)\b/i, gpu: /Adreno|Xclipse/i, chipText: 'Snapdragon (Adreno) or Exynos (Xclipse)' },
  { label: 'Pixel 6 to 9', brand: 'pixel', test: /\b(pixel )?[6-9]( pro| a| xl| fold)?\b/i, gpu: /Mali/i, chipText: 'Google Tensor (Mali)' },
  { label: 'Pixel 10', brand: 'pixel', test: /\b(pixel )?10\b/i, gpu: /PowerVR|IMG|Imagination/i, chipText: 'Google Tensor G5 (Imagination)' }
];
