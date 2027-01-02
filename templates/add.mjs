// Adds, checks and removes the templates of Jaz Design. Needs only Node.js 20 or newer. The rules it checks are in README.md.
//   node templates/add.mjs "C:\Users\you\Downloads\Forma.jazdesign" "Twenty sign-in pages" Website
//   node templates/add.mjs --check
//   node templates/add.mjs --remove Forma
// More for adding: --first, --before Aldera, --after Aldera (where it stands; else at the end), --new (a second one of the same name), --name "Forma", --picture card.webp
// Each has an id of its own, made here once and never changed. Its two files are called after it, and a name can be there more than once. Where one is named, its name or its id will do.
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const here = dirname(fileURLToPath(import.meta.url));
const LIST = join(here, "templates.json");
const USES = ["Website", "App", "Dashboard", "Poster", "Board"];
const MB = 1024 * 1024;
/** Names of other companies: a template is of an invented one. */
const BRANDS = ["Netflix", "Spotify", "YouTube", "TikTok", "Instagram", "Facebook", "WhatsApp", "Snapchat", "Pinterest", "LinkedIn", "Google", "Gmail", "Microsoft", "iCloud", "Airbnb", "Booking.com", "Uber", "Lyft", "Nike", "Adidas", "Puma", "Gucci", "Zara", "Ikea", "Amazon", "eBay", "Shopify", "Stripe", "PayPal", "Mastercard", "Revolut", "Coinbase", "Disney", "Marvel", "Pixar", "Nintendo", "PlayStation", "Xbox", "Tesla", "Ferrari", "Porsche", "Starbucks", "McDonald's", "Coca-Cola", "Pepsi", "OpenAI", "ChatGPT", "Anthropic", "Notion", "Figma", "Slack", "Dribbble", "Behance"];

/** What is in a ZIP: names and bytes. */
function unzip(b) {
  let end = b.length - 22;
  while (end >= 0 && b.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error("This is not a canvas file. Use Export canvas file in Jaz Design.");
  const out = new Map();
  let at = b.readUInt32LE(end + 16);
  for (let n = b.readUInt16LE(end + 10); n > 0; n--) {
    const [how, packed, size, name, extra, note, from] = [b.readUInt16LE(at + 10), b.readUInt32LE(at + 20), b.readUInt32LE(at + 24), b.readUInt16LE(at + 28), b.readUInt16LE(at + 30), b.readUInt16LE(at + 32), b.readUInt32LE(at + 42)];
    if (size > 64 * MB) throw new Error("Something in it is far too large.");
    const begin = from + 30 + b.readUInt16LE(from + 26) + b.readUInt16LE(from + 28);
    const bytes = b.subarray(begin, begin + packed);
    out.set(b.toString("utf8", at + 46, at + 46 + name), how === 8 ? inflateRawSync(bytes, { maxOutputLength: 64 * MB }) : bytes);
    at += 46 + name + extra + note;
  }
  return out;
}
/** How large a WebP picture is. */
function webp(b) {
  if (b.length < 30 || b.toString("latin1", 0, 4) !== "RIFF" || b.toString("latin1", 8, 12) !== "WEBP") return null;
  const kind = b.toString("latin1", 12, 16);
  if (kind === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === "VP8L") { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return null;
}

/** Everything that is wrong with one, in plain words. None: it may go in. */
function wrongWith(t, file, card) {
  const no = [];
  if (!/^[0-9a-f]{16}$/.test(t.id)) no.push(`The id "${t.id}" is not one that this command made.`);
  if (!t.name || t.name.length > 24) no.push("The name is missing or longer than 24 letters.");
  if (/^canvas \d+$|\b(copy|test|qa|draft|untitled|new|plain|sample|demo)\b/i.test(t.name)) no.push(`"${t.name}" is a working name. Give it the name of the company or thing it shows, such as "Aldera".`);
  if (!t.about || t.about.length > 32 || /[.!]$/.test(t.about)) no.push('The line under the name is missing, longer than 32 letters or ends with a point. Good: "Real estate website".');
  if (!USES.includes(t.for)) no.push(`What it is for has to be one of: ${USES.join(", ")}.`);
  const size = card && webp(card);
  if (!size || size[0] !== 800 || size[1] !== 500) no.push("The picture has to be a WebP of 800 by 500. Export the canvas again with the newest JazDesk, which puts one in, or give one with --picture.");
  else if (card.length > 120 * 1024) no.push("The picture is larger than 120 KB.");
  if (file.length > 6 * MB) no.push(`The file is ${(file.length / MB).toFixed(1)} MB. At most 6 MB: use fewer or smaller photos.`);
  let canvas, inside;
  try { inside = unzip(file); canvas = JSON.parse(inside.get("canvas.json").toString("utf8")); } catch (e) { return [...no, `The file could not be read. ${e.message}`]; }
  if (canvas.kind !== "JazDesk Design canvas" || !Array.isArray(canvas.items) || !canvas.items.length) return [...no, "There is no design in this file."];
  if (canvas.files?.length) no.push(`It has files in it (${canvas.files.map((f) => f.name).join(", ")}). Only photos may be in a template.`);
  const text = JSON.stringify(canvas.items);
  for (const p of canvas.pics ?? []) {
    const what = p.from?.name ? `"${p.from.name}"` : p.id;
    if (!/^https:\/\/(images\.)?(unsplash|pexels|pixabay)\.com\/|^https:\/\/[\w.]*openverse\.org\//.test(p.from?.url ?? "") && !/^https:\/\/(www\.)?(unsplash|pexels|pixabay)\.com\//.test(p.from?.page ?? "")) no.push(`The photo ${what} does not say that it is from Unsplash, Pexels, Pixabay or Openverse. Replace it with a free one that JazDesk searched for.`);
    else if (!/free|cc0|public domain/i.test(p.from?.licence ?? "")) no.push(`The photo ${what} has no free licence written with it.`);
    if (!text.includes(p.id)) no.push(`The photo ${what} is in the file and on no page. Delete it and export again.`);
    if ((inside.get(p.file)?.length ?? 0) > 1.5 * MB) no.push(`The photo ${what} is larger than 1.5 MB.`);
  }
  for (const m of new Set(text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) ?? [])) if (!/@([\w-]+\.)*(example\.(com|org|net)|[\w-]+\.example)\.?$/i.test(m)) no.push(`The email address ${m} could be somebody's. Use one that ends with .example or @example.com.`);
  for (const u of new Set(text.match(/https?:\/\/[^\s"'\\<>)]+/g) ?? [])) if (!/^https?:\/\/(www\.w3\.org|([\w-]+\.)*example(\.(com|org|net))?|[\w.-]+\.example)([/:?#]|$)/.test(u)) no.push(`The address ${u.slice(0, 80)} leads to a real website. Take it out.`);
  if (/[A-Za-z]:\\\\+Users|\/home\/|file:\/\//.test(text)) no.push("There is a path of somebody's computer in it.");
  if (/<script|javascript:|eval\(|document\.cookie/i.test(text)) no.push("There is code in it that a design does not need.");
  const words = text.replace(/"(id|siteId|html)":"(?:[^"\\]|\\.)*"/g, "");
  for (const b of BRANDS) if (new RegExp(`(^|[^\\p{L}\\p{N}])${b.replaceAll(".", "\\.")}($|[^\\p{L}\\p{N}])`, "u").test(words) && !t.allows?.includes(b)) no.push(`"${b}" is a real company. Use an invented one. (Only mentioned, such as "Sign in with ${b}"? Then add --allow "${b}".)`);
  const pages = canvas.items.filter((i) => i.kind === "design" && !i.guide && !i.of);
  if (t.for !== "Board" && !pages.length) no.push(`For "${t.for}" there has to be at least one designed page on the canvas.`);
  if (pages.some((i) => !i.html || i.plan?.length || /<Slot[\s/>]/.test(i.jsx ?? ""))) no.push("A page on it is not finished.");
  if (["Website", "App", "Dashboard"].includes(t.for) && !canvas.items.some((i) => i.kind === "frame" && i.site && i.system)) no.push("Its pages have to lie in the frame of their website or app, with its design system.");
  const names = pages.map((i) => (i.text ?? "").trim().toLowerCase());
  for (const n of new Set(names.filter((n, i) => !n || names.indexOf(n) !== i))) no.push(`Two pages are called "${n || "nothing"}". Each needs a name of its own.`);
  return no;
}

const read = () => JSON.parse(readFileSync(LIST, "utf8")).templates;
const write = (all) => writeFileSync(LIST, `{\n  "templates": [\n${all.map((t) => `    ${JSON.stringify(t)}`).join(",\n")}\n  ]\n}\n`);
const places = (id) => [join(here, "files", `${id}.jazdesign`), join(here, "pictures", `${id}.webp`)];
/** One that is there, by its name or its id. */
const named = (all, said) => {
  const them = all.filter((t) => t.id === said || t.name.toLowerCase() === String(said ?? "").toLowerCase());
  if (!them.length) stop(`There is no "${said ?? ""}". There are: ${all.map((t) => t.name).join(", ")}.`);
  if (them.length > 1) stop(`There are ${them.length} called "${said}". Say which by its id: ${them.map((t) => `${t.id} (${t.about})`).join(", ")}.`);
  return them[0];
};
const stop = (why) => { console.error(`\n${why}\n`); process.exit(1); };

const args = process.argv.slice(2);
const option = (name) => { const i = args.indexOf(name); if (i < 0) return undefined; const [, v] = args.splice(i, 2); if (!v) stop(`${name} needs something after it.`); return v; };
const flag = (name) => { const i = args.indexOf(name); if (i >= 0) args.splice(i, 1); return i >= 0; };

if (flag("--check")) {
  const all = read();
  let bad = 0;
  const ids = new Set();
  for (const t of all) {
    const [f, p] = places(t.id);
    const no = existsSync(f) && existsSync(p) ? wrongWith(t, readFileSync(f), readFileSync(p)) : ["Its file or its picture is missing."];
    if (ids.has(t.id)) no.push("It is in the list twice.");
    ids.add(t.id);
    if (no.length) { bad++; console.log(`\n${t.name}\n${no.map((x) => `  - ${x}`).join("\n")}`); }
  }
  for (const [folder, end] of [["files", ".jazdesign"], ["pictures", ".webp"]]) for (const f of readdirSync(join(here, folder))) if (!ids.has(f.slice(0, -end.length)) || !f.endsWith(end)) { bad++; console.log(`\n${folder}/${f} is not in the list.`); }
  if (bad) stop(`${bad} to put right.`);
  console.log(`All ${all.length} templates follow the rules.`);
} else if (args[0] === "--remove") {
  const all = read();
  const t = named(all, args[1]);
  write(all.filter((x) => x !== t));
  for (const f of places(t.id)) rmSync(f, { force: true });
  console.log(`${t.name} is taken out. Now commit and push.`);
} else {
  const [first, second, before, after, called, picture] = [flag("--first"), flag("--new"), option("--before"), option("--after"), option("--name"), option("--picture")];
  const allows = [];
  for (let a; (a = option("--allow")); ) allows.push(a);
  const [from, about, use] = args;
  if (!from || !about || !use) stop(`Say the file, the line under its name, and what it is for (${USES.join(", ")}):\n  node templates/add.mjs "Forma.jazdesign" "Twenty sign-in pages" Website`);
  if (!existsSync(from)) stop(`There is no file ${from}`);
  const file = readFileSync(from);
  let inside = new Map(), name = called;
  try { inside = unzip(file); name ??= JSON.parse(inside.get("canvas.json").toString("utf8")).name; } catch { /* said below */ }
  name = String(name ?? "").trim();
  const all = read();
  // (The same name again is the same template, made anew: it keeps its id and its place.)
  const was = second || !all.some((t) => t.name.toLowerCase() === name.toLowerCase()) ? undefined : named(all, name);
  const id = was?.id ?? randomBytes(8).toString("hex");
  const card = picture ? readFileSync(picture) : inside.get("card.webp");
  const t = { id, name, about: about.trim(), for: USES.find((u) => u.toLowerCase() === use.toLowerCase()) ?? use, ...(allows.length ? { allows } : {}) };
  const no = wrongWith(t, file, card);
  if (no.length) stop(`"${name}" was not added:\n${no.map((x) => `  - ${x}`).join("\n")}`);
  const rest = all.filter((x) => x !== was);
  const beside = (before ?? after) && named(rest, before ?? after);
  const at = first ? 0 : beside ? rest.indexOf(beside) + (after ? 1 : 0) : was ? all.indexOf(was) : rest.length;
  const [f, p] = places(id);
  for (const d of [f, p]) mkdirSync(dirname(d), { recursive: true });
  writeFileSync(f, file);
  writeFileSync(p, card);
  write(rest.toSpliced(at, 0, t));
  console.log(`${name} is ${was ? "replaced" : "added"}, as number ${at + 1} of ${rest.length + 1}. Now commit and push.`);
}
