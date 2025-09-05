import React from "react";
import "./App.css";

import { Toaster } from "./components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Createpost from "./pages/Createpost";
import Chatpage from "./pages/Chatpage";
import Profile from "./pages/Profile";
import { AuthProvider } from "./lib/AuthContext";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/create-post" element={<Createpost />} />
              <Route path="/chats" element={<Chatpage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

const mount = document.getElementById("root");
if (mount) {
  // Store root on window to avoid creating multiple roots during HMR
  if (!window.__REACT_ROOT__) {
    window.__REACT_ROOT__ = createRoot(mount);
  }
  window.__REACT_ROOT__.render(<App />);
}
