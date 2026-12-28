import { memo } from "react";
import { setkaPreview as copy } from "@/lib/content";
import { RevealAt, Track, translate } from "./Track";
import { type PointerStop, Header, Lines, PixelButton, Registration, Cursor, wrap, ink, paper, green, pink, blue, red, caps } from "./Shared";

const art = "/setka/first";
const colors = [blue, red, green, blue, pink, "#eebf4d", pink];

function Landing() {
  return (
    <svg width="1440" height="810" overflow="hidden">
      <image href={`${art}/petersburg.webp`} width="1440" height="960" y="-38" />
      <RevealAt at={1.23}>
        <image href={`${art}/festival.svg`} x="57" y="147" width="656" height="220" />
        <rect x="49" y="384" width="400" height="58" fill={paper} />
        <text x="57" y="424" fontSize="32" fontWeight="bold" fill="#62645e">{copy.subtitle}</text>
      </RevealAt>
      <RevealAt at={1.35}>
        <rect x="49" y="526" width="544" height="120" fill={paper} />
        <image href={`${art}/numbers.svg`} x="57" y="534" width="530" height="104" />
        <g style={caps} fill="#62645e">
          {copy.stats.map((label, i) => <text key={label} x={57 + i * 186} y="631">{label}</text>)}
        </g>
      </RevealAt>
      <RevealAt at={1.43}>
        <rect x="49" y="696" width="413" height="88" fill={paper} />
        <Lines lines={copy.intro} x={57} y={721} />
        <g fontSize="12" style={caps}>
          <rect x="1273" y="110" width="118" height="136" fill={paper} />
          <rect x="1152" y="710" width="239" height="88" fill={paper} />
          <path d="M1281 118v120M1160 729h72" stroke={ink} strokeWidth="2" />
          <Lines lines={copy.keywords} x={1307} y={134} />
          <Lines lines={copy.motto} x={1240} y={734} />
        </g>
      </RevealAt>
    </svg>
  );
}

function About() {
  return (
    <g transform="translate(0 1548)">
      <RevealAt at={10.96}>
        <text x="57" y="80" fontSize="12" style={caps}>{copy.aboutLabel}</text>
        <image href={`${art}/about.svg`} x="57" y="140" width="420" height="192" />
        <g transform="translate(543 452)">
          <Track frames={[[11.3, { transform: "rotate(-80deg)" }], [12.9, { transform: "rotate(40deg)" }],
            [14.55, { transform: "rotate(40deg)" }], [16.1, { transform: "rotate(153deg)" }]]}>
            <image href={`${art}/star.svg`} x="-96" y="-96" width="192" height="192" />
          </Track>
        </g>
        <g fontWeight="bold" fontSize="24">
          {copy.idea.map((text, i) => <Lines key={i} lines={wrap(text, 40)} x={800} y={165 + i * 172} gap={32} />)}
        </g>
      </RevealAt>
      {copy.stages.map((stage, i) => {
        const at = 12.07 + i * .43;
        return (
          <g key={stage} transform={`translate(${57 + 268 * i} 646)`}>
            <Track frames={[[at, { transform: "scaleX(0)" }], [at + .3, { transform: "scaleX(1)" }]]}>
              <path d="M0 0h252" stroke={ink} strokeWidth="2" />
            </Track>
            <RevealAt at={at + .26}>
              <text y="35" fontSize="12">0{i + 1}</text>
              <text y="76" style={caps}>{stage}</text>
            </RevealAt>
          </g>
        );
      })}
    </g>
  );
}

function LabSummary({ i }: { i: number }) {
  const lab = copy.labs[i];
  const hover = [[16.95, 18.08], [18.08, 18.87], null, null, null, [20.38, 21.46], [29.47, 30.38]][i];
  const [enter, leave] = hover ?? [0, 0];
  const titles = wrap(lab.title, 28);
  return (
    <g>
      <Track frames={hover ? [
        [enter, { transform: "scaleX(1)" }], [enter + .44, { transform: "scaleX(16.575)" }],
        [leave, { transform: "scaleX(16.575)" }], [leave + .41, { transform: "scaleX(1)" }],
      ] : []}>
        <rect width="80" height="104" fill={colors[i]} />
      </Track>
      <text x="16" y="31" fontSize="12">0{i + 1}</text>
      <g fontSize="32" fontWeight="bold">
        <Lines lines={titles} x={104} y={titles.length === 1 ? 64 : 42} gap={42} />
      </g>
      <text x="668" y="58">{lab.tagline}</text>
      <Track frames={hover ? [[enter, { opacity: 1 }], [enter + .18, { opacity: 0 }],
        [leave, { opacity: 0 }], [leave + .4, { opacity: 1 }]] : []}>
        <path d="M1232 62l22-22m-14 0h14v14" fill="none" stroke={ink} strokeWidth="3" />
      </Track>
      <Track frames={hover ? [[enter, translate(0, 0)], [enter + .44, translate(1200, 0)],
        [leave, translate(1200, 0)], [leave + .41, translate(0, 0)]] : []}>
        <image href={`${art}/lab-mark-${lab.icon}.svg`} x="16" y="40" width="48" height="48" />
      </Track>
      <path d="M0 144h1326" stroke="#62645e" />
    </g>
  );
}

function LabPanel({ design, at }: { design: boolean; at: number }) {
  const panel = copy.panels[design ? 1 : 0];
  const height = design ? 350 : 282;
  const color = colors[design ? 6 : 5];
  const bioY = design ? 380 : 448;
  const bio = wrap(panel.bio ?? "", 41);
  const expansion = design ? [] : [[25.63, 0], [26.05, 1], [27.16, 1], [27.58, 0]];

  return (
    <Track frames={[[at, { opacity: 0 }], [at + .12, { opacity: 1 }]]}>
      <Track frames={[[at, { transform: `scaleY(${104 / height})` }], [at + .74, { transform: "scaleY(1)" }]]}>
        <rect width="1326" height={height} fill={color} />
      </Track>
      <RevealAt at={at + .21}>
        <text x="64" y="80" style={caps} fontSize="12">0{design ? 7 : 6} / {copy.lab}</text>
        <image href={`${art}/${design ? "design" : "publicart"}.svg`} x="64" y="102"
          width={design ? 790 : 400} height={design ? 128 : 64} />
        <text x="64" y={height - 66} fontSize="24" fontWeight="bold">{panel.subtitle}</text>
        <image href={`${art}/lab-mark-${design ? 7 : 5}.svg`} x="1166" y={height / 2 - 48} width="96" height="96" />
      </RevealAt>
      <g transform={`translate(0 ${height})`}>
        <RevealAt at={at + .52}>
          <rect width="1326" height="948" fill="white" />
          <g transform="translate(64 65)">
            <g fontSize="32" fontWeight="bold">
              <Lines lines={wrap(panel.heading, 34)} y={32} gap={42} />
            </g>
            <Lines lines={wrap(panel.description, 68)} y={126} />
            {[panel.process, panel.result, panel.audience].map((text, i) => (
              <g key={i} transform={`translate(0 ${228 + i * 125})`}>
                <text style={caps} fill="#62645e" fontSize="12">{copy.programs[i]}</text>
                <Lines lines={wrap(text, 68)} y={32} />
              </g>
            ))}
          </g>
          <g transform="translate(792 64)">
            <rect width="470" height={bioY + 47} fill={paper} />
            {!design && <g transform={`translate(0 ${bioY + 46})`}>
              <Track frames={expansion.map(([t, open]) => [t, { transform: `scaleY(${open})` }])}>
                <rect width="470" height={bio.length * 24 + 26} fill={paper} />
              </Track>
            </g>}
            <text x="24" y="40" fontSize="12" style={caps}>{copy.mentor}</text>
            {design ? <rect x="24" y="64" width="100" height="100" fill={pink} /> :
              <image href={`${art}/publicart-team.svg`} x="24" y="64" width="100" height="100" />}
            <g fontSize="24" fontWeight="bold">
              <Lines lines={wrap(panel.mentor, 28)} x={24} y={206} gap={32} />
            </g>
            <g fill="#62645e">
              <Lines lines={wrap(panel.introduction, 43)} x={24} y={design ? 245 : 280} />
            </g>
            {design && <g transform="translate(24 316)">
              <rect width="200" height="34" fill="white" />
              <text x="12" y="22">{copy.video}</text>
              <path d="M167 17h18l-6-6m6 6l-6 6" stroke={ink} fill="none" />
            </g>}
            <g transform={`translate(24 ${bioY - 16})`}>
              <rect width="248" height="34" fill="white" />
              <text x="12" y="22">{copy.details}</text>
              <g transform="translate(222 17)">
                <Track frames={expansion.map(([t, open]) => [t, { transform: `rotate(${180 * open}deg)` }])}>
                  <path d="M-8 -4l8 8 8-8" stroke={red} strokeWidth="2" fill="none" />
                </Track>
              </g>
            </g>
            {!design && <Track frames={[[25.65, { opacity: 0 }], [26, { opacity: 1 }], [27.17, { opacity: 1 }], [27.46, { opacity: 0 }]]}>
              <rect x="24" y={bioY + 18} width="422" height={bio.length * 24 + 26} fill="white" />
              <Lines lines={bio} x={36} y={bioY + 46} />
            </Track>}
            <Track frames={expansion.map(([t, open]) => [t, translate(0, open * (bio.length * 24 + 26))])}>
              {copy.conditions.map(([name, value], i) => (
                <g key={name} transform={`translate(0 ${bioY + 90 + i * 44})`}>
                  <text style={caps} fill="#62645e" fontSize="12">{name}</text>
                  <text x="220">{value}</text>
                </g>
              ))}
            </Track>
          </g>
          <path d="M64 798h1198" stroke="#62645e" />
          <text x="64" y="860" fontWeight="bold" fontSize="24">{copy.closed}</text>
        </RevealAt>
      </g>
    </Track>
  );
}

function Labs() {
  return (
    <g transform="translate(57 2340)">
      <RevealAt at={15.12}>
        <text y="105" fontSize="12" style={caps}>{copy.methods}</text>
        <image href={`${art}/methods.svg`} y="141" width="560" height="128" />
        <Lines lines={copy.prompt} x={950} y={165} />
      </RevealAt>
      {copy.labs.slice(0, 5).map(({ title }, i) => (
        <g key={title} transform={`translate(0 ${330 + 170 * i})`}>
          <RevealAt at={[15.56, 15.83, 16.11, 18.95, 19.2][i]}>
            <LabSummary i={i} />
          </RevealAt>
        </g>
      ))}
      <g transform="translate(0 1180)">
        <RevealAt at={19.41}>
          <Track frames={[[21.4, { opacity: 1 }], [21.56, { opacity: 0 }]]}>
            <LabSummary i={5} />
          </Track>
          <LabPanel design={false} at={21.43} />
        </RevealAt>
      </g>
      <Track frames={[[21.5, translate(0, 1350)], [22.35, translate(0, 2476)]]}>
        <RevealAt at={19.85}>
          <Track frames={[[30.36, { opacity: 1 }], [30.55, { opacity: 0 }]]}>
            <LabSummary i={6} />
          </Track>
          <LabPanel design at={30.38} />
        </RevealAt>
      </Track>
      <Track frames={[[21.5, translate(0, 1520)], [22.35, translate(0, 2646)],
        [30.4, translate(0, 2646)], [31.32, translate(0, 3840)]]}>
        <image href={`${art}/meeting.webp`} x="-57" width="1440" height="545" />
        <RevealAt at={34.23}>
          <text y="68" style={caps} fontSize="12">{copy.meeting}</text>
          <image href={`${art}/final.svg`} y="108" width="460" height="128" />
          <Lines lines={wrap(copy.meetingText, 50)} y={278} />
        </RevealAt>
      </Track>
    </g>
  );
}

// Repeat just the three cards that wrap around the right side of the reel.
function Mentors() {
  const turns = [[35.97, 0], [36.65, 1], [37.18, 1], [37.87, 2], [38.05, 2], [38.72, 3]];
  return (
    <g transform="translate(0 6725)">
      <rect width="1440" height="880" fill={ink} />
      <RevealAt at={34.44}>
        <text x="57" y="76" fill={green} style={caps} fontSize="12">{copy.mentors}</text>
        <image href={`${art}/mentors.svg`} x="57" y="119" width="960" height="64" />
        <g transform="translate(592 232)">
          {Array.from({ length: 10 }, (_, i) => {
            const speaker = copy.speakers[(i + 3) % 7];
            const title = copy.labs[speaker.lab].title;
            const slot = i - 3;
            const active = slot >= 0 && slot < 4;
            return (
              <Track key={i} frames={turns.map(([t, turn]) => {
                const position = slot - turn;
                const x = 204 * position + (position > 0 ? 76 : 0);
                return [t, {
                  transform: `translateX(${x}px) scale(${position ? 180 / 256 : 1})`,
                  opacity: position ? .7 : 1,
                }];
              })}>
                <image href={`${art}/${speaker.poster}`} width="256" height="456" preserveAspectRatio="xMidYMid slice" />
                <rect y="456" width="256" height="108" fill={colors[speaker.lab]} />
                <g fontSize="12" style={caps}>
                  <Lines lines={wrap(title, 30)} x={12} y={494} />
                </g>
                {active && <Track frames={turns.map(([t, turn]) => [t, { opacity: slot === turn ? 1 : 0 }])}>
                  <rect x="12" y="12" width="232" height="8" fill="white" />
                  <rect x="12" y="412" width="32" height="32" fill="white" />
                  <path d="M18 419h6v3h6v3h6v6h-6v3h-6v3h-6Z" />
                  <text x="12" y="545">{speaker.name}</text>
                </Track>}
              </Track>
            );
          })}
          {[-1, 1].map(side => (
            <g key={side} transform={`translate(${128 + side * 176} 543) scale(${side} 1)`}>
              <rect x="-21" y="-21" width="42" height="42" fill="#62645e" />
              <path d="M-12 12L12 -12M-9 -12H12V9" stroke="white" strokeWidth="6" fill="none" />
            </g>
          ))}
        </g>
      </RevealAt>
    </g>
  );
}

function OpenCall() {
  return (
    <g transform="translate(0 7598)" fill="white">
      <rect width="1440" height="820" fill={ink} />
      <RevealAt at={40.11}>
        <g transform="translate(64 64)">
          <g fill="#66b4d8" fontSize="12" style={{ textTransform: "uppercase" }}>
            <text y="16">{copy.section}</text>
            <text y="368">{copy.status}</text>
          </g>
          <image href={`${art}/apply.svg`} y="64" width="300" height="192" />
          <Lines lines={copy.audience} x={0} y={297} />
          {copy.steps.map(([title, body], i) => (
            <g key={title} transform={`translate(696 ${64 + 84 * i})`}>
              <text y="16" fill="#66b4d8" fontSize="12">0{i + 1}</text>
              <text x="38" y="24" fontSize="24" fontWeight="bold">{title}</text>
              <text x="38" y="53">{body}</text>
            </g>
          ))}
          {copy.terms.map(([label, value], i) => (
            <g key={label} transform={`translate(${336 * i} 440)`}>
              <path d="M0 0h304" stroke="#62645e" />
              <text y="29" fill="#66b4d8" fontSize="12" style={{ textTransform: "uppercase" }}>{label}</text>
              <text y="65">{value}</text>
            </g>
          ))}
          <image href={`${art}/labs.svg`} x="304" y="597" width="704" height="104" />
          {Array.from({ length: 7 }, (_, i) => (
            <text key={i} x={320 + i * 104} y="629" fontSize="12" fill="#141414">0{i + 1}</text>
          ))}
        </g>
      </RevealAt>
    </g>
  );
}

function Contacts() {
  return (
    <g transform="translate(0 8414)" fill="white">
      <rect width="1440" height="460" fill={ink} />
      <RevealAt at={42.05}>
        <text x="57" y="72" fontSize="12" fill={pink} style={caps}>{copy.contacts}</text>
        <image href={`${art}/contacts.svg`} x="57" y="110" width="380" height="128" />
        <g fontWeight="bold" fontSize="24">
          <Lines lines={copy.signOff} x={892} y={135} gap={32} />
        </g>
        <PixelButton x={892} y={208} fill={pink} label={copy.back} />
        <image href={`${art}/tg.svg`} x="57" y="308" width="48" height="48" />
        <image href={`${art}/vk.svg`} x="137" y="308" width="48" height="48" />
        <g fontSize="12" style={caps}>
          <Lines lines={copy.support} x={405} y={320} />
          <Lines lines={copy.legal} x={892} y={320} />
        </g>
      </RevealAt>
    </g>
  );
}

// Keep the next section just below the 810px viewport during the pause.
const aboutStop = 2340 - 810 - 2;
const scroll = [
  [9.23, 0], [10.83, 746], [12.92, aboutStop], [14.65, aboutStop],
  [16.55, 2340], [18.82, 2340], [19.62, 2700], [20.37, 3010],
  [22.24, 3010], [23.64, 3436], [24.67, 3722], [27.82, 3722],
  [29.02, 4382], [31.18, 4382], [32.44, 5000], [33.5, 5094],
  [34.13, 5094], [35.15, 6754], [39.84, 6754], [41.44, 7634], [42.96, 8064],
];

// Times follow the original recording, including its initial offset.
const pointer: PointerStop[] = [
  [1.4, 3.42, 764, 384],
  [3.96, 5.36, 387, 133],
  [5.78, 6.87, 126, 40],
  [7.32, 7.68, 586, 36],
  [7.93, 8.23, 687, 37],
  [8.5, 8.75, 788, 36],
  // Registration and introduction
  [9.16, 13.48, 1102, 314],
  [14.06, 16.83, 463, 268],
  // Laboratory rows
  [17.13, 17.92, 362, 384],
  [18.25, 20.55, 504, 569],
  [20.8, 24.79, 382, 568],
  // PUBLICART details, industrial design and the video link
  [25.36, 27.34, 1086, 594],
  [27.78, 29.33, 706, 345],
  [29.67, 33.55, 522, 478],
  [33.97, 35.25, 1040, 472],
  // Three clicks on the same slide control, then scroll to the footer
  [35.64, 38.78, 896, 746],
  [39.16, 43.9, 1128, 593],
];

export default memo(function Scene() {
  return (
    <svg viewBox="0 0 1440 810" role="img" aria-label={copy.alt}
      fill={ink} fontFamily="Menlo, Consolas, 'Courier New', monospace" fontSize="16">
      <rect width="1440" height="810" fill={paper} />
      <Track frames={scroll.map(([t, y]) => [t, translate(0, -y)])}>
        <Landing />
        {/* A continuous background under both sections avoids a seam during scroll. */}
        <path fill={green} d="M0 874H626V1002H1440V2340H0Z" />
        <Registration y={874} at={9.55} />
        <About />
        <Labs />
        <Mentors />
        <OpenCall />
        <Contacts />
      </Track>
      <Header links={copy.navigation} positions={[555, 667, 780]} hovers={[[7.21, 7.74], [7.77, 8.28], [8.39, 8.77]]}
        logoAt={5.64} action={<PixelButton x={1191} y={12} label={copy.action} fill={green} />} />
      <Cursor pointer={pointer} clicks={[21.43, 25.63, 27.16, 30.38, 34.13, 35.97, 37.18, 38.05]} />
    </svg>
  );
});
