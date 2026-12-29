import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const links = [
  { to: "/", label: "Главная", key: "home" },
  { to: "/study", label: "Образование", key: "study" },
  { to: "/achievements", label: "Достижения", key: "achievements" },
  { to: "/team", label: "Команда", key: "team" },
] as const;

export function SiteFrame({
  active,
  children,
}: {
  active: "home" | "study" | "achievements" | "team";
  children: ReactNode;
}) {
  return (
    <>
      <div className="cols" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <header className="site-header">
        <div className="hd">
          <Link to="/" className="logo">
            Пугачев
          </Link>
          <nav className="nav">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={link.key === active ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="wrap">{children}</main>
      <footer className="site-footer">
        <span>Пугачев М. М. · Курган</span>
        <span>Портфолио ученика · 2026</span>
      </footer>
    </>
  );
}
