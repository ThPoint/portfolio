import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { achievements } from "@/content/portfolio";

export const Route = createFileRoute("/achievements/")({
  head: () => ({
    meta: [{ title: "Достижения — Матвей Пугачев" }],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const forums = achievements.filter((item) => item.kind === "forum");
  const contests = achievements.filter((item) => item.kind === "contest");
  const conferences = achievements.filter((item) => item.kind === "conference");
  const honors = achievements.filter((item) => item.kind === "honor");

  return (
    <SiteFrame active="achievements">
      <section className="section">
        <div className="kicker">
          <b>Достижения</b>
          <span>Форумы. Конкурсы. Конференции</span>
        </div>
        <h1 className="page-title">
          Форумы.
          <br />
          Конкурсы.
          <br />
          Конференции.
        </h1>
        <p className="deck">Каждая строка открывается: коротко о деле и фотографии.</p>
      </section>

      <Section index="01" label="Форумы" items={forums} />
      <Section index="02" label="Конкурсы" items={contests} />
      <Section index="03" label="Конференции" items={conferences} />
      <Section index="04" label="Признание" items={honors} />
    </SiteFrame>
  );
}

function Section({
  index,
  label,
  items,
}: {
  index: string;
  label: string;
  items: typeof achievements;
}) {
  return (
    <section className="section">
      <div className="kicker">
        <b>{index}</b>
        <span>{label}</span>
      </div>
      <div className="rows">
        {items.map((item, itemIndex) => (
          <Link
            key={item.slug}
            to="/achievements/$slug"
            params={{ slug: item.slug }}
            className="row"
          >
            <span className="row-index">{String(itemIndex + 1).padStart(2, "0")}</span>
            <span className="row-title">{item.title}</span>
            <span className="row-go">→</span>
            <span className="row-meta">
              {item.year}
              {item.result ? (
                <span className="row-result">{item.year ? " · " : ""}{item.result}</span>
              ) : null}
            </span>
            {item.summary ? <p className="row-blurb">{item.summary}</p> : null}
          </Link>
        ))}
      </div>
    </section>
  );
}
