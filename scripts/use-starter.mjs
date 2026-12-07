// Swap a starter's sample content into the site (UR-021).
//   npm run starter              lists the starters
//   npm run starter -- cafe      replaces src/content and src/data/site.json with starters/cafe
//   npm run starter -- cafe --force   does it even if the current content isn't an unchanged starter
//   npm run starter -- cafe --remove-starters   loads the starter, then removes starters/
// No dependencies: Node's own fs and path only.
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const startersDir = join(root, "starters");
const contentDir = join(root, "src", "content");
const siteJson = join(root, "src", "data", "site.json");

const args = process.argv.slice(2);
const force = args.includes("--force");
const removeStarters = args.includes("--remove-starters");
const name = args.find((a) => !a.startsWith("--"));

if (!existsSync(startersDir)) {
  console.error("There's no starters/ folder: it was removed when this site's starter was chosen. Nothing was changed.");
  process.exit(1);
}

const starters = readdirSync(startersDir)
  .filter((d) => statSync(join(startersDir, d)).isDirectory())
  .sort();

// Every file under a folder, as relative path -> contents. Ignores .DS_Store.
function files(dir) {
  const out = new Map();
  if (!existsSync(dir)) return out;
  const walk = (d) => {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      if (entry.name === ".DS_Store") continue;
      const p = join(d, entry.name);
      if (entry.isDirectory()) walk(p);
      else out.set(relative(dir, p), readFileSync(p));
    }
  };
  walk(dir);
  return out;
}

function sameAs(starter) {
  const a = files(contentDir);
  const b = files(join(startersDir, starter, "content"));
  if (a.size !== b.size) return false;
  for (const [path, buf] of a) if (!b.has(path) || !buf.equals(b.get(path))) return false;
  if (!existsSync(siteJson)) return false;
  return readFileSync(siteJson).equals(readFileSync(join(startersDir, starter, "site.json")));
}

const current = starters.find(sameAs);

if (!name) {
  console.log("Starters:");
  for (const s of starters) console.log(`  ${s}${s === current ? "  (in use)" : ""}`);
  if (!current) console.log("\nThe site's content has been changed, so it doesn't match any starter.");
  console.log("\nTo use one: npm run starter -- <name>");
  process.exit(0);
}

if (!starters.includes(name)) {
  console.error(`There's no starter called "${name}". Choose one of: ${starters.join(", ")}.`);
  process.exit(1);
}

if (!current && !force) {
  console.error(
    "The content in src/content and src/data/site.json doesn't match any starter, so it may hold real work.\n" +
      `Nothing was changed. To replace it anyway: npm run starter -- ${name} --force`,
  );
  process.exit(1);
}

if (current === name) {
  if (removeStarters) {
    rmSync(startersDir, { recursive: true });
    console.log(
      `The ${name} starter is already in use. Removed starters/. A customer site should be left without this folder.`,
    );
  } else {
    console.log(`The ${name} starter is already in use. Nothing to change.`);
  }
  process.exit(0);
}

rmSync(contentDir, { recursive: true, force: true });
cpSync(join(startersDir, name, "content"), contentDir, { recursive: true });
cpSync(join(startersDir, name, "site.json"), siteJson);
if (removeStarters) {
  rmSync(startersDir, { recursive: true });
  console.log(
    `Now using the ${name} starter. Removed starters/. A customer site should be left without this folder.`,
  );
} else {
  console.log(`Now using the ${name} starter. Search the content for [fill in, [delete and [keep one to find what to replace.`);
}
