import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/MainLayout";

import Home from "./components/Pages/Home";
import Services from "./components/Pages/Services";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/Services" element={<Services />} />
      </Route>
    </Routes>
  );
}

export default App;