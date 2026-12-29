import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { collaboration, directions, interestNote, person, study, toolkit } from "@/content/portfolio";

export const Route = createFileRoute("/study")({
  head: () => ({
    meta: [{ title: "Образование — Матвей Пугачев" }],
  }),
  component: StudyPage,
});

function StudyPage() {
  return (
    <SiteFrame active="study">
      <section className="section">
        <Link to="/" className="back">
          ← На главную
        </Link>
        <div className="kicker" style={{ marginTop: 28 }}>
          <b>Образование</b>
          <span>{person.full}</span>
        </div>
        <h1 className="page-title">
          {study.school}
          <br />
          {study.status}
        </h1>
        <p className="deck">Гимназия в Кургане, чем интересуюсь и куда хочу дальше.</p>
      </section>

      <section className="section">
        <div className="kicker">
          <b>01</b>
          <span>Школа</span>
        </div>
        <div className="prose">
          <p>
            {study.school}, город {study.city}, {study.status}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="kicker">
          <b>02</b>
          <span>Чем интересуюсь</span>
        </div>
        <ul className="subject-list">
          {study.subjects.map((subject) => (
            <li key={subject.name}>
              <strong>{subject.name}</strong>
              <span>{subject.note}</span>
            </li>
          ))}
        </ul>
        <div className="prose" style={{ marginTop: 28 }}>
          <p>{interestNote}</p>
        </div>
      </section>

      <section className="section">
        <div className="kicker">
          <b>03</b>
          <span>Куда дальше</span>
        </div>
        <div className="prose">
          <p>Направления, на которые планирую поступать.</p>
        </div>
        <ol className="subject-list directions">
          {directions.map((item) => (
            <li key={item.index}>
              <strong>{item.index}</strong>
              {item.title ? <span>{item.title}</span> : <span className="blank-line" />}
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="kicker">
          <b>04</b>
          <span>Чем пользуюсь</span>
        </div>
        <ul className="subject-list">
          {toolkit.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="kicker">
          <b>05</b>
          <span>Совместная работа</span>
        </div>
        <div className="prose">
          {collaboration.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
