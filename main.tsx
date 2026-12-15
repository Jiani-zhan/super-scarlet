import { createRoot } from "react-dom/client";
import App from "./home";
import "./index.css";
import { LanguageProvider } from "./i18n";

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>
    <App />
  </LanguageProvider>
);
