import Link from "next/link";
import { SortField } from "@/components/home/SortField";
import en from "@/content/dictionaries/en";
import fr from "@/content/dictionaries/fr";

/**
 * 404 bilingue : Next.js ne transmet pas la langue à not-found,
 * la page parle donc les deux langues — c'est aussi plus honnête qu'une supposition.
 */
export function NotFoundView() {
  return (
    <section className="nf">
      <div className="container nf__grid">
        <p className="nf__code display" aria-hidden="true">
          4<span>0</span>4
        </p>
        <div className="nf__stage">
          <SortField
            variant="compact"
            autoStart={false}
            labels={{
              shuffle: `${fr.hero.shuffle} / ${en.hero.shuffle}`,
              sorting: fr.hero.sorting,
              sorted: fr.hero.sorted,
              swaps: fr.hero.swaps,
              description: fr.hero.signatureDescription,
            }}
          />
        </div>
        <div className="nf__text">
          <div lang="fr">
            <h1 className="h3">{fr.notFound.title}</h1>
            <p className="muted">{fr.notFound.body}</p>
            <Link href="/fr" className="btn">
              {fr.notFound.cta} <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <div lang="en">
            <p className="h3" role="heading" aria-level={2}>
              {en.notFound.title}
            </p>
            <p className="muted">{en.notFound.body}</p>
            <Link href="/en" className="btn btn--ghost">
              {en.notFound.cta} <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="nf__hint mono muted">
            {fr.notFound.hint} / {en.notFound.hint}
          </p>
        </div>
      </div>
    </section>
  );
}
