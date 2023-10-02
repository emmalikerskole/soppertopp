import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { LandinPage } from "./pages/LandingPage";
import { RecoilRoot } from "recoil";

function App() {
  return (
    <RecoilRoot>
      <Router>
        <Routes>
          <Route path="/" element={<LandinPage />} />
        </Routes>
      </Router>
    </RecoilRoot>
  );
}

export default App;
