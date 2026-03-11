import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Map from "./components/Map";
import SideBar from "./components/SideBar/SideBar";
import HomePage from "./components/HomePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/mapa/:material"
          element={
            <div style={{ width: "100vw", height: "100vh" }}>
              <SideBar>
                <Map />
              </SideBar>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
