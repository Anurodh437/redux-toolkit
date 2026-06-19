import Navbar from "./components/Navbar";
import Booklist from "./components/Booklist";
import ThemeContextProvider from "./contexts/ThemeContext";
import { Helmet } from "react-helmet-async";

function App() {
  const siteName = "Context App";
  const description =
    "A simple React Context demo app with theme switching and a book list.";
  const canonicalUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  return (
    <div className="App">
      <ThemeContextProvider>
        <Helmet
          titleTemplate={`%s | ${siteName}`}
          defaultTitle={siteName}
        >
          <meta name="description" content={description} />
          <link rel="canonical" href={canonicalUrl} />

          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={siteName} />
          <meta property="og:title" content={siteName} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:image" content="/vite.svg" />

          <meta name="twitter:card" content="summary" />
          <meta name="twitter:title" content={siteName} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content="/vite.svg" />
        </Helmet>
        <Navbar />
        <Booklist />
      </ThemeContextProvider>
    </div>
  );
}

export default App;
