import { Routes } from "react-router-dom";

import { routes } from "./routes/routes";
import { BottomNavigation } from "./components/layout/BottomNavigation";

export const App = () => {
  return (
    <div className="app-container">
      <main className="main-content">
        <Routes>{routes}</Routes>
      </main>

      <footer>
        <BottomNavigation />
      </footer>
    </div>
  );
};