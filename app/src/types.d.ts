export type Color = {
  tone: number;
  hex: string;
};

export type Group = {
  name: "accent1" | "accent2" | "accent3" | "neutral1" | "neutral2";
  colors: Color[];
};
