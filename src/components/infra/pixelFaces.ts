// Made-up agent faces in the agents' pixel style (the site has portraits only for Rick and Lara). Each is a 12 × 12
// grid drawn as one SVG: a tinted background, shoulders, a face, hair in one of four cuts, eyes and a mouth.
// Deterministic: the same seed always draws the same face.
type Face = { bg: string; skin: string; hair: string; top: string; cut: 0 | 1 | 2 | 3 };

const faces: Face[] = [
  { bg: "#E7E1F7", skin: "#E8B48F", hair: "#2B211C", top: "#5B4BC4", cut: 0 },
  { bg: "#DDEFE6", skin: "#8D5A3B", hair: "#141012", top: "#2F7A5B", cut: 1 },
  { bg: "#F6E6D4", skin: "#F1C9A5", hair: "#B5651D", top: "#C0563A", cut: 2 },
  { bg: "#DCE8F5", skin: "#C68B5E", hair: "#3A2A22", top: "#3B5F99", cut: 3 },
  { bg: "#F3E3EC", skin: "#5E3A28", hair: "#0E0B0A", top: "#8A3F6B", cut: 1 },
  { bg: "#E9EEDD", skin: "#EFC29C", hair: "#D9B25C", top: "#55703A", cut: 0 },
  { bg: "#E4E4EA", skin: "#A8714C", hair: "#5A3A26", top: "#3E3E52", cut: 2 },
];

// Rows of 12 cells; each letter names a colour (b background, h hair, s skin, e eye, m mouth, t top).
const cuts = [
  // 0: short
  ["bbbbbbbbbbbb", "bbbhhhhhhbbb", "bbhhhhhhhhbb", "bbhssssssbbb", "bbsssssssbbb", "bbseessesbbb", "bbsssssssbbb", "bbsssmmssbbb", "bbbsssssbbbb", "bbbbsssbbbbb", "bttttttttttb", "tttttttttttt"],
  // 1: long
  ["bbbbbbbbbbbb", "bbbhhhhhhbbb", "bbhhhhhhhhbb", "bhhssssssshb", "bhsssssssshb", "bhseesseeshb", "bhsssssssshb", "bhsssmmssshb", "bhhsssssshhb", "bhhbsssbbhhb", "bttttttttttb", "tttttttttttt"],
  // 2: curly, wide
  ["bbbbhhhhbbbb", "bbhhhhhhhhbb", "bhhhhhhhhhhb", "bhhssssssshb", "bbsssssssssb", "bbseessseesb", "bbsssssssssb", "bbssssmmsssb", "bbbsssssssbb", "bbbbsssssbbb", "bttttttttttb", "tttttttttttt"],
  // 3: cap
  ["bbbbbbbbbbbb", "bbbttttttbbb", "bbttttttttbb", "btttttttttbb", "bbsssssssbbb", "bbseessesbbb", "bbsssssssbbb", "bbsssmmssbbb", "bbbsssssbbbb", "bbbbsssbbbbb", "bhhhhhhhhhhb", "hhhhhhhhhhhh"],
];

export const pixelFace = (i: number) => {
  const f = faces[i % faces.length];
  const rows = cuts[f.cut];
  const col: Record<string, string> = { b: f.bg, h: f.hair, s: f.skin, e: "#1C1A20", m: "#9E4A43", t: f.top };
  // The cap cut swaps hair and top: the cap is in the top colour, the shirt in the hair colour.
  let rects = "";
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (c !== "b") rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${col[c]}"/>`; }));
  return `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="12" height="12" fill="${f.bg}"/>${rects}</svg>`;
};
