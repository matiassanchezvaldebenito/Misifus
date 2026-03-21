import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToolRoutePage } from "../features/tools/pages/tool-route-page";
import { HomePage } from "../pages/home-page";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tools/:toolId" element={<ToolRoutePage />} />
      </Routes>
    </BrowserRouter>
  );
}
