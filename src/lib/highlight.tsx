/**
 * Coloration syntaxique minimale, côté serveur, sans dépendance.
 * Suffisante pour des extraits Python et TSX lisibles ; pas un parseur complet.
 */

const KEYWORDS: Record<string, Set<string>> = {
  python: new Set([
    "def", "class", "return", "if", "elif", "else", "for", "in", "while", "try", "except",
    "as", "continue", "break", "import", "from", "with", "raise", "not", "and", "or", "is",
    "None", "True", "False", "lambda", "pass",
  ]),
  tsx: new Set([
    "export", "const", "let", "function", "return", "import", "from", "default", "if", "else",
    "type", "interface", "new", "await", "async",
  ]),
};

const TOKEN =
  /(#[^\n]*|\/\/[^\n]*|"""[\s\S]*?"""|f?"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|@\w+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

export function highlight(code: string, language: string): React.ReactNode[] {
  const keywords = KEYWORDS[language] ?? new Set<string>();
  const out: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of code.matchAll(TOKEN)) {
    const [token] = match;
    const index = match.index ?? 0;
    if (index > last) out.push(code.slice(last, index));
    let kind: string | null = null;
    if (token.startsWith("#") && language === "python") kind = "comment";
    else if (token.startsWith("//")) kind = "comment";
    else if (/^(f?"|'|`)/.test(token)) kind = "string";
    else if (token.startsWith("@")) kind = "decorator";
    else if (/^\d/.test(token)) kind = "number";
    else if (keywords.has(token)) kind = "keyword";
    else if (code[index + token.length] === "(") kind = "fn";
    if (token.startsWith("#") && language !== "python") kind = null;
    out.push(kind ? <span key={key++} className={`tok-${kind}`}>{token}</span> : token);
    last = index + token.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
