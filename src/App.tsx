import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { LandinPage } from "./pages/LandingPage";
import { RecoilRoot } from "recoil";
import { SearchResults } from "./pages/SearchResults";
import { Fungi } from "./pages/Fungi";

function App() {
  return (
    <RecoilRoot>
      <Router>
        <Routes>
          <Route path="/" element={<LandinPage />} />
          <Route path="/searchresults" element={<SearchResults />} />
          <Route path="/fungi/:id" element={<Fungi />} />
        </Routes>
      </Router>
    </RecoilRoot>
  );
}

export default App;
