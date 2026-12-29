import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { crew, mentors } from "@/content/portfolio";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [{ title: "Команда — Матвей Пугачев" }],
  }),
  component: TeamPage,
});

function TeamPage() {
  const [lead, ...rest] = mentors;

  return (
    <SiteFrame active="team">
      <section className="section">
        <Link to="/" className="back">
          ← На главную
        </Link>
        <div className="kicker" style={{ marginTop: 28 }}>
          <b>Команда</b>
          <span>Наставники</span>
        </div>
        <h1 className="page-title">
          Люди,
          <br />
          которым хочу
          <br />
          сказать спасибо
        </h1>
        <p className="deck">За наставничество.</p>
      </section>

      <section className="section">
        <article className="team-lead">
          <div className="team-photo" aria-hidden="true" />
          <div>
            <p className="team-index">01</p>
            <h2>{lead.name}</h2>
            <p>
              {lead.role}
              <br />
              {lead.place}
            </p>
          </div>
        </article>

        <ol className="team-list">
          {rest.map((person, index) => (
            <li key={person.name}>
              <span>{String(index + 2).padStart(2, "0")}</span>
              <div>
                <strong>{person.name}</strong>
                {person.role ? <em>{person.role}</em> : null}
                {person.place ? <em>{person.place}</em> : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="kicker">
          <b>Команда</b>
        </div>
        <div className="crew">
          {crew.map((person) => (
            <article key={person.name}>
              <div className="team-photo" aria-hidden="true" />
              <h2>{person.name}</h2>
            </article>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
