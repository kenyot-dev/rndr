// 2D puppet v4 "chibi toon" — meniru character sheet referensi: kepala bulat besar, outline tebal, mata bulat putih + pupil,
// pipi merona, lengan = lengan baju (sleeve) berujung tangan bulat hitam, badan lonceng pendek, celana kulot/jeans/cargo.
// HIJAB MODERN (bukan kerudung lama): pashmina berlapis (layer depan pendek + layer belakang), ciput terlihat di dahi,
// membungkus rapat di bawah dagu, lipatan halus, dan bros/pin. Pakai Look.hijab (+ hijabInner / pin) — tidak ada API baru yang wajib.
// v6 OUTFIT RULE (tetap): setiap karakter harus berpakaian — atasan, celana (atau gamis), sepatu terlihat. Default celana #232946.
export type Look = {
  skin: string; body: string;
  outfit?: "suit" | "leather" | "blazer" | "hoodie" | "shirt" | "tunic" | "jacket" | "safari" | "gamis";
  tie?: string; shirt?: string; pants?: string;
  bottom?: "jeans" | "kulot" | "cargo" | "slacks" | "skirt" | "sarung"; // default: gamis -> skirt, berhijab -> kulot, suit/blazer -> slacks, lainnya jeans
  sleeve?: string; trim?: string; // warna lengan baju & list/ban pinggir bawah baju
  hijab?: string; hijabInner?: string; pin?: string; // hijab modern: warna pashmina, warna ciput (dahi), warna bros
  hair?: "none" | "short" | "bob" | "swept" | "grey"; hairColor?: string; badge?: string;
  // v11 aksesori wajah: kacamata (true|"round" = bulat modern; "old" = kacamata orang tua bingkai tipis oval besar; "half" = kacamata baca setengah bulan di ujung hidung),
  // kumis ("thin"|"thick"|"handlebar"|true=thick), jenggot ("goatee"|"full"). Warna default = warna rambut (abu bila hair "grey").
  glasses?: boolean | "round" | "old" | "half"; glassesColor?: string; mustache?: boolean | "thin" | "thick" | "handlebar"; mustacheColor?: string; beard?: "goatee" | "full"; beardColor?: string;
  hat?: string; headwear?: "beanie" | "peci"; // hat = warna; bentuk default beanie
  shoe?: string;
  hijabStyle?: "pashmina" | "segi" | "bergo" | "sport"; // default pashmina (berlapis + lipatan menyilang); segi = segi empat rapi; bergo = instan panjang; sport = pendek
  age?: "kid" | "elder"; bag?: string; headset?: string; cane?: boolean; // aksesori / usia (warna untuk bag & headset)
};
export type Arms = "down" | "up" | "hold" | "point" | "head" | "chest" | "box" | "shrug";
export type Pose = {
  t: number; walk?: number /* phase radians */; speed?: number /* 0..1 stride amplitude */; mood?: "grin" | "smile" | "shock" | "deadpan" | "worry" | "angry" | "laugh" | "gulp" | "sad" | "cry" | "shy" | "suspicious" | "relief" | "regret" | "smirk";
  arms?: Arms; armK?: number; armR?: [number, number]; armL?: [number, number]; armRK?: number; armLK?: number; /* IK hand targets in puppet-height units: x from body centre (screen right +), y from feet up */ nerv?: number; sweat?: number; squash?: number; tilt?: number; lookX?: number; lookY?: number; talk?: number /* 0..1 mulut bicara: nyalakan HANYA saat adegan menampilkan karakter ini berbicara */; rim?: string /* rim-glow tipis, mis. "#9ec5ff" untuk adegan gelap */; flip?: boolean; hunch?: number; air?: number;
};
export const INK = "#0b0d1a";
/** Jendela bicara dari words.json: talkWin(words, i0, i1) = [mulai, selesai] detik dari kata ke-i0 sampai ke-i1 (kata yang menyebut ucapan karakter). */
export const talkWin = (words: { start: number; end: number }[], i0: number, i1: number): [number, number] => [words[i0].start, words[i1].end];
/** talking(detik, jendela[]) -> 1 hanya saat detik berada di dalam salah satu jendela bicara, selain itu 0 (mulut diam). Pakai: pose={{ talk: talking(f / 30, [talkWin(words, 12, 20)]) }} */
export const talking = (sec: number, wins: [number, number][]): number => (wins.some(([a, b]) => sec >= a && sec <= b) ? 1 : 0);
let _rimTmp: HTMLCanvasElement | null = null;
const rimGlow = (c: CanvasRenderingContext2D, W: number, H: number, col: string, S: number) => { // halo tipis di luar siluet supaya karakter terpisah dari latar gelap
  if (!_rimTmp || _rimTmp.width !== W || _rimTmp.height !== H) { _rimTmp = document.createElement("canvas"); _rimTmp.width = W; _rimTmp.height = H; }
  const g = _rimTmp.getContext("2d")!; g.clearRect(0, 0, W, H); g.drawImage(c.canvas, 0, 0);
  c.save(); c.globalCompositeOperation = "destination-over"; c.shadowColor = col; c.shadowBlur = 14 * S; c.drawImage(_rimTmp, 0, 0); c.shadowBlur = 5 * S; c.drawImage(_rimTmp, 0, 0); c.restore();
};

/* ---------- colour helpers ---------- */
const rgb = (h: string): [number, number, number] => {
  let s = h.trim().replace("#", ""); if (s.length === 3) s = s.split("").map((x) => x + x).join("");
  const n = parseInt(s.slice(0, 6), 16); return Number.isNaN(n) ? [128, 128, 128] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (r: number, g: number, b: number) => "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a: string, b: string, k: number) => { const A = rgb(a), B = rgb(b); return toHex(A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k); };
const lite = (c: string, k: number) => mix(c, "#ffffff", k);
const dark = (c: string, k: number) => mix(c, "#0a0f24", k);

export function drawPuppet(c: CanvasRenderingContext2D, W: number, H: number, look: Look, p: Pose) {
  c.clearRect(0, 0, W, H); c.save();
  const S = W / 400, cx = W / 2, feetY = H * 0.983, nerv = p.nerv ?? 0;
  const sq = p.squash ?? 0, tilt = p.tilt ?? 0;
  if (p.flip) { c.translate(W, 0); c.scale(-1, 1); }
  // shiver: whole-body jitter
  const jx = nerv > 0.5 ? Math.sin(p.t * 2.9) * 1.6 * S * (nerv - 0.5) * 2 : 0;
  c.translate(cx + jx, feetY); c.rotate(tilt); c.scale(1 - sq * 0.55, 1 + sq); c.translate(-cx, -feetY);
  const kid = look.age === "kid", elder = look.age === "elder";
  if (kid) { c.translate(cx, feetY); c.scale(0.8, 0.8); c.translate(-cx, -feetY); }
  c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = INK;
  const w = p.walk, amp = p.speed ?? 0, moving = w !== undefined && amp > 0;
  const breath = Math.sin(p.t * 0.12) * 0.012, hunch = p.hunch ?? (elder ? 0.35 : 0);
  const hr = W * 0.275 * (kid ? 1.12 : 1);
  const outfit = look.outfit ?? "shirt", hij = !!look.hijab;
  const bottom = look.bottom ?? (outfit === "gamis" ? "skirt" : hij ? "kulot" : outfit === "suit" || outfit === "blazer" ? "slacks" : "jeans");
  const pants = look.pants ?? "#232946", shoe = look.shoe ?? INK;
  const bodyH = H * 0.27 * (1 + breath), bodyW = W * 0.47;
  const sh = bodyW * 0.43, hw = bodyW * 0.5; // half-width shoulder / hem
  const bob = moving ? Math.abs(Math.sin(w!)) * 9 * S * amp : 0;
  const bodyTop = H * 0.495 - bob + hunch * 8 * S, hem = bodyTop + bodyH;
  const sleeveC = look.sleeve ?? (outfit === "shirt" || outfit === "tunic" ? lite(look.body, 0.16) : look.body);
  const trimC = look.trim ?? dark(look.body, 0.2);
  const hxBase = cx + hunch * 14 * S, hyBase = bodyTop - hr * (hij ? 0.30 : 0.62);
  const vg = (y0: number, y1: number, a: string, b: string) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const ol = (wd: number) => { c.strokeStyle = INK; c.lineWidth = wd * S; };

  /* ---------- legs / skirt ---------- */
  const skirtBot = feetY - 15 * S, sway = outfit === "gamis" ? (moving ? Math.sin(w!) * 11 * S * amp : Math.sin(p.t * 0.06) * 2 * S) : 0;
  for (const s of [-1, 1]) {
    const ph = moving ? Math.sin(w! + (s > 0 ? Math.PI : 0)) : 0, lift = moving ? Math.max(0, Math.cos(w! + (s > 0 ? Math.PI : 0))) : 0;
    const spread = bottom === "kulot" ? 7 : bottom === "skirt" ? 9 : 10;
    const sw = moving ? ph * (bottom === "kulot" ? 38 : 44) * S * amp : s * spread * S + (p.air ? s * 14 * S : 0);
    const x0 = cx + s * 29 * S, y0 = hem - 12 * S, fy = feetY - 12 * S - (moving ? lift * 14 * S * amp : 0) - (p.air ?? 0) * 18 * S;
    // shoe (drawn first so the hem overlaps it)
    const shx = x0 + sw + s * 6 * S, shy = fy + 5 * S;
    c.fillStyle = vg(shy - 12 * S, shy + 12 * S, lite(shoe, 0.18), dark(shoe, 0.14)); ol(5); c.beginPath(); c.ellipse(shx, shy, 24 * S, 11.5 * S, 0, 0, 7); c.fill(); c.stroke();
    if (bottom === "skirt" || bottom === "sarung") { if (outfit !== "gamis") { c.fillStyle = look.skin; ol(5); c.beginPath(); c.roundRect(x0 + sw - 8 * S, feetY - 32 * S, 16 * S, 24 * S, 4 * S); c.fill(); c.stroke(); } continue; }
    const tw = bottom === "kulot" ? 56 : bottom === "cargo" ? 56 : bottom === "slacks" ? 50 : 54, bw = bottom === "kulot" ? 80 : bottom === "cargo" ? 62 : bottom === "slacks" ? 54 : 58;
    const leg = () => { c.beginPath(); c.moveTo(x0 - tw / 2 * S, y0); c.lineTo(x0 + tw / 2 * S, y0); c.lineTo(x0 + sw + bw / 2 * S, fy); c.lineTo(x0 + sw - bw / 2 * S, fy); c.closePath(); };
    c.fillStyle = vg(y0, fy, lite(pants, 0.12), dark(pants, 0.26)); leg(); c.fill();
    c.save(); leg(); c.clip();
    c.strokeStyle = "rgba(255,255,255,.20)"; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(x0 - tw * 0.12 * S, y0 + 10 * S); c.quadraticCurveTo(x0 + sw * 0.4, (y0 + fy) / 2, x0 + sw - bw * 0.1 * S, fy - 6 * S); c.stroke();
    c.strokeStyle = "rgba(0,0,30,.22)"; c.lineWidth = 3 * S; c.beginPath(); c.moveTo(x0 + tw * 0.22 * S, y0 + 30 * S); c.quadraticCurveTo(x0 + sw * 0.7 + 4 * S, (y0 + fy) / 2 + 10 * S, x0 + sw + bw * 0.22 * S, fy - 4 * S); c.stroke();
    if (bottom === "jeans" || bottom === "cargo") { c.beginPath(); c.moveTo(x0 + sw - bw / 2 * S, fy - 15 * S); c.lineTo(x0 + sw + bw / 2 * S, fy - 15 * S); c.strokeStyle = "rgba(0,0,30,.2)"; c.lineWidth = 3 * S; c.stroke(); }
    c.restore();
    ol(8); leg(); c.stroke();
    if (bottom === "cargo") { // kantong cargo di paha bagian luar
      const px = x0 + s * 7 * S + sw * 0.18, py = y0 + 36 * S; c.fillStyle = dark(pants, 0.16); ol(5); c.beginPath(); c.roundRect(px - 11 * S, py, 22 * S, 22 * S, 3 * S); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(px - 11 * S, py + 7 * S); c.lineTo(px + 11 * S, py + 7 * S); c.lineWidth = 3 * S; c.stroke();
    }
  }
  if ((bottom === "sarung" || bottom === "skirt") && outfit !== "gamis") { // sarung / rok sekolah menutupi kaki
    const topY = hem - 14 * S, botY = feetY - 24 * S - (p.air ?? 0) * 14 * S, sw2 = moving ? Math.sin(w!) * 9 * S * amp : 0;
    const wT = (bottom === "sarung" ? 78 : 84) * S, wB = (bottom === "sarung" ? 92 : 128) * S;
    const tube = () => { c.beginPath(); c.moveTo(cx - wT / 2, topY); c.lineTo(cx + wT / 2, topY); c.lineTo(cx + wB / 2 + sw2, botY); c.quadraticCurveTo(cx + sw2 * 0.4, botY + 9 * S, cx - wB / 2 + sw2, botY); c.closePath(); };
    c.fillStyle = vg(topY, botY, lite(pants, 0.12), dark(pants, 0.24)); tube(); c.fill();
    c.save(); tube(); c.clip(); c.lineWidth = 3 * S;
    if (bottom === "sarung") { c.strokeStyle = "rgba(255,255,255,.28)"; for (let x = -60; x <= 60; x += 20) { c.beginPath(); c.moveTo(cx + x * S, topY); c.lineTo(cx + x * S * 1.15 + sw2, botY); c.stroke(); } c.strokeStyle = "rgba(0,0,30,.28)"; for (let y = topY + 12 * S; y < botY; y += 20 * S) { c.beginPath(); c.moveTo(cx - 80 * S, y); c.lineTo(cx + 80 * S, y); c.stroke(); } c.fillStyle = "rgba(255,255,255,.2)"; c.fillRect(cx - 80 * S, botY - 14 * S, 170 * S, 12 * S); }
    else { c.strokeStyle = "rgba(0,0,30,.22)"; for (let x = -3; x <= 3; x++) { c.beginPath(); c.moveTo(cx + x * 11 * S, topY + 4 * S); c.lineTo(cx + x * 19 * S + sw2, botY); c.stroke(); } }
    c.restore(); ol(8); tube(); c.stroke();
  }
  c.strokeStyle = INK;

  /* ---------- arm solver ---------- */
  const mode = p.arms ?? "down", ak = p.armK ?? 1;
  type Arm = { s: number; sx: number; sy: number; ex: number; ey: number; bend: number; layer: 0 | 1 | 2; point: boolean };
  const arms: Arm[] = [-1, 1].map((s) => {
    const swing = moving ? Math.sin(w! + (s > 0 ? 0 : Math.PI)) * 30 * S * amp : 0;
    const sx = cx + s * (sh + 8 * S), sy = bodyTop + bodyH * 0.24;
    let ex = cx + s * (hw + 8 * S), ey = bodyTop + bodyH * 0.86 + swing * 0.3, bend = 10 * S;
    const tremble = nerv ? Math.sin(p.t * 3.1 + s) * 5 * S * nerv : 0;
    const target = (tx: number, ty: number) => { ex = ex + (tx - ex) * ak; ey = ey + (ty - ey) * ak; };
    if (mode === "up") target(sx + s * 26 * S, sy - 124 * S);
    if (mode === "head") { target(hxBase + s * hr * 1.1, hyBase - hr * 0.12); bend = 52 * S; }
    if (mode === "chest") target(cx + s * 18 * S, bodyTop + bodyH * 0.5);
    if (mode === "hold") target(cx + s * 34 * S, bodyTop + bodyH * 0.56);
    if (mode === "box") target(cx + s * 56 * S, bodyTop + bodyH * 0.64);
    if (mode === "shrug") target(sx + s * 58 * S, sy + 26 * S);
    if (mode === "point" && s > 0) target(sx + 130 * S, sy - 14 * S);
    const ik = s > 0 ? p.armR : p.armL, ikK = s > 0 ? (p.armRK ?? 1) : (p.armLK ?? 1);
    if (ik) { const tx = cx + ik[0] * H, ty = (0.983 - ik[1]) * H; ex = ex + (tx - ex) * ikK; ey = ey + (ty - ey) * ikK; bend = 14 * S; }
    ex += tremble; ey += tremble * 0.6;
    let layer: 0 | 1 | 2 = 0;
    if (ey < sy - 18 * S) layer = 2; else if (Math.abs(ex - cx) < bodyW * 0.4 && ey > sy) layer = 1;
    return { s, sx, sy, ex, ey, bend, layer, point: (mode === "point" && s > 0) || (!!ik && ikK > 0.5 && Math.abs(ex - sx) > 100 * S && Math.abs(ey - sy) < 40 * S) };
  });
  const drawArm = (a: Arm) => {
    const q = (dx = 0, dy = 0) => { c.beginPath(); c.moveTo(a.sx + dx, a.sy + dy); c.quadraticCurveTo((a.sx + a.ex) / 2 + a.s * a.bend + dx, (a.sy + a.ey) / 2 + 12 * S + dy, a.ex + dx, a.ey + dy); };
    const aw = 25 * S;
    c.strokeStyle = INK; c.lineWidth = aw + 15 * S; q(); c.stroke();
    c.strokeStyle = sleeveC; c.lineWidth = aw; q(); c.stroke();
    c.strokeStyle = lite(sleeveC, 0.35); c.globalAlpha = 0.55; c.lineWidth = 5 * S; q(-5 * S, -4 * S); c.stroke(); c.globalAlpha = 1;
    if (look.cane && a.s > 0 && a.layer === 0 && a.ey > bodyTop + bodyH * 0.6) { c.strokeStyle = INK; c.lineWidth = 13 * S; c.beginPath(); c.moveTo(a.ex, a.ey - 6 * S); c.lineTo(a.ex + 3 * S, feetY - 4 * S); c.stroke(); c.strokeStyle = "#a8743c"; c.lineWidth = 7 * S; c.beginPath(); c.moveTo(a.ex, a.ey - 6 * S); c.lineTo(a.ex + 3 * S, feetY - 5 * S); c.stroke(); }
    if (a.point) { // tangan menunjuk: telapak kulit + jari telunjuk
      const dx = a.ex - a.sx, dy = a.ey - a.sy, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      c.strokeStyle = INK; c.lineWidth = 17 * S; c.beginPath(); c.moveTo(a.ex, a.ey); c.lineTo(a.ex + ux * 26 * S, a.ey + uy * 26 * S); c.stroke();
      c.strokeStyle = look.skin; c.lineWidth = 8 * S; c.beginPath(); c.moveTo(a.ex, a.ey); c.lineTo(a.ex + ux * 26 * S, a.ey + uy * 26 * S); c.stroke();
      c.fillStyle = look.skin; ol(5); c.beginPath(); c.arc(a.ex, a.ey, 12 * S, 0, 7); c.fill(); c.stroke();
    } else { c.fillStyle = INK; c.beginPath(); c.arc(a.ex, a.ey, 13.5 * S, 0, 7); c.fill(); }
  };
  for (const a of arms) if (a.layer === 0) drawArm(a);

  /* ---------- torso (baju) ---------- */
  const torso = () => {
    c.beginPath();
    if (outfit === "hoodie") { c.roundRect(cx - hw * 1.03, bodyTop + 4 * S, hw * 2.06, bodyH + 2 * S, 52 * S); return; }
    if (outfit === "gamis") {
      c.moveTo(cx - sh, bodyTop + 22 * S);
      c.quadraticCurveTo(cx - hw * 1.12, bodyTop + bodyH * 0.85, cx - W * 0.34 + sway, skirtBot);
      c.quadraticCurveTo(cx + sway * 0.4, skirtBot + 12 * S, cx + W * 0.34 + sway, skirtBot);
      c.quadraticCurveTo(cx + hw * 1.12, bodyTop + bodyH * 0.85, cx + sh, bodyTop + 22 * S);
      c.quadraticCurveTo(cx, bodyTop - 14 * S, cx - sh, bodyTop + 22 * S); return;
    }
    c.moveTo(cx - sh, bodyTop + 22 * S);
    c.quadraticCurveTo(cx - hw - 6 * S, bodyTop + bodyH * 0.55, cx - hw, hem);
    c.quadraticCurveTo(cx, hem + 12 * S, cx + hw, hem);
    c.quadraticCurveTo(cx + hw + 6 * S, bodyTop + bodyH * 0.55, cx + sh, bodyTop + 22 * S);
    c.quadraticCurveTo(cx, bodyTop - 14 * S, cx - sh, bodyTop + 22 * S);
  };
  const bot = outfit === "gamis" ? skirtBot + 6 * S : hem + 6 * S;
  c.fillStyle = vg(bodyTop, bot, lite(look.body, 0.1), dark(look.body, 0.2)); torso(); c.fill();
  c.save(); torso(); c.clip();
  c.lineWidth = 6 * S; c.strokeStyle = INK;
  const faint = "rgba(0,0,30,.22)", shine = "rgba(255,255,255,.22)";
  if (outfit === "gamis") {
    c.fillStyle = trimC; c.fillRect(0, skirtBot - 17 * S, W, 40 * S);
    c.lineWidth = 4 * S; c.strokeStyle = faint;
    for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(cx + i * 22 * S, hem - 20 * S); c.quadraticCurveTo(cx + i * 34 * S + sway * 0.4, (hem + skirtBot) / 2, cx + i * 56 * S + sway, skirtBot - 14 * S); c.stroke(); }
    c.strokeStyle = shine; c.beginPath(); c.moveTo(cx - 62 * S, hem); c.quadraticCurveTo(cx - 90 * S, (hem + skirtBot) / 2, cx - 108 * S + sway, skirtBot - 22 * S); c.stroke();
  } else if (outfit === "hoodie") {
    c.fillStyle = trimC; c.fillRect(0, hem - 14 * S, W, 30 * S); // rib bawah
    c.strokeStyle = "rgba(0,0,30,.25)"; c.lineWidth = 3 * S; for (let x = -hw; x < hw; x += 14 * S) { c.beginPath(); c.moveTo(cx + x, hem - 13 * S); c.lineTo(cx + x, hem + 2 * S); c.stroke(); }
    c.fillStyle = "rgba(0,0,30,.13)"; ol(5); c.beginPath(); c.moveTo(cx - 50 * S, bodyTop + bodyH * 0.5); c.lineTo(cx + 50 * S, bodyTop + bodyH * 0.5); c.lineTo(cx + 60 * S, hem - 17 * S); c.lineTo(cx - 60 * S, hem - 17 * S); c.closePath(); c.fill(); c.stroke();
    ol(6); c.strokeStyle = "#fff"; c.lineWidth = 4 * S; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(cx + s * 13 * S, bodyTop + 64 * S); c.lineTo(cx + s * 11 * S, bodyTop + bodyH * 0.58); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(cx + s * 11 * S, bodyTop + bodyH * 0.58 + 4 * S, 3.5 * S, 0, 7); c.fill(); }
    c.fillStyle = shine; c.beginPath(); c.ellipse(cx - hw * 0.7, bodyTop + bodyH * 0.45, 12 * S, 34 * S, 0.12, 0, 7); c.fill();
  } else if (outfit === "jacket" || outfit === "leather") {
    c.fillStyle = look.shirt ?? "#f6f6fa"; c.beginPath(); c.moveTo(cx - 34 * S, bodyTop); c.lineTo(cx + 34 * S, bodyTop); c.lineTo(cx + 30 * S, hem + 10 * S); c.lineTo(cx - 30 * S, hem + 10 * S); c.closePath(); c.fill(); ol(5); c.stroke();
    c.fillStyle = lite(look.body, 0.12); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(cx + s * 40 * S, bodyTop + 52 * S); c.lineTo(cx + s * 12 * S, bodyTop + 100 * S); c.lineTo(cx + s * 30 * S, bodyTop + 66 * S); c.closePath(); c.fill(); ol(5); c.stroke(); }
    c.fillStyle = trimC; c.fillRect(0, hem - 14 * S, W, 30 * S);
    c.strokeStyle = faint; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(cx - 70 * S, bodyTop + bodyH * 0.55); c.quadraticCurveTo(cx - 50 * S, bodyTop + bodyH * 0.5, cx - 34 * S, bodyTop + bodyH * 0.6); c.moveTo(cx + 70 * S, bodyTop + bodyH * 0.6); c.quadraticCurveTo(cx + 50 * S, bodyTop + bodyH * 0.55, cx + 34 * S, bodyTop + bodyH * 0.64); c.stroke();
    c.fillStyle = shine; c.beginPath(); c.ellipse(cx - hw * 0.62, bodyTop + bodyH * 0.45, 9 * S, 28 * S, 0.2, 0, 7); c.fill();
  } else if (outfit === "safari") {
    c.fillStyle = trimC; c.fillRect(0, hem - 12 * S, W, 28 * S); c.globalAlpha = 0.5; c.fillStyle = trimC; c.fillRect(0, hem - 12 * S, W, 5 * S); c.globalAlpha = 1;
    c.strokeStyle = INK; c.lineWidth = 5 * S; c.beginPath(); c.moveTo(cx, bodyTop + 70 * S); c.lineTo(cx, hem); c.stroke();
    c.fillStyle = INK; for (const k of [0.3, 0.5, 0.7]) { c.beginPath(); c.arc(cx + 9 * S, bodyTop + bodyH * k + 28 * S, 4 * S, 0, 7); c.fill(); }
    c.fillStyle = dark(look.body, 0.08); ol(5); c.beginPath(); c.roundRect(cx + 34 * S, bodyTop + bodyH * 0.42, 44 * S, 38 * S, 4 * S); c.fill(); c.stroke(); c.beginPath(); c.moveTo(cx + 34 * S, bodyTop + bodyH * 0.42 + 9 * S); c.lineTo(cx + 78 * S, bodyTop + bodyH * 0.42 + 9 * S); c.lineWidth = 3 * S; c.stroke();
    c.strokeStyle = faint; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(cx - 76 * S, bodyTop + bodyH * 0.52); c.quadraticCurveTo(cx - 52 * S, bodyTop + bodyH * 0.46, cx - 28 * S, bodyTop + bodyH * 0.55); c.stroke();
    c.fillStyle = shine; c.beginPath(); c.ellipse(cx - hw * 0.66, bodyTop + bodyH * 0.45, 10 * S, 30 * S, 0.15, 0, 7); c.fill();
  } else if (outfit === "suit" || outfit === "blazer") {
    c.fillStyle = look.shirt ?? "#f4f4f4"; c.beginPath(); c.moveTo(cx - 30 * S, bodyTop + 30 * S); c.lineTo(cx + 30 * S, bodyTop + 30 * S); c.lineTo(cx, bodyTop + bodyH * 0.72); c.closePath(); c.fill(); c.stroke();
    if (look.tie && outfit === "suit") { const swy = Math.sin(p.t * 0.2) * 3 * S + (moving ? Math.sin(w!) * 5 * S : 0); c.fillStyle = look.tie; c.beginPath(); c.moveTo(cx, bodyTop + 56 * S); c.lineTo(cx + 13 * S, bodyTop + 76 * S); c.lineTo(cx + swy, bodyTop + bodyH * 0.9); c.lineTo(cx - 13 * S, bodyTop + 76 * S); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(cx - 44 * S, bodyTop + 30 * S); c.lineTo(cx, bodyTop + bodyH * 0.74); c.lineTo(cx + 44 * S, bodyTop + 30 * S); c.stroke();
    c.fillStyle = INK; for (const k of [0.82, 0.93]) { c.beginPath(); c.arc(cx, bodyTop + bodyH * k, 4.5 * S, 0, 7); c.fill(); }
    c.fillStyle = shine; c.beginPath(); c.ellipse(cx - hw * 0.62, bodyTop + bodyH * 0.45, 9 * S, 28 * S, 0.2, 0, 7); c.fill();
  } else { // shirt / tunic: baju longgar dengan ban bawah
    c.fillStyle = vg(hem - 18 * S, hem + 14 * S, lite(trimC, 0.08), trimC); c.fillRect(0, hem - 17 * S, W, 36 * S);
    c.strokeStyle = faint; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(cx - 70 * S, hem - 40 * S); c.quadraticCurveTo(cx - 54 * S, hem - 52 * S, cx - 30 * S, hem - 34 * S); c.moveTo(cx + 74 * S, hem - 44 * S); c.quadraticCurveTo(cx + 56 * S, hem - 54 * S, cx + 34 * S, hem - 36 * S); c.stroke();
    c.fillStyle = shine; c.beginPath(); c.ellipse(cx - hw * 0.62, bodyTop + bodyH * 0.55, 10 * S, 32 * S, 0.18, 0, 7); c.fill();
  }
  // bentuk 3D: sisi kanan lebih gelap
  const g = c.createLinearGradient(cx - hw, 0, cx + hw, 0); g.addColorStop(0, "rgba(255,255,255,.08)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,20,.30)"); c.fillStyle = g; c.fillRect(0, bodyTop - 20, W, bot - bodyTop + 40);
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 10 * S; torso(); c.stroke();
  if (look.bag) { // tas selempang: tali diagonal + tas kecil di pinggul
    c.lineCap = "round"; c.strokeStyle = INK; c.lineWidth = 11 * S; c.beginPath(); c.moveTo(cx - sh * 0.75, bodyTop + 34 * S); c.lineTo(cx + hw * 0.78, hem - 26 * S); c.stroke();
    c.strokeStyle = look.bag; c.lineWidth = 5.5 * S; c.beginPath(); c.moveTo(cx - sh * 0.75, bodyTop + 34 * S); c.lineTo(cx + hw * 0.78, hem - 26 * S); c.stroke();
    c.fillStyle = vg(hem - 52 * S, hem - 4 * S, lite(look.bag, 0.14), dark(look.bag, 0.16)); ol(6); c.beginPath(); c.roundRect(cx + hw * 0.5, hem - 52 * S, 50 * S, 42 * S, 9 * S); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(cx + hw * 0.5, hem - 38 * S); c.lineTo(cx + hw * 0.5 + 50 * S, hem - 38 * S); c.lineWidth = 3.5 * S; c.stroke();
  }
  if (look.badge) { const swb = Math.sin(p.t * 0.15) * 2 * S + (moving ? Math.sin(w!) * 4 * S : 0); c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = 4 * S; c.fillRect(cx + 26 * S + swb, bodyTop + bodyH * 0.5, 36 * S, 46 * S); c.strokeRect(cx + 26 * S + swb, bodyTop + bodyH * 0.5, 36 * S, 46 * S); c.fillStyle = look.badge; c.fillRect(cx + 30 * S + swb, bodyTop + bodyH * 0.5 + 4 * S, 28 * S, 11 * S); c.fillStyle = "#99a"; c.fillRect(cx + 32 * S + swb, bodyTop + bodyH * 0.5 + 22 * S, 24 * S, 4 * S); c.fillRect(cx + 32 * S + swb, bodyTop + bodyH * 0.5 + 31 * S, 16 * S, 4 * S); }

  /* ---------- head geometry ---------- */
  const hy = hyBase + Math.sin(p.t * 0.12) * 1.5 * S + (p.talk ?? 0) * Math.sin(p.t * 0.95) * 1.2 * S + (moving ? Math.sin((w ?? 0) * 2) * 3 * S * amp : 0), hx = hxBase;
  const hc = look.hairColor ?? "#2a1a12", hair = look.hair ?? "none";
  const R = hr, m = p.mood ?? "smile";
  const faceR = hij ? R * 0.84 : hair === "bob" ? R * 0.88 : R; // radius wajah (non-hijab)
  const eyeY = hy + R * (hij ? 0.06 : 0.03), ex0 = hx - R * 0.38, ex1 = hx + R * 0.38;

  /* ---------- HIJAB MODERN: layer belakang (pashmina) + layer depan + bros ---------- */
  const skin = look.skin;
  const faceGrad = (x: number, y: number, r: number) => { const gg = c.createRadialGradient(x - r * 0.35, y - r * 0.45, r * 0.1, x, y, r * 1.15); gg.addColorStop(0, lite(skin, 0.3)); gg.addColorStop(0.55, skin); gg.addColorStop(1, dark(skin, 0.2)); return gg; };
  if (hij) {
    const hj = look.hijab!, HS = look.hijabStyle ?? "pashmina";
    const swayH = moving ? Math.sin(w! - 0.9) * 8 * S * amp : Math.sin(p.t * 0.07) * 1.8 * S; // ujung kain ikut bergoyang
    // 1) layer belakang: kerudung jatuh ke dada; panjang tergantung gaya (sport pendek, bergo panjang)
    const backBot = bodyTop + bodyH * (HS === "sport" ? 0.42 : HS === "segi" ? 0.68 : HS === "bergo" ? 0.84 : 0.8);
    const lc = Math.min(bodyTop + bodyH * 0.4, backBot - 8 * S);
    const back = () => {
      c.beginPath(); c.moveTo(hx, hy - 1.17 * R);
      c.bezierCurveTo(hx + 0.64 * R, hy - 1.17 * R, hx + 1.07 * R, hy - 0.74 * R, hx + 1.07 * R, hy - 0.04 * R);
      c.bezierCurveTo(hx + 1.07 * R, hy + 0.5 * R, hx + 0.97 * R, hy + 0.72 * R, cx + sh * 1.0, bodyTop + bodyH * 0.22);
      c.bezierCurveTo(cx + sh * 1.1, Math.min(bodyTop + bodyH * 0.5, backBot - 10 * S), cx + sh * 0.72, backBot - 4 * S, cx + 22 * S + swayH, backBot);
      c.bezierCurveTo(cx - 18 * S + swayH, backBot + 4 * S, cx - sh * 0.86, Math.min(bodyTop + bodyH * 0.7, backBot - 2 * S), cx - sh * 1.04, lc);
      c.bezierCurveTo(cx - sh * 1.04, bodyTop + bodyH * 0.2, hx - 0.97 * R, hy + 0.7 * R, hx - 1.07 * R, hy - 0.04 * R);
      c.bezierCurveTo(hx - 1.07 * R, hy - 0.74 * R, hx - 0.64 * R, hy - 1.17 * R, hx, hy - 1.17 * R); c.closePath();
    };
    c.fillStyle = vg(hy - 1.2 * R, backBot, lite(hj, 0.2), dark(hj, 0.22)); back(); c.fill();
    c.save(); back(); c.clip();
    const sg = c.createLinearGradient(cx - sh, 0, cx + sh, 0); sg.addColorStop(0, "rgba(255,255,255,.08)"); sg.addColorStop(0.6, "rgba(0,0,0,0)"); sg.addColorStop(1, "rgba(0,0,30,.28)"); c.fillStyle = sg; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(255,255,255,.26)"; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(cx - sh * 0.94, bodyTop + bodyH * 0.3); c.quadraticCurveTo(cx - sh * 0.9, bodyTop + bodyH * 0.5, cx - sh * 0.7, Math.min(bodyTop + bodyH * 0.66, backBot - 6 * S)); c.stroke();
    c.restore(); c.strokeStyle = INK; c.lineWidth = 10 * S; back(); c.stroke();
    // 2) bib pashmina / segi empat: garis atas melengkung tepat di bawah dagu, jatuh melebar ke dada, ujung runcing
    const showBib = HS === "pashmina" || HS === "segi";
    const fy1 = bodyTop + bodyH * (HS === "segi" ? 0.4 : 0.46), tipY = bodyTop + bodyH * (HS === "segi" ? 0.6 : 0.7), tx = cx + 10 * S + swayH * 0.8;
    const px0 = hx - 0.64 * R, py0 = hy + 0.86 * R; // titik bros / awal lipatan
    if (showBib) {
      const front = () => {
        c.beginPath(); c.moveTo(hx - 0.8 * R, hy + 0.66 * R);
        c.quadraticCurveTo(hx, hy + 1.14 * R, hx + 0.8 * R, hy + 0.66 * R);
        c.bezierCurveTo(cx + sh * 0.95, hy + 0.85 * R, cx + sh * 0.95, hy + 1.1 * R, cx + sh * 0.78, fy1);
        c.quadraticCurveTo(cx + sh * 0.5, tipY - 2 * S, tx, tipY);
        c.quadraticCurveTo(cx - sh * 0.55 + swayH * 0.4, tipY - 6 * S, cx - sh * 0.8, fy1 - 8 * S);
        c.bezierCurveTo(cx - sh * 0.95, hy + 1.0 * R, hx - 0.88 * R, hy + 0.8 * R, hx - 0.8 * R, hy + 0.66 * R); c.closePath();
      };
      c.fillStyle = vg(hy + 0.6 * R, tipY, lite(hj, 0.12), dark(hj, 0.04)); front(); c.fill();
      c.save(); front(); c.clip();
      if (HS === "pashmina") { // lipatan luar menyilang dari bros — ciri pashmina modern
        c.fillStyle = vg(hy + 0.6 * R, tipY, lite(hj, 0.36), lite(hj, 0.1)); c.beginPath(); c.moveTo(px0, py0); c.lineTo(hx + 1.1 * R, hy + 0.6 * R); c.lineTo(cx + sh * 1.1, tipY + 10 * S); c.lineTo(tx, tipY + 10 * S); c.quadraticCurveTo(cx - sh * 0.5, fy1 + 14 * S, px0, py0); c.closePath(); c.fill();
        c.strokeStyle = "rgba(0,0,30,.16)"; c.lineWidth = 3.5 * S;
        for (const k of [0.5, 1.4]) { c.beginPath(); c.moveTo(px0 + k * 48 * S, py0 + 6 * S - k * 6 * S); c.quadraticCurveTo(cx + k * 22 * S, (py0 + tipY) / 2 + 6 * S, tx + k * 26 * S, tipY - 2 * S); c.stroke(); }
        c.strokeStyle = "rgba(255,255,255,.34)"; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(cx + sh * 0.6, hy + 0.95 * R); c.quadraticCurveTo(cx + sh * 0.75, fy1 - 10 * S, cx + sh * 0.5, fy1 + 20 * S); c.stroke();
        c.strokeStyle = INK; c.lineWidth = 5 * S; c.beginPath(); c.moveTo(px0, py0); c.quadraticCurveTo(cx - sh * 0.5, fy1 + 14 * S, tx, tipY + 10 * S); c.stroke();
      } else { // segi empat: lipit tengah rapi, tanpa lipatan silang
        c.strokeStyle = "rgba(0,0,30,.2)"; c.lineWidth = 3.5 * S;
        for (const k of [-1.2, -0.6, 0, 0.6, 1.2]) { c.beginPath(); c.moveTo(cx + k * 50 * S, hy + 0.9 * R); c.quadraticCurveTo(cx + k * 36 * S, (hy + 0.9 * R + tipY) / 2, tx + k * 6 * S, tipY - 3 * S); c.stroke(); }
        c.strokeStyle = "rgba(255,255,255,.32)"; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(cx - sh * 0.6, hy + 0.98 * R); c.quadraticCurveTo(cx - sh * 0.7, fy1 + 6 * S, cx - sh * 0.45, tipY - 18 * S); c.stroke();
      }
      c.restore(); c.strokeStyle = INK; c.lineWidth = 7 * S; front(); c.stroke();
      // 3) bros / pin
      const bx = px0, by2 = py0; c.fillStyle = look.pin ?? "#f6c945"; ol(4.5); c.beginPath(); c.arc(bx, by2, 7.5 * S, 0, 7); c.fill(); c.stroke();
      c.fillStyle = "rgba(255,255,255,.7)"; c.beginPath(); c.arc(bx - 2 * S, by2 - 2.2 * S, 2.2 * S, 0, 7); c.fill();
    } else { // bergo instan / sport: jahitan di bawah dagu, tanpa bib
      c.strokeStyle = INK; c.lineWidth = 6 * S; c.beginPath(); c.moveTo(hx - 0.9 * R, hy + 0.66 * R); c.quadraticCurveTo(hx, hy + 1.2 * R, hx + 0.9 * R, hy + 0.66 * R); c.stroke();
      if (HS === "bergo") { c.strokeStyle = "rgba(0,0,30,.18)"; c.lineWidth = 3.5 * S; for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(cx + k * 44 * S, hy + 1.05 * R); c.quadraticCurveTo(cx + k * 52 * S, (hy + 1.05 * R + backBot) / 2, cx + k * 50 * S + swayH * 0.6, backBot - 8 * S); c.stroke(); } }
    }
  }
  // arms layer 1 (di depan badan / hijab, di belakang kepala)
  for (const a of arms) if (a.layer === 1) drawArm(a);

  /* ---------- kepala ---------- */
  c.strokeStyle = INK;
  if (!hij) {
    c.lineWidth = 10 * S;
    if (hair === "bob") { // rambut bob: berhenti di sekitar dagu (bukan membungkus penuh) supaya tidak terbaca sebagai hijab
      c.fillStyle = vg(hy - R, hy + R, lite(hc, 0.14), dark(hc, 0.1)); c.beginPath(); c.ellipse(hx, hy + R * 0.05, R * 1.04, R * 1.1, 0, Math.PI, Math.PI * 2);
      c.lineTo(hx + R * 1.04, hy + R * 0.7); c.quadraticCurveTo(hx + R * 1.04, hy + R * 0.98, hx + R * 0.8, hy + R * 0.98); c.lineTo(hx - R * 0.8, hy + R * 0.98); c.quadraticCurveTo(hx - R * 1.04, hy + R * 0.98, hx - R * 1.04, hy + R * 0.7); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = faceGrad(hx, hy, faceR); c.beginPath(); c.arc(hx, hy, faceR, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 10 * S; c.beginPath(); c.arc(hx, hy, faceR, 0, 7); c.stroke();
  } else {
    // bukaan wajah hijab (elips) + ciput (dalaman) terlihat di dahi
    const ox = hx, oy = hy + 0.08 * R, rx = 0.8 * R, ry = 0.86 * R, bandY = eyeY - 0.47 * R;
    c.fillStyle = faceGrad(ox, oy, ry); c.beginPath(); c.ellipse(ox, oy, rx, ry, 0, 0, 7); c.fill();
    c.save(); c.beginPath(); c.ellipse(ox, oy, rx, ry, 0, 0, 7); c.clip();
    const band = () => { c.beginPath(); c.moveTo(ox - rx - 10 * S, oy - ry - 10 * S); c.lineTo(ox + rx + 10 * S, oy - ry - 10 * S); c.lineTo(ox + rx + 10 * S, bandY + 0.06 * R); c.quadraticCurveTo(ox, bandY - 0.16 * R, ox - rx - 10 * S, bandY + 0.06 * R); c.closePath(); };
    c.fillStyle = vg(oy - ry, bandY + 0.06 * R, lite(look.hijabInner ?? lite(look.hijab!, 0.55), 0.1), look.hijabInner ?? lite(look.hijab!, 0.55)); band(); c.fill();
    c.strokeStyle = INK; c.lineWidth = 5.5 * S; c.beginPath(); c.moveTo(ox - rx - 10 * S, bandY + 0.06 * R); c.quadraticCurveTo(ox, bandY - 0.16 * R, ox + rx + 10 * S, bandY + 0.06 * R); c.stroke();
    c.fillStyle = "rgba(0,0,30,.10)"; c.beginPath(); c.ellipse(ox, bandY + 0.09 * R, rx, 0.07 * R, 0, 0, 7); c.fill(); // bayangan ciput di dahi
    c.restore();
    c.strokeStyle = INK; c.lineWidth = 9 * S; c.beginPath(); c.ellipse(ox, oy, rx, ry, 0, 0, 7); c.stroke();
    // kilau satin di sisi kiri atas kerudung
    c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 4.5 * S; c.beginPath(); c.arc(hx, hy - 0.02 * R, 1.0 * R, Math.PI * 1.12, Math.PI * 1.38); c.stroke();
    c.strokeStyle = "rgba(255,255,255,.28)"; c.lineWidth = 3.5 * S; c.beginPath(); c.arc(hx, hy - 0.02 * R, 1.0 * R, Math.PI * 0.62, Math.PI * 0.78); c.stroke();
  }
  // pipi merona (selalu ada; lebih merah saat takut)
  { const bl = 0.3 + Math.min(0.3, nerv * 0.25) + (m === "shock" || m === "worry" || m === "sad" || m === "cry" || m === "regret" ? 0.12 : 0) + (m === "shy" ? 0.28 : 0); c.save(); c.beginPath(); if (hij) c.ellipse(hx, hy + 0.08 * R, 0.8 * R, 0.86 * R, 0, 0, 7); else c.arc(hx, hy, faceR, 0, 7); c.clip(); c.fillStyle = `rgba(255,105,120,${bl})`; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(hx + s * R * 0.56, hy + R * 0.36, R * 0.2, R * 0.12, 0, 0, 7); c.fill(); } c.restore(); }

  /* ---------- rambut / topi ---------- */
  const dome = (col: string, lowY: number, dip: number, rr: number, sheen = true) => {
    const yo = lowY * rr, xo = Math.sqrt(Math.max(0, rr * rr - yo * yo));
    const a = Math.atan2(yo, -xo), b = Math.atan2(yo, xo);
    c.beginPath(); c.arc(hx, hy, rr + 2 * S, a < 0 ? a + Math.PI * 2 : a, b < 0 ? b + Math.PI * 2 : b);
    c.quadraticCurveTo(hx, hy + yo + dip * rr, hx - xo - 2 * S, hy + yo);
    c.closePath(); c.fillStyle = vg(hy - rr, hy + yo, lite(col, 0.16), dark(col, 0.08)); c.fill(); ol(9); c.stroke();
    if (sheen) { c.strokeStyle = "rgba(255,255,255,.38)"; c.lineWidth = 4.5 * S; c.beginPath(); c.arc(hx, hy, rr * 0.8, Math.PI * 1.17, Math.PI * 1.42); c.stroke(); }
  };
  if (!hij) {
    if (look.hat && look.headwear !== "peci") dome(look.hat, -0.2, 0.2, faceR);
    else if (look.headwear === "peci") {
      const col = look.hat ?? "#1a1a24"; c.beginPath(); c.moveTo(hx - 0.86 * R, hy - 0.5 * R); c.lineTo(hx - 0.74 * R, hy - 1.42 * R); c.lineTo(hx + 0.74 * R, hy - 1.42 * R); c.lineTo(hx + 0.86 * R, hy - 0.5 * R);
      c.quadraticCurveTo(hx, hy - 0.26 * R, hx - 0.86 * R, hy - 0.5 * R); c.closePath(); c.fillStyle = vg(hy - 1.42 * R, hy - 0.4 * R, lite(col, 0.14), col); c.fill(); ol(9); c.stroke();
      c.strokeStyle = "rgba(255,255,255,.2)"; c.lineWidth = 4 * S; c.beginPath(); c.moveTo(hx - 0.6 * R, hy - 1.3 * R); c.lineTo(hx + 0.6 * R, hy - 1.3 * R); c.stroke();
    } else if (hair === "short" || hair === "swept" || hair === "grey") {
      const col = hair === "grey" ? "#b3b4bf" : hc;
      dome(col, hair === "swept" ? -0.3 : -0.3, hair === "swept" ? 0.5 : 0.25, faceR);
    } else if (hair === "bob") { // poni bob
      const rr = faceR; c.fillStyle = vg(hy - rr, hy, lite(hc, 0.14), dark(hc, 0.06)); c.beginPath(); c.arc(hx, hy - rr * 0.05, rr * 0.97, Math.PI * 1.03, Math.PI * 1.97); c.quadraticCurveTo(hx, hy - rr * 0.42, hx - rr * 0.95, hy - rr * 0.12); c.fill();
      c.strokeStyle = "rgba(255,255,255,.3)"; c.lineWidth = 4.5 * S; c.beginPath(); c.arc(hx, hy, rr * 0.78, Math.PI * 1.17, Math.PI * 1.42); c.stroke();
    }
  }

  /* ---------- wajah ---------- */
  c.lineWidth = 6 * S; c.strokeStyle = INK;
  const blink = (p.t % 100) > 96;
  const lookY = p.lookY ?? (m === "sad" || m === "regret" || m === "shy" ? 0.55 : 0);
  const dartX = (nerv ? Math.sin(p.t * 0.33) * 6 * S * nerv : 0) + ((p.lookX ?? 0) + (m === "shy" ? -0.9 : 0) + (m === "suspicious" ? 0.8 : 0)) * 7 * S, dartY = lookY * 6 * S;
  const lidC = lite(skin, 0.06);
  const eye = (ex: number, side: number) => {
    if (m === "grin" || m === "laugh") { c.beginPath(); c.arc(ex, eyeY + 9 * S, 16 * S, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); return; }
    if (m === "relief") { c.beginPath(); c.arc(ex, eyeY - 6 * S, 15 * S, Math.PI * 0.15, Math.PI * 0.85); c.stroke(); return; }
    if (m === "cry") { c.beginPath(); c.moveTo(ex - side * 12 * S, eyeY - 11 * S); c.lineTo(ex + side * 9 * S, eyeY); c.lineTo(ex - side * 12 * S, eyeY + 11 * S); c.stroke(); return; }
    if (blink) { c.beginPath(); c.moveTo(ex - 14 * S, eyeY); c.lineTo(ex + 14 * S, eyeY); c.stroke(); return; }
    const r = m === "shock" ? 23 * S : 16.5 * S; c.fillStyle = "#fff"; c.beginPath(); c.arc(ex, eyeY, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(ex + dartX, eyeY + 1 * S + dartY, m === "shock" ? 5 * S : 7.2 * S, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(ex + dartX - 1.8 * S, eyeY - 1.4 * S + dartY, 1.9 * S, 0, 7); c.fill();
    if (m === "suspicious") { // kelopak setengah turun
      c.save(); c.beginPath(); c.arc(ex, eyeY, r - 1 * S, 0, 7); c.clip(); c.fillStyle = lidC; c.fillRect(ex - r - 2 * S, eyeY - r - 2 * S, 2 * r + 4 * S, r * 1.05 + 2 * S); c.restore();
      c.beginPath(); c.moveTo(ex - r, eyeY - r * 0.05); c.lineTo(ex + r, eyeY - r * 0.05); c.stroke();
    }
  };
  eye(ex0, 1); eye(ex1, -1);
  c.lineWidth = 6 * S; c.strokeStyle = INK; c.lineCap = "round"; c.beginPath();
  if (m === "angry") { c.moveTo(ex0 - 20 * S, eyeY - 32 * S); c.lineTo(ex0 + 16 * S, eyeY - 17 * S); c.moveTo(ex1 + 20 * S, eyeY - 32 * S); c.lineTo(ex1 - 16 * S, eyeY - 17 * S); }
  else if (m === "worry" || m === "gulp" || m === "sad" || m === "regret" || m === "cry") { const tw = nerv ? Math.sin(p.t * 0.7) * 3 * S : 0; c.moveTo(ex0 - 16 * S, eyeY - 16 * S + tw); c.lineTo(ex0 + 16 * S, eyeY - 32 * S); c.moveTo(ex1 + 16 * S, eyeY - 16 * S - tw); c.lineTo(ex1 - 16 * S, eyeY - 32 * S); }
  else if (m === "shy") { c.moveTo(ex0 - 14 * S, eyeY - 22 * S); c.lineTo(ex0 + 14 * S, eyeY - 30 * S); c.moveTo(ex1 + 14 * S, eyeY - 22 * S); c.lineTo(ex1 - 14 * S, eyeY - 30 * S); }
  else if (m === "suspicious") { c.moveTo(ex0 - 16 * S, eyeY - 24 * S); c.lineTo(ex0 + 16 * S, eyeY - 20 * S); c.moveTo(ex1 - 16 * S, eyeY - 34 * S); c.quadraticCurveTo(ex1, eyeY - 44 * S, ex1 + 16 * S, eyeY - 33 * S); }
  else if (m === "smirk") { c.moveTo(ex0 - 16 * S, eyeY - 27 * S); c.lineTo(ex0 + 16 * S, eyeY - 27 * S); c.moveTo(ex1 - 16 * S, eyeY - 33 * S); c.quadraticCurveTo(ex1, eyeY - 43 * S, ex1 + 16 * S, eyeY - 35 * S); }
  else if (m === "shock") { c.moveTo(ex0 - 16 * S, eyeY - 40 * S); c.lineTo(ex0 + 16 * S, eyeY - 40 * S); c.moveTo(ex1 - 16 * S, eyeY - 40 * S); c.lineTo(ex1 + 16 * S, eyeY - 40 * S); }
  else if (m === "deadpan") { c.moveTo(ex0 - 16 * S, eyeY - 26 * S); c.lineTo(ex0 + 16 * S, eyeY - 22 * S); c.moveTo(ex1 - 16 * S, eyeY - 22 * S); c.lineTo(ex1 + 16 * S, eyeY - 26 * S); }
  c.stroke();
  // jenggot (v11): digambar SEBELUM mulut agar mulut tetap terlihat (full = ada tambalan kulit di sekitar mulut)
  if (look.beard) {
    const bc = look.beardColor ?? (hair === "grey" ? "#dcdce2" : hc), myB = hy + R * (hij ? 0.5 : 0.46);
    c.save(); c.fillStyle = bc; c.strokeStyle = INK; c.lineWidth = 5 * S; c.lineJoin = "round"; c.beginPath();
    if (look.beard === "full") {
      c.arc(hx, hy, R * 0.985, 0.13 * Math.PI, 0.87 * Math.PI);
      c.lineTo(hx - R * 0.78, myB - 12 * S); c.quadraticCurveTo(hx - R * 0.5, myB - 34 * S, hx, myB - 24 * S); c.quadraticCurveTo(hx + R * 0.5, myB - 34 * S, hx + R * 0.78, myB - 12 * S);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = skin; c.beginPath(); c.ellipse(hx, myB + 6 * S, 36 * S, 24 * S, 0, 0, 7); c.fill();
    } else { c.ellipse(hx, myB + 30 * S, 22 * S, 20 * S, 0, 0, 7); c.fill(); c.stroke(); }
    c.restore();
  }
  // mulut bicara: HANYA saat p.talk > 0 (adegan menampilkan karakter ini berbicara). Buka-tutup bersuku kata acak.
  const talk = p.talk ?? 0, op = talk > 0 ? Math.min(1, talk * (Math.abs(Math.sin(p.t * 0.95)) * (0.65 + 0.35 * Math.sin(p.t * 0.31 + 1)) + 0.1)) : 0;
  const my = hy + R * (hij ? 0.5 : 0.46), mouthDark = "#4a1226"; c.beginPath();
  if (m === "grin" || m === "laugh") { c.fillStyle = "#fff"; c.roundRect(hx - 34 * S, my - 12 * S, 68 * S, (m === "laugh" ? 46 : 30) * S, 9 * S); c.fill(); c.stroke(); c.lineWidth = 3 * S; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(hx + i * 13 * S, my - 12 * S); c.lineTo(hx + i * 13 * S, my + 18 * S); c.stroke(); } }
  else if (m === "shock") { c.fillStyle = mouthDark; c.ellipse(hx, my + 8 * S, 13 * S, (talk > 0 ? 13 + 10 * op : 21) * S, 0, 0, 7); c.fill(); c.stroke(); }
  else if (talk > 0) { c.fillStyle = mouthDark; c.ellipse(hx, my + 6 * S, (11 + 8 * op) * S, (3 + 15 * op) * S, 0, 0, 7); c.fill(); c.stroke(); }
  else if (m === "worry" || m === "gulp") { const wob = nerv ? Math.sin(p.t * 1.9) * 3 * S : 0; c.moveTo(hx - 26 * S, my + 12 * S); c.quadraticCurveTo(hx, my - 6 * S + wob, hx + 26 * S, my + 12 * S); c.stroke(); }
  else if (m === "angry") { c.moveTo(hx - 26 * S, my + 14 * S); c.quadraticCurveTo(hx, my - 8 * S, hx + 26 * S, my + 14 * S); c.stroke(); }
  else if (m === "sad") { c.moveTo(hx - 24 * S, my + 14 * S); c.quadraticCurveTo(hx, my - 3 * S, hx + 24 * S, my + 14 * S); c.stroke(); }
  else if (m === "deadpan") { c.moveTo(hx - 20 * S, my + 4 * S); c.lineTo(hx + 20 * S, my + 4 * S); c.stroke(); }
  else if (m === "relief") { c.fillStyle = mouthDark; c.arc(hx, my - 4 * S, 16 * S, Math.PI * 0.08, Math.PI * 0.92); c.closePath(); c.fill(); c.stroke(); }
  else if (m === "cry") { c.fillStyle = mouthDark; c.arc(hx, my + 24 * S, 21 * S + 2 * S * Math.sin(p.t * 0.8), Math.PI, Math.PI * 2); c.closePath(); c.fill(); c.stroke(); }
  else if (m === "shy") { c.moveTo(hx - 14 * S, my + 2 * S); c.quadraticCurveTo(hx + 2 * S, my + 13 * S, hx + 17 * S, my - 2 * S); c.stroke(); }
  else if (m === "suspicious") { c.moveTo(hx - 20 * S, my + 9 * S); c.lineTo(hx + 22 * S, my + 2 * S); c.stroke(); }
  else if (m === "regret") { c.moveTo(hx - 24 * S, my + 8 * S); c.quadraticCurveTo(hx - 12 * S, my, hx, my + 8 * S); c.quadraticCurveTo(hx + 12 * S, my + 16 * S, hx + 24 * S, my + 8 * S); c.stroke(); }
  else if (m === "smirk") { c.moveTo(hx - 22 * S, my + 6 * S); c.quadraticCurveTo(hx + 4 * S, my + 16 * S, hx + 27 * S, my - 7 * S); c.stroke(); }
  else { c.arc(hx, my - 14 * S, 30 * S, 0.35, Math.PI - 0.35); c.stroke(); }
  if (m === "cry") { // aliran air mata di pipi + tetes jatuh
    c.fillStyle = "rgba(140,205,255,.88)"; c.strokeStyle = "#3f8fc4"; c.lineWidth = 3 * S;
    for (const [ex, side] of [[ex0, 1], [ex1, -1]] as [number, number][]) {
      const u = (p.t * 0.04 + (side > 0 ? 0 : 0.5)) % 1, len = 62 * S + 6 * S * Math.sin(p.t * 0.3);
      c.beginPath(); c.moveTo(ex - 5 * S, eyeY + 12 * S); c.quadraticCurveTo(ex - 9 * S, eyeY + 40 * S, ex - 4 * S, eyeY + len); c.lineTo(ex + 6 * S, eyeY + len); c.quadraticCurveTo(ex + 9 * S, eyeY + 36 * S, ex + 5 * S, eyeY + 12 * S); c.closePath(); c.fill(); c.stroke();
      c.globalAlpha = 1 - u; c.beginPath(); c.arc(ex + side * -1 * S, eyeY + len + u * 50 * S, 6 * S, 0, 7); c.fill(); c.stroke(); c.globalAlpha = 1;
    }
  }
  // kumis (v11): di atas mulut, di bawah kacamata
  if (look.mustache) {
    const mc = look.mustacheColor ?? (hair === "grey" ? "#dcdce2" : hc), kind = look.mustache === true ? "thick" : look.mustache, y = my - 11 * S, X = (v: number) => hx + v * S, Y = (v: number) => y + v * S;
    c.save(); c.fillStyle = mc; c.strokeStyle = INK; c.lineWidth = 4 * S; c.lineJoin = "round"; c.lineCap = "round"; c.beginPath();
    if (kind === "thin") { c.moveTo(X(-34), Y(6)); c.quadraticCurveTo(X(-16), Y(-8), X(0), Y(-1)); c.quadraticCurveTo(X(16), Y(-8), X(34), Y(6)); c.quadraticCurveTo(X(16), Y(-1), X(0), Y(5)); c.quadraticCurveTo(X(-16), Y(-1), X(-34), Y(6)); }
    else if (kind === "handlebar") { c.moveTo(X(0), Y(-3)); c.bezierCurveTo(X(-16), Y(-12), X(-34), Y(-4), X(-46), Y(-22)); c.bezierCurveTo(X(-48), Y(-8), X(-38), Y(10), X(-18), Y(9)); c.bezierCurveTo(X(-8), Y(8), X(-3), Y(4), X(0), Y(5)); c.bezierCurveTo(X(3), Y(4), X(8), Y(8), X(18), Y(9)); c.bezierCurveTo(X(38), Y(10), X(48), Y(-8), X(46), Y(-22)); c.bezierCurveTo(X(34), Y(-4), X(16), Y(-12), X(0), Y(-3)); }
    else { c.moveTo(X(0), Y(-3)); c.bezierCurveTo(X(-14), Y(-11), X(-34), Y(-5), X(-38), Y(6)); c.bezierCurveTo(X(-30), Y(14), X(-12), Y(10), X(0), Y(4)); c.bezierCurveTo(X(12), Y(10), X(30), Y(14), X(38), Y(6)); c.bezierCurveTo(X(34), Y(-5), X(14), Y(-11), X(0), Y(-3)); }
    c.closePath(); c.fill(); c.stroke(); c.restore();
  }
  // kacamata (v11): round = gaya lama; old = orang tua (oval besar, bingkai tipis, gagang ke telinga); half = kacamata baca setengah bulan
  if (look.glasses) {
    const kind = look.glasses === true ? "round" : look.glasses;
    if (kind === "round") {
      c.lineWidth = 6 * S; c.fillStyle = "rgba(190,225,255,.28)"; for (const ex of [ex0, ex1]) { c.beginPath(); c.arc(ex, eyeY, 28 * S, 0, 7); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(ex0 + 28 * S, eyeY); c.lineTo(ex1 - 28 * S, eyeY); c.stroke();
    } else {
      c.save(); c.lineJoin = "round"; c.lineCap = "round"; c.strokeStyle = look.glassesColor ?? "#6b4a2a"; c.lineWidth = 4.5 * S; c.fillStyle = "rgba(200,230,255,.22)";
      if (kind === "old") {
        for (const ex of [ex0, ex1]) { c.beginPath(); c.ellipse(ex, eyeY + 4 * S, 33 * S, 29 * S, 0, 0, 7); c.fill(); c.stroke(); }
        c.beginPath(); c.moveTo(ex0 + 33 * S, eyeY + 1 * S); c.quadraticCurveTo(hx, eyeY - 9 * S, ex1 - 33 * S, eyeY + 1 * S); c.moveTo(ex0 - 33 * S, eyeY + 1 * S); c.lineTo(hx - R * 0.98, eyeY - 3 * S); c.moveTo(ex1 + 33 * S, eyeY + 1 * S); c.lineTo(hx + R * 0.98, eyeY - 3 * S); c.stroke();
        c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 3 * S; for (const ex of [ex0, ex1]) { c.beginPath(); c.arc(ex, eyeY + 4 * S, 22 * S, Math.PI * 1.1, Math.PI * 1.35); c.stroke(); }
      } else {
        const top = eyeY + 17 * S;
        for (const ex of [ex0, ex1]) { c.beginPath(); c.moveTo(ex - 31 * S, top); c.lineTo(ex + 31 * S, top); c.quadraticCurveTo(ex + 31 * S, top + 30 * S, ex, top + 30 * S); c.quadraticCurveTo(ex - 31 * S, top + 30 * S, ex - 31 * S, top); c.closePath(); c.fill(); c.stroke(); }
        c.beginPath(); c.moveTo(ex0 + 31 * S, top + 2 * S); c.quadraticCurveTo(hx, top - 8 * S, ex1 - 31 * S, top + 2 * S); c.moveTo(ex0 - 31 * S, top + 2 * S); c.lineTo(hx - R * 0.98, top - 12 * S); c.moveTo(ex1 + 31 * S, top + 2 * S); c.lineTo(hx + R * 0.98, top - 12 * S); c.stroke();
      }
      c.restore();
    }
  }
  if (elder) { c.lineWidth = 3.5 * S; c.strokeStyle = "rgba(60,30,10,.45)"; for (const s of [-1, 1]) for (const k of [0, 1]) { c.beginPath(); c.moveTo(hx + s * R * 0.6, eyeY + (2 + k * 9) * S); c.lineTo(hx + s * R * 0.68, eyeY + (5 + k * 11) * S); c.stroke(); } c.strokeStyle = INK; }
  if (look.headset) { const hc2 = look.headset; c.lineCap = "round"; c.strokeStyle = INK; c.lineWidth = 15 * S; c.beginPath(); c.arc(hx, hy - 0.04 * R, 1.12 * R, Math.PI * 1.03, Math.PI * 1.97); c.stroke(); c.strokeStyle = hc2; c.lineWidth = 7 * S; c.beginPath(); c.arc(hx, hy - 0.04 * R, 1.12 * R, Math.PI * 1.03, Math.PI * 1.97); c.stroke(); for (const s of [-1, 1]) { c.fillStyle = hc2; ol(6); c.beginPath(); c.roundRect(hx + s * 1.12 * R - 14 * S, hy - 0.04 * R - 8 * S, 28 * S, 44 * S, 10 * S); c.fill(); c.stroke(); } }
  // keringat: tetesan meluncur di wajah + tetesan terlempar
  const sw = p.sweat ?? 0;
  if (sw > 0) {
    c.fillStyle = "#9bdcff"; c.strokeStyle = "#3f8fc4"; c.lineWidth = 3 * S;
    for (let k = 0; k < 3; k++) {
      const u = ((p.t * 0.035 + k / 3) % 1), x = hx + R * (0.7 + 0.1 * k) * (k % 2 ? -1 : 1), y = hy - R * 0.6 + u * R * 1.4, r = (1 - u * 0.5) * 11 * S * sw;
      c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r, y, x, y + r * 0.6); c.quadraticCurveTo(x - r, y, x, y - r * 1.6); c.fill(); c.stroke();
    }
    if (sw > 0.6) for (let k = 0; k < 2; k++) { const u = ((p.t * 0.06 + k * 0.5) % 1), dir = k ? -1 : 1, x = hx + dir * (R + u * 70 * S), y = hy - R * 0.5 - Math.sin(u * Math.PI) * 40 * S + u * u * 60 * S; c.globalAlpha = 1 - u; c.beginPath(); c.arc(x, y, 6 * S, 0, 7); c.fill(); c.globalAlpha = 1; }
  }
  // lengan terangkat (tangan di kepala / angkat tangan) — di depan kepala
  for (const a of arms) if (a.layer === 2) drawArm(a);
  c.restore();
  if (p.rim) rimGlow(c, W, H, p.rim, S);
}
