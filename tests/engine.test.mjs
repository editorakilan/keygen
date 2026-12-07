import test from "node:test";
import assert from "node:assert/strict";
import { TAMIL_WORDS, TANGLISH_WORDS } from "../src/wordlist.js";
import {
  analyzeStrength,
  generateAutoPattern,
  generateFromMask,
  generateFromUserText,
  generateOnePassword,
  generatePassphrase,
  generatePronounceable,
  generateRandomPassword,
  generateTextCombo,
  sha256Bytes,
  splitGraphemes,
} from "../src/engine.js";

test("generateRandomPassword respects length and active character classes", () => {
  const pw = generateRandomPassword({
    length: 20,
    upper: true,
    lower: true,
    digits: true,
    symbols: true,
  });
  assert.equal(pw.length, 20);
  assert.match(pw, /[A-Z]/);
  assert.match(pw, /[a-z]/);
  assert.match(pw, /[0-9]/);
  assert.match(pw, /[^A-Za-z0-9]/);
});

test("generateRandomPassword excludes ambiguous characters when enabled", () => {
  for (let i = 0; i < 20; i++) {
    const pw = generateRandomPassword({
      length: 32,
      upper: true,
      lower: true,
      digits: true,
      symbols: false,
      excludeAmbiguous: true,
    });
    assert.doesNotMatch(pw, /[0Oo1lI|]/);
  }
});

test("generateFromMask handles tokens, literals, and escapes", () => {
  const pw = generateFromMask("{pre_}UU-dddd-ll-\\9");
  assert.match(pw, /^pre_[A-Z]{2}-[0-9]{4}-[a-z]{2}-9$/);
});

test("generateFromMask supports pronounceable consonant/vowel tokens", () => {
  const pw = generateFromMask("Cvcv-99");
  assert.match(pw, /^[BCDFGHJKLMNPQRSTVWXYZ][aeiou][bcdfghjklmnpqrstvwxyz][aeiou]-[0-9]{2}$/);
});

test("generatePassphrase produces requested word count and separator", () => {
  const pw = generatePassphrase({
    wordCount: 5,
    separator: "_",
    casing: "title",
    includeNumber: true,
    includeSymbol: true,
  });
  const parts = pw.split("_");
  assert.equal(parts.length, 5);
  assert.match(pw, /[0-9]{2}/);
});

test("generatePronounceable creates readable syllable groups", () => {
  const pw = generatePronounceable({
    syllables: 4,
    separator: "-",
    includeDigits: true,
    includeSymbol: true,
  });
  assert.ok(pw.length >= 10);
  assert.match(pw, /[0-9]{3}/);
});

test("generateAutoPattern synthesizes a valid hardened mask and matching password", () => {
  const profiles = ["balanced", "memorable", "high-security", "segmented", "pin-plus", "surprise"];
  for (const profile of profiles) {
    const res = generateAutoPattern({ profile });
    assert.ok(res.mask.length >= 16, `Expected mask length >= 16 for ${profile}, got ${res.mask}`);
    assert.ok(res.password.length >= 16, `Expected password length >= 16 for ${profile}, got ${res.password}`);
    const strength = analyzeStrength(res.password);
    assert.ok(strength.entropyBits >= 85, `Expected >= 85 bits for ${profile}, got ${strength.entropyBits}`);
  }
});

test("generateFromUserText stylize mode transforms user text with suffix pattern", async () => {
  const res = await generateFromUserText({
    text: "morning coffee",
    mode: "stylize",
    extractMode: "full",
    leetLevel: "subtle",
    caseMode: "alternating",
    appendPattern: "-ddSS",
  });
  assert.ok(res.password.includes("-"));
  assert.ok(res.password.length >= 16);
});

test("generateFromUserText derive mode is deterministic for same input & context", async () => {
  const a = await generateFromUserText({
    text: "my secret phrase",
    context: "github.com",
    mode: "derive",
    deriveTarget: "random",
    deriveLength: 18,
  });
  const b = await generateFromUserText({
    text: "my secret phrase",
    context: "github.com",
    mode: "derive",
    deriveTarget: "random",
    deriveLength: 18,
  });
  const c = await generateFromUserText({
    text: "my secret phrase",
    context: "gitlab.com",
    mode: "derive",
    deriveTarget: "random",
    deriveLength: 18,
  });
  assert.equal(a.password, b.password);
  assert.equal(a.password.length, 18);
  assert.notEqual(a.password, c.password);
});

test("analyzeStrength classifies weak vs strong passwords", () => {
  const weak = analyzeStrength("abc");
  const strong = analyzeStrength("K9#mP2!vQ8@zR4$xL7");
  assert.equal(weak.tier, "weak");
  assert.ok(strong.entropyBits > 80);
  assert.ok(["strong", "very-strong"].includes(strong.tier));
});

test("sha256Bytes matches Web Crypto SHA-256 digest", async () => {
  const input = new TextEncoder().encode("offline-keyweave-sha256-test");
  const fallback = sha256Bytes(input);
  const native = new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", input));
  assert.deepEqual(fallback, native);
});

test("generateTextCombo creates hardened non-catchable combos from user text like Thalaiva", async () => {
  const styles = ["prefix", "suffix", "weave", "wrapped", "passphrase-combo", "auto-mix"];
  for (const comboStyle of styles) {
    const res = generateTextCombo("Thalaiva", { comboStyle });
    assert.ok(res.password.length >= 15, `Expected length >= 15 for ${comboStyle}, got ${res.password}`);
    const strength = analyzeStrength(res.password);
    assert.ok(strength.entropyBits >= 80, `Expected >= 80 bits for ${comboStyle}, got ${strength.entropyBits}`);
    assert.ok(res.comboType.length > 0);
  }

  const withAddon = generateTextCombo("Thalaiva", { patternAddon: "U*d!l-*A9s*" });
  assert.ok(withAddon.password.length >= 18);

  const fromUserText = await generateFromUserText({
    text: "Thalaiva",
    mode: "combo",
    comboStyle: "auto-mix",
  });
  assert.ok(fromUserText.password.length >= 15);
});

test("generateOnePassword supports memorable (including digit separators), random, and PIN", () => {
  const memHyphen = generateOnePassword({ type: "memorable", wordCount: 4, separator: "hyphen", capitalize: "first" });
  assert.equal(memHyphen.password.split("-").length, 4);

  const memDigit = generateOnePassword({ type: "memorable", wordCount: 4, separator: "digit", capitalize: "none" });
  assert.match(memDigit.password, /^[a-z]+[0-9][a-z]+[0-9][a-z]+[0-9][a-z]+$/);

  const rand = generateOnePassword({ type: "random", length: 24, numbers: true, symbols: true, easyToRead: true });
  assert.equal(rand.password.length, 24);
  assert.doesNotMatch(rand.password, /[0Oo1lI|]/);

  const pin = generateOnePassword({ type: "pin", pinLength: 6 });
  assert.match(pin.password, /^[0-9]{6}$/);

  const tanglishMix = generateOnePassword({ type: "memorable", wordCount: 5, separator: "hyphen", capitalize: "none", wordPool: "mix" });
  const mixParts = tanglishMix.password.split("-");
  assert.equal(mixParts.length, 5);
  assert.ok(mixParts.some((w) => TANGLISH_WORDS.includes(w)), `Expected at least one Tanglish word in ${tanglishMix.password}`);

  const tanglishOnly = generateOnePassword({ type: "memorable", wordCount: 4, separator: "hyphen", capitalize: "none", wordPool: "tanglish" });
  const onlyParts = tanglishOnly.password.split("-");
  assert.equal(onlyParts.length, 4);
  assert.ok(onlyParts.every((w) => TANGLISH_WORDS.includes(w)), `Expected all Tanglish words in ${tanglishOnly.password}`);

  const tamilOnly = generateOnePassword({ type: "memorable", wordCount: 4, separator: "hyphen", wordPool: "tamil" });
  const tamilParts = tamilOnly.password.split("-");
  assert.equal(tamilParts.length, 4);
  assert.ok(tamilParts.every((w) => TAMIL_WORDS.includes(w)), `Expected all Tamil words in ${tamilOnly.password}`);

  const enTamil = generateOnePassword({ type: "memorable", wordCount: 5, separator: "hyphen", wordPool: "en-tamil" });
  assert.ok(enTamil.password.split("-").some((w) => TAMIL_WORDS.includes(w)));

  const allMix = generateOnePassword({ type: "memorable", wordCount: 5, separator: "hyphen", capitalize: "none", wordPool: "all-mix" });
  const allParts = allMix.password.split("-");
  assert.ok(allParts.some((w) => TAMIL_WORDS.includes(w)));
  assert.ok(allParts.some((w) => TANGLISH_WORDS.includes(w)));
});

test("splitGraphemes and generateTextCombo handle Tamil Unicode text safely", async () => {
  const gs = splitGraphemes("தலைவா");
  assert.deepEqual(gs, ["த", "லை", "வா"]);

  const combo = generateTextCombo("தலைவா", { comboStyle: "weave" });
  const comboGraphemes = splitGraphemes(combo.password);
  assert.ok(comboGraphemes.includes("த") || comboGraphemes.includes("லை") || comboGraphemes.includes("வா"));
  // Ensure no standalone orphaned Tamil vowel signs at start of a grapheme cluster
  assert.ok(comboGraphemes.every((g) => !/^[\u0BBE-\u0BCD]/.test(g)), `Found broken Tamil vowel mark in ${combo.password}`);

  const mixed = await generateFromUserText({
    text: "Thalaiva தலைவா",
    mode: "combo",
    comboStyle: "prefix",
  });
  assert.ok(splitGraphemes(mixed.password).some((g) => /[\u0B80-\u0BFF]/.test(g)));
  const strength = analyzeStrength(mixed.password);
  assert.ok(strength.counts.unicode >= 3);
  assert.ok(strength.entropyBits >= 80);
});
