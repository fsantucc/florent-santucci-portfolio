import type { WireLayout } from "@/content/types";

/** Wireframes basse fidélité, dessinés en CSS — volontairement gris et schématiques. */
export function Wireframe({ layout }: { layout: WireLayout }) {
  switch (layout) {
    case "landing":
      return (
        <div className="wf wf--landing" aria-hidden="true">
          <div className="wf__nav"><i /><i /><i /><i /></div>
          <div className="wf__hero"><b /><b className="w60" /><span /><span className="w40" /><em /></div>
          <div className="wf__cols3"><i /><i /><i /></div>
          <div className="wf__band" />
        </div>
      );
    case "article":
      return (
        <div className="wf wf--article" aria-hidden="true">
          <div className="wf__nav"><i /><i /><i /></div>
          <b className="w70" />
          <div className="wf__img" />
          <span /><span /><span className="w80" /><span /><span className="w60" />
          <em />
        </div>
      );
    case "list":
      return (
        <div className="wf wf--list" aria-hidden="true">
          <div className="wf__nav"><i /><i /><i /></div>
          <b className="w50" />
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="wf__row"><i /><span /><span className="w30" /></div>
          ))}
        </div>
      );
    case "detail":
      return (
        <div className="wf wf--detail" aria-hidden="true">
          <div className="wf__nav"><i /><i /><i /></div>
          <div className="wf__split">
            <div><b /><span /><span className="w70" /><span /><em /></div>
            <div className="wf__img" />
          </div>
          <div className="wf__cols3"><i /><i /><i /></div>
        </div>
      );
    case "dashboard":
      return (
        <div className="wf wf--dashboard" aria-hidden="true">
          <div className="wf__side"><i /><i /><i /><i /></div>
          <div className="wf__main">
            <div className="wf__kpis"><i /><i /><i /><i /></div>
            <div className="wf__split2"><div className="wf__chart" /><div className="wf__stack"><span /><span /><span /></div></div>
          </div>
        </div>
      );
    case "mobile":
      return (
        <div className="wf wf--mobile" aria-hidden="true">
          <div className="wf__nav"><i /><i /></div>
          <b /><b className="w60" />
          <div className="wf__img" />
          <span /><span className="w70" />
          <em />
        </div>
      );
  }
}
