import type { GarmentKind } from "@/data/products";

const SHORT_SLEEVE = "M76 34 L50 44 L18 92 L42 108 L54 88 L54 206 Q100 214 146 206 L146 88 L158 108 L182 92 L150 44 L124 34 Q100 52 76 34 Z";
const LONG_SLEEVE = "M78 34 L52 44 L20 148 L42 156 L56 96 L54 204 L146 204 L144 96 L158 156 L180 148 L148 44 L122 34 Q100 48 78 34 Z";

const dots = (points: number[][]) => points.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#183d35" stroke="none" />);

// Tailor's flat sketches: cloth outline, solid construction lines, dashed stitching.
const flats: Record<GarmentKind, { cloth: string; lines: string; stitches?: string; dots?: number[][] }> = {
  shirt: {
    cloth: SHORT_SLEEVE,
    lines: "M76 34 L84 60 L100 45 L116 60 L124 34 M100 45 V210 M113 90 h22 v20 l-11 6 l-11 -6 Z M54 88 L56 62 M146 88 L144 62",
    stitches: "M23 88 L46 103 M177 88 L154 103 M56 200 Q100 208 144 200",
    dots: [[100, 70], [100, 98], [100, 126], [100, 154], [100, 182]],
  },
  polo: {
    cloth: SHORT_SLEEVE,
    lines: "M76 34 L86 58 L100 46 L114 58 L124 34 M93 53 V96 H107 V53 M54 88 L56 62 M146 88 L144 62 M24 84 L47 100 M176 84 L153 100",
    stitches: "M54 198 Q100 206 146 198",
    dots: [[100, 66], [100, 84]],
  },
  kurta: {
    cloth: "M80 32 L52 42 L18 150 L40 158 L56 98 L48 230 L152 230 L144 98 L160 158 L182 150 L148 42 L120 32 Q100 44 80 32 Z",
    lines: "M80 32 L82 42 Q100 54 118 42 L120 32 M94 49 V114 H106 V49 M56 98 L58 66 M144 98 L142 66 M49 214 H151 M49 222 H151 M22 138 L44 146 M178 138 L156 146",
    stitches: "M56 174 L53 212 M144 174 L147 212",
    dots: [[100, 64], [100, 80], [100, 96]],
  },
  chef: {
    cloth: LONG_SLEEVE,
    lines: "M80 34 L82 46 Q100 56 118 46 L120 34 M118 46 L128 78 V204 M56 96 L58 66 M144 96 L142 66 M25 132 L45.5 139.5 M175 132 L154.5 139.5",
    stitches: "M123 80 V200 M56 197 H144",
    dots: [[82, 80], [82, 106], [82, 132], [82, 158], [116, 80], [116, 106], [116, 132], [116, 158]],
  },
  tunic: {
    cloth: "M78 34 L50 44 L22 94 L46 108 L56 90 L50 212 L150 212 L144 90 L154 108 L178 94 L150 44 L122 34 L100 72 Z",
    lines: "M78 34 L70 38 L100 86 L130 38 L122 34 M100 86 V212 M60 150 H90 V184 H60 Z M110 150 H140 V184 H110 Z M56 90 L58 64 M144 90 L142 64",
    stitches: "M27 90 L50 103 M173 90 L150 103 M60 157 H90 M110 157 H140 M51 205 H149",
  },
  coat: {
    cloth: "M80 32 L52 42 L18 150 L40 158 L56 98 L50 230 L150 230 L144 98 L160 158 L182 150 L148 42 L120 32 L100 104 Z",
    lines: "M80 32 L66 52 L76 60 L70 66 L100 116 L130 66 L124 60 L134 52 L120 32 M100 104 V230 M60 158 H88 V194 H60 Z M112 158 H140 V194 H112 Z M118 92 H136 V112 H118 Z M56 98 L58 66 M144 98 L142 66",
    stitches: "M22 142 L44 150 M178 142 L156 150 M51 223 H149 M60 165 H88 M112 165 H140",
    dots: [[106, 128], [106, 152], [106, 176]],
  },
  apron: {
    cloth: "M72 58 H128 L132 102 Q142 116 164 120 V222 H36 V120 Q58 116 68 102 Z",
    lines: "M74 58 C74 28 90 22 100 22 C110 22 126 28 126 58 M36 122 L14 134 M164 122 L186 134 M64 150 H136 V188 H64 Z M100 150 V188",
    stitches: "M76 65 H124 M42 215 H158 M64 157 H136",
  },
  costume: {
    cloth: "M76 34 L52 44 L34 86 L54 96 L63 80 L66 108 L24 220 Q100 240 176 220 L134 108 L137 80 L146 96 L166 86 L148 44 L124 34 Q100 72 76 34 Z",
    lines: "M66 108 H134 M65 116 H135 M29 206 Q100 226 171 206 M82 116 L62 214 M100 116 V217 M118 116 L138 214 M63 80 L64 62 M137 80 L136 62",
    stitches: "M39 81 L58 90 M161 81 L142 90 M27 213 Q100 233 173 213 M80 42 Q100 78 120 42",
  },
};

export function Garment({ kind, className }: { kind: GarmentKind; className?: string }) {
  const flat = flats[kind];
  return (
    <svg viewBox="0 -4 200 248" className={className} fill="none" stroke="#183d35" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M100 44 V22 C100 15 108 15 108 8 A8 8 0 1 0 92 8" stroke="currentColor" strokeWidth="2.4" />
      <path d={flat.cloth} fill="currentColor" />
      <path d={flat.lines} />
      {flat.stitches && <path d={flat.stitches} strokeDasharray="4 3.5" strokeWidth="1.2" />}
      {flat.dots && dots(flat.dots)}
    </svg>
  );
}
