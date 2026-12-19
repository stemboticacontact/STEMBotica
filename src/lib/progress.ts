// Each group represents one required outcome. More than one route may satisfy it.
export type Plan = { required: string[]; alternatives: string[][]; physicalRequired?: boolean };
export function progress(
  plan: Plan,
  completed: string[],
  scores: Record<string, number>,
  moduleCount: number,
  total = 35,
) {
  const groups = [...plan.required.map((id) => [id]), ...plan.alternatives];
  if (plan.physicalRequired) groups.push(["hardware"]);
  const activities = groups.filter((group) => group.some((id) => completed.includes(id))).length;
  const modules = Array.from({ length: moduleCount }, (_, i) => i).filter(
    (i) => Number.isInteger(scores[i]) && scores[i] >= 0 && scores[i] <= 5,
  ).length;
  const pass =
    Number.isInteger(scores.final) && scores.final >= Math.ceil(total * 0.7) && scores.final <= total;
  const count = activities + modules + Number(pass);
  return {
    activitiesDone: activities === groups.length,
    modules,
    eligible: activities === groups.length && modules === moduleCount && pass,
    percent: Math.floor((100 * count) / (groups.length + moduleCount + 1)),
  };
}
