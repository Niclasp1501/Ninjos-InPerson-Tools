#!/usr/bin/env node
/**
 * Validator for Ninjo's In-Person Tools.
 *
 * Runs in CI before a release is cut, and automates the checks that were done
 * by hand while the module was built - each one because something actually
 * slipped through at some point:
 *
 *   - JS syntax             a broken file only shows as a white screen at runtime
 *   - JSON validity         a stray comma kills the whole module
 *   - i18n keys             a missing key renders as "INPERSON.Panel.Foo"
 *   - locale parity         every language carries the keys and placeholders of English
 *   - CSS classes           a renamed class silently loses its styling
 *   - manifest paths        every referenced file has to exist
 *
 * Usage: node tools/validate.mjs
 */

import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const PREFIX = "INPERSON.";

let errors = 0;
let warnings = 0;
const fail = m => { console.error(`✗ ${m}`); errors++; };
const warn = m => { console.warn(`⚠ ${m}`); warnings++; };
const ok = m => console.log(`✓ ${m}`);

const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const listDir = d => {
  const full = path.join(ROOT, d);
  return fs.existsSync(full) ? fs.readdirSync(full).map(f => `${d}/${f}`) : [];
};

/* ── 1. Manifest ─────────────────────────────────────────────────── */

let manifest;
try {
  manifest = JSON.parse(read("module.json"));
  ok("module.json is valid JSON");
} catch (err) {
  fail(`module.json is not valid JSON: ${err.message}`);
  process.exit(1);
}

for (const [field, files] of [["esmodules", manifest.esmodules], ["styles", manifest.styles]]) {
  for (const f of files ?? []) {
    if (fs.existsSync(path.join(ROOT, f))) ok(`${field}: ${f}`);
    else fail(`${field} references a missing file: ${f}`);
  }
}
for (const lang of manifest.languages ?? []) {
  if (fs.existsSync(path.join(ROOT, lang.path))) ok(`lang: ${lang.path}`);
  else fail(`languages references a missing file: ${lang.path}`);
}

if (!/^\d+\.\d{4}\.\d+(-beta\.\d+)?$/.test(manifest.version ?? "")) {
  fail(`version "${manifest.version}" does not match <foundry-major>.<YYMM>.<patch>`);
} else if (!manifest.version.startsWith(`${manifest.compatibility?.verified ?? ""}.`)) {
  warn(`version starts with ${manifest.version.split(".")[0]} but verified is ${manifest.compatibility?.verified}`);
} else {
  ok(`version ${manifest.version} matches the scheme`);
}

/* ── 2. JavaScript syntax ────────────────────────────────────────── */

const scripts = listDir("scripts").filter(f => f.endsWith(".js"));
for (const f of scripts) {
  try {
    // --check parses without executing. Modules need the .mjs hint, so the
    // file is handed over on stdin with an explicit module type.
    execFileSync(process.execPath, ["--input-type=module", "--check"], {
      input: read(f),
      stdio: ["pipe", "pipe", "pipe"]
    });
  } catch (err) {
    fail(`${f}: ${String(err.stderr || err.message).split("\n")[0]}`);
  }
}
if (scripts.length) ok(`${scripts.length} script files parse`);

/* ── 3. Translations ─────────────────────────────────────────────── */

const locales = {};
for (const lang of manifest.languages ?? []) {
  try {
    locales[lang.lang] = JSON.parse(read(lang.path));
  } catch (err) {
    fail(`${lang.path} is not valid JSON: ${err.message}`);
  }
}

const used = new Set();
const sources = [...scripts, ...listDir("templates").filter(f => f.endsWith(".hbs"))];
for (const f of sources) {
  for (const m of read(f).matchAll(new RegExp(`["'](${PREFIX.replace(".", "\\.")}[A-Za-z0-9_.]+)["']`, "g"))) {
    used.add(m[1]);
  }
}
// Show states are assembled at runtime from the state of one recipient.
for (const s of ["gefragt", "sieht", "nein", "abgelaufen"]) used.add(`${PREFIX}Show.State.${s}`);

// The tabs of the setup window, assembled from their ids (einrichten.js).
for (const r of ["funktionen", "monitore", "tischmodus", "blatt", "zeit", "tausch", "ton", "buehne"]) used.add(`${PREFIX}Setup.Tab.${r}`);

// Reason keys are assembled at runtime from a state name.
for (const r of ["disabled", "forcedOn", "forcedOff", "selfOn", "selfOff",
                 "monitor", "isGM", "default", "defaultOff"]) {
  used.add(`${PREFIX}Reason.${r}`);
}

for (const [code, table] of Object.entries(locales)) {
  const keys = new Set(Object.keys(table));
  const missing = [...used].filter(k => !keys.has(k));
  if (missing.length) fail(`${code}: ${missing.length} keys used but not translated: ${missing.slice(0, 5).join(", ")}`);
  else ok(`${code}: all ${used.size} used keys are present`);

  const unused = [...keys].filter(k => !used.has(k));
  if (unused.length) warn(`${code}: ${unused.length} keys are never used: ${unused.slice(0, 5).join(", ")}`);
}

// The module ships German and English only. The eight machine translations
// (cs, es, fr, it, nl, pl, pt-BR, ru) were taken out under Foundry's rules for
// AI translations; they stay in the Git history and come back one by one once
// a native speaker has reviewed them. Such a return goes into this list too, so
// a language file can neither go missing nor slip in unlisted.
const SHIPPED = ["de", "en"];
const listed = (manifest.languages ?? []).map(l => l.lang).sort();
if (listed.join() !== [...SHIPPED].sort().join()) fail(`languages lists ${listed.join(", ")}, expected ${SHIPPED.join(", ")}`);
else ok(`languages: ${SHIPPED.join(", ")}`);
const stray = listDir("lang").filter(f => f.endsWith(".json") && !(manifest.languages ?? []).some(l => l.path === f));
if (stray.length) fail(`language files not listed in module.json: ${stray.join(", ")}`);

// Every language is held against English: the same keys, and the same
// {placeholders} in each text, or a player reads a raw key or an empty gap.
const placeholders = text => [...String(text).matchAll(/\{[a-zA-Z]+\}/g)].map(m => m[0]).sort().join();
if (locales.en) {
  for (const [code, table] of Object.entries(locales)) {
    if (code === "en") continue;
    const onlyEn = Object.keys(locales.en).filter(k => !(k in table));
    const onlyHere = Object.keys(table).filter(k => !(k in locales.en));
    if (onlyEn.length || onlyHere.length) {
      fail(`locale mismatch: ${onlyEn.length} only in en, ${onlyHere.length} only in ${code}`);
    } else ok(`en and ${code} carry the same keys`);

    const lost = Object.keys(locales.en).filter(k => k in table && placeholders(locales.en[k]) !== placeholders(table[k]));
    if (lost.length) fail(`${code}: placeholders differ from en in ${lost.length} texts: ${lost.slice(0, 5).join(", ")}`);
  }
}

/* ── 3b. Handlebars in Attributen ────────────────────────────────── */

/*
 * Ein Ausdruck in einem Attribut darf keine doppelten Anfuehrungszeichen
 * benutzen, wenn das Attribut selbst welche hat.
 *
 * Am 08.09.2026 stand in sheetview-settings.hbs
 *
 *     aria-label="{{localize ">
 *
 * Der Ausdruck war beim Einfuegen an der ersten Klammer abgeschnitten worden.
 * Handlebars bricht die ganze Vorlage mit einem Parse-Fehler ab, das Fenster
 * oeffnete sich gar nicht mehr - und keine der vorhandenen Pruefungen sah es:
 * Der Schluessel war vorhanden, die Klassen stimmten, JSON und JS auch. Innen
 * gehoeren einfache Anfuehrungszeichen hin.
 */
const HBS_IM_ATTRIBUT = /=\s*"\{\{[^}]*"/g;
let hbsFehler = 0;
for (const f of listDir("templates").filter(f => f.endsWith(".hbs"))) {
  const text = read(f);
  for (const treffer of text.matchAll(HBS_IM_ATTRIBUT)) {
    const zeile = text.slice(0, treffer.index).split(/\r?\n/).length;
    fail(`${f}:${zeile}: Handlebars-Ausdruck im Attribut mit doppelten Anfuehrungszeichen - innen ' benutzen`);
    hbsFehler++;
  }
}
if (!hbsFehler) ok("templates: keine Handlebars-Ausdruecke mit falschen Anfuehrungszeichen");

/* ── 4. CSS classes ──────────────────────────────────────────────── */

const css = (manifest.styles ?? []).map(read).join("\n");
const markup = [...listDir("templates").filter(f => f.endsWith(".hbs")), ...scripts].map(read).join("\n");
// Only names that are actually used *as classes* count. Reading every
// "inperson-…" string in the code was too coarse: element ids live in the
// same namespace, and a name like "inperson-sv-groesse" is a handle for
// getElementById, not a style hook - its styling comes from a class on the
// same element. Those turned up as warnings in every single run and made the
// real purpose of this check, catching a mistyped class, easy to overlook.
//
// Three places a class can be written, in markup and in scripts alike:
const KLASSENSTELLEN = [
  /class\s*=\s*["'`]([^"'`]*)/g,               // <div class="…"> and template literals
  /className\s*=\s*["'`]([^"'`]*)/g,           // element.className = "…"
  /classList\.\w+\(\s*["']([^"']+)/g           // classList.add/remove/toggle("…")
];
const inMarkup = new Set();
for (const stelle of KLASSENSTELLEN) {
  for (const treffer of markup.matchAll(stelle)) {
    // Negative lookbehind: the module id "ninjos-inperson-tools" contains
    // "inperson-tools" as a substring and would otherwise be reported.
    for (const name of treffer[1].matchAll(/(?<![a-z-])inperson-[a-z-]+/g)) inMarkup.add(name[0]);
  }
}
const inCss = new Set([...css.matchAll(/[.#][a-z-]*?(inperson-[a-z-]+)/g)].map(m => m[1]));
const unstyled = [...inMarkup].filter(c => !inCss.has(c));
if (unstyled.length) warn(`classes used without a CSS rule: ${unstyled.join(", ")}`);
else ok(`all ${inMarkup.size} module classes have a rule`);

/* ── Summary ─────────────────────────────────────────────────────── */

console.log(`\n${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
