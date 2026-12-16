import claudeLogo from "../bilder/claude.svg";
import geminiLogo from "../bilder/gemini.svg";
import openaiLogo from "../bilder/openai.svg";
import claudeCodeLogo from "../bilder/claudecode.svg";
import codexLogo from "../bilder/codex.svg";
import copilotLogo from "../bilder/githubcopilot.svg";
import macImage from "../bilder/mac.webp";
import repoImage from "../bilder/repo.webp";
import skillsImage from "../bilder/skills.webp";
import sandboxImage from "../bilder/mac-og-sandbox.jpg";
import grillmesterImage from "../bilder/grillmester-utsnitt.jpg";

export const chapters = [
  { id: "modeller", title: "Modeller og harness" },
  { id: "mac", title: "Copilot på Mac" },
  { id: "kontekst", title: "Kontekst" },
  { id: "sandbox", title: "Sandbox" },
  { id: "grillmester", title: "Grillmester" },
];

const ink = "#211d50";
const lavender = "#c7bafa";
const mint = "#abedc5";

function Lines({ x, y, rows, size = 38, leading = 50, color = "#343549" }) {
  return <text x={x} y={y} fill={color} fontSize={size}>
    {rows.map((line, index) => <tspan key={line} x={x} dy={index ? leading : 0}>{line}</tspan>)}
  </text>;
}

// The two outer model families have their own clients directly underneath.
// The four inner terminals feed one bus to Copilot without a crossing.
const models = [
  { x: 603, name: "Claude", maker: "Anthropic", icon: claudeLogo, fill: "#ffddc1" },
  { x: 933, name: "Gemini", maker: "Google", icon: geminiLogo, fill: "#d7dcff" },
  { x: 1263, name: "Andre modeller", fill: "#f2eff7" },
  { x: 1593, name: "GPT", maker: "OpenAI", icon: openaiLogo, fill: "#c6efd8" },
];

function Model({ model }) {
  const { x, name, maker, icon, fill } = model;
  return <g transform={'translate(' + x + ' 294)'}>
    <ellipse cy="8" rx="139" ry="125" fill="#aea8c8" stroke={ink} strokeWidth="3"/>
    <ellipse rx="139" ry="125" fill={fill} stroke={ink} strokeWidth="3"/>
    {icon ? <>
      <image href={icon} x="-32" y="-82" width="64" height="64"/>
      <text textAnchor="middle" y="42" className="model-name">{name}</text>
      <text textAnchor="middle" y="87" className="maker">{maker}</text>
    </> : <>
      <path d="M-21 -57h42m-32 12h32m-22 12h22" stroke={ink} strokeWidth="4.5" strokeLinecap="round" fill="none"/>
      <text textAnchor="middle" y="28" className="other-name">Andre</text>
      <text textAnchor="middle" y="73" className="other-name">modeller</text>
    </>}
  </g>;
}

function SideClient({ x, width, name, icon }) {
  return <g transform={'translate(' + x + ' 687)'}>
    <rect width={width} height="101" rx="50" fill="#f6f5fb" stroke={ink} strokeWidth="3"/>
    <image href={icon} x="23" y="27" width="46" height="46"/>
    <text x="85" y="64" className="client-name">{name}</text>
  </g>;
}

function Copilot({ x, y, scale }) {
  return <g transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}>
    <rect x="-285" y="-76" width="570" height="161" rx="80" fill={lavender} stroke={ink} strokeWidth="4"/>
    <rect x="-285" y="-83" width="570" height="158" rx="79" fill={ink} stroke={ink} strokeWidth="4"/>
    <circle cx="-207" cy="-4" r="51" fill={mint}/>
    <image href={copilotLogo} x="-242" y="-39" width="70" height="70"/>
    <text x="-131" y="16" className="hub-name">GitHub Copilot</text>
  </g>;
}

function Models() {
  return <>
    <text x="88" y="285" className="layer-label">Modeller</text>
    <Lines x={93} y={356} size={36} leading={48} rows={["Lager tekst og kode", "ut fra det du spør om."]}/>
    <text x="88" y="716" className="layer-label">Harness</text>
    <Lines x={93} y={789} size={36} leading={48} rows={["Appen du bruker", "modellen i."]}/>
    <g fill="none" stroke={ink} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
      <path className="wire" pathLength="1" d="M603 422 V493 Q603 521 631 521 H1061 Q1098 521 1098 558 V656"/>
      <path className="wire" pathLength="1" d="M1593 422 V493 Q1593 521 1565 521 H1135 Q1098 521 1098 558 V656"/>
      <path className="wire" pathLength="1" d="M933 422 V521 M1263 422 V521"/>
    </g>
    <g fill="none" stroke="#696779" strokeWidth="4" strokeLinecap="round">
      <path className="wire" pathLength="1" d="M579 415 V687"/>
      <path className="wire" pathLength="1" d="M1650 405 V687"/>
    </g>
    {models.map(model => <Model key={model.name} model={model}/>)}
    <SideClient x={444} width={311} name="Claude Code" icon={claudeCodeLogo}/>
    <SideClient x={1516} width={267} name="Codex" icon={codexLogo}/>
  </>;
}

function StudioMac() {
  return <>
    <text x="88" y="346" className="page-title">Copilot</text>
    <text x="88" y="471" className="page-title">på Mac</text>
    <Lines x={96} y={570} size={43} leading={58} rows={["I Copilot-appen velger vi", "repoet til Dine sykmeldte."]}/>
    <text x="96" y="815" className="micro">Andre innganger</text>
    <Lines x={96} y={872} size={35} rows={["GitHub.com · VS Code · terminal"]}/>
    <image href={macImage} x="886" y="311" width="705" height="705"/>
    <path d="M1240 298 V450" stroke={ink} strokeWidth="5" fill="none"/>
    <g transform="translate(1370 772) rotate(-5)">
      <rect x="4" y="6" width="376" height="86" rx="15" fill={ink}/>
      <rect width="376" height="86" rx="15" fill={mint} stroke={ink} strokeWidth="3.5"/>
      <path d="M23 29h16l7 7h23v24H23z" stroke={ink} strokeWidth="3.5" fill="none" strokeLinejoin="round"/>
      <text x="86" y="54" className="repo-name">dinesykmeldte/</text>
    </g>
  </>;
}

// Keep Copilot in view while the scroll version follows the same connection down to the Mac.
function ModelToMac({ travel }) {
  return <>
    {travel < 1 && <g opacity={1 - travel} transform={'translate(0 ' + (40 - 220 * travel) + ')'} aria-hidden={travel > 0.5}><Models/></g>}
    {travel > 0 && <g opacity={travel} transform={'translate(0 ' + (120 * (1 - travel)) + ')'} aria-hidden={travel < 0.5}><StudioMac/></g>}
    <Copilot x={1098 + 142 * travel} y={777 - 553 * travel} scale={1 - 0.12 * travel}/>
  </>;
}

function Kontekst() {
  return <>
    <text x="88" y="247" className="page-title">Kontekst</text>
    <Lines x={833} y={187} size={40} leading={53} rows={["Det designagenten Los får vite om appen", "din og hvordan dere jobber."]}/>
    <image href={repoImage} x="272" y="292" width="367" height="367"/>
    <image href={skillsImage} x="1143" y="292" width="367" height="367"/>
    <text x="163" y="751" className="section-label">Repoet</text>
    <Lines x={167} y={813} rows={["Her finner Los appens kode, tekster", "og komponenter. Los kan åpne appen", "og se hvordan den virker."]}/>
    <text x="1042" y="751" className="section-label">Skills</text>
    <Lines x={1046} y={813} rows={["Gir Los metoder for designarbeid,", "som å velge Aksel-komponenter, skrive", "klart og lage skisser i Figma."]}/>
  </>;
}

function Sandbox() {
  return <>
    <text x="88" y="247" className="page-title">Sandbox</text>
    <Lines x={833} y={187} size={40} leading={53} rows={["Setter grenser for hvilke filer Copilot kan", "åpne og endre, og hva den kan nå på nettet."]}/>
    <image href={sandboxImage} x="230" y="251" width="1460" height="673" preserveAspectRatio="xMidYMid meet"/>
    <g transform="translate(271 958)">
      <text className="micro" y="0">Eksempler</text>
      <text x="325" y="4" className="example-name">cplt</text>
      <path d="M482 -26v31" stroke="#b8b4c7" strokeWidth="3"/>
      <text x="546" y="4" className="example-name">GitHub Copilot sandbox</text>
    </g>
  </>;
}

function Grillmester({ active }) {
  return <>
    <text x="95" y="271" className="grill-brand">Grillmester</text>
    <text x="88" y="415" className="los-name">Los</text>
    <Lines x={96} y={494} size={43} leading={55} color="#36363d" rows={["Designagenten som skisserer", "rett i appen din."]}/>
    <Lines x={96} y={638} size={35} leading={49} color="#50505a"
      rows={["Grillmester er en plugin for GitHub Copilot.", "Med skills kan Los lage Figma-skisser,", "skrive klart og utfordre en idé."]}/>
    <image href={grillmesterImage} x="1016" y="222" width="810" height="648" role="img"
      aria-label="Grillmesters illustrasjon av en robot ved en kullgrill i et norsk landskap."/>
    <a className="guide-action" href="https://navikt.github.io/grillmester/designer.html" target="_blank" rel="noopener" tabIndex={active ? 0 : -1} aria-label="Åpne Grillmesters designerguide">
      <rect x="96" y="806" width="398" height="85" rx="42.5"/>
      <text x="295" y="860" textAnchor="middle">Åpne designerguiden ↗</text>
    </a>
  </>;
}

function ease(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function Kart({ position, scroll = false }) {
  const travel = ease((position - 0.12) / 0.76);
  const context = ease((position - 1.18) / 0.64);
  const sandbox = ease((position - 2.18) / 0.64);
  const grill = ease((position - 3.18) / 0.64);
  const chapter = Math.round(position);
  return <svg className="kart" viewBox="0 0 1920 1080" aria-label={chapters[chapter].title} role="group">
    <title>{chapters[chapter].title}</title>
    <rect width="1920" height="1080" fill="white"/>
    <g className="mast">
      <text x="93" y="65" className="mast-type">Design med GitHub Copilot</text>
      <text x="1670" y="65" textAnchor="end" className="mast-type">Faggruppe design og KI · Nav</text>
      <text x="1827" y="65" textAnchor="end" className="folio">{String(chapter + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</text>
      <path d="M94 100 H1826" className="mast-rule"/>
      {scroll && <path d={'M94 100 H' + (94 + 1732 * position / (chapters.length - 1))} className="read-progress"/>}
    </g>
    {context < 1 && <g opacity={1 - context} aria-hidden={context > 0.5}><ModelToMac travel={travel}/></g>}
    {context > 0 && sandbox < 1 && <g opacity={context * (1 - sandbox)} aria-hidden={chapter !== 2}><Kontekst/></g>}
    {sandbox > 0 && grill < 1 && <g opacity={sandbox * (1 - grill)} aria-hidden={chapter !== 3}><Sandbox/></g>}
    {grill > 0 && <g opacity={grill} aria-hidden={chapter !== 4}><Grillmester active={chapter === 4}/></g>}
  </svg>;
}
