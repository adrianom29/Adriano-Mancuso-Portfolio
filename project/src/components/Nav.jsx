import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo" title="Go to Home page">
          <span className="logo-bracket">&lt;</span>AM
          <span className="logo-bracket">/&gt;</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end title="Go to Home page">
            Home
          </NavLink>
          <NavLink to="/contact-me" title="Go to Contact Me page">
            Contact Me
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Nav;
