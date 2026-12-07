
export default function SiteHeader() {
  return (
    <header className="hero-header">
      <a href="/" className="brand-logo" aria-label="Nynex Home">
        <img src="/images/nynex_logo.png" alt="Nynex" />
      </a>

      <nav className="hero-nav">
        <a href="/">Home</a>
        <a href="/search">Projects</a>
        <a href="/about">About</a>
        <a href="/loan">Loan</a>
        <a href="/contact">Contact</a>
      </nav>

      <a href="/login" className="header-login">
        Log in <span>↗</span>
      </a>
    </header>
  );
}
