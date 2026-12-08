import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { Menu, X, Compass, ArrowUpRight, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import appCss from "../styles.css?url";
import { withBase } from "../lib/site-base";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "FRAN&HERC — Otkrij Hrvatsku" },
      {
        name: "description",
        content: "Hrvatske destinacije, prirodne ljepote i kulturna baština.",
      },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "FRAN&HERC — Otkrij Hrvatsku" },
      {
        property: "og:description",
        content: "Hrvatske destinacije, prirodne ljepote i kulturna baština.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: withBase("/favicon.ico"), type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("franherc-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </QueryClientProvider>
  );
}

const navigation = [
  { to: "/", name: "Početna" },
  { to: "/destinacije", name: "Destinacije" },
  { to: "/karta", name: "Interaktivna karta" },
  { to: "/kviz", name: "Igraj kviz" },
  { to: "/galerija", name: "Galerija" },
  { to: "/o-hrvatskoj", name: "O Hrvatskoj" },
  { to: "/o-nama", name: "O nama" },
  { to: "/kontakt", name: "Kontakt" },
] as const;
function SiteHeader() {
  // The GitHub Pages build keeps a trailing slash on every URL; compare without it.
  const pathname = useLocation().pathname.replace(/(.)\/+$/, "$1");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 35);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className={`site-header ${pathname === "/" && !scrolled && !open ? "over-hero" : ""}`}>
      <div className="header-inner">
        <Link to="/" className="brand">
          FRAN<span>&</span>HERC
        </Link>
        <nav className="desktop-nav flex items-center gap-6" aria-label="Glavna navigacija">
          {navigation.map((n) => (
            <Link
              to={n.to}
              key={n.to}
              className={`nav-link ${pathname === n.to || (n.to === "/destinacije" && pathname.startsWith("/destinacije")) ? "active" : ""}`}
            >
              {n.name}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
        <Button
          className="mobile-toggle"
          variant="ghost"
          size="icon"
          aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Mobilna navigacija">
          {navigation.map((n) => (
            <Link to={n.to} key={n.to} className="nav-link" onClick={() => setOpen(false)}>
              {n.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("franherc-theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };
  return (
    <Button
      variant="ghost"
      size="icon"
      className="shrink-0 ml-auto md:ml-0"
      aria-label={dark ? "Uključi svijetli način" : "Uključi tamni način"}
      onClick={toggle}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="max-w-80">
          <Link to="/" className="brand">
            FRAN<span>&</span>HERC
          </Link>
          <p className="mt-4">
            Otkrij Hrvatsku. Doživi njezinu ljepotu.
            <br />
            Vaša inspiracija za nezaboravna putovanja.
          </p>
        </div>
        <div>
          <h3 className="text-lg mb-3">Istražite Hrvatsku</h3>
          <div className="grid gap-2">
            {navigation.slice(1, 5).map((n) => (
              <Link key={n.to} to={n.to}>
                {n.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg mb-3">Budimo u kontaktu</h3>
          <a href="mailto:franniksic120@gmail.com">franniksic120@gmail.com</a>
          <br />
          <a href="mailto:ivano.herceg116@gmail.com">ivano.herceg116@gmail.com</a>
          <Link to="/kontakt" className="flex gap-2 items-center mt-4">
            Javite nam se <ArrowUpRight size={14} />
          </Link>
        </div>
        <Compass size={36} className="text-gold" />
      </div>
      <div className="footer-bottom">
        <span>© 2026 FRAN&HERC. Sva prava pridržana.</span>
        <span>S ljubavlju prema Hrvatskoj.</span>
      </div>
    </footer>
  );
}
