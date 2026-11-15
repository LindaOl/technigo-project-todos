import { Overview } from "./pages/OverviewPage";
import { CalendarPage } from "./pages/CalendarPage";
import { BottomNavigation } from "./components/layout/BottomNavigation";


export const App = () => {

  return (
    <div className="app-container">
      <main className="main-content">
        <Overview />
        <CalendarPage />
      </main>
      <footer>
        <BottomNavigation />
      </footer>
    </div>
  );
};

