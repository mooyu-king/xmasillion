export const SCENE_WIDTH = 320;
export const SCENE_HEIGHT = 180;
const santaFlightDuration = 18000;

const sky = ["#101b35", "#142441", "#192c4a", "#203452", "#293e59"];
const snow = ["#c9d7e8", "#a0b4d4", "#758fb5"];
const pine = ["#255c58", "#163944", "#45877d"];
const warm = ["#ffe6a1", "#ffbb65", "#e98254"];
const lamps = [48, 83, 121, 157, 195, 227, 267];
const villaPalettes = [
  { wall: "#936c70", edge: "#6e5164", trim: "#c4a3a1", roof: "#523e59" },
  { wall: "#668384", edge: "#466575", trim: "#abc1b7", roof: "#3a5369" },
  { wall: "#a2887e", edge: "#7d6877", trim: "#d1b8a3", roof: "#60485e" }
];
const villas = [
  [30, 135, 0], [65, 134, 1], [100, 132, 2], [135, 134, 0],
  [170, 132, 1], [205, 134, 2], [240, 136, 0]
];

function rand(index) {
  const value = Math.sin(index * 127.1 + 9.2) * 43758.5453;
  return value - Math.floor(value);
}

export function drawScene(rect, { progress = 0, score = 0, maxScore = 700, frame = 0, boardingElapsed } = {}) {
  const box = (x, y, w, h, color, opacity = 1) => rect(Math.round(x), Math.round(y), w, h, color, opacity);

  function mountain(center, base, half, height, color, edge) {
    for (let row = 0; row <= height; row++) {
      const width = Math.floor((row / height) * half);
      box(center - width, base - height + row, 2 * width + 1, 1, color);
      if (row < height * 0.34) box(center - width, base - height + row, width + 1, 1, edge);
    }
  }

  function tree(x, y, h, near = false) {
    const color = near ? pine[0] : "#294958";
    box(x - 1, y - 5, 3, 6, "#555367");
    for (let i = 0; i < h; i++) {
      const width = Math.floor(i * 0.36) + (i > h * 0.6 ? 1 : 0);
      box(x - width, y - h + i, width * 2 + 1, 1, color);
      if (i % 5 === 2) box(x - width, y - h + i, Math.max(1, width + 1), 1, near ? pine[2] : "#416273");
      if (near && i % 7 === 0 && width > 2) box(x - width, y - h + i + 1, width, 1, snow[1]);
    }
  }

  function villa(x, y, style, lit) {
    const { wall, edge, trim, roof } = villaPalettes[style];
    const top = y - 23;
    const entry = style === 1 ? 21 : 16;
    const chimney = style === 2 ? 6 : 25;
    const draw = (dx, dy, w, h, color) => box(x + dx, top + dy, w, h, color);

    function window(dx, dy, width, height) {
      draw(dx - 1, dy - 1, width + 2, height + 2, edge);
      draw(dx, dy, width, height, lit ? warm[1] : "#364a67");
      draw(dx, dy + 1, width - 1, height - 2, lit ? warm[0] : "#607791");
      draw(dx + Math.floor(width / 2), dy, 1, height, edge);
      if (height > 4) draw(dx, dy + 2, width, 1, edge);
      draw(dx - 1, dy + height, width + 2, 1, "#dae3e8");
    }

    function gable(center, roofTop, height, halfWidth, ridgeWidth) {
      for (let row = 0; row < height; row++) {
        const span = ridgeWidth + Math.floor((halfWidth - ridgeWidth) * row / (height - 1));
        draw(center - span, roofTop + row, span * 2 + 1, 1, roof);
        draw(center - span, roofTop + row, Math.min(3, span + 1), 1, "#edf2f4");
        draw(center + span - 1, roofTop + row, 2, 1, snow[1]);
        if (row % 3 === 2 && span > 5) draw(center - span + 3, roofTop + row, span - 2, 1, edge);
      }
    }

    draw(0, 22, 35, 2, snow[2]);
    draw(2, 0, 31, 23, wall);
    draw(2, 1, 2, 21, trim);
    draw(29, 1, 4, 22, edge);
    draw(4, 10, 25, 1, trim);
    draw(4, 12, 25, 1, edge);
    draw(4, 21, 25, 1, edge);
    draw(chimney, -16, 4, 10, edge);
    draw(chimney - 1, -17, 6, 2, "#e7edf1");
    draw(chimney, -13, 4, 1, trim);
    gable(17, -12 - style, 14 + style, 17, style === 1 ? 6 : 1);
    draw(0, 1, 35, 1, "#e5edf1");
    draw(2, 2, 31, 1, edge);

    if (style === 2) {
      gable(17, -9, 8, 7, 1);
      draw(12, -3, 11, 5, trim);
      window(15, -4, 4, 4);
    }
    window(7, 5, 5, 4);
    window(21, 5, 5, 4);
    window(7, 15, 5, 5);
    if (style !== 1) window(24, 15, 4, 5);

    draw(entry - 1, 14, 7, 9, edge);
    draw(entry, 15, 5, 8, style === 1 ? "#2e5856" : "#57364b");
    draw(entry + 3, 19, 1, 1, warm[1]);
    draw(entry - 3, 13, 11, 1, "#e5edf1");
    draw(entry - 3, 14, 1, 8, trim);
    draw(entry + 7, 14, 1, 8, trim);
    draw(entry - 2, 22, 9, 1, "#e9eef0");
    draw(entry - 3, 23, 11, 1, snow[1]);
    draw(entry - 4, 24, 13, 1, "#e4ebef");
    draw(entry + 1, 16, 3, 2, "#62937b");
    draw(entry + 2, 17, 1, 1, "#d97a7b");
    draw(entry - 5, 21, 2, 2, "#446351");
    draw(entry + 9, 21, 2, 2, "#446351");
    if (lit) draw(entry - 1, 25, 7, 1, "#d6cbd1");
  }

  function santaOnReindeer(x, y, opacity = 1) {
    const draw = (dx, dy, w, h, color) => box(x + dx, y + dy, w, h, color, opacity);
    const outline = "#32243c";
    const farCoat = "#815366";
    const coat = "#ba7e65";
    const gold = "#ecbe82";
    const antler = "#e7c298";
    const red = "#d64d5b";
    const redShade = "#8b314c";
    const fur = "#fff0df";
    const leather = "#392c40";
    const stride = [0, 2, 0, -2][Math.floor(frame / 4) % 4];

    function leg(dx, swing, color) {
      draw(dx, 4, 3, 6, color);
      draw(dx + swing, 9, 3, 3, color);
      draw(dx + swing, 12, 3, 2, leather);
    }

    leg(12, -stride, farCoat);
    leg(27, stride, farCoat);
    draw(1, -3, 9, 3, outline);
    draw(2, -3, 6, 2, gold);
    draw(8, -4, 22, 11, outline);
    draw(10, -4, 17, 10, coat);
    draw(11, -5, 14, 2, gold);
    draw(11, 4, 15, 2, farCoat);
    draw(27, -10, 8, 15, outline);
    draw(29, -11, 6, 14, coat);
    draw(31, -9, 3, 13, gold);
    leg(9, stride, coat);
    leg(25, -stride, coat);

    // The deer’s branched antlers and pale muzzle read at the smallest viewport.
    draw(31, -23, 2, 11, antler);
    draw(36, -23, 2, 11, antler);
    draw(27, -23, 5, 2, antler);
    draw(27, -26, 2, 4, antler);
    draw(32, -27, 2, 6, antler);
    draw(37, -24, 5, 2, antler);
    draw(41, -28, 2, 6, antler);
    draw(38, -27, 2, 4, antler);
    draw(28, -15, 6, 3, coat);
    draw(27, -17, 4, 2, farCoat);
    draw(33, -15, 8, 8, outline);
    draw(34, -15, 7, 7, coat);
    draw(39, -12, 6, 5, outline);
    draw(39, -12, 6, 3, "#e8bd9e");
    draw(44, -12, 2, 2, "#ef7773");
    draw(37, -13, 2, 2, "#211f31");
    draw(37, -13, 1, 1, fur);
    draw(31, -7, 3, 6, redShade);
    draw(32, -3, 2, 2, "#f4cd7e");

    // Santa sits side-on with his boots on either side of the saddle.
    draw(11, -6, 14, 4, "#435966");
    draw(12, -3, 11, 2, "#e6b36d");
    draw(13, -11, 10, 11, redShade);
    draw(14, -14, 9, 10, red);
    draw(13, -7, 11, 2, fur);
    draw(17, -5, 5, 8, redShade);
    draw(17, 1, 7, 3, leather);
    draw(19, -8, 10, 2, leather);
    draw(21, -11, 6, 4, red);
    draw(26, -11, 2, 3, fur);
    draw(28, -10, 3, 2, leather);
    draw(31, -8, 6, 1, leather);
    draw(37, -9, 5, 1, leather);
    draw(18, -7, 2, 2, "#e6b36d");
    draw(15, -20, 9, 8, "#f2bb9d");
    draw(15, -16, 3, 5, fur);
    draw(17, -14, 8, 4, fur);
    draw(18, -12, 5, 2, "#e7d9dc");
    draw(21, -18, 1, 1, leather);
    draw(23, -16, 2, 1, "#c28383");
    draw(14, -24, 10, 5, red);
    draw(12, -25, 8, 3, red);
    draw(11, -24, 3, 5, redShade);
    draw(10, -21, 3, 3, fur);
    draw(14, -20, 11, 2, fur);
  }

  function lantern(x, y, lit) {
    box(x, y - 10, 1, 10, "#1e304a");
    box(x - 2, y - 13, 5, 1, "#142841");
    box(x - 1, y - 12, 3, 4, lit ? warm[0] : "#647894");
    if (lit) {
      box(x - 2, y - 11, 1, 2, warm[1]);
      box(x + 2, y - 11, 1, 2, warm[1]);
      box(x - 2, y + 1, 5, 1, "#e2cba2");
    }
  }

  function train(x, y) {
    box(x - 34, y + 2, 53, 2, "#263950");
    box(x - 31, y - 9, 27, 11, "#274f57");
    box(x - 33, y - 11, 31, 3, "#9fb8c6");
    box(x - 34, y - 12, 33, 1, "#e0ebef");
    box(x - 31, y - 1, 26, 1, "#cd9b77");
    for (let i = 0; i < 3; i++) {
      box(x - 28 + i * 7, y - 7, 5, 4, warm[0]);
      box(x - 26 + i * 7, y - 7, 1, 4, "#985341");
    }
    box(x - 4, y - 3, 4, 2, "#252d41");
    box(x, y - 10, 16, 12, "#a84248");
    box(x + 1, y - 9, 13, 3, "#d36c63");
    box(x + 1, y - 3, 16, 1, "#e1a46d");
    box(x + 2, y - 16, 7, 7, "#752e42");
    box(x + 1, y - 16, 9, 2, "#e9d3c8");
    box(x + 4, y - 13, 4, 4, warm[0]);
    box(x + 13, y - 14, 3, 5, "#253c53");
    box(x + 12, y - 15, 5, 2, "#d7e4e9");
    box(x + 16, y - 5, 3, 3, warm[0]);
    for (const wheel of [-27, -11, 3, 12]) {
      box(x + wheel, y + 1, 5, 4, "#17263b");
      box(x + wheel + 2, y + 2, 1, 2, "#af7067");
    }
    for (let p = 0; p < 5; p++) {
      const drift = (p * 6 + Math.floor(frame / 3)) % 26;
      const size = drift < 8 ? 2 : 3;
      box(x + 12 - drift, y - 19 - Math.floor(drift / 3), size, 2, p % 2 ? "#718298" : "#a1aec0");
    }
  }

  for (let index = 0; index < sky.length; index++) box(0, index * 36, 320, 36, sky[index]);
  for (let index = 0; index < 77; index++) {
    const x = 3 + Math.floor(rand(index * 2) * 314);
    const y = 4 + Math.floor(rand(index * 2 + 1) * 77);
    const bright = index % 13 === 0;
    box(x, y, 1, 1, bright ? "#f7e3b9" : "#7795ad");
    if (bright) {
      box(x - 1, y, 3, 1, "#e0cfae");
      box(x, y - 1, 1, 3, "#e0cfae");
    }
  }

  for (let x = 16; x < 307; x++) {
    const y = 34 + Math.floor(12 * Math.sin(x / 42) + 0.055 * x);
    const thickness = 2 + Math.floor(Math.sin(x / 21) ** 2 * 9);
    box(x, y, 1, thickness, "#224b5c");
    box(x, y + 2, 1, Math.max(1, thickness - 4), "#2f6572");
    if (x % 8 === 0) box(x, y + 2, 1, 1, "#54a58c");
  }

  for (let row = -12; row <= 12; row++) {
    const width = Math.floor(Math.sqrt(152 - row * row));
    box(259 - width, 33 + row, 2 * width + 1, 1, row < 3 ? "#fff1cd" : "#f0d7a7");
  }
  box(254, 29, 4, 2, "#e8d0a7");
  box(261, 37, 5, 2, "#e1c7a0");

  mountain(23, 110, 72, 55, "#3c5371", "#667d99");
  mountain(93, 109, 79, 64, "#41587b", "#7389a7");
  mountain(154, 107, 54, 43, "#344c6d", "#607c99");
  mountain(218, 111, 72, 61, "#3a5577", "#7891ae");
  mountain(284, 111, 51, 45, "#364c68", "#637d9a");
  box(0, 108, 320, 72, snow[1]);
  for (let x = 0; x < 320; x++) {
    const h = 4 + Math.floor(5 * Math.sin(x / 36));
    box(x, 109 + h, 1, 22, snow[0]);
    const drift = 3 + Math.floor(3 * Math.sin(x / 16));
    box(x, 130 + drift, 1, 1, snow[2]);
  }
  for (let i = 0; i < 29; i++) {
    const x = i * 12 - 6;
    const y = 115 + Math.floor(rand(i + 170) * 7);
    tree(x, y, 9 + Math.floor(rand(i + 140) * 20));
  }

  const count = Math.ceil(score * villas.length / maxScore);
  for (const [index, [x, y, style]] of villas.entries()) villa(x, y, style, index < count);

  for (const [x, y, h] of [[9, 149, 34], [21, 140, 26], [281, 147, 33], [302, 150, 45], [315, 141, 29]]) tree(x, y, h, true);
  tree(287, 133, 34, true);
  box(286, 97, 3, 2, warm[0]);
  box(287, 96, 1, 4, warm[0]);
  for (let i = 0; i < 11; i++) {
    const y = 106 + i * 2;
    const x = 287 + Math.round(Math.sin(i * 2) * (2 + i * 0.65));
    box(x, y, 2, 1, i % 3 === 0 ? "#e58684" : warm[i % 3]);
  }
  box(0, 148, 320, 17, "#a8bad1");
  box(0, 166, 320, 14, "#d0ddeb");
  for (let x = 0; x < 320; x += 9) box(x, 156, 4, 10, "#74839f");
  box(0, 157, 320, 2, "#43536f");
  box(0, 163, 320, 2, "#43536f");
  box(0, 157, 320, 1, "#dae5ee");
  box(0, 163, 320, 1, "#c4d4ea");
  for (const [index, x] of lamps.entries()) lantern(x, 152, index < count || x === 48);
  const journey = Math.max(0, Math.min(1, progress));
  train(44 + 235 * journey, 155);
  if (boardingElapsed === undefined) {
    santaOnReindeer(69 + 145 * journey, 81 - 6 * Math.sin(journey * Math.PI) + Math.sin(frame / 8) * 2);
  } else {
    // Start beneath the moon and fade at either end of the right-hand flight path.
    const flight = (Math.max(0, boardingElapsed) / santaFlightDuration + 0.28) % 1;
    const opacity = Math.min(1, flight / 0.15, (1 - flight) / 0.15);
    santaOnReindeer(213 + 59 * flight, 78 - 3 * Math.sin(flight * 2 * Math.PI), opacity);
  }

  for (let index = 0; index < 58; index++) {
    const x = (Math.floor(rand(index + 300) * 320) + Math.floor(frame / (2 + index % 4))) % 320;
    const y = (Math.floor(rand(index + 420) * 175) + Math.floor(frame / (1 + index % 4))) % 178;
    const bright = index % 10 === 0;
    box(x, y, bright ? 2 : 1, bright ? 2 : 1, bright ? "#f2f3ef" : "#98b5cc");
  }
}
