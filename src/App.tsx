import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import WelcomeScreenSlider from "./components.tsx/ui/welcome-screen/WelcomeScreenSlider";
import RulesHomeScreen from "./components.tsx/ui/welcome-screen/RulesHomeScreen";
import Home from "./components.tsx/home/Home";

const App = () => {
  // const rulesAccepted = localStorage.getItem("rulesAccepted") === "true";

  return (
    <Routes>
      <Route path="/" element={<WelcomeScreenSlider />} />
      {/* <Route
        path="/rules"
        element={
          rulesAccepted ? <Navigate to="/home" replace /> : <RulesHomeScreen />
        }
      /> */}
      <Route path="/rules" element={<RulesHomeScreen />} />

      <Route path="/home" element={<Home />} />
    </Routes>
  );
};

export default App;
