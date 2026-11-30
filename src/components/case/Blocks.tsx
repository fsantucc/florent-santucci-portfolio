import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import type { Block } from "@/content/types";
import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { highlight } from "@/lib/highlight";
import { Wireframe } from "./Wireframe";

interface BlockProps {
  block: Block;
  locale: Locale;
  t: Dictionary;
}

function BlockHead({ label, title }: { label: string; title: string }) {
  return (
    <header className="cb__head">
      <p className="cb__label">{label}</p>
      <h2 className="cb__title" data-reveal>
        {title}
      </h2>
    </header>
  );
}

function HypotheticalBadge({ t }: { t: Dictionary }) {
  return (
    <p className="cb__hypo">
      <span aria-hidden="true">◇</span> {t.common.hypotheticalLong}
    </p>
  );
}

export function CaseBlock({ block, locale, t }: BlockProps) {
  switch (block.type) {
    case "text":
      return (
        <section className="cb cb--text" id={block.id}>
          <BlockHead label={block.label} title={block.title} />
          <div className="cb__body">
            {block.body.map((p) => (
              <p key={p} data-reveal>
                {p}
              </p>
            ))}
            {block.aside && <p className="cb__aside">{block.aside}</p>}
          </div>
        </section>
      );

    case "list":
      return (
        <section className="cb cb--list" id={block.id}>
          <BlockHead label={block.label} title={block.title} />
          <div className="cb__body">
            {block.intro && <p className="cb__intro">{block.intro}</p>}
            <ol className="cb__items" role="list">
              {block.items.map((item, i) => (
                <li key={item.title} className="cb__item" data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <span className="cb__item-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="cb__item-title">{item.title}</h3>
                  <p className="cb__item-body">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "flow":
      return (
        <section className="cb cb--flow" id={block.id}>
          <BlockHead label={block.label} title={block.title} />
          <ol className="cb__flow" role="list">
            {block.steps.map((step, i) => (
              <li key={step.title} className="cb__step" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="cb__step-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="cb__step-title">{step.title}</span>
                {step.body && <span className="cb__step-body">{step.body}</span>}
              </li>
            ))}
          </ol>
          {block.caption && <p className="cb__caption">{block.caption}</p>}
        </section>
      );

    case "wireframes":
      return (
        <section className="cb cb--wireframes" id={block.id}>
          <BlockHead label={block.label} title={block.title} />
          <div className="cb__wireframes">
            {block.frames.map((frame, i) => (
              <figure key={frame.name} className={`cb__wf cb__wf--${frame.layout}`} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <Wireframe layout={frame.layout} />
                <figcaption>{frame.name}</figcaption>
              </figure>
            ))}
          </div>
          {block.caption && <p className="cb__caption">{block.caption}</p>}
        </section>
      );

    case "visual":
      return (
        <figure className={`cb cb--visual${block.wide ? " cb--wide" : ""}`} id={block.id} data-reveal>
          <div className="cb__visual">
            <ProjectVisual visual={block.visual} locale={locale} />
          </div>
          <figcaption className="cb__caption">{block.caption}</figcaption>
        </figure>
      );

    case "code":
      return (
        <section className="cb cb--code" id={block.id}>
          <BlockHead label={block.label} title={block.title} />
          <figure className="cb__codefig" data-reveal>
            <div className="cb__codebar">
              <span>{block.filename}</span>
              <span>{block.language}</span>
            </div>
            <pre className="cb__code" tabIndex={0}>
              <code>{highlight(block.code, block.language)}</code>
            </pre>
            {block.caption && <figcaption className="cb__caption">{block.caption}</figcaption>}
          </figure>
        </section>
      );

    case "table":
      return (
        <section className="cb cb--table" id={block.id}>
          <BlockHead label={block.label} title={block.title} />
          <div className="cb__body">
            {block.hypothetical && <HypotheticalBadge t={t} />}
            <div className="cb__tablewrap" tabIndex={0} role="region" aria-label={block.title}>
              <table className="cb__table">
                <thead>
                  <tr>
                    {block.columns.map((c) => (
                      <th key={c} scope="col">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row.join("|")}>
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={i}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {block.caption && <p className="cb__caption">{block.caption}</p>}
          </div>
        </section>
      );

    case "personas":
      return (
        <section className="cb cb--personas" id={block.id}>
          <BlockHead label={block.label} title={block.title} />
          <div className="cb__personas">
            {block.personas.map((p, i) => (
              <article key={p.name} className="cb__persona" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="cb__persona-mark" aria-hidden="true">
                  {p.name.slice(0, 1)}
                </span>
                <h3>{p.name}</h3>
                <p className="cb__persona-role">{p.role}</p>
                <dl>
                  <dt>{locale === "fr" ? "Besoin" : "Need"}</dt>
                  <dd>{p.need}</dd>
                  <dt>{locale === "fr" ? "Frustration" : "Frustration"}</dt>
                  <dd>{p.frustration}</dd>
                </dl>
              </article>
            ))}
          </div>
        </section>
      );

    case "statement":
      return (
        <section className="cb cb--statement" id={block.id}>
          <p className="cb__statement" data-reveal>
            {block.text}
          </p>
        </section>
      );

    case "note":
      return (
        <aside className={`cb cb--note cb--note-${block.tone}`} id={block.id}>
          <p className="cb__note">
            <span className="cb__note-tag">{block.tone === "verified" ? t.common.verified : t.common.hypothetical}</span>
            {block.text}
          </p>
        </aside>
      );
  }
}
