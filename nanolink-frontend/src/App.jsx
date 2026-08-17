import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Stats from "./pages/Stats";
import Links from "./pages/Links";
import Pricing from "./pages/Pricing";
import ApiDocs from "./pages/ApiDocs";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/links" element={<Links />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/api-docs" element={<ApiDocs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
