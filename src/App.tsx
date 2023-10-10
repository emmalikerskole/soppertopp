import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { LandinPage } from "./pages/LandingPage";
import { RecoilRoot } from "recoil";
import { InfoPage } from "./pages/InfoPage";
import { Fungi } from "./pages/Fungi";
import { FungiDetails } from "./pages/FungiDetails";
import { Error } from "./pages/Error.tsx";

function App() {
  return (
    <RecoilRoot>
      <Router>
        <Routes>
          <Route path="/" element={<LandinPage />} />
          <Route path="/infopage" element={<InfoPage />} />
          <Route path="/fungi" element={<Fungi />} />
          <Route path="/fungi/:fungiId" element={<FungiDetails />} />
          <Route path="/error" element={<Error />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </Router>
    </RecoilRoot>
  );
}

export default App;
