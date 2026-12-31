/**
 * Shared drawing parts. Every diagram uses a 340-unit-wide canvas shown at
 * about its natural size, so labels stay readable on a phone.
 */

type Tone = "plain" | "signal" | "ghost";

const boxTone: Record<Tone, string> = {
  plain: "fill-paper stroke-ink",
  signal: "fill-signal stroke-ink dark:stroke-signal",
  ghost: "fill-none stroke-muted",
};

const titleTone: Record<Tone, string> = {
  plain: "fill-ink",
  signal: "fill-on-signal",
  ghost: "fill-muted",
};

const noteTone: Record<Tone, string> = {
  plain: "fill-muted",
  signal: "fill-on-signal",
  ghost: "fill-muted",
};

interface CanvasProps {
  height: number;
  label: string;
  children: React.ReactNode;
}

export const Canvas = ({ height, label, children }: CanvasProps) => (
  <svg
    viewBox={`0 0 340 ${height}`}
    role="img"
    aria-label={label}
    className="block h-auto w-full max-w-[24rem]"
  >
    {children}
  </svg>
);

interface NodeProps {
  x: number;
  y: number;
  width: number;
  title: string;
  note?: string;
  tone?: Tone;
}

export const NODE_HEIGHT = 56;

export const Node = ({ x, y, width, title, note, tone = "plain" }: NodeProps) => (
  <g>
    <rect
      x={x}
      y={y}
      width={width}
      height={NODE_HEIGHT}
      rx={3}
      strokeWidth={1.5}
      strokeDasharray={tone === "ghost" ? "4 4" : undefined}
      className={boxTone[tone]}
    />
    <text
      x={x + width / 2}
      y={y + (note ? 25 : 33)}
      textAnchor="middle"
      fontSize={15}
      fontWeight={700}
      className={titleTone[tone]}
    >
      {title}
    </text>
    {note && (
      <text
        x={x + width / 2}
        y={y + 43}
        textAnchor="middle"
        fontSize={12.5}
        className={noteTone[tone]}
      >
        {note}
      </text>
    )}
  </g>
);

interface ArrowProps {
  from: [number, number];
  to: [number, number];
}

/** A straight vertical or horizontal arrow. */
export const Arrow = ({ from: [x1, y1], to: [x2, y2] }: ArrowProps) => {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g className="fill-none stroke-ink" strokeWidth={1.5}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path
        d="M-7 -4.5 L0 0 L-7 4.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        transform={`translate(${x2} ${y2}) rotate(${angle})`}
      />
    </g>
  );
};

interface LabelProps {
  x: number;
  y: number;
  anchor?: "start" | "middle" | "end";
  children: string;
}

export const Label = ({ x, y, anchor = "middle", children }: LabelProps) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={12.5} className="fill-muted">
    {children}
  </text>
);
