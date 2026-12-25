// Negative begin offsets start each packet mid-path, so none sit at the origin waiting to begin.
const SOURCES = [
  { id: "events", y: 28, d: "M24 28 C150 28 190 75 290 75", begins: ["0s", "-1.6s"] },
  { id: "files", y: 75, d: "M24 75 L290 75", begins: ["-0.8s", "-2.4s"] },
  { id: "api", y: 122, d: "M24 122 C150 122 190 75 290 75", begins: ["-0.4s", "-2s"] },
];

const OUTPUT = "M310 75 L648 75";
const OUTPUT_BEGINS = ["-0.3s", "-1.1s", "-1.9s", "-2.7s"];

const STAGES = [
  { label: "ingest", x: 24, anchor: "start" },
  { label: "transform", x: 300, anchor: "middle" },
  { label: "store", x: 480, anchor: "middle" },
  { label: "serve", x: 648, anchor: "end" },
];

export default function DataFlow() {
  return (
    <svg className="dataflow" viewBox="19 0 640 150" aria-hidden="true" focusable="false">
      {SOURCES.map((source) => (
        <path key={source.id} className="dataflow__wire" d={source.d} pathLength="1" />
      ))}
      <path className="dataflow__wire dataflow__wire--out" d={OUTPUT} pathLength="1" />

      {SOURCES.map((source) => (
        <circle key={source.id} className="dataflow__source" cx="24" cy={source.y} r="3.5" />
      ))}
      <rect className="dataflow__node dataflow__node--core" x="290" y="65" width="20" height="20" rx="4" />
      <rect className="dataflow__node" x="473" y="68" width="14" height="14" rx="3" />
      <circle className="dataflow__node" cx="648" cy="75" r="7" />
      <circle className="dataflow__sink" cx="648" cy="75" r="2.5" />

      {SOURCES.map((source) =>
        source.begins.map((begin) => (
          <circle key={`${source.id}${begin}`} className="dataflow__packet" r="2.5">
            <animateMotion dur="3.2s" begin={begin} repeatCount="indefinite" path={source.d} />
          </circle>
        )),
      )}
      {OUTPUT_BEGINS.map((begin) => (
        <circle key={begin} className="dataflow__packet dataflow__packet--clean" r="2.5">
          <animateMotion dur="3.2s" begin={begin} repeatCount="indefinite" path={OUTPUT} />
        </circle>
      ))}

      {STAGES.map((stage) => (
        <text key={stage.label} className="dataflow__label" x={stage.x} y="146" textAnchor={stage.anchor}>
          {stage.label}
        </text>
      ))}
    </svg>
  );
}
