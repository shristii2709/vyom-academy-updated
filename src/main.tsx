import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "./App.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";
import CounsellorPage from "./pages/CounsellorPage.tsx";
import { AuthProvider } from "./lib/auth.tsx";

import "./index.css";

const basename =
  (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env
    ?.BASE_URL || "/";

createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/profile" element={<ProfilePage />} />
                <Route path="/counsellor" element={<CounsellorPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);
