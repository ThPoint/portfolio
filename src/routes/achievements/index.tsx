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
  const events = achievements.filter((item) => item.kind === "event");
  const contests = achievements.filter((item) => item.kind === "contest");

  return (
    <SiteFrame active="achievements">
      <section className="section">
        <div className="kicker">
          <b>Достижения</b>
          <span>Форумы, затем конкурсы</span>
        </div>
        <h1 className="page-title">
          Сначала события.
          <br />
          Потом конкурсы.
        </h1>
        <p className="deck">Каждая строка открывается: коротко о деле, фотографии и диплом.</p>
      </section>

      <Section index="01" label="Форумы и мероприятия" items={events} />
      <Section index="02" label="Конкурсы" items={contests} />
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
              {item.result ? <span className="row-result"> · {item.result}</span> : null}
            </span>
            <p className="row-blurb">{item.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
