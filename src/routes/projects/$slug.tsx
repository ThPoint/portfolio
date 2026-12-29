import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "@/components/gallery";
import { ProjectMeta } from "@/components/project-meta";
import { SiteFrame } from "@/components/site-frame";
import { getProject } from "@/content/portfolio";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${getProject(params.slug)?.title ?? "Проект"} — Матвей Пугачев` }],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <SiteFrame active="home">
        <section className="section">
          <Link to="/" className="back">
            ← На главную
          </Link>
          <h1 className="page-title">Такого проекта нет.</h1>
        </section>
      </SiteFrame>
    );
  }

  return (
    <SiteFrame active="home">
      <section className="section">
        <Link to="/" className="back">
          ← На главную
        </Link>
        <div className="kicker" style={{ marginTop: 28 }}>
          <b>Проект {project.index}</b>
          <span>
            <ProjectMeta project={project} />
          </span>
        </div>
        <h1 className="page-title">{project.title}</h1>
        <div className="lede">
          {project.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {project.links?.length ? (
          <ul className="ext-links">
            {project.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <Gallery photos={project.photos} />
      </section>
    </SiteFrame>
  );
}
