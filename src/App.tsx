import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

/**
 * Le site n'a qu'une page : un simple test sur l'adresse suffit,
 * sans routeur ni fournisseurs inutilisés (moins de JavaScript à charger).
 */
const isHome = (pathname: string) => pathname === "/" || pathname === "/index.html";

const App = () => (isHome(window.location.pathname) ? <Index /> : <NotFound />);

export default App;
