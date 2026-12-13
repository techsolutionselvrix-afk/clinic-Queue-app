import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PatientsProvider } from "./context/PatientsContext";

import Login from "./pages/Login";
import Layout from "./components/Layout";
import TodayList from "./pages/TodayList";
import WalkInEntry from "./pages/WalkInEntry";
import PatientSearch from "./pages/PatientSearch";
import NextPatient from "./pages/NextPatient";
import PatientHistory from "./pages/PatientHistory";
import DailyReport from "./pages/DailyReport";
import TVScreen from "./pages/TVScreen";
import Settings from "./pages/Settings";
import TokenBooking from "./pages/TokenBooking";
import TokenConfirm from "./pages/TokenConfirm";
import LiveQueue from "./pages/LiveQueue";
import "./styles/global.css";
import "./styles/layout.css";

function App() {
  return (
    <BrowserRouter>
      <PatientsProvider>
        <Routes>
            <Route path="/book-token" element={<TokenBooking />} />
            <Route path="/live-queue" element={<LiveQueue />} />
            <Route path="/token-confirm" element={<TokenConfirm />} />
          <Route path="/" element={<Login />} />

          <Route element={<Layout />}>
            <Route path="/today-list" element={<TodayList />} />

            <Route path="/walk-in" element={<WalkInEntry />} />

            <Route path="/patient-search" element={<PatientSearch />} />

            <Route path="/next-patient" element={<NextPatient />} />

            <Route path="/patient-history" element={<PatientHistory />} />

            <Route path="/tv-screen" element={<TVScreen />} />

           <Route path="/report" element={<DailyReport />} />

            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </PatientsProvider>
    </BrowserRouter>
  );
}

export default App;
