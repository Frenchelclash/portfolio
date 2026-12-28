import { memo } from "react";
import { squares, stagger } from "./resultsSquares";
import { setkaResults as copy } from "@/lib/content";
import {
  Cursor, Header, Lines, PartnerLogos, type PointerStop,
  blue, caps, green, ink, paper, pink, red, wrap,
} from "./Shared";
import { RevealAt, Track, translate } from "./Track";

const art = "/setka/third";
const yellow = "#eebf4d";
const grey = "#62645e";
const palette: Record<string, string> = { pink, blue, red, green, yellow };
const easeOut = "cubic-bezier(.22,1,.36,1)";
const lift = "cubic-bezier(.22,1.42,.36,1)";
type Cue = [number, Keyframe];

function Heading({ name, y }: { name: "numbers" | "gallery" | "feedback" | "projects"; y: number }) {
  return <image href={`${art}/${name}.svg`} aria-label={copy[name]} x="48" y={y} width="640" height="48" />;
}

function Hero() {
  return (
    <g>
      <RevealAt at={0}>
        <image href={`${art}/headline.svg`} aria-label={copy.headline.join(" ")} x="48" y="133" width="720" height="166" />
        <image href={`${art}/hero.webp`} x="611" y="310" width="781" height="493" preserveAspectRatio="xMidYMid slice" />
      </RevealAt>
      <RevealAt at={.08}>
        <rect fill="white" x="48" y="338" width="539" height="114" />
        <g fontSize="18" fontWeight="600"><Lines x={66} y={375} gap={26} lines={wrap(copy.intro, 46)} /></g>
      </RevealAt>
      <RevealAt at={.16}>
        <rect fill="white" x="48" y="467" width="539" height="100" />
        <g fontSize="24" fontWeight="bold" fill={blue}><Lines x={66} y={509} gap={32} lines={wrap(copy.message, 34)} /></g>
      </RevealAt>
      {squares.map(({ x, y, w, h, color, hover }, i) => {
        const at = .61 + stagger[i] * .055;
        const frames: Cue[] = [
          [at, { opacity: 0, transform: "translateY(24px) scale(.94)", easing: lift }],
          [at + .5, { opacity: 1, transform: "translateY(0) scale(1)" }],
        ];
        if (hover) {
          const [enter, leave] = hover;
          frames.push([enter, { ...translate(0, 0), easing: lift }], [enter + .35, translate(0, -12)],
            [leave, { ...translate(0, -12), easing: lift }], [leave + .35, translate(0, 0)]);
        }
        return (
          <g key={i} transform={`translate(${x + w / 2} ${y + h / 2})`}>
            <Track frames={frames}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={color} /></Track>
          </g>
        );
      })}
    </g>
  );
}

function Numbers() {
  return (
    <g>
      <RevealAt at={4.91}><Heading name="numbers" y={886} /></RevealAt>
      {copy.stats.map(({ value, label, color }, i) => {
        const col = i < 4 ? i : i - 3;
        return (
          <RevealAt key={value} at={(i < 4 ? 5.06 : 5.42) + col * .08}>
            <g transform={`translate(${48 + col * 342} ${i < 4 ? 958 : 1111})`}>
              <rect width="318" height="129" fill="white" />
              <image href={`${art}/number-${color}.svg`} aria-label={value} x="15" y="9" width="260" height="54" />
              <Lines lines={wrap(label, 34)} x={15} y={91} gap={21} />
            </g>
          </RevealAt>
        );
      })}
    </g>
  );
}

type Slideshow = { clicks: number[]; hover: [number, number] };

function Arrows({ width, hover: [enter, leave] }: { width: number; hover: Slideshow["hover"] }) {
  return (
    <g>
      <rect width="32" height="32" fill={grey} />
      <image href={`${art}/arrow-left.svg`} x="4" y="4" width="24" height="24" />
      <g transform={`translate(${width - 32} 0)`}>
        <Track frames={[
          [enter, { fill: grey }], [enter, { fill: ink }], [leave, { fill: ink }], [leave, { fill: grey }],
        ]}>
          <rect width="32" height="32" />
        </Track>
        <image href={`${art}/arrow-right.svg`} x="4" y="4" width="24" height="24" />
      </g>
    </g>
  );
}

function slideFrames(clicks: number[], offsets: number[]) {
  return clicks.flatMap((at, i): Cue[] => [
    [at, { ...translate(-offsets[i], 0), easing: "cubic-bezier(.22, .6, .3, 1)" }],
    [at + .52, translate(-offsets[i + 1], 0)],
  ]);
}

const gallery: Slideshow = { clicks: [9.7, 10.86, 12.04], hover: [9.19, 12.99] };

function Gallery() {
  // The loop starts with the last photo peeking in from the left. Snap to
  // each centre, including the shorter distance to the portrait slide.
  const photos = [16, 1, 2, 3, 4, 5];
  const offsets = [0, 670.5, 1341, 1830.25];
  return (
    <g transform="translate(0 1318)">
      <RevealAt at={5.6}><Heading name="gallery" y={0} /></RevealAt>
      <RevealAt at={5.72}>
        <Track frames={slideFrames(gallery.clicks, offsets)}>
          {photos.map((number, i) => (
            <image key={number} href={`${art}/gallery-${number}.webp`} y="87" height="435"
              x={-276.75 + i * 670.5 - (number === 5 ? 362.5 : 0)} width={number === 4 ? 290 : 652.5} />
          ))}
        </Track>
      </RevealAt>
      <RevealAt at={7.92}>
        <g transform="translate(332 557)"><Arrows width={95} hover={gallery.hover} /></g>
        <g transform="translate(798 546)">
          <path fill={blue} transform="scale(.812)" d="M49 64H25V56H17V40H1V8H9V0H334V2H349V10H357V2H365V10H373V18H365V26H373V34H381V58H373V66H49ZM381 10H373V2H381Z" />
          <text x="155" y="32" textAnchor="middle" style={caps}>{copy.album}</text>
        </g>
      </RevealAt>
    </g>
  );
}

function Reviews() {
  return (
    <g transform="translate(0 2000)">
      <RevealAt at={13.38}><Heading name="feedback" y={0} /></RevealAt>
      {copy.reviews.map(({ name, role, quote }, i) => (
        <RevealAt key={name} at={13.62 + (i % 3) * .08 + Math.floor(i / 3) * .39}>
          <g transform={`translate(${48 + (i % 3) * 452} ${87 + Math.floor(i / 3) * 212})`}>
            <rect width="440" height="200" fill="white" />
            <rect x="24" y="24" width="42" height="42" fill={[red, yellow, green, pink, blue, grey][i]} />
            <text x="78" y="41" fontSize="18" fontWeight="bold">{name}</text>
            <text x="78" y="62" fontSize="12" style={caps} fill={grey}>{role}</text>
            <Lines lines={wrap(quote, 46)} x={24} y={99} gap={21} />
          </g>
        </RevealAt>
      ))}
    </g>
  );
}

type LabAction = Slideshow & { index: number; enter: number; open: number; close: number; exit: number };

const actions: LabAction[] = [
  { index: 0, enter: 18.47, open: 19.08, hover: [19.97, 22.42], clicks: [20.34, 21.56], close: 23.32, exit: 24.09 },
  { index: 5, enter: 25.23, open: 25.88, hover: [26.58, 28.65], clicks: [26.94, 28.12], close: 29.78, exit: 30.57 },
];

// In dev, opening a lab changes its height from 84 to 348 and moves the
// description under its title. Use the same 380ms easing for all neighbours.
function expand({ open, close }: LabAction, from: Keyframe, to: Keyframe): Cue[] {
  return [
    [open, { ...from, easing: easeOut }], [open + .38, to],
    [close, { ...to, easing: easeOut }], [close + .38, from],
  ];
}

function pushBelow(index: number) {
  return actions.filter(action => action.index < index)
    .flatMap(action => expand(action, translate(0, 0), translate(0, 264)));
}

function LabPhotos({ icon, action }: { icon: string; action: LabAction }) {
  const { open, close, clicks, hover } = action;
  return (
    <svg x="649" width="695" height="348" viewBox="0 0 695 348">
      <Track frames={expand(action, { clipPath: "inset(0 0 264px 0)" }, { clipPath: "inset(0)" })}>
        <Track frames={[
          [open + .07, { opacity: 0, easing: "ease-out" }], [open + .33, { opacity: 1 }],
          [close, { opacity: 1, easing: "ease-out" }], [close + .26, { opacity: 0 }],
        ]}>
          <svg x="44" width="607" height="348" overflow="hidden">
            <Track frames={slideFrames(clicks, [0, 607, 1214])}>
              {[1, 2, 3].map(n => (
                <image key={n} x={(n - 1) * 607} width="607" height="348" href={`${art}/${icon}-${n}.webp`} />
              ))}
            </Track>
          </svg>
          <g transform="translate(0 158)"><Arrows width={695} hover={hover} /></g>
        </Track>
      </Track>
    </svg>
  );
}

function Labs() {
  return (
    <g>
      <RevealAt at={14.54}><Heading name="projects" y={2605} /></RevealAt>
      {copy.labs.map(({ name, color, icon, description }, i) => {
        const action = actions.find(item => item.index === i);
        return (
          <RevealAt key={icon} at={i < 5 ? 16.86 + i * .15 : 24.37 + (i - 5) * .19}>
            <Track frames={pushBelow(i)}>
              <g transform={`translate(48 ${2692 + i * 116})`}>
                {action && <Track frames={[
                  [action.enter, { opacity: 0 }], [action.enter + .32, { opacity: 1 }],
                  [action.open, { opacity: 1 }], [action.open + .32, { opacity: 0 }],
                  [action.close, { opacity: 0 }], [action.close + .32, { opacity: 1 }],
                  [action.exit, { opacity: 1 }], [action.exit + .32, { opacity: 0 }],
                ]}>
                  <rect width="1344" height="84" fill="white" />
                </Track>}
                <rect width="60" height="84" fill={palette[color]} />
                <text x="12" y="26" fontSize="12">0{i + 1}</text>
                <image x="12" y="36" width="36" height="36" href={`${art}/lab-${icon}.svg`} />
                <text x="78" y="42" fontWeight="bold" fontSize="24">{name}</text>
                <Track frames={action ? expand(action, translate(0, 0), translate(-362, 42)) : []}>
                  <Lines lines={wrap(description, 55)} x={440} y={34} gap={21} />
                </Track>
                <g transform="translate(1324 18)">
                  <Track frames={action ? [
                    [action.enter, { transform: "rotate(0deg)", opacity: 1 }],
                    [action.enter + .32, { transform: "rotate(90deg)", opacity: 1 }],
                    [action.open, { opacity: 1 }], [action.open + .22, { opacity: 0 }],
                    [action.close, { opacity: 0 }], [action.close + .22, { opacity: 1 }],
                    [action.exit, { transform: "rotate(90deg)", opacity: 1 }],
                    [action.exit + .32, { transform: "rotate(0deg)", opacity: 1 }],
                  ] : []}>
                    <image href={`${art}/arrow-right.svg`} x="-9" y="-9" width="18" height="18" style={{ filter: "brightness(0)" }} />
                  </Track>
                </g>
                {action && <LabPhotos icon={icon} action={action} />}
                <Track frames={action ? expand(action, translate(0, 0), translate(0, 264)) : []}>
                  <path d="M0 97H1344" stroke={grey} strokeWidth="2" />
                </Track>
              </g>
            </Track>
          </RevealAt>
        );
      })}
    </g>
  );
}

function Closing() {
  return (
    <Track frames={pushBelow(copy.labs.length)}>
      <RevealAt at={25.03}>
        <image href="/setka/second/partners.svg" x="48" y="3588" width="487.5" height="48" />
      </RevealAt>
      <PartnerLogos y={3655} at={25.15} speed={35} slideAt={31.45} />
      <RevealAt at={32.95}>
        <image href={`${art}/thanks.webp`} x="48" y="4362" width="324" height="216" />
        <rect x="387" y="4462" width="1005" height="116" fill="white" />
        <rect x="387" y="4462" width="6" height="116" fill={green} />
        <g fontSize="18" fontWeight="600"><Lines x={425} y={4513} gap={26} lines={wrap(copy.thanks, 86)} /></g>
      </RevealAt>
      <g transform="translate(0 4644)">
        <image href={`${art}/next-festival.webp`} width="1440" height="690" preserveAspectRatio="xMidYMid slice" />
        <RevealAt at={34.21}>
          <image href={`${art}/next.svg`} aria-label={copy.next.join(" ")} x="260" y="108" width="720" height="166" />
        </RevealAt>
        <RevealAt at={34.29}>
          <Lines lines={wrap(copy.outro, 58)} x={260} y={307} gap={21} />
        </RevealAt>
        <RevealAt at={34.37}>
          {["telegram", "vk"].map((name, i) => (
            <g key={name} transform={`translate(${260 + i * 81} 394)`} fill={blue}>
              <Track frames={i ? [] : [[37.41, { fill: blue }], [37.41, { fill: grey }]]}>
                <rect width="66" height="66" />
              </Track>
              <image href={`${art}/${name}.svg`} x="15" y="15" width="36" height="36" />
            </g>
          ))}
        </RevealAt>
      </g>
    </Track>
  );
}

// Virtual desktop coordinates. Hold the cursor throughout each page scroll.
const scroll = [
  [4.66, 0], [6.03, 795], [7.51, 795], [8.6, 1198],
  [13.42, 1198], [14.61, 1884], [16.42, 1884], [17.9, 2521],
  [24.04, 2521], [25.32, 3042], [30.5, 3042], [31.94, 3480],
  [33.13, 3480], [34.52, 3950], [35.48, 3950], [36.78, 4524],
];

const pointer: PointerStop[] = [
  [0, .52, 635, 373], [1.06, 1.68, 142, 42],
  [2.33, 2.71, 1012, 263], [2.98, 3.35, 1148, 283],
  [3.68, 4, 1331, 259], [4.45, 8.77, 961, 442],
  [9.27, 12.94, 411, 693], [13.32, 15.34, 687, 642],
  [15.96, 18.15, 1242, 42],
  [18.7, 19.35, 246, 212], [20.06, 22.41, 1376, 345],
  [22.99, 25.47, 246, 236], [25.69, 26.02, 337, 268],
  [26.66, 28.64, 1376, 404], [29.34, 32.08, 337, 268],
  [32.56, 37, 740, 330], [37.57, 39, 292, 546],
];

export default memo(function ResultsScene() {
  return (
    <svg viewBox="0 0 1440 810" role="img" aria-label={copy.alt}
      fill={ink} fontFamily="Menlo, Consolas, 'Courier New', monospace" fontSize="14">
      <rect width="1440" height="810" fill={paper} />
      <Track frames={scroll.map(([t, y]) => [t, translate(0, -y)])}>
        <Hero />
        <Numbers />
        <Gallery />
        <Reviews />
        <Labs />
        <Closing />
      </Track>
      <Header links={copy.navigation} positions={[1006, 1088, 1206, 1317]} hovers={[null, null, [15.85, 18.17]]} logoAt={.95} top={10} />
      <Cursor pointer={pointer} clicks={[
        ...gallery.clicks, 16.42, ...actions.flatMap(action => [action.open, ...action.clicks, action.close]),
      ]} />
    </svg>
  );
});
