'use client';

import type { ReactNode } from 'react';

export const diagramSlugs = [
  'websites',
  'web-apps',
  'mobile-apps',
  'business-systems',
  'integrations',
  'ai-automation',
  'data-analytics',
  'support',
] as const;

export type DiagramSlug = (typeof diagramSlugs)[number];

/* ---------- primitives ---------- */

function Bar({
  x,
  y,
  w,
  h = 6,
  o = 0.4,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  o?: number;
}) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="currentColor" opacity={o} />
  );
}

function Box({
  x,
  y,
  w,
  h,
  rx = 6,
  o = 0.3,
  fill = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  o?: number;
  fill?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      fill={fill ? 'currentColor' : 'none'}
      fillOpacity={fill || undefined}
      stroke="currentColor"
      strokeOpacity={o}
    />
  );
}

function Dot({ cx, cy, r = 2.5, o = 0.6 }: { cx: number; cy: number; r?: number; o?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="currentColor" opacity={o} />;
}

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 600 460"
      fill="none"
      className="h-auto w-full text-black dark:text-white"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`dots-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" opacity="0.09" />
        </pattern>
      </defs>

      <rect width="600" height="460" fill={`url(#dots-${id})`} />

      {[
        [12, 12],
        [588, 12],
        [12, 448],
        [588, 448],
      ].map(([x, y], index) => (
        <g key={index} stroke="currentColor" strokeOpacity="0.3">
          <line x1={x - 6} y1={y} x2={x + 6} y2={y} />
          <line x1={x} y1={y - 6} x2={x} y2={y + 6} />
        </g>
      ))}

      {children}
    </svg>
  );
}

/* 01 — Websites & e-commerce */
function WebsitesDiagram({ id }: { id: string }) {
  return (
    <Frame id={id}>
      <Box x={40} y={56} w={520} h={348} rx={12} o={0.55} />

      {/* browser chrome */}
      <line x1="40" y1="96" x2="560" y2="96" stroke="currentColor" strokeOpacity="0.3" />
      <Dot cx={62} cy={76} r={4} o={0.5} />
      <Dot cx={78} cy={76} r={4} o={0.35} />
      <Dot cx={94} cy={76} r={4} o={0.25} />
      <Box x={116} y={66} w={250} h={20} rx={10} o={0.25} />
      <Bar x={128} y={73} w={92} h={6} o={0.3} />
      <rect x="522" y="66" width="24" height="20" rx="6" stroke="currentColor" strokeOpacity="0.3" />

      {/* site nav */}
      <Bar x={62} y={110} w={52} h={9} o={0.8} />
      <Bar x={330} y={112} w={30} h={5} o={0.35} />
      <Bar x={372} y={112} w={36} h={5} o={0.35} />
      <Bar x={420} y={112} w={26} h={5} o={0.35} />
      <Box x={462} y={106} w={78} h={18} rx={9} o={0.55} />

      {/* hero */}
      <rect x="62" y="134" width="476" height="104" rx="8" fill="currentColor" opacity="0.04" />
      <Bar x={84} y={154} w={180} h={13} o={0.85} />
      <Bar x={84} y={176} w={128} h={8} o={0.3} />
      <Bar x={84} y={190} w={96} h={8} o={0.2} />
      <Box x={84} y={210} w={82} h={20} rx={10} o={0.6} />
      <Box x={176} y={210} w={64} h={20} rx={10} o={0.3} />
      <circle cx="472" cy="186" r="38" stroke="currentColor" strokeOpacity="0.22" />
      <circle cx="472" cy="186" r="20" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 6" />

      {/* product cards */}
      {[62, 234, 406].map((x, index) => (
        <g key={x}>
          <Box x={x} y={254} w={132} h={124} rx={6} o={0.32} />
          <rect x={x + 8} y={262} width={116} height={62} rx={4} fill="currentColor" opacity="0.07" />
          <circle cx={x + 36} cy={286} r={12} stroke="currentColor" strokeOpacity="0.25" />
          <Bar x={x + 8} y={332} w={78} h={7} o={0.55} />
          <Bar x={x + 8} y={346} w={44} h={6} o={0.28} />
          <Bar x={x + 8} y={360} w={30} h={8} o={0.75} />
          <rect x={x + 92} y="356" width="32" height="16" rx="8" stroke="currentColor" strokeOpacity="0.45" />
          {index === 0 && (
            <rect x={x + 96} y="258" width="34" height="14" rx="7" fill="currentColor" opacity="0.8" />
          )}
        </g>
      ))}

      <line x1="40" y1="388" x2="560" y2="388" stroke="currentColor" strokeOpacity="0.2" />
      <Bar x={62} y={393} w={40} h={5} o={0.2} />
      <Bar x={500} y={393} w={40} h={5} o={0.2} />

      <path d="M520 300 l0 30 l8 -8 l6 14 l8 -4 l-6 -13 l11 -1 z" fill="currentColor" opacity="0.85" />
    </Frame>
  );
}

/* 02 — Web applications */
function WebAppsDiagram({ id }: { id: string }) {
  return (
    <Frame id={id}>
      <Box x={40} y={54} w={520} h={352} rx={12} o={0.55} />
      <rect x="40" y="54" width="118" height="352" rx="12" fill="currentColor" opacity="0.035" />
      <line x1="158" y1="54" x2="158" y2="406" stroke="currentColor" strokeOpacity="0.25" />

      {/* sidebar */}
      <rect x="60" y="74" width="16" height="16" rx="4" fill="currentColor" opacity="0.8" />
      <Bar x={82} y={79} w={46} h={7} o={0.6} />
      {[116, 148, 180, 212].map((y, index) => (
        <g key={y}>
          <rect x="60" y={y} width="10" height="10" rx="2" stroke="currentColor" strokeOpacity={index === 0 ? 0.8 : 0.3} />
          <Bar x={78} y={y + 2} w={index === 0 ? 58 : 44} h={6} o={index === 0 ? 0.75 : 0.3} />
          {index === 0 && <rect x="46" y={y - 8} width="4" height="26" rx="2" fill="currentColor" opacity="0.8" />}
        </g>
      ))}
      <circle cx="70" cy="378" r="10" fill="currentColor" opacity="0.25" />
      <Bar x={86} y={375} w={38} h={6} o={0.3} />
      <Bar x={86} y={386} w={24} h={5} o={0.2} />

      {/* top bar */}
      <Box x={176} y={70} w={190} h={22} rx={11} o={0.28} />
      <circle cx="190" cy="81" r="4" stroke="currentColor" strokeOpacity="0.4" />
      <Bar x={202} y={78} w={64} h={6} o={0.25} />
      <rect x="470" y="70" width="70" height="22" rx="11" fill="currentColor" opacity="0.8" />
      <Bar x={486} y={78} w={38} h={6} o={0.9} />
      <circle cx="446" cy="81" r="11" stroke="currentColor" strokeOpacity="0.35" />

      {/* KPI cards */}
      {[176, 300, 424].map((x, index) => (
        <g key={x}>
          <Box x={x} y={110} w={112} h={66} rx={7} o={0.3} />
          <Bar x={x + 12} y={122} w={40} h={5} o={0.3} />
          <Bar x={x + 12} y={136} w={index === 1 ? 52 : 38} h={12} o={0.85} />
          <path
            d={`M ${x + 12} 164 l 14 -6 l 12 3 l 14 -9 l 12 4`}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
          <path d={`M ${x + 96} 128 l 5 -3 l 0 6 z`} fill="currentColor" opacity="0.4" />
        </g>
      ))}

      {/* table */}
      <Box x={176} y={190} w={360} h={142} rx={7} o={0.32} />
      <Bar x={190} y={204} w={62} h={7} o={0.55} />
      <Box x={474} y={198} w={48} h={16} rx={8} o={0.3} />
      <line x1="176" y1="224" x2="536" y2="224" stroke="currentColor" strokeOpacity="0.22" />
      {[238, 262, 286, 310].map((y, index) => (
        <g key={y}>
          <circle cx="198" cy={y} r="8" fill="currentColor" opacity="0.18" />
          <Bar x={214} y={y - 3} w={92} h={6} o={0.35} />
          <Bar x={332} y={y - 3} w={52} h={6} o={0.22} />
          <rect
            x="438"
            y={y - 8}
            width="60"
            height="16"
            rx="8"
            fill="currentColor"
            fillOpacity={index % 2 === 0 ? 0.65 : 0.12}
            stroke="currentColor"
            strokeOpacity={index % 2 === 0 ? 0 : 0.25}
          />
        </g>
      ))}

      {/* mini chart */}
      <Box x={176} y={346} w={360} h={44} rx={7} o={0.3} />
      {[
        [196, 18],
        [223, 27],
        [250, 12],
        [277, 32],
        [304, 22],
        [331, 38],
        [358, 16],
        [385, 29],
        [412, 20],
        [439, 34],
        [466, 14],
        [493, 24],
      ].map(([x, h]) => (
        <rect key={x} x={x} y={378 - h} width="12" height={h} rx="2" fill="currentColor" opacity="0.4" />
      ))}
      <line x1="190" y1="378" x2="522" y2="378" stroke="currentColor" strokeOpacity="0.2" />
    </Frame>
  );
}

/* 03 — Mobile apps */
function MobileAppsDiagram({ id }: { id: string }) {
  return (
    <Frame id={id}>
      {/* back phone */}
      <g opacity="0.75">
        <rect x="318" y="84" width="170" height="336" rx="28" stroke="currentColor" strokeOpacity="0.45" />
        <rect x="332" y="108" width="142" height="288" rx="18" stroke="currentColor" strokeOpacity="0.22" />
        <line x1="384" y1="96" x2="422" y2="96" stroke="currentColor" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
        <rect x="344" y="126" width="118" height="80" rx="8" stroke="currentColor" strokeOpacity="0.28" />
        <circle cx="438" cy="146" r="7" stroke="currentColor" strokeOpacity="0.28" />
        <path d="M 352 198 l 20 -24 l 14 16 l 12 -12 l 26 20" stroke="currentColor" strokeOpacity="0.28" fill="none" />
        <Bar x={344} y={216} w={82} h={8} o={0.55} />
        <Bar x={344} y={230} w={54} h={6} o={0.25} />
        <Box x={344} y={248} w={118} h={26} rx={13} o={0.4} />
        <Bar x={374} y={258} w={58} h={6} o={0.45} />
        <Dot cx={408} cy={300} r={18} o={0.12} />
        <path d="M 400 300 l 6 6 l 10 -12" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" fill="none" />
        <Bar x={380} y={330} w={56} h={6} o={0.3} />
        <Bar x={368} y={344} w={80} h={6} o={0.18} />
      </g>

      {/* front phone */}
      <rect x="126" y="54" width="176" height="352" rx="30" stroke="currentColor" strokeOpacity="0.65" />
      <rect x="140" y="78" width="148" height="304" rx="20" stroke="currentColor" strokeOpacity="0.22" />
      <line x1="190" y1="66" x2="238" y2="66" stroke="currentColor" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />

      <Bar x={158} y={92} w={30} h={5} o={0.3} />
      <Bar x={250} y={92} w={22} h={5} o={0.3} />

      <circle cx="166" cy="118" r="9" fill="currentColor" opacity="0.2" />
      <Bar x={182} y={112} w={54} h={7} o={0.7} />
      <Bar x={182} y={123} w={34} h={5} o={0.25} />

      <Box x={156} y={140} w={116} h={20} rx={10} o={0.28} />
      <circle cx="168" cy="150" r="3.5" stroke="currentColor" strokeOpacity="0.4" />
      <Bar x={178} y={147} w={40} h={5} o={0.22} />

      {[174, 232, 290].map((y, index) => (
        <g key={y}>
          <Box x={156} y={y} w={116} h={48} rx={8} o={0.3} />
          <rect x="164" y={y + 8} width="32" height="32" rx="5" stroke="currentColor" strokeOpacity="0.26" />
          <path d={`M 168 ${y + 34} l 8 -10 l 6 7 l 5 -5 l 7 8`} stroke="currentColor" strokeOpacity="0.26" fill="none" />
          <Bar x={204} y={y + 10} w={54} h={6} o={0.5} />
          <Bar x={204} y={y + 22} w={38} h={5} o={0.22} />
          <Bar x={204} y={y + 33} w={22} h={6} o={0.65} />
          {index === 0 && <circle cx={262} cy={y + 12} r="3.5" stroke="currentColor" strokeOpacity="0.4" />}
        </g>
      ))}

      <line x1="156" y1="344" x2="272" y2="344" stroke="currentColor" strokeOpacity="0.2" />
      {[176, 204, 232, 260].map((cx, index) => (
        <g key={cx}>
          <rect
            x={cx - 6}
            y="354"
            width="12"
            height="12"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeOpacity={index === 0 ? 0.65 : 0.28}
          />
          {index === 0 && <circle cx={cx} cy="373" r="2" fill="currentColor" opacity="0.7" />}
        </g>
      ))}
      <line x1="188" y1="398" x2="240" y2="398" stroke="currentColor" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />

      <path d="M 304 190 C 316 190, 316 174, 330 174" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 7" fill="none" />
      <circle cx="304" cy="190" r="3" fill="currentColor" opacity="0.6" />
      <Dot cx={330} cy={174} r={3} o={0.6} />
    </Frame>
  );
}

/**
 * Returns the first t (0..1) where the segment from (cx,cy) to (tx,ty)
 * crosses the given rectangle. Used to stop connector lines at block edges
 * instead of running into their centres.
 */
function firstRectCrossing(
  cx: number,
  cy: number,
  tx: number,
  ty: number,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
): number {
  const dx = tx - cx;
  const dy = ty - cy;
  const hits: number[] = [];

  if (dx !== 0) {
    const tLeft = (rx - cx) / dx;
    if (tLeft > 0 && tLeft <= 1) {
      const y = cy + tLeft * dy;
      if (y >= ry && y <= ry + rh) hits.push(tLeft);
    }
    const tRight = (rx + rw - cx) / dx;
    if (tRight > 0 && tRight <= 1) {
      const y = cy + tRight * dy;
      if (y >= ry && y <= ry + rh) hits.push(tRight);
    }
  }

  if (dy !== 0) {
    const tTop = (ry - cy) / dy;
    if (tTop > 0 && tTop <= 1) {
      const x = cx + tTop * dx;
      if (x >= rx && x <= rx + rw) hits.push(tTop);
    }
    const tBottom = (ry + rh - cy) / dy;
    if (tBottom > 0 && tBottom <= 1) {
      const x = cx + tBottom * dx;
      if (x >= rx && x <= rx + rw) hits.push(tBottom);
    }
  }

  return hits.length ? Math.min(...hits) : 1;
}

/* 04 — Business systems & ERP */
function BusinessSystemsDiagram({ id }: { id: string }) {
  const nodes = [
    { x: 48, y: 62 },
    { x: 234, y: 24 },
    { x: 420, y: 62 },
    { x: 48, y: 354 },
    { x: 234, y: 392 },
    { x: 420, y: 354 },
  ];
  const cx = 300;
  const cy = 230;

  return (
    <Frame id={id}>
      <ellipse
        cx={cx}
        cy={cy}
        rx="240"
        ry="170"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeDasharray="3 8"
      />

      {nodes.map((node, index) => {
        const nodeCx = node.x + 66;
        const nodeCy = node.y + 21;
        const dx = nodeCx - cx;
        const dy = nodeCy - cy;
        const length = Math.hypot(dx, dy) || 1;

        // Start at the ERP block's edge, end just before the module's edge.
        const tStart = firstRectCrossing(cx, cy, nodeCx, nodeCy, 208, 196, 184, 68);
        const tEnd = firstRectCrossing(cx, cy, nodeCx, nodeCy, node.x, node.y, 132, 42);
        const gap = 7;

        const x1 = cx + dx * tStart;
        const y1 = cy + dy * tStart;
        const x2 = cx + dx * tEnd - (dx / length) * gap;
        const y2 = cy + dy * tEnd - (dy / length) * gap;

        return (
          <g key={index}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity="0.18" />
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeDasharray="3 9"
              className="animate-dash"
            />
          </g>
        );
      })}

      {/* core */}
      <rect x="208" y="196" width="184" height="68" rx="10" fill="currentColor" fillOpacity="0.9" />
      <rect x="222" y="212" width="20" height="20" rx="5" fill="#ffffff" opacity="0.85" className="dark:fill-black" />
      <rect x="252" y="214" width="72" height="9" rx="4" fill="#ffffff" opacity="0.85" className="dark:fill-black" />
      <rect x="252" y="229" width="48" height="6" rx="3" fill="#ffffff" opacity="0.45" className="dark:fill-black" />
      <rect x="222" y="244" width="120" height="6" rx="3" fill="#ffffff" opacity="0.25" className="dark:fill-black" />

      {nodes.map((node, index) => (
        <g key={`n-${index}`}>
          <rect x={node.x} y={node.y} width="132" height="42" rx="7" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeOpacity="0.34" />
          <rect x={node.x + 10} y={node.y + 11} width="20" height="20" rx="4" stroke="currentColor" strokeOpacity="0.4" />
          <rect x={node.x + 18} y={node.y + 17} width="4" height="8" rx="1" fill="currentColor" opacity="0.45" />
          <rect x={node.x + 24} y={node.y + 17} width="4" height="8" rx="1" fill="currentColor" opacity="0.45" />
          <Bar x={node.x + 38} y={node.y + 13} w={58} h={6} o={0.55} />
          <Bar x={node.x + 38} y={node.y + 25} w={38} h={4} o={0.22} />
          <circle cx={node.x + 120} cy={node.y + 12} r="3" fill="currentColor" className="animate-node-pulse" />
        </g>
      ))}
    </Frame>
  );
}

/* 05 — Systems integration */
function IntegrationsDiagram({ id }: { id: string }) {
  return (
    <Frame id={id}>
      {/* left system */}
      <Box x={40} y={132} w={168} h={166} rx={10} o={0.5} />
      <rect x="56" y="148" width="18" height="18" rx="4" fill="currentColor" opacity="0.7" />
      <Bar x={82} y={152} w={58} h={7} o={0.55} />
      <line x1="40" y1="180" x2="208" y2="180" stroke="currentColor" strokeOpacity="0.22" />
      {[194, 220, 246, 272].map((y, index) => (
        <g key={y}>
          <rect x="56" y={y} width="12" height="12" rx="3" stroke="currentColor" strokeOpacity="0.35" />
          <Bar x={76} y={y + 3} w={index === 0 ? 70 : 56} h={5} o={index === 0 ? 0.5 : 0.25} />
        </g>
      ))}

      {/* right system */}
      <Box x={392} y={132} w={168} h={166} rx={10} o={0.5} />
      <rect x="408" y="148" width="18" height="18" rx="4" stroke="currentColor" strokeOpacity="0.5" />
      <Bar x={434} y={152} w={58} h={7} o={0.55} />
      <line x1="392" y1="180" x2="560" y2="180" stroke="currentColor" strokeOpacity="0.22" />
      {[194, 220, 246, 272].map((y, index) => (
        <g key={y}>
          <rect x="408" y={y} width="12" height="12" rx="3" stroke="currentColor" strokeOpacity="0.35" />
          <Bar x={428} y={y + 3} w={index === 0 ? 70 : 56} h={5} o={index === 0 ? 0.5 : 0.25} />
        </g>
      ))}

      {/* bus */}
      <line x1="208" y1="196" x2="392" y2="196" stroke="currentColor" strokeOpacity="0.32" />
      <line x1="208" y1="244" x2="392" y2="244" stroke="currentColor" strokeOpacity="0.32" />
      <line
        x1="208"
        y1="220"
        x2="392"
        y2="220"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeDasharray="4 8"
        className="animate-dash"
      />
      {[236, 284, 332].map((x) => (
        <g key={x}>
          <rect x={x} y="208" width="24" height="24" rx="5" fill="currentColor" opacity="0.72" />
          <rect x={x + 6} y="215" width="12" height="2.5" rx="1" fill="#ffffff" opacity="0.7" className="dark:fill-black" />
          <rect x={x + 6} y="221" width="9" height="2.5" rx="1" fill="#ffffff" opacity="0.45" className="dark:fill-black" />
        </g>
      ))}
      <path d="M 202 190 l -8 6 l 8 6" stroke="currentColor" strokeOpacity="0.55" fill="none" />
      <path d="M 398 190 l 8 6 l -8 6" stroke="currentColor" strokeOpacity="0.55" fill="none" />

      {/* API node */}
      <path
        d="M 300 96 l 26 15 l 0 30 l -26 15 l -26 -15 l 0 -30 z"
        fill="currentColor"
        fillOpacity="0.05"
        stroke="currentColor"
        strokeOpacity="0.45"
      />
      <Bar x={286} y={130} w={28} h={5} o={0.5} />
      <line x1="300" y1="156" x2="300" y2="196" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 6" />
      <circle cx="300" cy="196" r="3" fill="currentColor" opacity="0.6" />

      {/* cloud */}
      <path
        d="M 262 330 a 18 18 0 0 1 4 -35 a 26 26 0 0 1 50 -6 a 20 20 0 0 1 18 34 z"
        fill="currentColor"
        fillOpacity="0.05"
        stroke="currentColor"
        strokeOpacity="0.4"
      />
      <line x1="300" y1="244" x2="300" y2="286" stroke="currentColor" strokeOpacity="0.28" strokeDasharray="3 6" />
      <circle cx="300" cy="244" r="3" fill="currentColor" opacity="0.6" />
    </Frame>
  );
}

/* 06 — AI & automation */
function AiAutomationDiagram({ id }: { id: string }) {
  const inputs = [104, 214, 324];
  const outputs = [
    { y: 104, kind: 'mail' },
    { y: 214, kind: 'db' },
    { y: 324, kind: 'chart' },
  ];

  return (
    <Frame id={id}>
      {inputs.map((y, index) => (
        <g key={y}>
          <Box x={42} y={y} w={96} h={62} rx={7} o={0.35} />
          <rect x="54" y={y + 10} width="18" height="22" rx="3" fill="currentColor" opacity="0.3" />
          <Bar x={78} y={y + 12} w={44} h={5} o={0.4} />
          <Bar x={78} y={y + 23} w={30} h={4} o={0.2} />
          <Bar x={54} y={y + 44} w={62} h={5} o={0.18} />
          <path
            d={`M 138 ${y + 31} C 190 ${y + 31}, 210 230, 246 230`}
            fill="none"
            stroke="currentColor"
            strokeOpacity={index === 1 ? 0.5 : 0.25}
            strokeDasharray={index === 0 ? '4 7' : undefined}
          />
        </g>
      ))}

      {/* AI core */}
      <path
        d="M 300 172 l 52 30 l 0 56 l -52 30 l -52 -30 l 0 -56 z"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.5"
      />
      <circle cx="300" cy="230" r="14" stroke="currentColor" strokeOpacity="0.6" />
      <circle cx="300" cy="230" r="5" fill="currentColor" className="animate-node-pulse" />
      <Bar x={282} y={262} w={36} h={5} o={0.4} />

      {outputs.map(({ y }, index) => (
        <g key={y}>
          <path
            d={`M 352 230 C 392 230, 400 ${y + 30}, 424 ${y + 30}`}
            fill="none"
            stroke="currentColor"
            strokeOpacity={index === 1 ? 0.5 : 0.25}
            strokeDasharray={index === 2 ? '4 7' : undefined}
          />
          <path d={`M 418 ${y + 26} l 8 4 l -8 4`} fill="currentColor" opacity="0.45" />
        </g>
      ))}

      {/* outputs */}
      <g>
        <Box x={430} y={80} w={124} h={72} rx={7} o={0.35} />
        <path d="M 446 96 h 28 v 18 h -28 z" stroke="currentColor" strokeOpacity="0.4" fill="none" />
        <path d="M 446 96 l 14 11 l 14 -11" stroke="currentColor" strokeOpacity="0.4" fill="none" />
        <Bar x={482} y={100} w={56} h={5} o={0.4} />
        <Bar x={482} y={112} w={38} h={4} o={0.2} />
        <Bar x={446} y={128} w={84} h={5} o={0.18} />
      </g>

      <g>
        <ellipse cx="492" cy="196" rx="30" ry="10" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <path d="M 462 196 v 44 a 30 10 0 0 0 60 0 v -44" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <Bar x={474} y={214} w={36} h={4} o={0.2} />
        <Bar x={474} y={224} w={28} h={4} o={0.2} />
      </g>

      <g>
        <Box x={430} y={300} w={124} h={72} rx={7} o={0.35} />
        <line x1="444" y1="356" x2="540" y2="356" stroke="currentColor" strokeOpacity="0.25" />
        {[
          [452, 26],
          [470, 40],
          [488, 18],
          [506, 32],
        ].map(([x, h]) => (
          <rect key={x} x={x} y={356 - h} width="12" height={h} rx="2" fill="currentColor" opacity="0.45" />
        ))}
        <Bar x={444} y={312} w={46} h={5} o={0.4} />
      </g>
    </Frame>
  );
}

/* 07 — Data & analytics */
function DataAnalyticsDiagram({ id }: { id: string }) {
  return (
    <Frame id={id}>
      <Box x={40} y={50} w={520} h={360} rx={12} o={0.5} />

      <Bar x={62} y={70} w={84} h={8} o={0.7} />
      <Box x={452} y={64} w={84} h={20} rx={10} o={0.28} />
      <Bar x={466} y={71} w={44} h={5} o={0.25} />
      <line x1="40" y1="94" x2="560" y2="94" stroke="currentColor" strokeOpacity="0.18" />

      {/* KPI tiles */}
      {[62, 228, 394].map((x, index) => (
        <g key={x}>
          <Box x={x} y={108} w={146} h={72} rx={7} o={0.3} />
          <Bar x={x + 12} y={120} w={44} h={5} o={0.28} />
          <Bar x={x + 12} y={134} w={index === 1 ? 64 : 48} h={13} o={0.8} />
          <path
            d={`M ${x + 12} 166 l 12 -4 l 10 2 l 12 -8 l 10 5 l 12 -7 l 10 3`}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <path d={`M ${x + 122} 126 l 6 -4 l 0 8 z`} fill="currentColor" opacity="0.4" />
        </g>
      ))}

      {/* line chart */}
      <Box x={62} y={196} w={296} h={156} rx={7} o={0.3} />
      {[224, 256, 288, 320].map((y) => (
        <line key={y} x1="78" y1={y} x2="342" y2={y} stroke="currentColor" strokeOpacity="0.1" />
      ))}
      <path
        d="M 78 330 L 110 306 L 142 314 L 174 276 L 206 286 L 238 244 L 270 256 L 302 222 L 334 234 L 334 344 L 78 344 Z"
        fill="currentColor"
        opacity="0.06"
      />
      <polyline
        points="78,330 110,306 142,314 174,276 206,286 238,244 270,256 302,222 334,234"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
      {[
        [110, 306],
        [174, 276],
        [238, 244],
        [302, 222],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="currentColor" opacity="0.65" />
      ))}

      {/* donut */}
      <circle cx="458" cy="250" r="52" stroke="currentColor" strokeOpacity="0.18" />
      <path d="M 458 198 a 52 52 0 0 1 45 78" fill="none" stroke="currentColor" strokeOpacity="0.75" strokeWidth="14" />
      <path d="M 503 276 a 52 52 0 0 1 -45 26" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="14" />
      <circle cx="458" cy="250" r="26" stroke="currentColor" strokeOpacity="0.2" />
      <Bar x={444} y={246} w={28} h={4} o={0.3} />

      <rect x="404" y="320" width="10" height="10" rx="2" fill="currentColor" opacity="0.7" />
      <Bar x={420} y={322} w={52} h={5} o={0.3} />
      <rect x="404" y="340" width="10" height="10" rx="2" fill="currentColor" opacity="0.3" />
      <Bar x={420} y={342} w={40} h={5} o={0.2} />
    </Frame>
  );
}

/* 08 — Support & maintenance */
function SupportDiagram({ id }: { id: string }) {
  return (
    <Frame id={id}>
      <Box x={40} y={50} w={520} h={360} rx={12} o={0.5} />

      <Bar x={62} y={70} w={78} h={8} o={0.7} />
      <rect x="470" y="64" width="70" height="20" rx="10" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.3" />
      <Dot cx={484} cy={74} r={3.5} o={0.85} />
      <Bar x={494} y={71} w={34} h={5} o={0.35} />
      <line x1="40" y1="94" x2="560" y2="94" stroke="currentColor" strokeOpacity="0.18" />

      {/* uptime graph */}
      <Box x={62} y={110} w={476} h={150} rx={7} o={0.28} />
      {[140, 170, 200, 230].map((y) => (
        <line key={y} x1="78" y1={y} x2="522" y2={y} stroke="currentColor" strokeOpacity="0.08" />
      ))}
      <path
        d="M 78 214 L 150 214 L 172 172 L 196 246 L 220 214 L 300 214 L 322 184 L 346 240 L 370 214 L 438 214 L 460 196 L 482 232 L 506 214 L 522 214 L 522 244 L 78 244 Z"
        fill="currentColor"
        opacity="0.06"
      />
      <path
        d="M 78 214 L 150 214 L 172 172 L 196 246 L 220 214 L 300 214 L 322 184 L 346 240 L 370 214 L 438 214 L 460 196 L 482 232 L 506 214 L 522 214"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {[
        [172, 172],
        [322, 184],
        [482, 232],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="6" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.6" />
          <circle cx={x} cy={y} r="2" fill="currentColor" opacity="0.8" />
          <line x1={x} y1={y + 8} x2={x} y2={252} stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 5" />
        </g>
      ))}

      {/* metric cards */}
      {[
        { x: 62, label: 'Uptime', value: 72 },
        { x: 228, label: 'Incidents', value: 46 },
        { x: 394, label: 'Response', value: 58 },
      ].map((card, index) => (
        <g key={card.x}>
          <Box x={card.x} y={274} w={146} h={116} rx={7} o={0.3} />
          <Bar x={card.x + 12} y={288} w={40} h={5} o={0.28} />
          <Bar x={card.x + 12} y={302} w={card.value} h={13} o={0.8} />
          <path
            d={`M ${card.x + 12} 340 l 14 -5 l 12 4 l 14 -9 l 12 6`}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
          {index === 2 ? (
            <g>
              <circle cx={card.x + 120} cy={294} r="16" stroke="currentColor" strokeOpacity="0.25" />
              <path
                d={`M ${card.x + 120} 278 A 16 16 0 0 1 ${card.x + 136} 294`}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.7"
                strokeWidth="3"
              />
              <line
                x1={card.x + 120}
                y1="294"
                x2={card.x + 129}
                y2="285"
                stroke="currentColor"
                strokeOpacity="0.7"
                strokeWidth="2"
              />
              <circle cx={card.x + 120} cy="294" r="2" fill="currentColor" opacity="0.8" />
            </g>
          ) : (
            <g>
              <circle cx={card.x + 120} cy={296} r="10" stroke="currentColor" strokeOpacity="0.25" />
              <path
                d={`M ${card.x + 115} 296 l 4 4 l 6 -8`}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="1.8"
              />
            </g>
          )}
        </g>
      ))}
    </Frame>
  );
}

const registry: Record<DiagramSlug, (props: { id: string }) => JSX.Element> = {
  websites: WebsitesDiagram,
  'web-apps': WebAppsDiagram,
  'mobile-apps': MobileAppsDiagram,
  'business-systems': BusinessSystemsDiagram,
  integrations: IntegrationsDiagram,
  'ai-automation': AiAutomationDiagram,
  'data-analytics': DataAnalyticsDiagram,
  support: SupportDiagram,
};

export function ServiceHeroDiagram({ slug }: { slug: DiagramSlug }) {
  const Diagram = registry[slug];
  return <Diagram id={slug} />;
}
