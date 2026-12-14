import { CARD, LAYOUT_MAIN, LAYOUT_FOOTER } from "../styles/uiStyles";

export default function Layout({ left, right, footer }) {
  return (
    <div>
      <main className={LAYOUT_MAIN}>
        {/* Left column — keep the card look for the "profile card" feel */}
        <Card className="p-0">{left}</Card>

        {/* Right column — no card on desktop, card with padding on mobile */}
        <section className="layout-right neu-card neu-static rounded-lg p-4 sm:p-6 md:rounded-none md:p-0">
          {right}
        </section>
      </main>

      <footer className={LAYOUT_FOOTER}>
        {footer} © {new Date().getFullYear()}. All rights reserved.
      </footer>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <section className={[CARD, "p-5 md:p-8", className].join(" ")}>
      {children}
    </section>
  );
}
