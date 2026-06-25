import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import CataloguePage from "./pages/CataloguePage";
import VehicleDetailPage from "./pages/VehicleDetailPage";
import AccountPage from "./pages/AccountPage";

export default function App() {
  return (
    <>
      <NavBar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<CataloguePage />} />
          <Route path="/vehicules/:id" element={<VehicleDetailPage />} />
          <Route
            path="/compte"
            element={
              <div className="center-page">
                <AccountPage />
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}
