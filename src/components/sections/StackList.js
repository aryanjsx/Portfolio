import { skills } from "../../data/skills";

export default function StackList() {
  return (
    <dl className="stack">
      {skills.layers.map((layer) => (
        <div key={layer.id} className="stack__row">
          <dt>{layer.title}</dt>
          <dd>{layer.tools.map((tool) => tool.name).join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
