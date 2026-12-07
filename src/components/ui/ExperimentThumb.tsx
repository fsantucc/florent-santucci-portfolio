import type { Experiment } from "@/content/types";

const bars = [5, 9, 3, 12, 7, 1, 10, 6, 11, 2, 8, 4];
const sorted = [...bars].sort((a, b) => a - b);

/** Vignettes typographiques/graphiques des expériences — aucune image externe. */
export function ExperimentThumb({ visual }: { visual: Experiment["visual"] }) {
  switch (visual) {
    case "sort":
      return (
        <div className="thumb" aria-hidden="true">
          <div className="thumb__bars">
            {sorted.map((v, i) => (
              <i key={i} style={{ height: `${(v / 12) * 100}%` }} className={i === 7 || i === 8 ? "is-hot" : undefined} />
            ))}
          </div>
        </div>
      );
    case "stacks":
      return (
        <div className="thumb" aria-hidden="true">
          <div className="thumb__stacks">
            <div className="thumb__stack">
              {[30, 55, 40, 80, 65].map((w, i) => (
                <i key={i} style={{ width: `${w}%` }} className={i === 0 ? "is-hot" : undefined} />
              ))}
              <b>a</b>
            </div>
            <div className="thumb__stack">
              {[20, 90].map((w, i) => (
                <i key={i} style={{ width: `${w}%` }} />
              ))}
              <b>b</b>
            </div>
            <div className="thumb__ops">{"pb\npb\nsa\nra\nrra\npa\npa"}</div>
          </div>
        </div>
      );
    case "printf":
      return (
        <div className="thumb" aria-hidden="true">
          <div className="thumb__code">
            {"ft_printf(\""}
            <b>%s</b>
            {" a "}
            <b>%d</b>
            {" ans\\n\",\n  name, 42);\n\n→ Florent a 42 ans\n  return: "}
            <b>18</b>
          </div>
        </div>
      );
    case "gnl":
      return (
        <div className="thumb" aria-hidden="true">
          <div className="thumb__code">
            {"while ((line = "}
            <b>get_next_line</b>
            {"(fd)))\n{\n  ft_putstr(line);\n  free(line);\n}\n// BUFFER_SIZE="}
            <b>42</b>
          </div>
        </div>
      );
    case "libft":
      return (
        <div className="thumb" aria-hidden="true">
          <div className="thumb__code">
            {"size_t\t"}
            <b>ft_strlen</b>
            {"(const char *s)\n{\n  size_t i = 0;\n  while (s[i])\n    i++;\n  return (i);\n}"}
          </div>
        </div>
      );
    case "pyra":
      return (
        <div className="thumb" aria-hidden="true">
          <div className="thumb__code">
            {"$ python3 pyra.py samples\n  "}
            <b>✓ 7</b>
            {" conservées\n  ⧉ 2 doublons\n  ✕ 3 rejetées\n→ reservations.csv"}
          </div>
        </div>
      );
    case "type":
      return (
        <div className="thumb" aria-hidden="true">
          <div className="thumb__type">
            <span>wdth</span>
          </div>
        </div>
      );
    default:
      return <div className="thumb" aria-hidden="true" />;
  }
}
