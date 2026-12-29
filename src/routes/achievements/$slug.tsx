import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "@/components/gallery";
import { SiteFrame } from "@/components/site-frame";
import { getAchievement } from "@/content/portfolio";

export const Route = createFileRoute("/achievements/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${getAchievement(params.slug)?.title ?? "Достижение"} — Матвей Пугачев` }],
  }),
  component: AchievementPage,
});

function AchievementPage() {
  const { slug } = Route.useParams();
  const item = getAchievement(slug);

  if (!item) {
    return (
      <SiteFrame active="achievements">
        <section className="section">
          <Link to="/achievements" className="back">
            ← Все достижения
          </Link>
          <h1 className="page-title">Такой страницы нет.</h1>
        </section>
      </SiteFrame>
    );
  }

  return (
    <SiteFrame active="achievements">
      <section className="section">
        <Link to="/achievements" className="back">
          ← Все достижения
        </Link>
        <div className="kicker" style={{ marginTop: 28 }}>
          <b>
            {item.kind === "forum"
              ? "Форум"
              : item.kind === "conference"
                ? "Конференция"
                : item.kind === "honor"
                  ? "Признание"
                  : "Конкурс"}
          </b>
          {item.year ? <span>{item.year}</span> : null}
        </div>
        <h1 className={item.title.length > 80 ? "page-title page-title-long" : "page-title"}>
          {item.title}
        </h1>
        {item.result ? <p className="result">{item.result}</p> : null}
        {item.links?.length ? (
          <ul className="ext-links">
            {item.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  download={link.download ? "rosatom-sirius.pptx" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {item.summary ? (
          <div className="lede">
            <p>{item.summary}</p>
          </div>
        ) : null}
        {item.projectLink ? (
          <p className="project-note">
            {item.projectLink.lead ?? "В конкурсе принимал участие проект"}{" "}
            <Link
              to="/projects/$slug"
              params={{ slug: item.projectLink.slug }}
              className="edu-btn"
            >
              {item.projectLink.label}
            </Link>
          </p>
        ) : null}
        <Gallery photos={item.photos} scroll={item.film} />
        {item.filmPhotos?.length ? <Gallery photos={item.filmPhotos} scroll /> : null}
      </section>
    </SiteFrame>
  );
}
