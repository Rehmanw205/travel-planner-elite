import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Komponentlər və Səhifələr
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Home from './pages/Home.jsx';

// Sadə bir Material UI mövzusu yaradırıq
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#ff4081' },
    background: { default: '#f5f5f5' }
  },
});

// Giriş etməmiş istifadəçiləri qorunan səhifələrə qoymamaq üçün sadə Protected Route logic
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null; // Yüklənmə anında boş saxla
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Bütün brauzerlərdə stil bərabərliyi üçün */}
      <AuthProvider>
        <Router>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            
            <Box component="main" sx={{ flexGrow: 1, py: 3 }}>
              <Routes>
                {/* Əsas səhifə - Giriş məcburidir */}
                <Route path="/" element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                } />
                
                {/* Giriş və Qeydiyyat səhifələri */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                
                {/* Tapılmayan səhifələr üçün ana səhifəyə yönləndirmə */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Box>

            <Footer />
          </Box>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;