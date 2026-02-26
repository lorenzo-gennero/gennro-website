import { Routes, Route, Navigate } from 'react-router-dom';
import "./index.css";
import Home from "./pages/Home";
import PressKit from "./pages/PressKit";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/press" element={<PressKit />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
