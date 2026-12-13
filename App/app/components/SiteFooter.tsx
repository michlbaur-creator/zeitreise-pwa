import Link from "next/link";

export function SiteFooter({ showVoiceCredit = false }: { showVoiceCredit?: boolean }) {
  return (
    <footer className="site-footer">
      <nav className="site-footer-portals" aria-label="Weitere Mibaso-Angebote">
        <a href="https://mibaso.de">
          <span aria-hidden="true">⌂</span>
          Alle Mibaso-Apps
        </a>
      </nav>
      <div className="site-footer-main">
        <nav aria-label="Fußnavigation">
          <Link href="/ueber/">Über mich</Link>
          <Link href="/impressum/">Impressum &amp; Datenschutz</Link>
        </nav>
      </div>
      <div className="site-footer-copy">
        {showVoiceCredit && (
          <>
            Erzählerstimme von Michael Baur · mit KI nachgebildet
            <br />
          </>
        )}
        © 2026 Michael Baur · Kontakt:{" "}
        <a href="mailto:mibaur@me.com">mibaur@me.com</a>
      </div>
    </footer>
  );
}
