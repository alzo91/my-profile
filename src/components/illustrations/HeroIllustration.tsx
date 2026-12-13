import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";

/*
 * Hand-built SVG after the LinkedIn cover (assets/Capa LinkedIn Ilustrada.png):
 * code → web panel → mobile app (highlight) → AI core → servers + cloud.
 * Colors come from theme variables, so it works in light and dark.
 * Motion (02-design.md §4): nodes fade in left→right (~600ms), dashed connectors
 * flow (12s loop), AI ring pulses (4s loop). All of it stops with reduced motion.
 */
const styles = `
.hi-node{animation:hi-in 240ms cubic-bezier(0.22,1,0.36,1) both;animation-delay:calc(var(--i,0) * 90ms)}
.hi-flow{stroke-dasharray:5 6;animation:hi-flow 12s linear infinite}
.hi-pulse{transform-box:fill-box;transform-origin:center;animation:hi-pulse 4s ease-in-out infinite}
@keyframes hi-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes hi-flow{to{stroke-dashoffset:-132}}
@keyframes hi-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
@media (prefers-reduced-motion:reduce){.hi-node,.hi-flow,.hi-pulse{animation:none!important}}
`;

const STAR =
  "M0 -25 C3 -7 7 -3 25 0 C7 3 3 7 0 25 C-3 7 -7 3 -25 0 C-7 -3 -3 -7 0 -25 Z";
/** lucide "cloud" outline, 24×24 grid. */
const CLOUD = "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z";

function Node({ i, children }: { i: number; children: ReactNode }) {
  return (
    <g className="hi-node" style={{ "--i": i } as CSSProperties}>
      {children}
    </g>
  );
}

function Connector({
  d,
  color,
  opacity = 1,
}: {
  d: string;
  color: string;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      className="hi-flow"
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  );
}

function Dot({ x, y, color }: { x: number; y: number; color: string }) {
  return <circle cx={x} cy={y} r={3.5} fill={color} />;
}

function AiCore({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const s = r / 50;
  return (
    <>
      <circle
        className="hi-pulse"
        cx={cx}
        cy={cy}
        r={r * 1.34}
        fill="none"
        stroke="var(--ai)"
        strokeOpacity={0.55}
        strokeWidth={1}
        strokeDasharray="3 4"
      />
      <circle cx={cx} cy={cy} r={r} fill="var(--surface)" />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--ai)"
        fillOpacity={0.12}
        stroke="var(--ai)"
        strokeWidth={2}
      />
      <g
        transform={`translate(${cx - 3 * s} ${cy - 4 * s}) scale(${s * 0.95})`}
        fill="none"
        stroke="var(--ai)"
        strokeWidth={2.2 / s}
        strokeLinejoin="round"
      >
        <path d={STAR} />
        <path d={STAR} transform="translate(24 27) scale(0.36)" />
      </g>
    </>
  );
}

function Cloud({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <path
      d={CLOUD}
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="var(--surface)"
      stroke="var(--cloud)"
      strokeWidth={2 / scale}
      strokeLinejoin="round"
    />
  );
}

/** Phone frame; the largest and brightest node, with the amber CTA bar. */
function Phone({
  x,
  y,
  w,
  h,
  rows,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rows: number;
}) {
  const pad = w * 0.11;
  const inner = w - pad * 2;
  const rowGap = h * 0.11;
  const rowStart = y + h * 0.44;
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={w * 0.17}
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeWidth={2.5}
      />
      <rect
        x={x + w / 2 - w * 0.12}
        y={y + h * 0.04}
        width={w * 0.24}
        height={4}
        rx={2}
        fill="var(--text-muted)"
        fillOpacity={0.5}
      />
      <rect
        x={x + pad}
        y={y + h * 0.1}
        width={inner * 0.6}
        height={10}
        rx={5}
        fill="var(--text)"
      />
      <rect
        x={x + pad}
        y={y + h * 0.16}
        width={inner}
        height={h * 0.2}
        rx={12}
        fill="var(--accent-strong)"
        fillOpacity={0.55}
      />
      {Array.from({ length: rows }, (_, i) => {
        const cy = rowStart + i * rowGap;
        return (
          <g key={i}>
            <circle
              cx={x + pad + 11}
              cy={cy}
              r={11}
              fill="var(--surface-raised)"
              stroke="var(--border)"
            />
            <rect
              x={x + pad + 30}
              y={cy - 3.5}
              width={inner - 30}
              height={7}
              rx={3.5}
              fill="var(--text-muted)"
              fillOpacity={0.35}
            />
          </g>
        );
      })}
      <rect
        x={x + pad}
        y={y + h - pad - h * 0.09}
        width={inner}
        height={h * 0.09}
        rx={h * 0.045}
        fill="var(--impact)"
      />
    </>
  );
}

function FullIllustration() {
  const bars = [
    { h: 52, hi: false },
    { h: 92, hi: false },
    { h: 72, hi: false },
    { h: 124, hi: true },
    { h: 104, hi: false },
  ];
  const codeLines = [
    { x: 0, w: 32, c: "var(--ai)" },
    { x: 38, w: 62, c: "var(--accent)" },
    { x: 16, w: 46, c: "var(--impact)" },
    { x: 68, w: 58, c: "var(--text-muted)" },
    { x: 32, w: 72, c: "var(--cloud)" },
    { x: 16, w: 26, c: "var(--ai)" },
    { x: 48, w: 80, c: "var(--text-muted)" },
    { x: 0, w: 42, c: "var(--accent)" },
  ];
  const lineRows = [0, 0, 1, 1, 2, 3, 3, 4];

  return (
    <svg
      viewBox="0 0 760 450"
      className="h-auto w-full"
      aria-hidden
      focusable="false"
    >
      <style>{styles}</style>

      {/* Connectors first, so nodes sit on top of them. */}
      <Node i={1}>
        <Connector
          d="M100 142 C100 200 110 232 128 232"
          color="var(--text-muted)"
          opacity={0.6}
        />
        <Dot x={128} y={232} color="var(--text-muted)" />
      </Node>
      <Node i={3}>
        <Connector
          d="M502 150 C536 150 526 212 552 212"
          color="var(--accent)"
        />
        <Dot x={502} y={150} color="var(--accent)" />
        <Connector
          d="M502 332 C560 342 578 362 618 362"
          color="var(--text-muted)"
          opacity={0.6}
        />
        <Dot x={618} y={362} color="var(--text-muted)" />
      </Node>
      <Node i={4}>
        <Connector d="M626 168 C634 112 642 80 656 72" color="var(--ai)" />
        <Dot x={656} y={72} color="var(--ai)" />
        <Connector d="M650 214 C676 222 684 262 686 298" color="var(--ai)" />
        <Dot x={686} y={298} color="var(--ai)" />
        <Connector
          d="M716 96 C734 160 732 250 724 298"
          color="var(--cloud)"
          opacity={0.7}
        />
      </Node>

      {/* Code window */}
      <Node i={0}>
        <rect
          x={10}
          y={30}
          width={180}
          height={112}
          rx={12}
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth={1.5}
        />
        {codeLines.map((l, i) => (
          <rect
            key={i}
            x={28 + l.x}
            y={48 + lineRows[i] * 18}
            width={l.w}
            height={8}
            rx={4}
            fill={l.c}
            fillOpacity={l.c === "var(--text-muted)" ? 0.45 : 0.9}
          />
        ))}
      </Node>

      {/* Web panel with bar chart */}
      <Node i={1}>
        <rect
          x={130}
          y={150}
          width={250}
          height={200}
          rx={12}
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth={1.5}
        />
        <line
          x1={130}
          y1={182}
          x2={380}
          y2={182}
          stroke="var(--border)"
          strokeWidth={1.5}
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={150 + i * 16}
            cy={166}
            r={4.5}
            fill="var(--text-muted)"
            fillOpacity={0.45}
          />
        ))}
        {bars.map((b, i) => (
          <rect
            key={i}
            x={152 + i * 34}
            y={330 - b.h}
            width={22}
            height={b.h}
            rx={4}
            fill={b.hi ? "var(--accent)" : "var(--cloud)"}
            fillOpacity={b.hi ? 0.9 : 0.22}
          />
        ))}
      </Node>

      {/* Mobile app (highlight) */}
      <Node i={2}>
        <Phone x={330} y={40} w={172} h={360} rows={3} />
      </Node>

      {/* AI core */}
      <Node i={3}>
        <AiCore cx={600} cy={212} r={50} />
      </Node>

      {/* Cloud + servers */}
      <Node i={4}>
        <Cloud x={642} y={6} scale={4.6} />
        {[0, 1, 2].map((i) => {
          const y = 300 + i * 46;
          return (
            <g key={i}>
              <rect
                x={618}
                y={y}
                width={132}
                height={36}
                rx={8}
                fill="var(--surface)"
                stroke="var(--border)"
                strokeWidth={1.5}
              />
              <circle
                cx={636}
                cy={y + 18}
                r={4.5}
                fill={i === 2 ? "var(--impact)" : "var(--accent)"}
              />
              <rect
                x={652}
                y={y + 15}
                width={82}
                height={6}
                rx={3}
                fill="var(--text-muted)"
                fillOpacity={0.4}
              />
            </g>
          );
        })}
      </Node>
    </svg>
  );
}

function CompactIllustration() {
  return (
    <svg
      viewBox="0 0 360 240"
      className="h-60 w-full"
      aria-hidden
      focusable="false"
    >
      <style>{styles}</style>
      <Node i={1}>
        <Connector d="M146 96 C176 96 168 132 190 132" color="var(--accent)" />
        <Dot x={146} y={96} color="var(--accent)" />
      </Node>
      <Node i={2}>
        <Connector d="M246 112 C256 82 262 70 276 66" color="var(--ai)" />
        <Dot x={276} y={66} color="var(--ai)" />
      </Node>

      <Node i={0}>
        <Phone x={40} y={12} w={106} h={216} rows={2} />
      </Node>
      <Node i={1}>
        <AiCore cx={226} cy={134} r={34} />
      </Node>
      <Node i={2}>
        <Cloud x={266} y={26} scale={3.6} />
      </Node>
    </svg>
  );
}

/**
 * Decorative (aria-hidden): the hero text carries the meaning.
 * Full variant from 768px; compact (phone + AI core + cloud, 240px) below.
 */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="hidden md:block">
        <FullIllustration />
      </div>
      <div className="md:hidden">
        <CompactIllustration />
      </div>
    </div>
  );
}
