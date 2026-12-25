import { currentlyBuilding } from "../../data/currentlyBuilding";

const STATUS_COLORS = {
  "In Development": "#f5a623",
  Beta: "#7b61ff",
  Active: "#34c759",
  Completed: "#30d158",
  Paused: "#8e8e93",
};

export default function CurrentlyBuilding() {
  if (currentlyBuilding.length === 0) return null;

  return (
    <ul className="entries entries--tight">
      {currentlyBuilding.map((project) => {
        const body = (
          <>
            <div className="entry__head">
              <h3 className="entry__title">{project.title}</h3>
              <span className="entry__meta status" style={{ "--status": STATUS_COLORS[project.status] }}>
                {project.status}
              </span>
            </div>
            <p className="entry__sub">{project.description}</p>
            {project.techStack?.length > 0 && <p className="entry__tech">{project.techStack.join(" · ")}</p>}
          </>
        );
        return (
          <li key={project.title}>
            {project.link ? (
              <a className="entry entry--link" href={project.link} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div className="entry">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
