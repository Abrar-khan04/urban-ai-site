import { brand, cta } from "@/content/site";

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#offer">
        {brand.skipLink}
      </a>
      <a className="wordmark" href="#film" aria-label={`${brand.wordmark}, back to top`}>
        {brand.wordmark}
      </a>
      <div className="site-header__actions">
        {/* Sound toggle arrives in Step 4. */}
        <a className="btn btn--small" href={cta.href}>
          {cta.headerLabel}
        </a>
      </div>
    </header>
  );
}
