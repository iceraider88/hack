import * as weave from "weave";

let inited = false;

export function initWeave() {
  if (inited) return weave;

  const entity = process.env.WANDB_ENTITY;
  const project = process.env.WANDB_PROJECT;

  if (!entity || !project) {
    throw new Error("Missing WANDB_ENTITY or WANDB_PROJECT in env.");
  }

  weave.init({ project, entity });
  inited = true;
  return weave;
}
