import {
  argbFromHex,
  Hct,
  hexFromArgb,
} from "@material/material-color-utilities";
import type { Group } from "./types";

const TONES = [0, 10, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
const HCT_TONES = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];

type ColorConfig = {
  name: "accent1" | "accent2" | "accent3" | "neutral1" | "neutral2";
  hue: number;
  chroma: (() => number) | ((t: number) => number);
}[];

export function getGroups(hue: number): Group[] {
  // 定義 Android 12 規範的 5 組調色盤規則
  const config: ColorConfig = [
    {
      name: "accent1",
      hue: hue,
      chroma: (t: number) => ([0, 10, 50, 100].includes(t) ? 40 : 48),
    },
    { name: "accent2", hue: hue, chroma: () => 16 },
    { name: "accent3", hue: hue + 60, chroma: () => 32 },
    { name: "neutral1", hue: hue, chroma: () => 4 },
    { name: "neutral2", hue: hue, chroma: () => 8 },
  ];

  const groups: Group[] = [];
  config.forEach((p) => {
    const group: Group = {
      name: p.name,
      colors: TONES.map((tValue, i) => {
        const tone = HCT_TONES[i];
        const chroma = p.chroma(tValue);

        const colorInt = Hct.from(p.hue, chroma, tone).toInt();
        const colorHex = hexFromArgb(colorInt).toUpperCase();

        return {
          tone: tValue,
          hex: colorHex,
        };
      }),
    };
    groups.push(group);
  });

  return groups;
}

export function generateCssResult(groups: Group[]): string {
  let cssResult = ":root {\n";

  groups.forEach(({ name, colors }) => {
    cssResult += `  /* system_${name} */\n`;

    colors.forEach(({ tone, hex }) => {
      const varName = `--system-${name}-${tone}`;
      cssResult += `  ${varName}: ${hex};\n`;
    });

    cssResult += "\n";
  });

  cssResult += "}";
  return cssResult;
}

/**
 * 根據輸入的 HEX 顏色，使用 CAM16/HCT 算法計算對應的色相 (Hue)。
 * example:
 * getHue('#6750a4') => 262.5
 */
export function getHue(hex: string): number {
  const argb = argbFromHex(hex);
  const sourceHct = Hct.fromInt(argb);
  const hue = sourceHct.hue;
  return hue;
}

export async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}
