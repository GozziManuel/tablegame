import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Homepage from "./pages/homepage";
import Generator from "./pages/Generator";
import Scheda from "./pages/Scheda";
import ObjectList from "./pages/ObjectList";
import { MainContextProvider } from "./context/MainContext";

function App() {
  return (
    <MainContextProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />}></Route>
          <Route path="/Generator" element={<Generator />}></Route>
          <Route path="/Scheda" element={<Scheda />}></Route>
          <Route path="/objectList" element={<ObjectList />}></Route>
        </Routes>
      </BrowserRouter>
    </MainContextProvider>
  );
}

export default App;
