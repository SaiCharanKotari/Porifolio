import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Star from './components/bg.jsx';
import Nav from './components/nav.jsx';
import Footer from './components/footer.jsx';
import About from './pages/about.jsx';
import Projects from './pages/projects.jsx';
import Credentials from './pages/credentials.jsx';
import Contact from './pages/contact.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="relative min-h-screen flex flex-col text-slate-100">
      <Star />
      <ScrollToTop />
      <Nav />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/Projects" element={<Projects />} />
          <Route path="/credentials" element={<Credentials />} />
          <Route path="/ProfileCertificates" element={<Credentials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#f8fafc',
            border: '1px solid rgba(34, 211, 238, 0.3)',
            fontSize: '0.875rem',
          },
        }}
      />
    </div>
  );
}

export default App;
