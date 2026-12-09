// import { Link, useLocation } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import logo from "@/assets/cc-logo.png.asset.json";

// type NavItem = { label: string; to?: string; hash?: string };

// const nav: NavItem[] = [
//   { label: "Solutions", to: "/", hash: "solutions" },
//   { label: "Industries", to: "/industries" },
//   { label: "About", to: "/", hash: "about" },
//   { label: "Blog", to: "/blog" },
//   { label: "Careers", to: "/careers" },
//   { label: "Contact", to: "/", hash: "contact" },
// ];

// export function Header() {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);
//   const location = useLocation();
//   useEffect(() => {
//     const on = () => setScrolled(window.scrollY > 20);
//     on();
//     window.addEventListener("scroll", on, { passive: true });
//     return () => window.removeEventListener("scroll", on);
//   }, []);
//   return (
//     <header
//       className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
//         scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : "bg-transparent"
//       }`}
//     >
//       <div className="mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 max-w-7xl px-6 py-4 md:flex md:justify-between">
//         <Link to="/" className="flex min-w-0 items-center gap-3 group">
//           <img
//             src={logo.url}
//             alt="Concerted Advisor logo"
//             className="h-10 w-10 shrink-0 transition-transform duration-700 group-hover:rotate-[360deg]"
//           />
//           <span className="font-display text-lg truncate">Concerted Advisor</span>
//         </Link>
//         <nav className="hidden md:flex items-center gap-7">
//           {nav.map((n) => {
//             const isActive = n.to && !n.hash && location.pathname === n.to;
//             const className = `relative text-sm transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-primary after:transition-all after:duration-300 ${
//               isActive
//                 ? "text-foreground after:w-full"
//                 : "text-muted-foreground hover:text-foreground after:w-0 hover:after:w-full"
//             }`;
//             return n.hash ? (
//               <Link key={n.label} to={n.to!} hash={n.hash} className={className}>
//                 {n.label}
//               </Link>
//             ) : (
//               <Link key={n.label} to={n.to!} className={className}>
//                 {n.label}
//               </Link>
//             );
//           })}
//         </nav>
//         <div className="hidden md:flex items-center gap-3">
//           <Link
//             to="/"
//             hash="contact"
//             className="group relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all duration-300"
//             style={{ background: "var(--gradient-primary)" }}
//           >
//             Start a project
//             <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
//           </Link>
//         </div>
//         <button
//           onClick={() => setOpen(!open)}
//           aria-label="Menu"
//           className="md:hidden shrink-0 h-10 w-10 rounded-full border border-border grid place-items-center"
//         >
//           <span className="text-lg">{open ? "×" : "≡"}</span>
//         </button>
//       </div>
//       {open && (
//         <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
//           <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-3">
//             {nav.map((n) =>
//               n.hash ? (
//                 <Link
//                   key={n.label}
//                   to={n.to!}
//                   hash={n.hash}
//                   onClick={() => setOpen(false)}
//                   className="text-sm text-muted-foreground hover:text-foreground py-2"
//                 >
//                   {n.label}
//                 </Link>
//               ) : (
//                 <Link
//                   key={n.label}
//                   to={n.to!}
//                   onClick={() => setOpen(false)}
//                   className="text-sm text-muted-foreground hover:text-foreground py-2"
//                 >
//                   {n.label}
//                 </Link>
//               ),
//             )}
//             <Link
//               to="/"
//               hash="contact"
//               onClick={() => setOpen(false)}
//               className="mt-2 rounded-full text-center py-3 text-sm font-medium text-primary-foreground"
//               style={{ background: "var(--gradient-primary)" }}
//             >
//               Start a project →
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }




import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

type NavItem = { label: string; to?: string; hash?: string };

const nav: NavItem[] = [
  { label: "Solutions", to: "/", hash: "solutions" },
  { label: "Industries", to: "/industries" },
  { label: "About", to: "/", hash: "about" },
  { label: "Blog", to: "/blog" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/", hash: "contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);

    on();
    window.addEventListener("scroll", on, { passive: true });

    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 max-w-7xl px-6 py-4 md:flex md:justify-between">

        {/* Logo and Brand Name */}
        <Link to="/" className="flex min-w-0 items-center gap-3 group">
          <img
            src={logo}
            alt="Concerted Advisor logo"
            className="h-10 w-auto max-w-[150px] shrink-0 object-contain transition-transform duration-700 group-hover:scale-105"
          />

          <span className="font-display text-lg truncate">
            Concerted Advisor
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {nav.map((n) => {
            const isActive =
              n.to && !n.hash && location.pathname === n.to;

            const className = `relative text-sm transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-primary after:transition-all after:duration-300 ${
              isActive
                ? "text-foreground after:w-full"
                : "text-muted-foreground hover:text-foreground after:w-0 hover:after:w-full"
            }`;

            return n.hash ? (
              <Link
                key={n.label}
                to={n.to!}
                hash={n.hash}
                className={className}
              >
                {n.label}
              </Link>
            ) : (
              <Link
                key={n.label}
                to={n.to!}
                className={className}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/"
            hash="contact"
            className="group relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all duration-300"
            style={{ background: "var(--gradient-primary)" }}
          >
            Start a project
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          className="md:hidden shrink-0 h-10 w-10 rounded-full border border-border grid place-items-center"
        >
          <span className="text-lg">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-3">
            {nav.map((n) =>
              n.hash ? (
                <Link
                  key={n.label}
                  to={n.to!}
                  hash={n.hash}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted-foreground hover:text-foreground py-2"
                >
                  {n.label}
                </Link>
              ) : (
                <Link
                  key={n.label}
                  to={n.to!}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted-foreground hover:text-foreground py-2"
                >
                  {n.label}
                </Link>
              )
            )}

            <Link
              to="/"
              hash="contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full text-center py-3 text-sm font-medium text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              Start a project →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
