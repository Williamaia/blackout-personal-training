/**
 * Payload idempotente: TREINO AVANÇADO FEMININO — 30 DIAS
 * Destino: lorenamarcondes0710@gmail.com
 *
 *   node scripts/lorena-advanced-plan.mjs
 *   node scripts/import-workouts.mjs --email lorenamarcondes0710@gmail.com --file data/lorena-advanced-plan.json
 *
 * GIFs pendentes (sem match fiel no catálogo):
 * E — Prancha com arraste; Abdominal na polia; Elevação de pernas;
 * Abdominal oblíquo; Prancha lateral dinâmica; Bicicleta no solo; Vácuo abdominal.
 */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const CREATED_AT = "2026-12-08T00:00:00.000Z";
const EMAIL = "lorenamarcondes0710@gmail.com";
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const PLAN_HEADER = `TREINO AVANÇADO FEMININO — 30 DIAS

Treinamento intenso, técnico e estratégico, com foco em hipertrofia, definição muscular, desenvolvimento de glúteos, pernas, membros superiores e fortalecimento do core.

Semana: Segunda A — Perna (Coxa) · Terça B — Braço · Quarta C — Glúteo · Quinta D — Costas · Sexta E — Abdômen e Cintura · Sábado Cardio + Mobilidade (20–30 min) · Domingo descanso ativo (caminhada leve e alongamento).

Progressão 30 dias:
• Semana 1: adaptação técnica + carga moderada.
• Semana 2: aumentar a carga em 5–10%.
• Semana 3: manter a carga alta e reduzir os intervalos.
• Semana 4: mais intensidade (drop set, rest-pause ou +1 série nos principais).

Orientações: cargas desafiadoras nas últimas reps; execução correta e controle; intervalo 60–90s nos compostos e 30–60s nos isoladores; priorizar proteínas, fibras e bons carboidratos; 2,5–3 L de água/dia; 7–9h de sono.`;

export const PENDING_GIFS = [
  "E — Prancha com arraste (disco)",
  "E — Abdominal na polia (ajoelhado)",
  "E — Elevação de pernas (suspensa ou banco)",
  "E — Abdominal oblíquo (com peso)",
  "E — Prancha lateral (dinâmica)",
  "E — Bicicleta no solo",
  "E — Vácuo abdominal (hypopressivo)",
];

export function uuidFrom(id) {
  if (UUID_RE.test(id)) return id;
  const hex = createHash("md5").update(`blackout:${id}`).digest("hex");
  const variant = ((parseInt(hex.slice(16, 18), 16) & 0x3f) | 0x80)
    .toString(16)
    .padStart(2, "0");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-${variant}${hex.slice(18, 20)}-${hex.slice(20, 32)}`;
}

function describe(focus) {
  return `${PLAN_HEADER}\n\n${focus}`;
}

export async function buildLorenaPlan() {
  const catalog = JSON.parse(await readFile(resolve("data/exercises.json"), "utf8"));
  const byId = new Map((catalog.exercises ?? []).map((item) => [item.id, item]));

  function mapped(catalogId) {
    if (!catalogId) {
      return { catalogId: null, name: null, muscleGroup: "", gifPath: "" };
    }
    const item = byId.get(catalogId);
    if (!item) throw new Error(`Catálogo sem ${catalogId}`);
    return item;
  }

  function exercise(workoutKey, slug, displayName, catalogId, sets, reps, restSeconds, notes) {
    const item = mapped(catalogId);
    return {
      id: `lorena-adv-30d:${workoutKey}:${slug}`,
      catalogId: item.id ?? null,
      name: displayName,
      muscleGroup: item.muscleGroup || inferGroup(workoutKey),
      gifPath: item.gifPath ?? "",
      sets,
      reps,
      restSeconds,
      weightKg: 0,
      notes,
    };
  }

  function inferGroup(key) {
    if (key === "a") return "Pernas";
    if (key === "b") return "Bíceps";
    if (key === "c") return "Glúteos";
    if (key === "d") return "Costas";
    return "Core";
  }

  const workouts = [
    {
      id: "lorena-adv-30d:a",
      name: "A — Perna (Coxa)",
      description: describe(
        "Foco do dia: quadríceps, posterior, adutores e estabilidade.",
      ),
      muscleGroups: ["Pernas", "Glúteos"],
      weekdays: [1],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("a", "agachamento-livre", "Agachamento livre (barra)", "pernas__agachamento-barra", 5, "6-8", 90, "Pés na largura do quadril, coluna neutra, desça até aproximadamente 90–100°."),
        exercise("a", "leg-press", "Leg press 45° (pés médios)", "pernas__leg-press", 4, "10-12", 90, "Desça com controle, sem travar o joelho."),
        exercise("a", "extensora", "Cadeira extensora (com pausa)", "pernas__cadeira-extensora", 4, "12-15", 45, "Contraia os quadríceps no topo por 2 segundos."),
        exercise("a", "stiff", "Stiff romeno (halteres ou barra)", "pernas__stiff-com-barra", 4, "8-10", 90, "Quadril para trás, coluna neutra, sentindo o posterior."),
        exercise("a", "mesa-flexora", "Mesa flexora", "pernas__mesa-flexora", 4, "10-12", 45, "Controle total do movimento."),
        exercise("a", "bulgaro", "Afundo búlgaro (halteres)", "pernas__agachamento-bulgaro-com-halteres", 4, "8-10 cada perna", 90, "Tronco levemente inclinado, joelho alinhado."),
        exercise("a", "adutora", "Cadeira adutora", "pernas__maquina-de-aducao-de-quadril", 3, "15-20", 45, "Aperte bem no final."),
        exercise("a", "abdutora", "Cadeira abdutora", "gluteos__maquina-de-abducao-de-quadril", 3, "15-20", 45, "Abra com controle, sem balanço."),
      ],
    },
    {
      id: "lorena-adv-30d:b",
      name: "B — Braço",
      description: describe("Foco do dia: bíceps, tríceps e definição."),
      muscleGroups: ["Bíceps", "Tríceps"],
      weekdays: [2],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("b", "rosca-w", "Rosca direta (barra W)", "biceps__rosca-direta-com-barra-w", 4, "8-10", 45, "Cotovelos fixos, movimento controlado."),
        exercise("b", "rosca-alternada", "Rosca alternada (halteres)", "biceps__rosca-com-halteres", 4, "10-12", 45, "Sem balanço, supinação total."),
        exercise("b", "rosca-martelo", "Rosca martelo", "biceps__rosca-martelo", 3, "12-15", 45, "Pegada neutra, foco na espessura do braço."),
        exercise("b", "triceps-testa", "Tríceps testa (barra EZ)", "triceps__triceps-testa-com-barra", 4, "8-10", 45, "Cotovelos estáveis, movimento completo."),
        exercise("b", "triceps-corda", "Tríceps polia (corda)", "triceps__triceps-pulley-corda", 4, "12-15", 45, "Separe a corda no final, contraindo o tríceps."),
        exercise("b", "mergulho", "Mergulho no banco (ou paralela assistida)", "triceps__mergulhos-assistidos-para-triceps", 4, "10-12", 90, "Desça com controle, cotovelos próximos."),
        exercise("b", "triceps-frances", "Tríceps francês (halter)", "triceps__triceps-frances-com-halteres", 3, "12-15", 45, "Movimento atrás da cabeça, sem arquear a lombar."),
        exercise("b", "rosca-concentrada", "Rosca concentrada", "biceps__rosca-concentrada", 3, "10-12 cada braço", 45, "Foco total na contração do bíceps."),
      ],
    },
    {
      id: "lorena-adv-30d:c",
      name: "C — Glúteo",
      description: describe("Foco do dia: glúteo máximo, médio e mínimo."),
      muscleGroups: ["Glúteos", "Pernas"],
      weekdays: [3],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("c", "hip-thrust", "Hip thrust (barra)", "gluteos__elevacao-pelvica-com-barra", 5, "8-12", 90, "Suba com força, contraia o glúteo por 2 segundos no topo."),
        exercise("c", "pelvica-smith", "Elevação pélvica no Smith", "gluteos__elevacao-pelvica-na-maquina-smith", 4, "10-12", 90, "Amplitude completa, sem arquear a lombar."),
        exercise("c", "coice", "Cadeira glútea (coice)", "gluteos__gluteo-coice-na-maquina", 4, "12-15 cada perna", 45, "Empurre o calcanhar para trás, sem girar o quadril."),
        exercise("c", "quatro-apoios", "Glúteo 4 apoios (com caneleira)", "gluteos__quatro-apoios", 4, "15-20 cada perna", 45, "Movimento controlado, contraindo no topo."),
        exercise("c", "abducao-cabo", "Abdução no cabo (caneleira)", "gluteos__abducao-de-quadril-com-cabo", 4, "15-20 cada perna", 45, "Mantenha o tronco estável."),
        exercise("c", "stiff-sumo", "Stiff sumô (halter)", "pernas__stiff-com-halter", 4, "10-12", 90, "Pernas mais abertas (stance sumô), foco em glúteo e posterior. Coluna neutra."),
        exercise("c", "passada-smith", "Passada no Smith (passada longa)", "pernas__afundo-na-maquina-smith", 3, "12 cada perna", 90, "Passo longo, tronco levemente inclinado."),
        exercise("c", "ponte-unilateral", "Ponte unilateral", "gluteos__elevacao-pelvica-unilateral-com-barra", 3, "12-15 cada perna", 45, "Eleve o quadril com foco total no glúteo."),
      ],
    },
    {
      id: "lorena-adv-30d:d",
      name: "D — Costas",
      description: describe("Foco do dia: costas, trapézio e deltoide posterior."),
      muscleGroups: ["Costas", "Trapézio", "Ombros"],
      weekdays: [4],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("d", "barra-fixa", "Barra fixa assistida (ou graviton)", "costas__barra-fixa-assistida", 4, "6-10", 90, "Puxe o corpo controlando a descida."),
        exercise("d", "puxada-alta", "Puxada alta (polia frente)", "costas__puxada-alta", 4, "8-12", 90, "Puxe a barra até o peito, abrindo bem as costas."),
        exercise("d", "remada-curvada", "Remada curvada (barra)", "costas__remada-curvada-com-barra", 4, "8-10", 90, "Tronco inclinado, coluna neutra, contraia as costas."),
        exercise("d", "remada-unilateral", "Remada unilateral (halter)", "costas__serrote", 3, "10-12 cada lado", 90, "Puxe com o cotovelo rente ao corpo."),
        exercise("d", "pullover", "Pullover (no cabo)", "costas__pullover-com-cabo", 3, "12-15", 45, "Movimento controlado, ativando o dorsal."),
        exercise("d", "crucifixo-inverso", "Crucifixo inverso (peck deck)", "trapezio__voador-na-maquina-para-deltoides-posteriores", 4, "12-15", 45, "Foco no deltoide posterior e parte superior das costas."),
        exercise("d", "remada-baixa", "Remada baixa (polia)", "costas__remada-sentada-com-cabo", 4, "10-12", 90, "Mantenha a postura e contraia as escápulas."),
        exercise("d", "encolhimento", "Encolhimento (halteres)", "trapezio__encolhimento-com-halteres", 3, "15-20", 45, "Eleve e contraia o trapézio no topo."),
      ],
    },
    {
      id: "lorena-adv-30d:e",
      name: "E — Abdômen e Cintura",
      description: describe("Foco do dia: definição abdominal, cintura, core forte e postura."),
      muscleGroups: ["Core"],
      weekdays: [5],
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      exercises: [
        exercise("e", "prancha-arraste", "Prancha com arraste (com disco)", null, 4, "30-40s", 30, "Em prancha, arraste o disco + carga aos lados, ativando o core. GIF pendente: sem correspondência fiel no catálogo."),
        exercise("e", "abdominal-polia", "Abdominal na polia (ajoelhado)", null, 4, "12-15", 45, "Flexione o tronco, contraindo o abdômen no final. GIF pendente: sem correspondência fiel no catálogo."),
        exercise("e", "elevacao-pernas", "Elevação de pernas (suspensa ou no banco)", null, 4, "12-15", 45, "Mantenha o abdômen contraído, sem balançar. GIF pendente: sem correspondência fiel no catálogo."),
        exercise("e", "obliquo", "Abdominal oblíquo (com peso)", null, 3, "20 (10 cada lado)", 45, "Rotação controlada do tronco, focando na cintura. GIF pendente: sem correspondência fiel no catálogo."),
        exercise("e", "prancha-lateral", "Prancha lateral (dinâmica)", null, 3, "30-40s cada lado", 30, "Mantenha o quadril alto e contraia a lateral do abdômen. GIF pendente: sem correspondência fiel no catálogo."),
        exercise("e", "bicicleta", "Bicicleta no solo (com controle)", null, 3, "20-25", 45, "Movimento alternado, levando o cotovelo ao joelho. GIF pendente: sem correspondência fiel no catálogo."),
        exercise("e", "vacuo", "Vácuo abdominal (hypopressivo)", null, 3, "30-40s", 30, "Expire todo o ar, contraia o abdômen e mantenha a contração. GIF pendente: sem correspondência fiel no catálogo."),
      ],
    },
  ];

  return { email: EMAIL, pendingGifs: PENDING_GIFS, workouts };
}

function sql(value) {
  if (value === null || value === undefined) return "null";
  return `'${String(value).replaceAll("'", "''")}'`;
}

function sqlArray(values) {
  return `ARRAY[${values.map(sql).join(", ")}]::text[]`;
}

function sqlIntArray(values) {
  return `ARRAY[${values.join(", ")}]::int[]`;
}

export function remapPlan(plan) {
  return {
    ...plan,
    workouts: plan.workouts.map((workout) => ({
      ...workout,
      id: uuidFrom(workout.id),
      exercises: workout.exercises.map((exercise) => ({
        ...exercise,
        id: uuidFrom(exercise.id),
      })),
    })),
  };
}

function toSql(plan) {
  const remapped = remapPlan(plan);
  const lines = [
    `-- TREINO AVANÇADO FEMININO — 30 DIAS for ${plan.email}`,
    `-- Pending GIFs: ${plan.pendingGifs.join("; ")}`,
    "do $$",
    "declare",
    "  uid uuid;",
    "begin",
    `  select id into uid from public.profiles where email = ${sql(plan.email)};`,
    "  if uid is null then",
    "    raise exception 'Perfil da Lorena nao encontrado';",
    "  end if;",
    "",
  ];

  for (const workout of remapped.workouts) {
    lines.push(
      "  insert into public.workouts (id, user_id, name, description, muscle_groups, weekdays, created_at, updated_at)",
    );
    lines.push("  values (");
    lines.push(`    ${sql(workout.id)}::uuid,`);
    lines.push("    uid,");
    lines.push(`    ${sql(workout.name)},`);
    lines.push(`    ${sql(workout.description)},`);
    lines.push(`    ${sqlArray(workout.muscleGroups)},`);
    lines.push(`    ${sqlIntArray(workout.weekdays)},`);
    lines.push(`    timestamptz '${workout.createdAt}',`);
    lines.push(`    timestamptz '${workout.updatedAt}'`);
    lines.push("  )");
    lines.push("  on conflict (id) do update set");
    lines.push("    user_id = excluded.user_id,");
    lines.push("    name = excluded.name,");
    lines.push("    description = excluded.description,");
    lines.push("    muscle_groups = excluded.muscle_groups,");
    lines.push("    weekdays = excluded.weekdays,");
    lines.push("    updated_at = excluded.updated_at;");
    lines.push("");
    lines.push(
      `  delete from public.workout_exercises where workout_id = ${sql(workout.id)}::uuid and user_id = uid;`,
    );
    lines.push("");
    workout.exercises.forEach((item, position) => {
      lines.push(
        "  insert into public.workout_exercises (id, workout_id, user_id, position, catalog_id, name, muscle_group, gif_path, sets, reps, rest_seconds, weight_kg, notes)",
      );
      lines.push("  values (");
      lines.push(`    ${sql(item.id)}::uuid,`);
      lines.push(`    ${sql(workout.id)}::uuid,`);
      lines.push("    uid,");
      lines.push(`    ${position},`);
      lines.push(`    ${sql(item.catalogId)},`);
      lines.push(`    ${sql(item.name)},`);
      lines.push(`    ${sql(item.muscleGroup)},`);
      lines.push(`    ${sql(item.gifPath)},`);
      lines.push(`    ${item.sets},`);
      lines.push(`    ${sql(item.reps)},`);
      lines.push(`    ${item.restSeconds},`);
      lines.push("    0,");
      lines.push(`    ${sql(item.notes)}`);
      lines.push("  );");
      lines.push("");
    });
  }

  lines.push("end;");
  lines.push("$$;");
  return `${lines.join("\n")}\n`;
}

if (process.argv[1]?.replaceAll("\\", "/").endsWith("lorena-advanced-plan.mjs")) {
  const plan = await buildLorenaPlan();
  const total = plan.workouts.reduce((sum, workout) => sum + workout.exercises.length, 0);
  if (plan.workouts.length !== 5 || total !== 39) {
    throw new Error(`Esperado 5 fichas e 39 exercícios; veio ${plan.workouts.length}/${total}`);
  }
  for (const workout of plan.workouts) {
    if (!workout.description.includes("TREINO AVANÇADO FEMININO — 30 DIAS")) {
      throw new Error(`Cabeçalho ausente em ${workout.name}`);
    }
    if (!workout.description.includes("Sábado") || !workout.description.includes("Domingo")) {
      throw new Error(`Sáb/dom ausente em ${workout.name}`);
    }
  }
  const emptyGifs = plan.workouts.flatMap((workout) =>
    workout.exercises.filter((item) => !item.gifPath).map((item) => item.name),
  );
  if (emptyGifs.length !== 7) {
    throw new Error(`Esperado 7 GIFs pendentes; veio ${emptyGifs.length}: ${emptyGifs.join(", ")}`);
  }
  await writeFile(
    resolve("data/lorena-advanced-plan.json"),
    `${JSON.stringify(plan, null, 2)}\n`,
    "utf8",
  );
  await writeFile(resolve("scripts/seed-lorena-advanced-plan.sql"), toSql(plan), "utf8");
  console.log(`Lorena plan: ${plan.workouts.length} workouts, ${total} exercises, ${emptyGifs.length} pending GIFs`);
}
