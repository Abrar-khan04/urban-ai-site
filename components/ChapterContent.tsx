import type { CSSProperties } from "react";
import {
  beforeAfter,
  cases,
  cta,
  floors,
  offer,
  proofNotice,
  brand,
  ui,
} from "@/content/site";

/** 02 MAP: the four floors and their cost lights, as real text. */
export function MapContent() {
  return (
    <ul className="floor-list">
      {floors.map((f, i) => (
        <li key={f.id} className="floor-list__item reveal" style={{ "--i": i } as CSSProperties}>
          <span className="label">{f.label}</span>
          <span className="floor-list__tag">
            <span className="cost-dot" aria-hidden="true" />
            {f.costTag}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** 03 BUILD: each cost and its fix. The draggable handle arrives in Step 3. */
export function BuildContent() {
  return (
    <ul className="floor-list">
      {floors.map((f, i) => (
        <li key={f.id} className="floor-list__item reveal" style={{ "--i": i } as CSSProperties}>
          <span className="label">{f.label}</span>
          <span className="fix">
            <span className="fix__before">
              <span className="visually-hidden">{beforeAfter.before}: </span>
              {f.costTag}
            </span>
            <span className="fix__after">
              <span className="fix__dot" aria-hidden="true" />
              <span className="visually-hidden">{beforeAfter.after}: </span>
              {f.fix}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** 04 SEE: one live number per floor, always labelled "sample". */
export function SeeContent() {
  return (
    <dl className="metrics">
      {floors.map((f, i) => (
        <div key={f.id} className="metrics__item reveal" style={{ "--i": i } as CSSProperties}>
          <dt className="label">
            {f.label} · {f.metric.label}
          </dt>
          <dd>
            <span className="metrics__value">
              {f.metric.to}
              <span className="metrics__unit"> {f.metric.unit}</span>
            </span>
            <span className="badge">{ui.sampleBadge}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** 05 PROOF: placeholder cases. Swipe/tap switching and counters arrive in Step 4. */
export function ProofContent() {
  return (
    <>
      <p className="notice reveal" role="note">
        <span className="badge badge--warn">{ui.placeholderBadge}</span> {proofNotice}
      </p>
      <ul className="cases">
        {cases.map((c, i) => (
          <li key={c.id} className="case reveal" style={{ "--i": i } as CSSProperties}>
            <p className="label">{c.sector}</p>
            <h3 className="case__company">{c.company}</h3>
            <p className="case__number">
              <span className="case__from">
                {c.from} {c.unit}
              </span>
              <span aria-hidden="true"> → </span>
              <span className="visually-hidden"> to </span>
              <span className="case__to">
                {c.to} {c.unit}
              </span>
            </p>
            <p className="case__metric">{c.metricLabel}</p>
            <p className="case__summary">{c.summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The last line on the page (rendered after the More control). */
export function ClosingLine() {
  return <p className="closing reveal">{brand.closingLine}</p>;
}

/** 07 OFFER: the four items, price, the button, and the closing line. */
export function OfferContent() {
  return (
    <>
      <ol className="offer-list">
        {offer.items.map((item, i) => (
          <li key={i} className="offer-list__item reveal" style={{ "--i": i } as CSSProperties}>
            <span className="offer-list__n" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            {item}
          </li>
        ))}
      </ol>
      <p className="price reveal">
        <span className="label">{offer.priceLabel}</span> {offer.priceValue}
      </p>
      <div className="offer-cta reveal">
        <a className="btn btn--large" href={cta.href}>
          {cta.offerLabel}
        </a>
        <p className="offer-cta__sub">{cta.offerSubtext}</p>
      </div>
    </>
  );
}
