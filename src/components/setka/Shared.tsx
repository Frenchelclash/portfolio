import { setkaPreview as copy } from "@/lib/content";
import { RevealAt, Track, translate } from "./Track";

const art = "/setka/first";
export const ink = "#141414";
export const paper = "#f4f4f1";
export const green = "#90cc82";
export const pink = "#ff9ae6";
export const blue = "#66b4d8";
export const red = "#f6522c";
export const yellow = "#eebf4d";
const colors = [blue, red, green, blue, pink, yellow, pink];
export const caps = { textTransform: "uppercase" } as const;

export function PixelButton({ x, y, label, fill }: { x: number; y: number; label: string; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={fill} d="M1 0H168V2H175V12H183V21H191V40H24V38H17V28H9V19H1ZM183 2H191V12H183Z" />
      <text x="86" y="24" textAnchor="middle" fontSize="12" fill={ink} style={caps}>{label}</text>
      <path d="M146 24l9-9m-6 0h6v6" fill="none" stroke={ink} />
    </g>
  );
}

export function Header({ links, positions, hovers, logoAt, action, top = 0 }: {
  links: string[];
  positions: number[];
  hovers: ([number, number] | null)[];
  logoAt: number;
  action?: React.ReactNode;
  top?: number;
}) {
  const chips = [[-65,12],[-42,-14],[-18,19],[8,-16],[32,15],[62,-11],[78,8],[-80,-8],[20,-17],[-28,-15]];
  return (
    <g fontSize="12" style={caps} transform={`translate(0 ${top})`}>
      <rect y={-top} width="1440" height={74 + top} fill={paper} />
      <g transform="translate(126 32)">
        <Track frames={[
          [logoAt, { opacity: 0, transform: "scale(.45)" }],
          [logoAt + .22, { opacity: 1, transform: "scale(1)" }],
          [logoAt + .75, { opacity: 1, transform: "scale(1)" }],
          [logoAt + .96, { opacity: 0, transform: "scale(.45)" }],
        ]}>
          {chips.map(([x, y], i) => <rect key={x} x={x} y={y} width="6" height="6" fill={colors[i % 6]} />)}
        </Track>
      </g>
      <image href={`${art}/logo.svg`} x="57" y="15" width="138" height="34" />
      {links.map((item, i) => {
        const x = positions[i];
        const hover = hovers[i];
        return (
          <g key={item}>
            {hover && <Track frames={[[hover[0], { opacity: 0 }], [hover[0] + .12, { opacity: 1 }],
              [hover[1], { opacity: 1 }], [hover[1] + .12, { opacity: 0 }]]}>
              <rect x={x - 16} y="29" width="6" height="6" fill={blue} />
            </Track>}
            <text x={x} y="36">{item}</text>
          </g>
        );
      })}
      {action}
    </g>
  );
}

export function Lines({ lines, x = 0, y, gap = 24 }: { lines: string[]; x?: number; y: number; gap?: number }) {
  return lines.map((line, i) => <text key={i} x={x} y={y + i * gap}>{line}</text>);
}

// Fixed line breaks in the virtual desktop viewport, independent of player width.
export function wrap(text: string, length: number) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const i = lines.length - 1;
    if (lines[i].length + word.length + 1 > length) lines.push(word);
    else lines[i] += (lines[i] ? " " : "") + word;
  }
  return lines;
}

export function Registration({ y, at, submit = copy.submit, note }: {
  y: number;
  at: number;
  submit?: string;
  note?: string;
}) {
  return (
    <g transform={`translate(0 ${y})`}>
      <RevealAt at={at}>
        <image href={`${art}/registration.svg`} x="57" y="55" width="510" height="58" />
      </RevealAt>
      <RevealAt at={at + .28}>
        <g transform="translate(57 152)" fontSize="14">
          {copy.fields.map((field, i) => (
            <g key={field} transform={`translate(0 ${i * 74})`}>
              <rect width="646" height="58" fill="white" />
              <text x="20" y="34" fill="#62645e">{field}</text>
            </g>
          ))}
          <rect x="678" width="648" height="184" fill="white" />
          <text x="698" y="34" fill="#62645e">{copy.why}</text>
          {note && <text x="698" y="56" fill="#62645e">{note}</text>}
          {copy.agreements.map((label, i) => (
            <g key={label} transform={`translate(678 ${216 + i * 36})`}>
              <rect width="24" height="24" fill="white" />
              <text x="40" y="17">{label}</text>
            </g>
          ))}
          <path fill={pink} d="M678 346h626v8h12v10h10v22H702v-8h-12v-10h-12Z" />
          <text x="1002" y="371" textAnchor="middle" style={caps}>{submit}</text>
        </g>
      </RevealAt>
    </g>
  );
}

// Stay at each target through the scroll. Only the gap between stops is travel time.
export type PointerStop = [arrival: number, departure: number, x: number, y: number];

export function Cursor({ pointer, clicks }: { pointer: PointerStop[]; clicks: number[] }) {
  return (
    <g className="motion-reduce:hidden" pointerEvents="none" aria-hidden="true">
      <Track frames={pointer.flatMap(([arrival, departure, x, y]): [number, Keyframe][] => [
        [arrival, translate(x, y)],
        [departure, { ...translate(x, y), easing: "cubic-bezier(.25,.12,.42,1)" }],
      ])}>
        <Track frames={clicks.flatMap((at): [number, Keyframe][] => [
          [at - .1, { transform: "scale(1)" }],
          [at, { transform: "scale(.78)" }],
          [at + .14, { transform: "scale(1)" }],
        ])}>
          <path transform="scale(.66)" d="M0 0L2 36L11 27L19 43L27 39L19 23L33 22Z"
            fill={ink} stroke="white" strokeWidth="3" strokeLinejoin="round" />
        </Track>
      </Track>
    </g>
  );
}

export function PartnerLogos({ y, at, speed, slideAt = at + .7 }: {
  y: number; at: number; speed: number; slideAt?: number;
}) {
  const art = "/setka/second";
  const main = ["fa347", "057da", "3060f", "088f8", "b2e74", "8df87"];
  const carousel = ["71283", "a3807", "ba108", "c722b", "5b934", "a08d1", "1ba51", "1d1ea", "a4256", "03258", "93014"];
  return (
    <g transform={`translate(0 ${y})`}>
      <RevealAt at={at}>
        <rect x="64" y="0" width="1312" height="420" fill="white" />
        {main.map((file, i) => (
          <image key={file} href={`${art}/${file}.webp`} x={125 + (i % 3) * 430}
            y={44 + Math.floor(i / 3) * 186} width="330" height="142" />
        ))}
      </RevealAt>
      <g transform="translate(0 472)">
        <rect width="1440" height="152" fill="white" />
        <Track frames={[[slideAt, { ...translate(0, 0), easing: "linear" }], [slideAt + 5, translate(-speed * 5, 0)]]}>
          {carousel.map((file, i) => (
            <image key={file} href={`${art}/${file}.webp`} x={i * 242 + 20} y="25" width="202" height="102" />
          ))}
        </Track>
      </g>
    </g>
  );
}
