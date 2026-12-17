import { Routes, Route, Navigate } from 'react-router-dom';
import About from './pages/about.jsx';
import Projects from './pages/projects.jsx';
import ProjectsCerti from './pages/ProfielsCerti.jsx';
import Contact from './pages/contact.jsx';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/ProfileCertificates" element={<ProjectsCerti />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
