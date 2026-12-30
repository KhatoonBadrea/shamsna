import { Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

import HomePage from "./pages/HomePage";
// import CalculatorPage from "./pages/CalculatorPage";
// import CompaniesPage from "./pages/CompaniesPage";
// import MaintenancePage from "./pages/MaintenancePage";
// import SavedAccountsPage from "./pages/SavedAccountsPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/companies" element={<CompaniesPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/saved" element={<SavedAccountsPage />} /> */}
      </Route>
    </Routes>
  );
}

export default App;