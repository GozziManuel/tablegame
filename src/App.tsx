import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Homepage from "./pages/homepage";
import Generator from "./pages/Generator";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="/Generator" element={<Generator />}></Route>
        {/* <Route path="/" element={<Scheda />}></Route> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
