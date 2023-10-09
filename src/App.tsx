import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { LandinPage } from "./pages/LandingPage";
import { RecoilRoot } from "recoil";
import { InfoPage }  from "./pages/InfoPage";
import { Fungi }  from "./pages/Fungi";


function App() {
  return (
    <RecoilRoot>
      <Router>
        <Routes>
          <Route path="/" element={<LandinPage />} />
          <Route path="/infopage" element={<InfoPage />} />
          <Route path="/fungi" element={<Fungi />} />
        </Routes>
      </Router>
    </RecoilRoot>
  );
}

export default App;
