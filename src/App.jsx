import { Routes, Route } from 'react-router-dom';
import "./index.css";
import Home from "./pages/Home";
import PressKit from "./pages/PressKit";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/press" element={<PressKit />} />
    </Routes>
  );
}
