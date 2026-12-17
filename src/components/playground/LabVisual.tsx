import type { Experiment } from "@/content/types";

/**
 * Illustrations des cases du Playground — HTML/CSS uniquement, aucune image.
 * Au repos : version « pleine ». Au survol de la case : version « fil de fer »
 * animée (voir styles/playground.css, sélecteurs .pgx__tile:is(:hover, :focus-visible)).
 */

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

/** "**x**" → x mis en évidence. */
function Tokens({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

function CodeLines({ lines, variant }: { lines: string[]; variant: string }) {
  const cols = Math.max(...lines.map((l) => l.replace(/\*\*/g, "").length));
  return (
    <div className={`lv lv-code lv-code--${variant}`} style={{ "--cols": cols, "--rows": lines.length } as CSSVars}>
      <code>
        {lines.map((line, i) => (
          <span key={i} className="lv-line" style={{ "--i": i } as CSSVars}>
            {line ? <Tokens text={line} /> : " "}
          </span>
        ))}
      </code>
    </div>
  );
}

const SHUFFLED = [5, 9, 3, 12, 7, 1, 10, 6, 11, 2, 8, 4];
const SORTED = [...SHUFFLED].sort((a, b) => a - b);

/** push_swap : pile a (désordonnée → triée), pile b, opérations. */
const STACK_A = [
  { from: 30, to: 20 },
  { from: 55, to: 35 },
  { from: 20, to: 50 },
  { from: 80, to: 65 },
  { from: 65, to: 80 },
];
const OPS = ["pb", "pb", "sa", "ra", "rra", "pa", "pa"];

export function LabVisual({ visual }: { visual: Experiment["visual"] }) {
  switch (visual) {
    case "sort":
      return (
        <div className="lv lv-sort">
          {SHUFFLED.map((v, i) => (
            <i
              key={i}
              className={i === 7 || i === 8 ? "is-hot" : undefined}
              style={{ "--h0": `${(v / 12) * 100}%`, "--h1": `${(SORTED[i]! / 12) * 100}%`, "--i": i } as CSSVars}
            />
          ))}
        </div>
      );
    case "stacks":
      return (
        <div className="lv lv-stacks">
          <div className="lv-stack">
            {STACK_A.map((bar, i) => (
              <i
                key={i}
                className={i === 0 ? "is-hot" : undefined}
                style={{ "--w0": `${bar.from}%`, "--w1": `${bar.to}%`, "--i": i } as CSSVars}
              />
            ))}
            <b>a</b>
          </div>
          <div className="lv-stack lv-stack--b">
            {[25, 90].map((w, i) => (
              <i key={i} style={{ "--w0": `${w}%`, "--w1": "0%", "--i": i } as CSSVars} />
            ))}
            <b>b</b>
          </div>
          <ol className="lv-ops" role="list" style={{ "--n": OPS.length } as CSSVars}>
            {OPS.map((op, i) => (
              <li key={i} style={{ "--i": i } as CSSVars}>
                {op}
              </li>
            ))}
          </ol>
        </div>
      );
    case "gnl":
      return (
        <CodeLines
          variant="read"
          lines={["while ((line = **get_next_line**(fd)))", "{", "  ft_putstr(line);", "  free(line);", "}", "// BUFFER_SIZE=**42**"]}
        />
      );
    case "printf":
      return (
        <CodeLines
          variant="type"
          lines={['ft_printf("**%s** a **%d** ans\\n",', "  name, 42);", "", "→ Florent a 42 ans", "  return: **18**"]}
        />
      );
    case "libft":
      return (
        <CodeLines
          variant="type"
          lines={["size_t **ft_strlen**(const char *s)", "{", "  size_t i = 0;", "  while (s[i])", "    i++;", "  return (i);", "}"]}
        />
      );
    case "pyra":
      return (
        <CodeLines
          variant="print"
          lines={["$ python3 pyra.py samples", "  **✓ 7** conservées", "  ⧉ 2 doublons", "  ✕ 3 rejetées", "→ reservations.csv"]}
        />
      );
    case "type":
      return (
        <div className="lv lv-type">
          {["W", "D", "T", "H"].map((letter, i) => (
            <span key={letter} style={{ "--i": i } as CSSVars}>
              {letter}
            </span>
          ))}
        </div>
      );
    default:
      return <div className="lv" />;
  }
}

/** Le monogramme du site : trois colonnes triées, la plus haute en vermillon. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`pgx-mark ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
