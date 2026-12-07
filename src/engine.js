import { TAMIL_WORDS, TANGLISH_WORDS, WORDLIST } from "./wordlist.js";

export const CHAR_SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/~",
  vowelsLower: "aeiou",
  vowelsUpper: "AEIOU",
  consonantsLower: "bcdfghjklmnpqrstvwxyz",
  consonantsUpper: "BCDFGHJKLMNPQRSTVWXYZ",
  hexUpper: "0123456789ABCDEF",
  hexLower: "0123456789abcdef",
};

const AMBIGUOUS_CHARS = new Set(["0", "O", "o", "1", "l", "I", "|"]);

export const MASK_TOKENS = [
  { token: "U", label: "Uppercase", desc: "A–Z" },
  { token: "l", label: "Lowercase", desc: "a–z" },
  { token: "L", label: "Any Letter", desc: "A–Z or a–z" },
  { token: "d", label: "Digit", desc: "0–9 (or use 9)" },
  { token: "s", label: "Symbol", desc: "!@#$%... (or use !)" },
  { token: "A", label: "Alphanumeric", desc: "A–Z, a–z, 0–9" },
  { token: "H", label: "Hex Upper", desc: "0–9, A–F" },
  { token: "h", label: "Hex Lower", desc: "0–9, a–f" },
  { token: "C", label: "Consonant Upper", desc: "B–Z (no vowels)" },
  { token: "c", label: "Consonant Lower", desc: "b–z (no vowels)" },
  { token: "V", label: "Vowel Upper", desc: "AEIOU" },
  { token: "v", label: "Vowel Lower", desc: "aeiou" },
  { token: "*", label: "Any Active Char", desc: "Uses enabled pools" },
  { token: "{txt}", label: "Literal Text", desc: "Kept verbatim" },
];

export const MASK_PRESETS = [
  { name: "Hardened Hybrid", mask: "U*d!l-*A9s*-l*U!d-*sA9*", desc: "Non-clustered 23-char mix" },
  { name: "Pronounceable Strong", mask: "Cvccvc-*9!U-Cvcv*d!-A*s", desc: "Syllables + random anchors" },
  { name: "Segmented Key", mask: "AAAA-AAAA-AAAA-AAAA-AAAA", desc: "20-char alphanumeric blocks" },
  { name: "Vault Ultra", mask: "****-****-****-****-****", desc: "Full-pool random segments" },
  { name: "API Secret", mask: "{sk_live_}AAAAAAAAAAAAAAAAAAAAAAAA", desc: "24-char random secret" },
  { name: "Mixed Checksum", mask: "A9!*-*dU!-A*9s-*lU!", desc: "High-entropy mixed blocks" },
  { name: "Hex Digest", mask: "hhhh-hhhh-hhhh-hhhh-hhhh", desc: "20-char lowercase hex" },
  { name: "MAC-Style Pattern", mask: "HH:HH:HH:HH:HH:HH", desc: "Colon-separated hex pairs" },
];

export const AUTO_PATTERN_PROFILES = [
  { id: "balanced", name: "Adaptive Hardened", desc: "Non-clustered mixed classes (18–22 chars)" },
  { id: "memorable", name: "Syllable + Entropy", desc: "Pronounceable cores + random anchors" },
  { id: "high-security", name: "Vault Ultra", desc: "Dense unpredictable blocks (22–28 chars)" },
  { id: "segmented", name: "Segmented Key", desc: "Irregular mixed-token blocks" },
  { id: "pin-plus", name: "Mixed Alphanumeric", desc: "Interleaved digits, symbols & letters" },
  { id: "surprise", name: "Surprise Mix", desc: "Rotates all hardened archetypes" },
];

/**
 * Cryptographically secure RNG using rejection sampling to avoid modulo bias.
 */
export function createCryptoRng() {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== "function") {
    throw new Error("Web Crypto API is unavailable in this environment.");
  }

  function nextUint32() {
    const buf = new Uint32Array(1);
    cryptoObj.getRandomValues(buf);
    return buf[0];
  }

  function nextInt(maxExclusive) {
    if (maxExclusive <= 0) return 0;
    if (maxExclusive === 1) return 0;
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    let val;
    do {
      val = nextUint32();
    } while (val >= limit);
    return val % maxExclusive;
  }

  return { nextUint32, nextInt };
}

/**
 * Deterministic PRNG (sfc32) seeded from a 32-byte digest.
 */
export function createSeededRng(seedBytes) {
  const view = new DataView(seedBytes.buffer, seedBytes.byteOffset, seedBytes.byteLength);
  let a = view.getUint32(0, false) ^ 0x9e3779b9;
  let b = view.getUint32(4, false) ^ 0x85ebca6b;
  let c = view.getUint32(8, false) ^ 0xc2b2ae35;
  let d = view.getUint32(12, false) ^ 0x27d4eb2f;

  // Mix remaining digest bytes
  for (let i = 16; i + 4 <= seedBytes.length; i += 4) {
    a ^= view.getUint32(i, false);
    b = (b + a) >>> 0;
  }

  function nextUint32() {
    a >>>= 0;
    b >>>= 0;
    c >>>= 0;
    d >>>= 0;
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return t >>> 0;
  }

  // Warm up state
  for (let i = 0; i < 15; i++) nextUint32();

  function nextInt(maxExclusive) {
    if (maxExclusive <= 0) return 0;
    if (maxExclusive === 1) return 0;
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    let val;
    do {
      val = nextUint32();
    } while (val >= limit);
    return val % maxExclusive;
  }

  return { nextUint32, nextInt };
}

/**
 * Pure-JS SHA-256 fallback for file:// contexts where crypto.subtle may be unavailable.
 */
export function sha256Bytes(data) {
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const bitLen = data.length * 8;
  const paddedLen = Math.ceil((data.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(data);
  padded[data.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) outView.setUint32(i * 4, H[i], false);
  return out;
}

/**
 * Derives a 32-byte seed using SHA-256 stretching from user text, context, and optional salt.
 */
export async function deriveSeedBytes(text, context = "", salt = "") {
  const subtle = globalThis.crypto?.subtle;
  const encoder = new TextEncoder();
  const initial = encoder.encode(`pps-v1|${text}|${context}|${salt}`);

  if (!subtle) {
    let digest = sha256Bytes(initial);
    for (let i = 0; i < 1000; i++) {
      digest = sha256Bytes(digest);
    }
    return digest;
  }

  let digest = new Uint8Array(await subtle.digest("SHA-256", initial));
  // Light key stretching (1000 rounds) for stronger derivation without UI lag
  for (let i = 0; i < 1000; i++) {
    digest = new Uint8Array(await subtle.digest("SHA-256", digest));
  }
  return digest;
}

function filterAmbiguous(chars, excludeAmbiguous) {
  if (!excludeAmbiguous) return chars;
  return [...chars].filter((ch) => !AMBIGUOUS_CHARS.has(ch)).join("");
}

function pickChar(pool, rng) {
  if (!pool || pool.length === 0) return "";
  return pool[rng.nextInt(pool.length)];
}

function shuffleArray(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = rng.nextInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildPools(options = {}) {
  const {
    upper = true,
    lower = true,
    digits = true,
    symbols = true,
    customSymbols = CHAR_SETS.symbols,
    excludeAmbiguous = false,
  } = options;

  const activeSymbols = customSymbols && customSymbols.length > 0 ? customSymbols : CHAR_SETS.symbols;

  const pools = {
    upper: upper ? filterAmbiguous(CHAR_SETS.upper, excludeAmbiguous) : "",
    lower: lower ? filterAmbiguous(CHAR_SETS.lower, excludeAmbiguous) : "",
    digits: digits ? filterAmbiguous(CHAR_SETS.digits, excludeAmbiguous) : "",
    symbols: symbols ? filterAmbiguous(activeSymbols, excludeAmbiguous) : "",
  };

  const combined = pools.upper + pools.lower + pools.digits + pools.symbols;
  return { pools, combined };
}

/**
 * Generates a customizable random password guaranteeing at least one char from each enabled pool.
 */
export function generateRandomPassword(options = {}, rng = createCryptoRng()) {
  const length = Math.max(4, Math.min(128, Number(options.length) || 16));
  const { pools, combined } = buildPools(options);

  if (!combined) {
    throw new Error("Select at least one character class.");
  }

  const requiredPools = Object.values(pools).filter((p) => p.length > 0);
  const chars = [];

  for (const pool of requiredPools) {
    if (chars.length < length) {
      chars.push(pickChar(pool, rng));
    }
  }

  while (chars.length < length) {
    chars.push(pickChar(combined, rng));
  }

  return shuffleArray(chars, rng).join("");
}

/**
 * Generates a password strictly following a pattern mask.
 */
export function generateFromMask(mask, options = {}, rng = createCryptoRng()) {
  if (!mask || typeof mask !== "string") {
    throw new Error("Pattern mask cannot be empty.");
  }

  const excludeAmbiguous = Boolean(options.excludeAmbiguous);
  const customSymbols = options.customSymbols || CHAR_SETS.symbols;
  const { combined } = buildPools({
    upper: true,
    lower: true,
    digits: true,
    symbols: true,
    ...options,
    excludeAmbiguous,
  });

  const pools = {
    U: filterAmbiguous(CHAR_SETS.upper, excludeAmbiguous),
    l: filterAmbiguous(CHAR_SETS.lower, excludeAmbiguous),
    L: filterAmbiguous(CHAR_SETS.upper + CHAR_SETS.lower, excludeAmbiguous),
    d: filterAmbiguous(CHAR_SETS.digits, excludeAmbiguous),
    9: filterAmbiguous(CHAR_SETS.digits, excludeAmbiguous),
    s: filterAmbiguous(customSymbols, excludeAmbiguous),
    S: filterAmbiguous(customSymbols, excludeAmbiguous),
    "!": filterAmbiguous(customSymbols, excludeAmbiguous),
    A: filterAmbiguous(CHAR_SETS.upper + CHAR_SETS.lower + CHAR_SETS.digits, excludeAmbiguous),
    H: CHAR_SETS.hexUpper,
    h: CHAR_SETS.hexLower,
    C: filterAmbiguous(CHAR_SETS.consonantsUpper, excludeAmbiguous),
    c: filterAmbiguous(CHAR_SETS.consonantsLower, excludeAmbiguous),
    V: filterAmbiguous(CHAR_SETS.vowelsUpper, excludeAmbiguous),
    v: filterAmbiguous(CHAR_SETS.vowelsLower, excludeAmbiguous),
    "*": combined || filterAmbiguous(CHAR_SETS.upper + CHAR_SETS.lower + CHAR_SETS.digits, excludeAmbiguous),
  };

  let result = "";
  for (let i = 0; i < mask.length; i++) {
    const ch = mask[i];

    // Escaped literal
    if (ch === "\\" && i + 1 < mask.length) {
      result += mask[i + 1];
      i++;
      continue;
    }

    // Braced literal block {literal}
    if (ch === "{") {
      const closeIdx = mask.indexOf("}", i + 1);
      if (closeIdx !== -1) {
        result += mask.slice(i + 1, closeIdx);
        i = closeIdx;
        continue;
      }
    }

    if (Object.prototype.hasOwnProperty.call(pools, ch)) {
      const pool = pools[ch];
      result += pool.length > 0 ? pickChar(pool, rng) : ch;
    } else {
      result += ch;
    }
  }

  return result;
}

/**
 * Generates a word-based passphrase with separator, capitalization, and optional digits/symbols.
 */
export function generatePassphrase(options = {}, rng = createCryptoRng()) {
  const wordCount = Math.max(2, Math.min(12, Number(options.wordCount) || 4));
  const separator = options.separator !== undefined ? options.separator : "-";
  const casing = options.casing || "title"; // title | lower | upper | random
  const includeNumber = options.includeNumber !== false;
  const includeSymbol = Boolean(options.includeSymbol);

  const words = [];
  for (let i = 0; i < wordCount; i++) {
    let w = WORDLIST[rng.nextInt(WORDLIST.length)];
    if (casing === "upper") {
      w = w.toUpperCase();
    } else if (casing === "title") {
      w = w.charAt(0).toUpperCase() + w.slice(1);
    } else if (casing === "random") {
      const mode = rng.nextInt(3);
      if (mode === 0) w = w.toUpperCase();
      else if (mode === 1) w = w.charAt(0).toUpperCase() + w.slice(1);
    }
    words.push(w);
  }

  if (includeNumber) {
    const num = String(rng.nextInt(90) + 10);
    const pos = rng.nextInt(words.length);
    words[pos] = `${words[pos]}${num}`;
  }

  let output = words.join(separator);
  if (includeSymbol) {
    const symPool = filterAmbiguous(options.customSymbols || "!@#$%^&*?", Boolean(options.excludeAmbiguous));
    output += pickChar(symPool || "!@#$%", rng);
  }

  return output;
}

/**
 * Implements 1Password-style password generation:
 * - "memorable": random dictionary words joined by a chosen separator (including random single digits)
 * - "random": balanced character-class password with Numbers, Symbols, and Easy-to-Read options
 * - "pin": clean numeric PIN (4-12 digits)
 */
export function generateOnePassword(options = {}, rng = createCryptoRng()) {
  const type = options.type || "memorable"; // 'memorable' | 'random' | 'pin'

  if (type === "pin") {
    const length = Math.max(4, Math.min(12, Number(options.pinLength) || 6));
    let pin = "";
    for (let i = 0; i < length; i++) {
      pin += CHAR_SETS.digits[rng.nextInt(10)];
    }
    return {
      password: pin,
      patternLabel: `1Password PIN (${length} digits)`,
    };
  }

  if (type === "random") {
    const length = Math.max(8, Math.min(64, Number(options.length) || 20));
    const numbers = options.numbers !== false;
    const symbols = options.symbols !== false;
    const easyToRead = Boolean(options.easyToRead);

    const password = generateRandomPassword(
      {
        length,
        upper: true,
        lower: true,
        digits: numbers,
        symbols,
        excludeAmbiguous: easyToRead,
        customSymbols: options.customSymbols || "!@#$%^&*-_=+?",
      },
      rng
    );

    const flags = [numbers && "Numbers", symbols && "Symbols", easyToRead && "Easy-Read"].filter(Boolean).join(", ");
    return {
      password,
      patternLabel: `1Password Random · ${length} chars${flags ? ` (${flags})` : ""}`,
    };
  }

  // "memorable" (1Password signature word-separator technique)
  const wordCount = Math.max(3, Math.min(10, Number(options.wordCount) || 5));
  const sepType = options.separator || "hyphen"; // 'hyphen' | 'digit' | 'period' | 'underscore' | 'space' | 'none'
  const capitalize = options.capitalize || "first"; // 'none' | 'first' | 'all' | 'one'
  const wordPool = options.wordPool || "mix"; // 'mix' | 'en-tamil' | 'tamil' | 'tanglish' | 'english' | 'all-mix'

  const rawWords = [];
  if (wordPool === "tamil") {
    for (let i = 0; i < wordCount; i++) {
      rawWords.push(TAMIL_WORDS[rng.nextInt(TAMIL_WORDS.length)]);
    }
  } else if (wordPool === "tanglish") {
    for (let i = 0; i < wordCount; i++) {
      rawWords.push(TANGLISH_WORDS[rng.nextInt(TANGLISH_WORDS.length)]);
    }
  } else if (wordPool === "english") {
    for (let i = 0; i < wordCount; i++) {
      rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    }
  } else if (wordPool === "en-tamil") {
    const tamilCount = Math.max(1, Math.min(wordCount - 1, 1 + rng.nextInt(Math.max(1, Math.floor(wordCount / 2)))));
    for (let i = 0; i < tamilCount; i++) {
      rawWords.push(TAMIL_WORDS[rng.nextInt(TAMIL_WORDS.length)]);
    }
    for (let i = tamilCount; i < wordCount; i++) {
      rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    }
  } else if (wordPool === "all-mix") {
    // Guarantee at least 1 English, 1 Tanglish, and 1 Tamil word
    rawWords.push(TAMIL_WORDS[rng.nextInt(TAMIL_WORDS.length)]);
    rawWords.push(TANGLISH_WORDS[rng.nextInt(TANGLISH_WORDS.length)]);
    rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    const combinedPools = [TAMIL_WORDS, TANGLISH_WORDS, WORDLIST];
    for (let i = 3; i < wordCount; i++) {
      const pool = combinedPools[rng.nextInt(combinedPools.length)];
      rawWords.push(pool[rng.nextInt(pool.length)]);
    }
  } else {
    // 'mix': blend English and clean Tanglish words
    const tanglishCount = Math.max(1, Math.min(wordCount - 1, 1 + rng.nextInt(Math.max(1, Math.floor(wordCount / 2)))));
    for (let i = 0; i < tanglishCount; i++) {
      rawWords.push(TANGLISH_WORDS[rng.nextInt(TANGLISH_WORDS.length)]);
    }
    for (let i = tanglishCount; i < wordCount; i++) {
      rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    }
  }

  const shuffledRaw = shuffleArray(rawWords, rng);
  const words = [];
  const capWordIdx = rng.nextInt(wordCount);
  for (let i = 0; i < shuffledRaw.length; i++) {
    let w = shuffledRaw[i];
    if (/^[a-zA-Z]/.test(w)) {
      if (capitalize === "all") {
        w = w.toUpperCase();
      } else if (capitalize === "first") {
        w = w.charAt(0).toUpperCase() + w.slice(1);
      } else if (capitalize === "one" && i === capWordIdx) {
        w = w.charAt(0).toUpperCase() + w.slice(1);
      }
    }
    words.push(w);
  }

  const sepMap = {
    hyphen: "-",
    period: ".",
    underscore: "_",
    space: " ",
    none: "",
  };

  let joined = "";
  if (sepType === "digit") {
    for (let i = 0; i < words.length; i++) {
      joined += words[i];
      if (i < words.length - 1) {
        joined += String(rng.nextInt(10));
      }
    }
  } else {
    joined = words.join(sepMap[sepType] ?? "-");
  }

  const sepLabel = sepType === "digit" ? "digits" : sepType;
  const poolLabelMap = {
    mix: "EN+Tanglish",
    "en-tamil": "EN+தமிழ்",
    tamil: "தமிழ்",
    tanglish: "Tanglish",
    english: "English",
    "all-mix": "EN+Tanglish+தமிழ்",
  };
  return {
    password: joined,
    patternLabel: `1Password Memorable · ${wordCount} ${poolLabelMap[wordPool] || "EN+Tanglish"} (${sepLabel})`,
  };
}

/**
 * Generates a pronounceable syllable-based password with optional numbers and symbol.
 */
export function generatePronounceable(options = {}, rng = createCryptoRng()) {
  const syllables = Math.max(2, Math.min(10, Number(options.syllables) || 4));
  const includeDigits = options.includeDigits !== false;
  const includeSymbol = options.includeSymbol !== false;
  const capitalize = options.capitalize !== false;
  const separator = options.separator || "-";
  const excludeAmbiguous = Boolean(options.excludeAmbiguous);

  const cLower = filterAmbiguous(CHAR_SETS.consonantsLower, excludeAmbiguous);
  const vLower = filterAmbiguous(CHAR_SETS.vowelsLower, excludeAmbiguous);

  const chunks = [];
  for (let i = 0; i < syllables; i++) {
    let syl = pickChar(cLower, rng) + pickChar(vLower, rng);
    if (rng.nextInt(2) === 0) {
      syl += pickChar(cLower, rng);
    }
    if (capitalize && (i === 0 || rng.nextInt(3) === 0)) {
      syl = syl.charAt(0).toUpperCase() + syl.slice(1);
    }
    chunks.push(syl);
  }

  let out = chunks.join(syllables >= 4 && separator ? (chunks.length > 2 ? "" : separator) : "");
  // Group cleanly in pairs if separator is given
  if (separator) {
    const grouped = [];
    for (let i = 0; i < chunks.length; i += 2) {
      grouped.push(chunks.slice(i, i + 2).join(""));
    }
    out = grouped.join(separator);
  }

  if (includeDigits) {
    out += (separator || "") + String(rng.nextInt(900) + 100);
  }
  if (includeSymbol) {
    out += pickChar("!@#$%^&*", rng);
  }
  return out;
}

/**
 * Synthesizes an unpredictable, non-clustered high-entropy pattern mask (18–28 chars).
 */
export function synthesizeAutoPattern(profile = "balanced", rng = createCryptoRng()) {
  const validProfiles = ["balanced", "memorable", "high-security", "segmented", "pin-plus"];
  let chosenProfile = profile;
  if (profile === "surprise" || !validProfiles.includes(profile)) {
    chosenProfile = validProfiles[rng.nextInt(validProfiles.length)];
  }

  const seps = ["-", "_", ".", ""];
  const tokenAlphabet = ["*", "*", "*", "A", "A", "U", "l", "d", "s"];

  const makeMixedBlock = (minLen, maxLen, extraTokens = []) => {
    const len = minLen + rng.nextInt(maxLen - minLen + 1);
    const pool = [...tokenAlphabet, ...extraTokens];
    const chars = [];
    // Ensure non-uniform mix inside each block
    for (let i = 0; i < len; i++) {
      chars.push(pool[rng.nextInt(pool.length)]);
    }
    return shuffleArray(chars, rng).join("");
  };

  let blocks = [];
  if (chosenProfile === "memorable") {
    const syllables = ["Cvcv", "Cvccvc", "Cvc", "Cvcvc"];
    blocks = [
      syllables[rng.nextInt(syllables.length)],
      makeMixedBlock(4, 5, ["d", "s", "U"]),
      syllables[rng.nextInt(syllables.length)],
      makeMixedBlock(4, 6, ["*", "d", "s"]),
    ];
    if (rng.nextInt(2) === 0) blocks = shuffleArray(blocks, rng);
  } else if (chosenProfile === "high-security") {
    const count = 4 + rng.nextInt(2);
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(5, 6, ["*", "s", "d"]));
    }
  } else if (chosenProfile === "segmented") {
    const count = 4 + rng.nextInt(2);
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(4, 5, ["A", "*"]));
    }
  } else if (chosenProfile === "pin-plus") {
    const count = 4;
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(4, 5, ["d", "d", "s", "U"]));
    }
  } else {
    // 'balanced': 4 irregular blocks of 4–5 mixed tokens (18–22 chars)
    const count = 4;
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(4, 5, ["*"]));
    }
  }

  const sep = chosenProfile === "segmented" ? ["-", "_"][rng.nextInt(2)] : seps[rng.nextInt(seps.length)];
  let mask = blocks.join(sep);

  // Guarantee every generated mask includes upper, lower, digit, and symbol coverage
  if (!/[U*]/.test(mask)) mask = `U${mask}`;
  if (!/[l*]/.test(mask)) mask = `${mask}l`;
  if (!/[d9*]/.test(mask)) mask = `${mask}d`;
  if (!/[s!*]/.test(mask)) mask = `${mask}s`;

  return {
    profile: chosenProfile,
    mask,
  };
}

/**
 * Generates an automatic pattern password and returns both password and the synthesized mask.
 */
export function generateAutoPattern(options = {}, rng = createCryptoRng()) {
  const { profile = "balanced", excludeAmbiguous = false, customSymbols } = options;
  const { profile: resolvedProfile, mask } = synthesizeAutoPattern(profile, rng);
  const password = generateFromMask(mask, { excludeAmbiguous, customSymbols }, rng);
  return {
    password,
    mask,
    profile: resolvedProfile,
  };
}

const LEET_SUBTLE = { a: "@", e: "3", i: "1", o: "0", s: "$" };
const LEET_STRONG = {
  a: "@",
  b: "8",
  c: "(",
  e: "3",
  g: "9",
  i: "1",
  l: "|",
  o: "0",
  s: "$",
  t: "7",
  z: "2",
};

const graphemeSegmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

/**
 * Splits a string into visual grapheme clusters so Unicode scripts (e.g. Tamil) never split mid-glyph.
 */
export function splitGraphemes(str = "") {
  if (!str) return [];
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(str), (s) => s.segment);
  }
  return str.match(/\P{M}\p{M}*|\p{M}/gu) || [...str];
}

/**
 * Applies extraction, case, and leetspeak transformations to user text (ASCII + Unicode safe).
 */
function transformUserTextCore(trimmed, options = {}, rng = createCryptoRng()) {
  const {
    extractMode = "full",
    leetLevel = "subtle",
    caseMode = "alternating",
    separator = "",
  } = options;

  const words = trimmed.split(/\s+/).filter(Boolean);
  let core = "";

  if (extractMode === "initials") {
    core = words.map((w) => splitGraphemes(w).slice(0, 2).join("")).join(separator);
  } else if (extractMode === "consonants") {
    core = words
      .map((w) => {
        const cleaned = w.replace(/[^\p{L}\p{M}\p{N}]/gu, "");
        const cons = cleaned.replace(/[aeiouAEIOU]/g, "");
        return splitGraphemes(cons).length >= 2 ? cons : cleaned;
      })
      .join(separator);
  } else if (extractMode === "compact") {
    core = words.map((w) => w.replace(/[^\p{L}\p{M}\p{N}]/gu, "")).join(separator);
  } else {
    core = words.join(separator || "");
  }

  if (!core) core = trimmed.replace(/\s+/g, "");

  const coreGraphemes = splitGraphemes(core);
  let cased = "";
  if (caseMode === "title") {
    cased = words
      .map((w) => {
        const gs = splitGraphemes(w);
        if (gs.length === 0) return "";
        const first = /^[a-zA-Z]$/.test(gs[0]) ? gs[0].toUpperCase() : gs[0];
        const rest = gs
          .slice(1)
          .map((g) => (/^[a-zA-Z]$/.test(g) ? g.toLowerCase() : g))
          .join("");
        return first + rest;
      })
      .join(separator);
    if (extractMode !== "full" && coreGraphemes.length > 0) {
      const first = /^[a-zA-Z]$/.test(coreGraphemes[0]) ? coreGraphemes[0].toUpperCase() : coreGraphemes[0];
      cased = first + coreGraphemes.slice(1).join("");
    }
  } else if (caseMode === "alternating") {
    let toggle = true;
    for (const g of coreGraphemes) {
      if (/^[a-zA-Z]$/.test(g)) {
        cased += toggle ? g.toUpperCase() : g.toLowerCase();
        toggle = !toggle;
      } else {
        cased += g;
      }
    }
  } else if (caseMode === "random") {
    for (const g of coreGraphemes) {
      if (/^[a-zA-Z]$/.test(g)) {
        cased += rng.nextInt(2) === 0 ? g.toUpperCase() : g.toLowerCase();
      } else {
        cased += g;
      }
    }
  } else {
    cased = core;
  }

  const leetMap = leetLevel === "strong" ? LEET_STRONG : leetLevel === "subtle" ? LEET_SUBTLE : null;
  const casedGraphemes = splitGraphemes(cased);
  let transformed = "";
  if (leetMap) {
    let convertedCount = 0;
    for (let i = 0; i < casedGraphemes.length; i++) {
      const g = casedGraphemes[i];
      const lowerCh = g.toLowerCase();
      if (/^[a-z]$/.test(lowerCh) && leetMap[lowerCh]) {
        if (leetLevel === "strong" || ((i % 2 === 1 || rng.nextInt(2) === 0) && convertedCount < 4)) {
          transformed += leetMap[lowerCh];
          convertedCount++;
          continue;
        }
      }
      transformed += g;
    }
  } else {
    transformed = cased;
  }

  return transformed;
}

/**
 * Generates high-entropy, non-predictable password combinations from user input text (e.g. "Thalaiva").
 * Splits and interleaves user text fragments with pure CSPRNG blocks so combos resist dictionary/mask attacks.
 */
export function generateTextCombo(text, options = {}, rng = createCryptoRng()) {
  const trimmed = String(text || "").trim();
  if (!trimmed) {
    throw new Error("Enter some input text first (e.g. Thalaiva).");
  }

  const {
    comboStyle = "auto-mix", // 'auto-mix' | 'prefix' | 'suffix' | 'weave' | 'wrapped' | 'passphrase-combo'
    leetLevel = "subtle",
    excludeAmbiguous = false,
    customSymbols = CHAR_SETS.symbols,
    patternAddon = "",
  } = options;

  const seps = ["-", "_", ".", ""];
  const sep = seps[rng.nextInt(seps.length)];
  const caseChoices = ["title", "alternating", "random"];
  const pickedCase = caseChoices[rng.nextInt(caseChoices.length)];
  const leetChoices = leetLevel === "none" ? ["none"] : ["subtle", leetLevel];
  const pickedLeet = leetChoices[rng.nextInt(leetChoices.length)];

  const styled = transformUserTextCore(
    trimmed,
    { extractMode: "compact", leetLevel: pickedLeet, caseMode: pickedCase },
    rng
  );

  const maskOpts = { excludeAmbiguous, customSymbols };
  const noise = (maskStr) => generateFromMask(maskStr, maskOpts, rng);

  // Split styled user text along grapheme cluster boundaries so Unicode/Tamil glyphs never break
  const splitFragments = (str) => {
    const gs = splitGraphemes(str);
    if (gs.length < 3) return [str];
    if (gs.length < 6) {
      const cut = 1 + rng.nextInt(gs.length - 1);
      return [gs.slice(0, cut).join(""), gs.slice(cut).join("")];
    }
    const c1 = 2 + rng.nextInt(2);
    const c2 = c1 + 2 + rng.nextInt(Math.max(1, gs.length - c1 - 3));
    return [gs.slice(0, c1).join(""), gs.slice(c1, c2).join(""), gs.slice(c2).join("")];
  };

  const styles = ["prefix", "suffix", "weave", "wrapped", "passphrase-combo"];
  const chosenStyle = comboStyle === "auto-mix" ? styles[rng.nextInt(styles.length)] : comboStyle;
  const frags = splitFragments(styled);

  if (patternAddon) {
    const addon = noise(patternAddon);
    const midNoise = noise("*d!A");
    if (chosenStyle === "suffix") {
      return { password: `${addon}${sep}${frags.join(noise("d*s"))}`, comboType: "Hardened Pattern + Text" };
    }
    if (chosenStyle === "weave" && frags.length >= 2) {
      return {
        password: `${frags[0]}${noise("*s9")}${addon}${frags.slice(1).join(noise("d!"))}`,
        comboType: "Hardened Weave Combo",
      };
    }
    return {
      password: `${frags[0]}${midNoise}${frags.slice(1).join("")}${sep}${addon}`,
      comboType: "Hardened Text + Pattern",
    };
  }

  if (chosenStyle === "suffix") {
    const p1 = noise("*d!U*A");
    const p2 = noise("s*9A");
    return {
      password: `${p1}${sep}${frags[0]}${p2}${frags.slice(1).join(noise("!*"))}`,
      comboType: "Hardened Prefix + Text",
    };
  }

  if (chosenStyle === "weave") {
    const chunks = frags.map((f, idx) =>
      idx < frags.length - 1 ? `${f}${noise(["*d!A", "s*9U", "d!*A"][rng.nextInt(3)])}` : f
    );
    return {
      password: `${noise("U*d!")}${chunks.join("")}${noise("*s9A")}`,
      comboType: "Hardened Multi-Weave",
    };
  }

  if (chosenStyle === "wrapped") {
    const head = noise("*d!U*s");
    const mid = frags.length >= 2 ? noise("9*!A") : "";
    const tail = noise("*s9!U*");
    return {
      password: `${head}${frags[0]}${mid}${frags.slice(1).join("")}${tail}`,
      comboType: "Hardened Wrapped Combo",
    };
  }

  if (chosenStyle === "passphrase-combo") {
    const w1 = WORDLIST[rng.nextInt(WORDLIST.length)];
    const w2 = WORDLIST[rng.nextInt(WORDLIST.length)];
    const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
    const joinSep = ["-", "_", "."][rng.nextInt(3)];
    const anchor1 = noise("*d!A");
    const anchor2 = noise("U*9s");
    const parts = shuffleArray([cap(w1), cap(w2), frags.join(noise("d!"))], rng);
    return {
      password: `${parts[0]}${joinSep}${anchor1}${joinSep}${parts[1]}${joinSep}${parts[2]}${anchor2}`,
      comboType: "Hardened Word + Text",
    };
  }

  // Default 'prefix': split user text with interleaved + trailing pure CSPRNG blocks
  const bridge = frags.length >= 2 ? noise("*!9A") : "";
  const tail = noise("*d!U*s9*");
  return {
    password: `${frags[0]}${bridge}${frags.slice(1).join("")}${sep}${tail}`,
    comboType: "Hardened Text + Pattern",
  };
}

/**
 * Transforms user input text into a pattern-strengthened password (combo, stylize, or crypto derive).
 */
export async function generateFromUserText(options = {}) {
  const {
    text = "",
    mode = "combo", // 'combo' | 'stylize' | 'derive'
    context = "",
    salt = "",
    useRandomSalt = false,
    // Combo options
    comboStyle = "auto-mix",
    // Stylize options
    extractMode = "full", // 'full' | 'initials' | 'consonants' | 'compact'
    leetLevel = "subtle", // 'none' | 'subtle' | 'strong'
    caseMode = "alternating", // 'preserve' | 'alternating' | 'title' | 'random'
    appendPattern = "ddSS",
    separator = "",
    // Derive options
    deriveTarget = "random", // 'random' | 'mask' | 'passphrase' | 'auto'
    deriveLength = 16,
    deriveMask = "Ulll-dddd-SSll-U9!",
    excludeAmbiguous = false,
    customSymbols = CHAR_SETS.symbols,
  } = options;

  const trimmed = String(text).trim();
  if (!trimmed) {
    throw new Error("Enter some input text or a phrase first.");
  }

  const cryptoRng = createCryptoRng();
  const effectiveSalt = useRandomSalt
    ? `${salt}|${cryptoRng.nextUint32().toString(36)}`
    : salt;

  if (mode === "combo") {
    const combo = generateTextCombo(
      trimmed,
      { comboStyle, leetLevel, excludeAmbiguous, customSymbols },
      cryptoRng
    );
    const contextAddon = context.trim()
      ? `${context.trim().replace(/[^a-zA-Z0-9]/g, "").slice(0, 3).toUpperCase()}_`
      : "";
    return {
      password: `${contextAddon}${combo.password}`,
      patternLabel: combo.comboType,
      deterministic: false,
    };
  }

  if (mode === "derive") {
    const seedBytes = await deriveSeedBytes(trimmed, context.trim(), effectiveSalt);
    const seededRng = createSeededRng(seedBytes);
    let password = "";
    let patternUsed = "";

    if (deriveTarget === "mask") {
      patternUsed = deriveMask || "Ulll-dddd-SSll-U9!";
      password = generateFromMask(patternUsed, { excludeAmbiguous, customSymbols }, seededRng);
    } else if (deriveTarget === "passphrase") {
      patternUsed = "Seeded Passphrase (4 words)";
      password = generatePassphrase(
        { wordCount: 4, separator: "-", casing: "title", includeNumber: true, includeSymbol: true, excludeAmbiguous },
        seededRng
      );
    } else if (deriveTarget === "auto") {
      const autoRes = generateAutoPattern({ profile: "balanced", excludeAmbiguous, customSymbols }, seededRng);
      password = autoRes.password;
      patternUsed = `Auto: ${autoRes.mask}`;
    } else {
      patternUsed = `SHA-256 -> ${deriveLength} chars`;
      password = generateRandomPassword(
        {
          length: deriveLength,
          upper: true,
          lower: true,
          digits: true,
          symbols: true,
          customSymbols,
          excludeAmbiguous,
        },
        seededRng
      );
    }

    return {
      password,
      patternLabel: patternUsed,
      deterministic: !useRandomSalt,
    };
  }

  // Stylize mode: seed RNG deterministically from text+salt (or random if useRandomSalt)
  const seedBytes = await deriveSeedBytes(trimmed, context.trim(), effectiveSalt);
  const rng = useRandomSalt ? cryptoRng : createSeededRng(seedBytes);

  const transformed = transformUserTextCore(
    trimmed,
    { extractMode, leetLevel, caseMode, separator },
    rng
  );

  // Append or wrap with pattern mask
  let suffix = "";
  if (appendPattern && appendPattern.trim()) {
    suffix = generateFromMask(appendPattern.trim(), { excludeAmbiguous, customSymbols }, rng);
  }

  const finalSep = suffix && separator ? separator : "";
  const password = `${transformed}${finalSep}${suffix}`;

  return {
    password,
    patternLabel: `Text(${extractMode}/${leetLevel}) + ${appendPattern || "none"}`,
    deterministic: !useRandomSalt,
  };
}

/**
 * Computes character breakdown, entropy estimate, strength tier, and crack time estimate.
 */
export function analyzeStrength(password = "") {
  if (!password) {
    return {
      score: 0,
      label: "Empty",
      tier: "weak",
      entropyBits: 0,
      crackTime: "Instant",
      counts: { upper: 0, lower: 0, digits: 0, symbols: 0, length: 0 },
    };
  }

  const graphemes = splitGraphemes(password);
  let upper = 0;
  let lower = 0;
  let digits = 0;
  let symbols = 0;
  let unicode = 0;

  for (const g of graphemes) {
    if (/^[A-Z]$/.test(g)) upper++;
    else if (/^[a-z]$/.test(g)) lower++;
    else if (/^[0-9]$/.test(g)) digits++;
    else if (/^\p{L}/u.test(g)) unicode++;
    else symbols++;
  }

  let poolSize = 0;
  if (upper > 0) poolSize += 26;
  if (lower > 0) poolSize += 26;
  if (digits > 0) poolSize += 10;
  if (unicode > 0) poolSize += 48;
  if (symbols > 0) poolSize += 32;
  if (poolSize === 0) poolSize = 1;

  const uniqueChars = new Set(graphemes).size;
  const effectiveLen = graphemes.length;
  const repetitionRatio = uniqueChars / effectiveLen;

  let entropyBits = effectiveLen * Math.log2(poolSize);
  // Penalize low diversity or short length
  if (repetitionRatio < 0.6) {
    entropyBits *= 0.75 + repetitionRatio * 0.25;
  }

  // Check simple runs (e.g., 123, abc) and clustered class patterns (e.g., aaaa1111)
  let runPenalty = 0;
  let classSwitches = 0;
  const getClass = (g) =>
    /^[A-Z]$/.test(g) ? "U" : /^[a-z]$/.test(g) ? "l" : /^[0-9]$/.test(g) ? "d" : /^\p{L}/u.test(g) ? "L" : "s";

  for (let i = 0; i < graphemes.length; i++) {
    if (i > 0 && getClass(graphemes[i]) !== getClass(graphemes[i - 1])) {
      classSwitches++;
    }
    if (i < graphemes.length - 2 && graphemes[i].length === 1 && graphemes[i + 1].length === 1 && graphemes[i + 2].length === 1) {
      const c1 = graphemes[i].charCodeAt(0);
      const c2 = graphemes[i + 1].charCodeAt(0);
      const c3 = graphemes[i + 2].charCodeAt(0);
      if ((c2 === c1 + 1 && c3 === c2 + 1) || (c2 === c1 - 1 && c3 === c2 - 1)) {
        runPenalty += 4;
      }
    }
  }

  // Penalize low class interleaving on longer strings (typical of catchable mask shapes)
  if (effectiveLen >= 10 && classSwitches <= 3) {
    entropyBits *= 0.72;
  }

  entropyBits = Math.max(0, Math.round(entropyBits - runPenalty));

  let score = 0;
  let label = "Weak";
  let tier = "weak";
  if (entropyBits >= 90) {
    score = 100;
    label = "Very Strong";
    tier = "very-strong";
  } else if (entropyBits >= 65) {
    score = 80;
    label = "Strong";
    tier = "strong";
  } else if (entropyBits >= 45) {
    score = 58;
    label = "Good";
    tier = "good";
  } else if (entropyBits >= 28) {
    score = 35;
    label = "Fair";
    tier = "fair";
  } else {
    score = Math.max(10, Math.round((entropyBits / 28) * 25));
    label = "Weak";
    tier = "weak";
  }

  // Estimate crack time at 10^10 guesses/sec (high-end offline GPU array)
  const guesses = Math.pow(2, Math.min(entropyBits, 128));
  const seconds = guesses / 1e10;
  const crackTime = formatDuration(seconds);

  return {
    score,
    label,
    tier,
    entropyBits,
    crackTime,
    counts: { upper, lower, digits, symbols, unicode, length: effectiveLen },
  };
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds > 3.15e16) return "Centuries+";
  if (seconds < 1) return "Instant";
  if (seconds < 60) return `${Math.round(seconds)} sec`;
  const mins = seconds / 60;
  if (mins < 60) return `${Math.round(mins)} min`;
  const hours = mins / 60;
  if (hours < 24) return `${Math.round(hours)} hrs`;
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const years = days / 365;
  if (years < 1000) return `${Math.round(years)} yrs`;
  if (years < 1e6) return `${Math.round(years / 1000)}k yrs`;
  if (years < 1e9) return `${Math.round(years / 1e6)}M yrs`;
  return "Billions of yrs";
}
