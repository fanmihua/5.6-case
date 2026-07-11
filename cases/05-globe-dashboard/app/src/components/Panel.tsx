import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
};

export function Panel({ title, subtitle, className = "", children }: Props) {
  return (
    <section className={`data-panel ${className}`}>
      <header className="panel-header">
        <h2>{title}</h2>
        {subtitle && <span>{subtitle}</span>}
      </header>
      <div className="panel-content">{children}</div>
    </section>
  );
}
