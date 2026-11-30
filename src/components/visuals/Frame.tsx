/** Cadres de présentation (navigateur, téléphone, terminal) — dessinés en CSS, unités em. */

export function BrowserFrame({
  url,
  children,
  tone = "light",
}: {
  url: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div className={`frame-browser frame-browser--${tone}`}>
      <div className="frame-browser__bar" aria-hidden="true">
        <span className="frame-browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="frame-browser__url">{url}</span>
      </div>
      <div className="frame-browser__body">{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, tone = "dark" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className={`frame-phone frame-phone--${tone}`}>
      <div className="frame-phone__notch" aria-hidden="true" />
      <div className="frame-phone__screen">{children}</div>
    </div>
  );
}

export function TerminalFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="frame-term">
      <div className="frame-term__bar" aria-hidden="true">
        <span className="frame-browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span>{title}</span>
      </div>
      <div className="frame-term__body">{children}</div>
    </div>
  );
}
