import LoginPage from "./pages/LoginPage";
import RecoveryPasswordPage from "./pages/RecoveryPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import CookieProtectedRoute from "./components/CookieProtectedRoute";
import HomePage from './pages/HomePage/HomePage'
import { Toaster } from 'react-hot-toast';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import PrivateLayout from './components/PrivateLayout';
import ProfileConfig from "./pages/ProfileConfig";
import SecurityPage from "./pages/SecurityPage";
import JournalistCreatePage from "./pages/JournalistCreatePage";
import JournalistManagementPage from "./pages/JournalistManagementPage";

function App() {
  return (
    <>
      <BrowserRouter>

        <Toaster position="top-center" reverseOrder={false} />

        <Routes>



          <Route path="/" element={<LoginPage />} />
          <Route path="/olvide-mi-contraseña" element={<RecoveryPasswordPage />} />
          <Route path="/recover-password/:token" element={<ResetPasswordPage />} />

          <Route element={<CookieProtectedRoute />}>

            <Route element={<PrivateLayout />}>

              <Route path="/auth" element={<HomePage />} />
              <Route path="/auth/profile/config" element={<ProfileConfig />} />
              <Route path="/auth/profile/security" element={<SecurityPage />} />
              <Route path="/periodistas/crear" element={<JournalistCreatePage />} />
              <Route path="/periodistas/gestion" element={<JournalistManagementPage />} />

            </Route>

          </Route>

        </Routes>

      </BrowserRouter>

    </>

  );
}

export default App;
