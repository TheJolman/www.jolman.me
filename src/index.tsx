import { useEffect } from "preact/hooks";
import {
  ErrorBoundary,
  hydrate,
  LocationProvider,
  lazy,
  Route,
  Router,
  prerender as ssr,
} from "preact-iso";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Metadata, pageHead } from "./metadata";
import { ThemeProvider } from "./providers/theme-provider";
import "./style.css";

const NotFound = lazy(() => import("./pages/_404"));
const About = lazy(() => import("./pages/About"));
const Home = lazy(() => import("./pages/Home"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Resume = lazy(() => import("./pages/Resume"));
const Tutoring = lazy(() => import("./pages/Tutoring"));

function ExternalRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.href = to;
  });
  return <p>Redirecting...</p>;
}

export function App() {
  return (
    <LocationProvider>
      <Metadata />
      <ThemeProvider>
        <ErrorBoundary>
          <div className="flex min-h-screen flex-col text-base-content">
            <Navbar />
            <main className="flex grow">
              <Router>
                <Route path="/" component={Home} />
                <Route path="/portfolio" component={Portfolio} />
                <Route path="/about" component={About} />
                <Route path="/resume" component={Resume} />
                <Route path="/tutoring" component={Tutoring} />
                <Route
                  path="/blog"
                  component={() => (
                    <ExternalRedirect to="https://jolman.leaflet.pub" />
                  )}
                />
                <Route default component={NotFound} />
              </Router>
            </main>
            <Footer />
          </div>
        </ErrorBoundary>
      </ThemeProvider>
    </LocationProvider>
  );
}

if (typeof document !== "undefined") {
  const root = document.getElementById("app");
  if (root) hydrate(<App />, root);
}

export async function prerender({ url }: { url: string }) {
  const { html, links } = await ssr(<App />);
  return { html, links, head: pageHead(url) };
}
