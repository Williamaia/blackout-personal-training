import { getCatalogExercise } from "@/lib/catalog";

/**
 * Mapa centralizado: chave lógica → ID do catálogo gerado a partir de public/Exercicios.
 * Para trocar o GIF de um exercício, altere apenas o valor correspondente.
 * Nunca apontar para arquivos que não existam na pasta.
 */
export const GIF_MAP = {
  agachamentoHack: "pernas__agachamento-na-maquina-hack",
  legPress: "pernas__leg-press",
  cadeiraExtensora: "pernas__cadeira-extensora",
  afundoHalteres: "pernas__afundo-com-halteres",
  elevacaoPelvicaBarra: "gluteos__elevacao-pelvica-com-barra",
  maquinaAbducao: "gluteos__maquina-de-abducao-de-quadril",
  supinoHalteres: "peitoral__supino-com-halteres",
  puxadaAlta: "costas__puxada-alta",
  remadaSentadaCabo: "costas__remada-sentada-com-cabo",
  crucifixoHalteres: "peitoral__crucifixo-com-halteres",
  roscaBarra: "biceps__rosca-com-barra",
  tricepsPulleyCorda: "triceps__triceps-pulley-corda",
  stiffBarra: "pernas__stiff-com-barra",
  mesaFlexora: "pernas__mesa-flexora",
  cadeiraFlexora: "pernas__cadeira-flexora",
  gluteoCoiceMaquina: "gluteos__gluteo-coice-na-maquina",
  abducaoCabo: "gluteos__abducao-de-quadril-com-cabo",
  dorsiflexaoPlantar: "mobilidade__dorsiflexao-plantar",
  alongamentoTibial: "mobilidade__alongamento-do-tibial-posterior",
  alongamentoExtensoresPes: "mobilidade__alongamento-dos-extensores-dos-dedos-dos-pes",
  panturrilhaMaquina: "panturrilhas__elevacao-de-panturrilha-na-maquina",
  panturrilhaSentado: "panturrilhas__elevacao-de-panturrilha-sentado-com-peso",
  alongamentoPanturrilhaParede: "mobilidade__alongamento-de-panturrilha-na-parede",
  desenvolvimentoMilitar: "ombros__desenvolvimento-militar-com-barra",
  supinoInclinadoHalteres: "peitoral__supino-inclinado-com-halteres",
  elevacaoLateralHalteres: "ombros__elevacao-lateral-de-bracos-com-halteres",
  roscaHalteres: "biceps__rosca-com-halteres",
  tricepsPulleyBarra: "triceps__triceps-pulley-barra",
} as const;

export type GifKey = keyof typeof GIF_MAP;

export function resolveGif(key: GifKey) {
  const catalogId = GIF_MAP[key];
  const exercise = getCatalogExercise(catalogId);
  return {
    catalogId: exercise?.id ?? catalogId,
    name: exercise?.name ?? key,
    muscleGroup: exercise?.muscleGroup ?? "",
    gifPath: exercise?.gifPath ?? "",
  };
}
