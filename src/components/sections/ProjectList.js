import Link from "next/link";

export default function ProjectList({ items, showTech = false }) {
  return (
    <ul className="entries entries--tight">
      {items.map((project) => (
        <li key={project.id}>
          <Link href={`/projects/${project.id}`} className="entry entry--link">
            <div className="entry__head">
              <h3 className="entry__title">{project.name}</h3>
              {project.category && <span className="entry__meta">{project.category}</span>}
            </div>
            <p className="entry__sub">{project.shortDescription}</p>
            {showTech && project.languages?.length > 0 && (
              <p className="entry__tech">{project.languages.map((lang) => lang.name).join(" · ")}</p>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
