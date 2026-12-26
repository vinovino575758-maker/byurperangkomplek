import { buildChibiCharacter } from './characterMesh';
import { createProceduralTextures } from './textures';
let tex: any = null;
export function rig(id: any, renderer: any) {
  tex = tex || createProceduralTextures(renderer);
  return buildChibiCharacter(id, tex, '', 'solid', 'default', true);
}
