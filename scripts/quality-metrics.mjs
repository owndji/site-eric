// Rapport de metriques qualite : complexite/longueur (via ESLint), duplication
// (via jscpd, execute separement par `npm run quality:duplication`) et ratio
// de commentaires. Sortie brute, non retouchee : ce script ne "corrige" rien,
// il mesure et affiche l'etat reel du code.
import { execSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const SOURCE_ROOTS = [
  "apps/web/src",
  "packages/auth/src",
  "packages/config/src",
  "packages/db/src",
  "packages/email/src",
  "packages/security/src",
  "packages/ui/src",
  "packages/validators/src"
];

const CODE_EXTENSIONS = new Set([".ts", ".tsx"]);

function listSourceFiles(root) {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const fullPath = path.join(dir, entry);
      const stats = statSync(fullPath);
      if (stats.isDirectory()) {
        walk(fullPath);
      } else if (CODE_EXTENSIONS.has(path.extname(entry)) && !entry.endsWith(".test.ts") && !entry.endsWith(".test.tsx")) {
        files.push(fullPath);
      }
    }
  };
  try {
    walk(root);
  } catch {
    // package sans dossier src : ignore
  }
  return files;
}

function commentRatio(files) {
  let codeLines = 0;
  let commentLines = 0;
  let inBlockComment = false;

  for (const file of files) {
    const lines = readFileSync(file, "utf-8").split("\n");
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (line === "") continue;

      if (inBlockComment) {
        commentLines += 1;
        if (line.includes("*/")) inBlockComment = false;
        continue;
      }
      if (line.startsWith("/*")) {
        commentLines += 1;
        if (!line.includes("*/")) inBlockComment = true;
        continue;
      }
      if (line.startsWith("//")) {
        commentLines += 1;
        continue;
      }
      codeLines += 1;
    }
  }

  const total = codeLines + commentLines;
  return { codeLines, commentLines, total, ratio: total === 0 ? 0 : commentLines / total };
}

function eslintQualityWarnings() {
  let raw;
  try {
    raw = execSync("npx eslint . --format json", {
      cwd: path.join(process.cwd(), "apps/web"),
      encoding: "utf-8",
      maxBuffer: 1024 * 1024 * 20
    });
  } catch (error) {
    // ESLint sort avec un code non nul des qu'il y a au moins un message
    // (erreur ou warning) : le JSON est quand meme disponible sur stdout.
    raw = error.stdout ?? "[]";
  }

  const results = JSON.parse(raw);
  const byRule = new Map();
  for (const file of results) {
    for (const message of file.messages) {
      const ruleId = message.ruleId ?? "(sans regle)";
      byRule.set(ruleId, (byRule.get(ruleId) ?? 0) + 1);
    }
  }
  return byRule;
}

const files = SOURCE_ROOTS.flatMap(listSourceFiles);
const comments = commentRatio(files);
const ruleCounts = eslintQualityWarnings();

console.log("=== Metriques qualite (site-eric) ===");
console.log(`Date (UTC) : ${new Date().toISOString()}`);
console.log("");
console.log(`Fichiers source analyses : ${files.length}`);
console.log(`Lignes de code (hors vide/commentaire) : ${comments.codeLines}`);
console.log(`Lignes de commentaire : ${comments.commentLines}`);
console.log(`Ratio de commentaires : ${(comments.ratio * 100).toFixed(2)}%`);
const inTargetRange = comments.ratio >= 0.08 && comments.ratio <= 0.15;
console.log(
  inTargetRange
    ? "  -> dans la cible 8-15%."
    : "  -> HORS cible 8-15% (valeur reelle rapportee sans ajustement)."
);
console.log("");
console.log("Violations ESLint par regle (tout le projet apps/web) :");
if (ruleCounts.size === 0) {
  console.log("  aucune");
} else {
  for (const [rule, count] of [...ruleCounts.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${rule}: ${count}`);
  }
}
console.log("");
console.log("Duplication de code : voir `npm run quality:duplication` (jscpd, rapport separe).");
