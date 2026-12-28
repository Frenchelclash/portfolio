import { bigButtonPath, smallButtonPath as shape } from "./pixelWave";
import { memo, useId } from "react";
import { setkaFestival as copy } from "@/lib/content";
import { type PointerStop, Cursor, Header, Lines, PartnerLogos, Registration, blue, caps, green, ink, paper, pink, red, wrap } from "./Shared";
import { RevealAt, Track, translate } from "./Track";

const art = "/setka/second";
const yellow = "#eebf4d";
const palette: Record<string, string> = { pink, blue, red, green, yellow };

const headingWidths = { about: 550, program: 460, invite: 600, mentors: 380, "map-title": 640, partners: 650, news: 560 };

function Heading({ name, y, lines = 1 }: { name: keyof typeof headingWidths; y: number; lines?: number }) {
  return <image href={`${art}/${name}.svg`} x="64" y={y} width={headingWidths[name]} height={64 * lines} />;
}

function BigButton({ label }: { label: string }) {
  return (
    <g>
      <path fill={blue} d={bigButtonPath} />
      <text x="151" y="39" textAnchor="middle" style={caps}>{label}</text>
      <path d="M257 40l14-14m-11 0h11v11" stroke={ink} strokeWidth="2" fill="none" />
    </g>
  );
}

// The cursor crosses the lower edge of the 228×40 button at two different points.
const enter = { time: 20.462, x: 143.6 };
const leave = { time: 22.548, x: 141.2 };
const labelEase = "cubic-bezier(0.22, 1, 0.36, 1)";

// PixelButton.astro uses a 360ms wave with ±22ms jitter. Seed the jitter
// so seeking and replaying show the same pixels at the same time.
function registrationTiles() {
  let seed = 42;
  const cols = Math.round(228 / 8);
  const width = 228 / cols;
  return Array.from({ length: cols * 5 }, (_, i) => {
    const x = (i % cols) * width;
    const y = Math.floor(i / cols) * 8;
    function trigger({ time, x: origin }: typeof enter) {
      const maxDist = Math.hypot(Math.max(origin, 228 - origin), 40);
      const dist = Math.hypot(x + width / 2 - origin, y + 4 - 40);
      seed = (seed * 16807) % 2147483647;
      const jitter = (seed / 2147483647 - .5) * .044;
      return time + Math.max(0, .36 * (dist / maxDist) ** 1.45 + jitter);
    }
    return { x, y, width, on: trigger(enter), off: trigger(leave) };
  });
}

const registrationPixels = registrationTiles();

function RegistrationLink() {
  const clip = useId();
  return (
    <g transform="translate(1155 12)" shapeRendering="crispEdges">
      <clipPath id={clip}><path d={shape} /></clipPath>
      <Track frames={[
        [enter.time + .422, { fill: green }], [enter.time + .422, { fill: ink }],
        [leave.time, { fill: ink }], [leave.time, { fill: green }],
      ]}>
        <path d={shape} />
      </Track>
      <g clipPath={`url(#${clip})`} fill={ink}>
        {registrationPixels.map(({ x, y, width, on, off }, i) => (
          <Track key={i} frames={[
            [on, { fillOpacity: 0 }], [on, { fillOpacity: 1 }],
            [off, { fillOpacity: 1 }], [off, { fillOpacity: 0 }],
          ]}>
            <rect x={x - 1} y={y - 1} width={width + 2} height="10" />
          </Track>
        ))}
      </g>
      <Track frames={[
        [enter.time, { color: ink, easing: labelEase }], [enter.time + .16, { color: green }],
        [leave.time, { color: green, easing: labelEase }], [leave.time + .16, { color: ink }],
      ]}>
        <text x="104" y="24" textAnchor="middle" fill="currentColor">{copy.action}</text>
        <path transform="translate(180 16) scale(.838)" d="M.38 9.62L9.46 .54M4 .54H9.46V6"
          shapeRendering="auto" fill="none" stroke="currentColor" strokeWidth="1.07" />
      </Track>
    </g>
  );
}

function Hero() {
  const tiles = [[188, 0, 390, red], [0, 210, 578, blue], [0, 420, 195, pink], [195, 420, 195, green]] as const;
  return (
    <g transform="translate(64 100)">
      <RevealAt at={0}>
        <rect width="452" height="56" fill={pink} />
        <text x="16" y="34">{copy.date}</text>
      </RevealAt>
      <RevealAt at={.08}>
        <image href={`${art}/hero.svg`} y="68" width="660" height="286" />
      </RevealAt>
      <RevealAt at={.16}>
        <Lines lines={copy.intro} y={385} />
      </RevealAt>
      <RevealAt at={.24}>
        {copy.tags.map((tag, i) => (
          <g key={tag} transform={`translate(${[0, 265, 347, 0, 140][i]} ${i < 3 ? 432 : 490})`}>
            <rect width={tag.length * 9.65 + 32} height="48" fill={[blue, yellow, red, green, pink][i]} />
            <text x="16" y="29">{tag}</text>
          </g>
        ))}
      </RevealAt>
      <RevealAt at={.32}>
        <g transform="translate(0 564)">
          <BigButton label={copy.action} />
          <path d="M373 26h222v9h10v10h11v21H394V56H384V46H373Z" />
          <text x="494" y="50" fontSize="12" textAnchor="middle" fill="white" style={caps}>{copy.programButton}</text>
        </g>
      </RevealAt>
      <g transform="translate(734 0)">
        <RevealAt at={.12}>
          <image href={`${art}/festival-pattern-yellow.svg`} width="188" height="210" preserveAspectRatio="none" />
        </RevealAt>
        {tiles.map(([x, y, width, color], i) => (
          <RevealAt key={i} at={.2 + .08 * i}>
            <rect x={x} y={y} width={width} height="210" fill={color} />
            <text x={x + 24} y={y + 187} fontSize="24" fontWeight="bold">{copy.tiles[i]}</text>
          </RevealAt>
        ))}
        <RevealAt at={.52}>
          <image href={`${art}/festival-pattern-red.svg`} x="390" y="420" width="188" height="210" preserveAspectRatio="none" />
        </RevealAt>
      </g>
    </g>
  );
}

function About() {
  return (
    <g transform="translate(0 810)">
      <rect width="1440" height="540" fill={ink} />
      <RevealAt at={3.85}><Heading name="about" y={52} /></RevealAt>
      {copy.about.map((paragraph, i) => (
        <RevealAt key={i} at={3.98 + i * .12}>
          <g transform={`translate(${64 + i * 662} 142)`}>
            <rect width="650" height="164" fill="white" />
            <g fontWeight="bold" fontSize="23"><Lines lines={wrap(paragraph, 42)} x={24} y={43} gap={32} /></g>
          </g>
        </RevealAt>
      ))}
      {copy.stats.map((label, i) => (
        <RevealAt key={label} at={4.3 + i * .11}>
          <g transform={`translate(${64 + i * 328} 322)`}>
            <rect width="328" height="168" fill={[pink, red, blue, green][i]} />
            <image href={`${art}/stat-${i}.svg`} x="32" y="18" width="256" height="80" />
            <text x="32" y="134" style={caps}>{label}</text>
          </g>
        </RevealAt>
      ))}
    </g>
  );
}

function Program() {
  return (
    <g>
      <RevealAt at={4.72}><Heading name="program" y={1460} /></RevealAt>
      {copy.activities.map((item, i) => (
        <RevealAt key={item} at={6.5 + i * .32}>
          <g transform={`translate(64 ${1576 + 142 * i})`}>
            <rect width="100" height="100" fill={[pink, blue, red, yellow, green, blue][i]} />
            <text x="132" y="61" fontSize="32" fontWeight="bold">{item}</text>
            <path d="M0 116h1312" stroke="#62645e" strokeWidth="2" />
          </g>
        </RevealAt>
      ))}
      <RevealAt at={9.46}><Heading name="invite" y={2490} lines={2} /></RevealAt>
      {copy.invitations.map(({ title, text }, i) => (
        <RevealAt key={title} at={9.73 + .11 * i}>
          <g transform={`translate(${64 + i * 341} 2660)`}>
            <rect width="289" height="12" fill={[red, pink, green, yellow][i]} />
            <text y="68" fontSize="32" fontWeight="bold">{title}</text>
            <Lines lines={wrap(text, 29)} y={110} />
          </g>
        </RevealAt>
      ))}
    </g>
  );
}

function Mentors() {
  return (
    <g>
      <RevealAt at={11.46}><Heading name="mentors" y={2970} /></RevealAt>
      {copy.mentors.map((mentor, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const facts = mentor.facts.flatMap(fact => wrap(fact, 28).map((line, n) => (n ? "  " : "• ") + line));
        return (
          <RevealAt key={mentor.photo} at={(row ? 13.94 : 11.8) + col * .11}>
            <g transform={`translate(${64 + col * 334} ${3086 + row * 740})`}>
              <rect width="310" height="688" fill={palette[mentor.color]} />
              <image href={`${art}/${mentor.photo}.webp`} width="310" height="312" />
              <text x="16" y="345" style={caps}>{mentor.direction}</text>
              <text x="16" y="392" fontSize="23" fontWeight="bold">{mentor.name}</text>
              <g fontSize="15" xmlSpace="preserve"><Lines lines={facts} x={16} y={430} gap={22} /></g>
            </g>
          </RevealAt>
        );
      })}
    </g>
  );
}

const faqTimes = [[25.6, 27.18], [28.12, 29.68]];

function Questions() {
  return (
    <g transform="translate(64 7266)">
      <RevealAt at={24.1}>
        <image href={`${art}/questions.svg`} y="-116" width="560" height="64" />
        <path d="M0 0h1312" stroke={ink} strokeWidth="2" />
      </RevealAt>
      {copy.questions.map((question, i) => {
        const [open, close] = faqTimes[i] ?? [];
        const answer = copy.answers[i];
        const slide = faqTimes.slice(0, i).flatMap(([from, to]): [number, Keyframe][] => [
          [from, translate(0, 0)], [from + .48, translate(0, 78)],
          [to, translate(0, 78)], [to + .48, translate(0, 0)],
        ]);
        return (
          <RevealAt key={question} at={24.2 + .07 * i}>
            <Track frames={slide}>
              <g transform={`translate(0 ${i * 72})`}>
                <Track frames={answer ? [
                  [open - .23, { fill: ink }], [open - .1, { fill: blue }],
                  [close + .13, { fill: blue }], [close + .3, { fill: ink }],
                ] : []}>
                  <text y="44" fontSize="24" fontWeight="bold">{question}</text>
                  <g transform="translate(1296 36)">
                    <Track frames={answer ? [
                      [open, { transform: "rotate(0deg)" }], [open + .46, { transform: "rotate(45deg)" }],
                      [close, { transform: "rotate(45deg)" }], [close + .46, { transform: "rotate(0deg)" }],
                    ] : []}>
                      <path d="M-8 -2H-2V-8H2V-2H8V2H2V8H-2V2H-8Z" />
                    </Track>
                  </g>
                </Track>
                {answer && <Track frames={[
                  [open + .18, { opacity: 0 }], [open + .5, { opacity: 1 }],
                  [close, { opacity: 1 }], [close + .22, { opacity: 0 }],
                ]}>
                  <Lines lines={answer} y={86} />
                </Track>}
                <Track frames={answer ? [
                  [open, translate(0, 0)], [open + .48, translate(0, 78)],
                  [close, translate(0, 78)], [close + .48, translate(0, 0)],
                ] : []}>
                  <path d="M0 72h1312" stroke={ink} strokeWidth="2" />
                </Track>
              </g>
            </Track>
          </RevealAt>
        );
      })}
    </g>
  );
}

function Footer() {
  return (
    <g transform="translate(0 8820)">
      <rect width="1440" height="176" fill={green} />
      <rect y="175" width="1440" height="270" fill={ink} />
      <RevealAt at={33.12}>
        <Heading name="news" lines={2} y={20} />
        {copy.socials.map((label, i) => (
          <g key={label} transform={`translate(${672 + i * 376} 55)`}><BigButton label={label} /></g>
        ))}
      </RevealAt>
      <RevealAt at={33.41}>
        <g fill="white">
          <text x="64" y="235">{copy.support}</text>
          <image href="/setka/first/logo.svg" x="64" y="302" width="138" height="34" style={{ filter: "invert(1)" }} />
          <text x="64" y="378">{copy.event}</text>
          <Lines lines={[copy.email, copy.phone]} x={580} y={334} gap={44} />
          <Lines lines={copy.legal} x={998} y={334} gap={44} />
        </g>
      </RevealAt>
    </g>
  );
}

// Timings are in seconds. Positions share the first edition's desktop viewport.
const scroll = [
  [3.72, 0], [4.94, 736], [6.38, 736], [7.73, 1386],
  [8.67, 1386], [10.43, 2150], [11.24, 2150], [12.5, 2850],
  [13.64, 2850], [15.04, 3730], [16.05, 3730], [17.56, 4530],
  [18.03, 4530], [19.96, 5520], [21.19, 5520], [22.4, 6316],
  [23.92, 6316], [25.03, 7076], [30.34, 7076], [31.59, 7896],
  [32.8, 7896], [34.26, 8455],
];

const pointer: PointerStop[] = [
  [0, .91, 678, 443],
  [1.53, 2.71, 118, 38],
  [3.09, 5.16, 402, 37],
  // Leave the cursor in place while browsing the program and the map.
  [5.64, 12.76, 695, 494],
  [13.22, 20.16, 1134, 337],
  // Remain over the fixed registration button until the form has landed.
  [20.56, 22.52, 1309, 34],
  [22.88, 25.12, 1104, 323],
  [25.44, 27.69, 1357, 227],
  [27.91, 31.79, 1357, 299],
  [32.31, 36, 730, 594],
];

export default memo(function FestivalScene() {
  return (
    <svg viewBox="0 0 1440 810" role="img" aria-label={copy.alt}
      fill={ink} fontFamily="Menlo, Consolas, 'Courier New', monospace" fontSize="16">
      <rect width="1440" height="810" fill={paper} />
      <Track frames={scroll.map(([t, y]) => [t, translate(0, -y)])}>
        <Hero />
        <About />
        <Program />
        <Mentors />
        <RevealAt at={16.17}>
          <Heading name="map-title" y={4630} />
          <image href={`${art}/map.webp`} x="64" y="4746" width="1312" height="1581" />
        </RevealAt>
        <path d="M0 6390H626V6518H1440V7128H0Z" fill={green} />
        <Registration y={6390} at={21.42} submit={copy.action} note={copy.optional} />
        <Questions />
        <RevealAt at={30.3}><Heading name="partners" y={7970} /></RevealAt>
        <PartnerLogos y={8086} at={30.3} speed={116} />
        <Footer />
      </Track>
      <Header links={copy.navigation} positions={[383, 467, 590, 696, 779]}
        hovers={[[2.99, 5.18]]} logoAt={1.42} action={<RegistrationLink />} />
      <Cursor pointer={pointer} clicks={[3.72, 21.19, ...faqTimes.flat()]} />
    </svg>
  );
});
