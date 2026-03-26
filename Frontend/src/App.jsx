import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import AdminLogin from './admin/AdminLogin';
import AdminForms from './admin/AdminForms';
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/global.css';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Admin routes — no navbar/footer */}
          <Route path="/admin"        element={<AdminLogin />} />
          <Route path="/admin/forms"  element={<AdminForms />} />
          <Route path="/admin/*"      element={<AdminLogin />} />

          {/* Public routes */}
          <Route path="/*" element={
            <div className="app">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/"     element={<HomePage />} />
                  <Route path="/work" element={<WorkPage />} />
                  {/* Fallback — redirect to home */}
                  <Route path="*"     element={<HomePage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
