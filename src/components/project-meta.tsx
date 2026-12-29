import type { Project } from "@/content/portfolio";

export function ProjectMeta({ project }: { project: Project }) {
  const parts = project.meta.split(" · ").filter(Boolean);

  return (
    <>
      {parts.map((part, index) => {
        const href = project.metaLinks?.[part];
        return (
          <span key={part}>
            {index > 0 ? " · " : null}
            {href ? (
              <a href={href} target="_blank" rel="noreferrer">
                {part}
              </a>
            ) : (
              part
            )}
          </span>
        );
      })}
      {project.year ? `${parts.length ? " · " : ""}${project.year}` : null}
    </>
  );
}
