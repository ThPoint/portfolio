import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { ProjectMeta } from "@/components/project-meta";
import { about, person, projects } from "@/content/portfolio";
import { publicUrl } from "@/lib/public-url";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Матвей Пугачев — портфолио" }],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteFrame active="home">
      <section className="section">
        <div className="kicker">
          <b>01</b>
          <span>{person.city}</span>
        </div>
        <h1>
          {person.first}
          <br />
          {person.last}
        </h1>
        <div className="edu-row">
          <Link to="/study" className="edu-btn">
            Образование
          </Link>
          <p>{person.schoolLine}</p>
        </div>
        <div className="lede">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="home-photos">
          <img src={publicUrl("/media/portrait.jpg")} alt="Матвей Пугачев в классе" />
          <img src={publicUrl("/media/flag.jpg")} alt="Матвей Пугачев на площадке, за спиной флаг и горы" />
          <img src={publicUrl("/media/night.jpg")} alt="Матвей Пугачев вечером у подсвеченного кампуса" />
        </div>
      </section>

      <section className="section">
        <div className="kicker">
          <b>02</b>
          <span>Проекты</span>
        </div>
        <div className="rows">
          {projects.map((project) => (
            <div key={project.slug} className="row">
              <span className="row-index">{project.index}</span>
              <Link to="/projects/$slug" params={{ slug: project.slug }} className="row-title">
                {project.title}
              </Link>
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="row-go"
                aria-label={project.title}
              >
                →
              </Link>
              <span className="row-meta">
                <ProjectMeta project={project} />
              </span>
              <p className="row-blurb">{project.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="kicker">
          <b>03</b>
          <span>Иоффе-1 · 2026</span>
        </div>
        <figure className="ticket">
          <img
            src={publicUrl("/media/ticket.jpg")}
            alt="Сертификат: имя Матвея Пугачева зарегистрировано для полёта на малом космическом аппарате «Иоффе-1», 2026"
          />
        </figure>
        <div className="ticket-copy" />
      </section>
    </SiteFrame>
  );
}
