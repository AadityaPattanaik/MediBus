import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Hospitals from "./pages/Hospitals";
import Medicine from "./pages/Medicine";
import Doctors from "./pages/Doctors";
import AIAssistant from "./pages/AIAssistant";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/hospitals"
          element={<Hospitals />}
        />

        <Route
          path="/medicine"
          element={<Medicine />}
        />

        <Route
          path="/doctors"
          element={<Doctors />}
        />

        <Route
          path="/assistant"
          element={<AIAssistant />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;