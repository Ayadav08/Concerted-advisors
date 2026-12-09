
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border py-16 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 grid gap-10 md:grid-cols-5">

        {/* Brand and Logo */}
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Concerted Advisor logo"
              className="h-10 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105"
            />

            <span className="font-display text-lg">
              Concerted Advisor
            </span>
          </Link>

          <p className="mt-6 max-w-sm text-sm text-muted-foreground">
            Building intelligent software solutions that streamline operations,
            automate workflows, and simplify cloud infrastructure for modern
            businesses.
          </p>

          <p className="mt-4 text-xs text-muted-foreground">
            Est. 2016 · Noida, India
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
            Company
          </h4>

          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" hash="about" className="hover:text-primary-glow transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-primary-glow transition">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-primary-glow transition">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/industries" className="hover:text-primary-glow transition">
                Industries
              </Link>
            </li>
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
            Solutions
          </h4>

          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" hash="solutions" className="hover:text-primary-glow transition">
                Label Printing ERP & QR Traceability
              </Link>
            </li>
            <li>
              <Link to="/" hash="solutions" className="hover:text-primary-glow transition">
                Cloud Drive
              </Link>
            </li>
            <li>
              <Link to="/" hash="solutions" className="hover:text-primary-glow transition">
                AI-Powered ERP
              </Link>
            </li>
            <li>
              <Link to="/" hash="solutions" className="hover:text-primary-glow transition">
                Moodle LMS
              </Link>
            </li>
            <li>
              <Link to="/" hash="solutions" className="hover:text-primary-glow transition">
                Tally Automation
              </Link>
            </li>
            <li>
              <Link to="/" hash="process" className="hover:text-primary-glow transition">
                Process
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
            Contact
          </h4>

          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="mailto:info@concertedadvisor.com"
                className="hover:text-primary-glow transition"
              >
                info@concertedadvisor.com
              </a>
            </li>
            <li>
              <a
                href="tel:+919650004929"
                className="hover:text-primary-glow transition"
              >
                +91 96500 04929
              </a>
            </li>
            <li className="text-muted-foreground">
              Noida, India
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto max-w-7xl px-6 mt-12 pt-6 border-t border-border flex flex-wrap justify-between gap-4 text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} Concerted Advisor. All rights reserved.
        </span>

        <div className="flex gap-6">
          <a href="#" className="hover:text-primary-glow transition">
            Privacy
          </a>
          <a href="#" className="hover:text-primary-glow transition">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
