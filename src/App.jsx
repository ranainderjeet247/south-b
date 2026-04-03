import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ThemeProvider from "./context/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Main from './component/Main';
import WhatsAppFloat from './component/Whatsapp/Whatsapp'

import "./styles.css";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            {/* <Route path="contact" element={} /> */}
          </Routes>
        </ Main>
        <WhatsAppFloat />
      </BrowserRouter>
    </ThemeProvider>
  );
}