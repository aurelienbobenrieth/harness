import { createHash } from "node:crypto";
import { existsSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const skill = resolve(import.meta.dirname, "..");
const installed = join(skill, "references");
export const root = existsSync(installed) ? installed : resolve(skill, "../../docs/shopify-admin");

const families = {
  index: ["tables", "data-views", "products", "editing#a-selection-is-larger-than-one-page"],
  draft: ["drafts", "records", "overlays", "editing#create-product"],
  settings: ["settings", "notifications"],
  detail: ["product", "records", "media", "editing"],
  analytics: ["analytics", "exploration"],
  home: ["home", "merchant-language"],
  host: ["host", "responsive"],
  visual: ["visual-language", "icons", "responsive", "examples/README"],
};

// Only transferable fragments are listed for families without an executable sibling.
const peers = {
  index:
    "products.html → search, headings, first row, selection, export. A page-wide collection is flat. Frame a subtask.",
  draft: "draft.html → Add custom item, cancel, reopen, save, leave. Preserve the parent draft.",
  settings:
    "terms.html → Paramètres, change the default, simulate a failed save, retry. Keep the affected record visible.",
  detail: "terms.html → MD-1048, linked orders, return. Keep local actions with their parent.",
  analytics:
    "analytics.md + exploration.md → dashboard metrics stack at 390px. Products keeps a scrolling strip. See app-home.md#metrics for Analytics UI and app-owned data.",
  home: "home.md → setup and re-entry. No full executable peer. Verify composition against the target.",
  host: "host.md → App Bridge boundaries, navigation and unsaved work.",
  visual: "compare.html → align an approved capture with a demo at the same width, state and font.",
};

const read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");

/** Portable fingerprints for the text catalogue, independent of Git line endings. */
export function fingerprint(directory) {
  const files = {};
  function visit(folder, prefix) {
    if (!lstatSync(folder).isDirectory()) throw new Error(`Expected directory without symlinks: ${folder}`);
    for (const entry of readdirSync(folder, { withFileTypes: true }).toSorted((a, b) => (a.name < b.name ? -1 : 1))) {
      const file = join(folder, entry.name);
      const key = prefix + entry.name;
      if (entry.isDirectory()) visit(file, key + "/");
      else if (entry.isFile()) files[key] = createHash("sha256").update(read(file)).digest("hex");
      else throw new Error(`Unsupported entry: ${key}`);
    }
  }
  visit(directory, "");
  return files;
}

function differences(expected, folder) {
  const actual = fingerprint(folder);
  return [...new Set([...Object.keys(expected), ...Object.keys(actual)])].filter(
    (key) => actual[key] !== expected[key],
  );
}

/** Use the merchant index as the single source of navigation and transfer questions. */
export function intents(source) {
  const table = source
    .split("## Choose the surface")[0]
    .split("\n")
    .filter((line) => line.startsWith("|"))
    .slice(2);
  if (!table.length) throw new Error("Missing merchant index");
  return table.map((line) => {
    const [, intent, reference, decision] = line.split("|").map((cell) => cell.trim());
    const href = reference?.match(/\]\(([^)]+)\)/u)?.[1];
    if (!intent || !href || !decision) throw new Error(`Incomplete intent: ${line}`);
    return { intent, href, decision };
  });
}

/** Keep the same default when looking up patterns and checking a rendered journey. */
export function surfaceFor(value = "embedded") {
  if (value !== "embedded" && value !== "standalone") throw new Error("Choose --surface embedded or standalone.");
  return value;
}

/** Reject partial installs before using their measurements or fallback styles. */
export function reviewed() {
  const lock = JSON.parse(read(join(skill, "catalogue.json")));
  const errors = [
    ...differences(lock.files, root),
    ...differences(lock.assets, join(skill, "assets")).map((key) => "assets/" + key),
  ];
  if (errors.length) throw new Error(`Unverified local files: ${errors.join(", ")}. Restore the reviewed revision.`);
  return lock;
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      candidate: { type: "string" },
      polaris: { type: "string" },
      surface: { type: "string" },
    },
  });
  const lock = reviewed();
  const surface = surfaceFor(values.surface);
  const unknown = positionals.filter((name) => !Object.hasOwn(families, name));
  if (unknown.length) throw new Error(`Unknown family. Choose from ${Object.keys(families).join(", ")}`);
  if (values.candidate) {
    try {
      const drift = differences(lock.files, values.candidate);
      if (drift.length) {
        const changed = drift.filter((key) => existsSync(join(values.candidate, key)));
        throw new Error(`${changed.join(", ")} (${drift.length - changed.length} missing)`);
      }
    } catch (error) {
      console.error("Reject candidate. Using reviewed copy. Check changed or missing paths:", error.message);
      process.exitCode = 2;
    }
  }
  const rows = intents(read(join(root, "README.md")));
  const selected = positionals.flatMap((name) => families[name]);
  const include = (row) =>
    selected.some((item) => {
      const [page, fragment] = item.split("#");
      return row.href === page + ".md#" + fragment || (!fragment && row.href.split("#")[0] === page + ".md");
    });
  const { admin, appHome, polaris, analytics, preview } = lock.evidence;
  console.log(`Shopify Admin observed ${admin} · ${root}`);
  if (surface === "embedded") {
    console.log("App Home → examples/app-home.html first. Use real Polaris controls even without the host.");
    console.log("Read app-home.md and host.md. Simulate only unavailable services. Do not copy the Admin frame.");
    if (positionals.some((name) => ["draft", "settings", "detail", "host"].includes(name)))
      console.log(
        "For edits adapt examples/app-home.mjs. Test discard, failed write, retry and reload. Check the real host separately.",
      );
  } else {
    console.log("Standalone tool → assets/README.md + assets/admin.css. Own the frame and navigation.");
  }
  console.log(
    `App Home ${appHome} · app-home.md · Polaris ${polaris} · Analytics UI ${analytics} · polaris-2-1.md preview only (${preview})`,
  );
  if (values.polaris && values.polaris !== polaris && values.polaris !== preview)
    console.warn("Unverified Polaris version. Check target types and official docs.");
  if ([admin, appHome].some((date) => Date.now() - Date.parse(date) > 90 * 86400000))
    console.warn("Evidence over 90 days old. Recheck affected behavior.");
  console.log("Families:", Object.keys(families).join(", "));
  for (const row of positionals.length ? rows.filter(include) : rows)
    console.log([row.href, row.intent, row.decision].join(" | "));
  if (!positionals.length) return;
  console.log("Compare behavior with the closest Admin observation. Offline replicas are visual references only.");
  for (const name of new Set(positionals)) console.log(name, peers[name]);
  console.log("Read visual-language.md + responsive.md. Match composition before paint. Use icons.md for glyphs.");
  const option = surface === "standalone" ? " --surface standalone" : "";
  console.log(`Run node scripts/verify.mjs <journey.mjs>${option}. See verification.md.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
