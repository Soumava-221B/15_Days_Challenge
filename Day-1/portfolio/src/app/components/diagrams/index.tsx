import { DiagramId } from "@/types";
import { Arrow, Canvas, Label, Node } from "./parts";

const Sia = () => (
  <Canvas
    height={304}
    label="Clients use the Android app and the coaching team uses the admin portal. Both connect to one FastAPI backend, which stores data in PostgreSQL."
  >
    <Label x={81} y={13}>Clients</Label>
    <Label x={259} y={13}>Coaching team</Label>
    <Node x={1} y={24} width={160} title="Android app" note="Kotlin, Compose" />
    <Node x={179} y={24} width={160} title="Admin portal" note="React, TypeScript" />
    <Arrow from={[81, 81]} to={[81, 121]} />
    <Arrow from={[259, 81]} to={[259, 121]} />
    <Node x={1} y={124} width={338} title="API" note="FastAPI, sign-in, six user roles" tone="signal" />
    <Arrow from={[170, 181]} to={[170, 219]} />
    <g className="fill-paper stroke-ink" strokeWidth={1.5}>
      <path d="M81 232 V291 A89 10 0 0 0 259 291 V232" />
      <ellipse cx={170} cy={232} rx={89} ry={10} />
    </g>
    <text x={170} y={267} textAnchor="middle" fontSize={15} fontWeight={700} className="fill-ink">
      PostgreSQL
    </text>
    <Label x={170} y={285}>moved from MySQL</Label>
  </Canvas>
);

const Dumroo = () => (
  <Canvas
    height={186}
    label="Customers move from Amazon to purnian.com, the brand's own Shopify store. On-page SEO brings in more visitors from search engines."
  >
    <Node x={1} y={1} width={104} title="Amazon" note="Marketplace" tone="ghost" />
    <Label x={147} y={20}>customers</Label>
    <Arrow from={[109, 29]} to={[185, 29]} />
    <Node x={189} y={1} width={150} title="purnian.com" note="Shopify theme" tone="signal" />
    <Node x={189} y={129} width={150} title="Search" note="Organic visitors" />
    <Arrow from={[264, 128]} to={[264, 61]} />
    <Label x={252} y={98} anchor="end">on-page SEO</Label>
  </Canvas>
);

const Rsvp = () => (
  <Canvas
    height={258}
    label="Guests and Google users both sign up through one capacity check. If there is space the place is confirmed, and if not the event is full."
  >
    <Node x={1} y={1} width={160} title="Guest sign-up" />
    <Node x={179} y={1} width={160} title="Google Sign-In" />
    <Arrow from={[81, 58]} to={[81, 98]} />
    <Arrow from={[259, 58]} to={[259, 98]} />
    <Node x={1} y={101} width={338} title="Capacity check" note="Limit on free-tier events" tone="signal" />
    <Arrow from={[81, 158]} to={[81, 198]} />
    <Arrow from={[259, 158]} to={[259, 198]} />
    <Node x={1} y={201} width={160} title="Confirmed" note="Space available" />
    <Node x={179} y={201} width={160} title="Event full" note="Limit reached" tone="ghost" />
  </Canvas>
);

const diagrams: Record<DiagramId, React.ComponentType> = {
  sia: Sia,
  dumroo: Dumroo,
  rsvp: Rsvp,
};

const Diagram = ({ id }: { id: DiagramId }) => {
  const Drawing = diagrams[id];
  return <Drawing />;
};

export default Diagram;
