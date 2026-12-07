import { pyraOutput } from "@/content/projects/pyra/meta";
import { TerminalFrame } from "./Frame";

export function PyraFlow() {
  const sources = [
    ["site.csv", "séparateur ,  ·  AAAA-MM-JJ"],
    ["agenda.csv", "séparateur ;  ·  JJ.MM.AAAA"],
    ["tableur.csv", "séparateur ,  ·  JJ/MM/AA(AA)"],
  ];
  const stages = ["adapter()", "normalize_*()", "validate", "dedupe(email, date)"];
  return (
    <div className="py-flow">
      <div className="py-flow__sources">
        {sources.map(([file, spec]) => (
          <div key={file} className="py-flow__file">
            <b>{file}</b>
            <span>{spec}</span>
          </div>
        ))}
      </div>
      <div className="py-flow__pipe" aria-hidden="true">
        <svg viewBox="0 0 40 120" preserveAspectRatio="none">
          <path d="M0 20 C 20 20, 20 60, 40 60 M0 60 L40 60 M0 100 C 20 100, 20 60, 40 60" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="py-flow__stages">
        {stages.map((s, i) => (
          <div key={s} className="py-flow__stage">
            <span>0{i + 1}</span>
            <code>{s}</code>
          </div>
        ))}
      </div>
      <div className="py-flow__pipe" aria-hidden="true">
        <svg viewBox="0 0 40 120" preserveAspectRatio="none">
          <path d="M0 60 C 20 60, 20 30, 40 30 M0 60 C 20 60, 20 90, 40 90" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="py-flow__outputs">
        <div className="py-flow__file py-flow__file--out">
          <b>reservations.csv</b>
          <span>7 lignes propres</span>
        </div>
        <div className="py-flow__file py-flow__file--out">
          <b>rapport.json</b>
          <span>doublons · rejets</span>
        </div>
      </div>
    </div>
  );
}

export function PyraTerminal() {
  const lines = pyraOutput.split("\n");
  return (
    <TerminalFrame title="tools/pyra — zsh">
      <pre className="py-term">
        {lines.map((line, i) => {
          const tone = line.startsWith("$")
            ? "cmd"
            : line.includes("✓")
              ? "ok"
              : line.includes("⧉")
                ? "warn"
                : line.includes("✕") || /^\s{6}/.test(line)
                  ? "err"
                  : line.startsWith("→")
                    ? "path"
                    : "plain";
          return (
            <span key={i} className={`py-term__line py-term__line--${tone}`}>
              {line}
              {"\n"}
            </span>
          );
        })}
      </pre>
    </TerminalFrame>
  );
}
