import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public", "Exercicios");
const outDir = path.join(process.cwd(), "data");
const outFile = path.join(outDir, "exercises.json");

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

if (!fs.existsSync(root)) {
  console.error("Pasta public/Exercicios não encontrada.");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const groups = fs
  .readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b, "pt-BR"));

const usedIds = new Set();
const exercises = [];

for (const group of groups) {
  const dir = path.join(root, group);
  const files = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".gif"))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "pt-BR"));

  for (const file of files) {
    const name = file.replace(/\.gif$/i, "");
    let id = `${slugify(group)}__${slugify(name)}`;
    let n = 2;
    while (usedIds.has(id)) {
      id = `${slugify(group)}__${slugify(name)}-${n}`;
      n += 1;
    }
    usedIds.add(id);

    exercises.push({
      id,
      name,
      muscleGroup: group,
      gifPath: `/Exercicios/${group}/${file}`,
    });
  }
}

const payload = {
  generatedAt: new Date().toISOString(),
  total: exercises.length,
  muscleGroups: groups,
  exercises,
};

fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), "utf8");
console.log(`Catálogo gerado: ${exercises.length} exercícios em ${groups.length} grupos.`);
console.log(outFile);
