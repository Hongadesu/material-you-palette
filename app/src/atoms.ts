import { atom } from "jotai";

import { getHue, getGroups } from "./lib";

export const sourceColorAtom = atom("#6750a4");
export const setSourceColorAtom = atom(null, (_get, set, hex: string) => {
  set(sourceColorAtom, hex);
});

export const colorGroupsAtom = atom((get) => {
  const color = get(sourceColorAtom);
  const hue = getHue(color);
  return getGroups(hue);
});
